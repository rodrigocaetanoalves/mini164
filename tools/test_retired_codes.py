#!/usr/bin/env python3
"""python3 tools/test_retired_codes.py : the price job must go on whatever happens to the retired numbers."""
import ast
import contextlib
import copy
import importlib
import io
import json
import os
import re
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import retired_codes as rc

DAY = {'updated': 'x', 'shops': {
    'A': {'ok': True, 'in': {'OLD1': [5, 'a/old'], 'NEW1': [7, 'a/new'], 'OTHER': [1, 'a/o']}, 'out': {'OLD2': 'a/2'}, 'sp': {}},
    'B': {'ok': True, 'in': {'NEW1': [3, 'b/new']}, 'out': {'OLD1': 'b/old'}, 'sp': {'OLD2': [[2, 'b/2']]}, 'lowconf': ['OLD2']},
    'C': {'ok': True, 'in': {'OLD1': [9, 'c/old']}, 'out': {'NEW1': 'c/new'}}}}
TITLES = {'v': 1, 'shops': {'A': {'OLD1': 'old title', 'NEW1': 'new title', 'OLD2': 'two'}, 'B': {'NEW1': 'b new', 'OLD1': 'b old'}}}


def run(day, map_text, titles_text):
    """Returns the result, the titles text afterwards and what was printed. The day given must not change."""
    with tempfile.TemporaryDirectory() as d:
        m, t = os.path.join(d, 'map.json'), os.path.join(d, 'titles.json')
        for path, text in ((m, map_text), (t, titles_text)):
            if text is not None:
                open(path, 'w', encoding='utf-8').write(text)
        before, said = copy.deepcopy(day), io.StringIO()
        with contextlib.redirect_stdout(said):
            out = rc.move_all(day, t, m)
        assert day == before, 'the result it was given was changed'
        return out, open(t, encoding='utf-8').read() if titles_text is not None else None, said.getvalue()


def job_lines():
    """The lines of refresh_prices.py that load the script and that call it, as they stand there."""
    tree = ast.parse(open(os.path.join(HERE, 'refresh_prices.py'), encoding='utf-8').read())
    load = [n for n in tree.body if isinstance(n, ast.Try) and any(
        isinstance(x, ast.Import) and x.names[0].name == 'retired_codes' for x in n.body)]
    body = next(n for n in tree.body if isinstance(n, ast.FunctionDef) and n.name == 'main').body
    call = [i for i, n in enumerate(body) if isinstance(n, ast.If) and ast.unparse(n.test) == 'retired_codes']
    drop = [i for i, n in enumerate(body) if isinstance(n, ast.Expr) and 'drop_keys_not_live' in ast.unparse(n)]
    assert len(load) == len(call) == len(drop) == 1 and call[0] < drop[0], 'refresh_prices.py has changed'
    return [compile(ast.Module([n], []), 'refresh_prices.py', 'exec') for n in (load[0], body[call[0]])]


def run_job(script, map_text):
    """Runs those lines in a folder with this script and this list. Returns the result and what was printed."""
    with tempfile.TemporaryDirectory() as d:
        for name, text in (('retired_codes.py', script), ('retired_codes.json', map_text)):
            if text is not None:
                open(os.path.join(d, name), 'w', encoding='utf-8').write(text)
        said, kept, path = io.StringIO(), sys.modules.pop('retired_codes', None), sys.path[:]
        sys.path[:] = [d] + [p for p in path if os.path.abspath(p or '.') != HERE]
        sys.dont_write_bytecode = True
        importlib.invalidate_caches()
        names = {'result': copy.deepcopy(DAY), 'a': type('A', (), {'titles_out': os.path.join(d, 'none.json')})}
        try:
            with contextlib.redirect_stdout(said):
                for part in job_lines():
                    exec(part, names)
        finally:
            sys.path[:] = path
            sys.modules.pop('retired_codes', None)
            if kept:
                sys.modules['retired_codes'] = kept
        return names['result'], said.getvalue()


def main():
    good, titles = json.dumps({'OLD1': 'NEW1', 'OLD2': 'NEW2'}), json.dumps(TITLES)
    # missing, damaged or wrong list: nothing moves, a line says so
    for text in (None, '', '{"OLD1": "NE', '["OLD1"]', '{"OLD1": 5}', '{"OLD1": "OLD2", "OLD2": "NEW2"}'):
        out, t, said = run(DAY, text, titles)
        assert out == DAY and t == titles and 'not moved' in said, text
    # a shop that is not a table is passed over, the others move
    odd = copy.deepcopy(DAY)
    odd['shops']['D'] = None
    odd['shops']['E'] = {'ok': False, 'in': None, 'out': [], 'sp': 'x'}
    out, t, said = run(odd, good, titles)
    assert out['shops']['D'] is None and out['shops']['E'] == odd['shops']['E'] and 'OLD1' not in out['shops']['A']['in']
    # a price that cannot be compared: nothing moves at all
    odd = copy.deepcopy(DAY)
    odd['shops']['C']['in'] = {'OLD1': None, 'NEW1': [1, 'c']}
    out, t, said = run(odd, good, titles)
    assert out == odd and t == titles and 'not moved' in said
    # the normal case: the lower price wins, in stock wins over sold out
    out, t, said = run(DAY, good, titles)
    a, b, c = (out['shops'][s] for s in 'ABC')
    assert a['in'] == {'NEW1': [5, 'a/old'], 'OTHER': [1, 'a/o']} and a['out'] == {'NEW2': 'a/2'}
    assert b['in'] == {'NEW1': [3, 'b/new']} and b['out'] == {} and b['sp'] == {'NEW2': [[2, 'b/2']]} and b['lowconf'] == ['NEW2']
    assert c['in'] == {'NEW1': [9, 'c/old']} and c['out'] == {}
    t1 = json.loads(t)['shops']
    assert t1['A'] == {'NEW1': 'old title', 'NEW2': 'two'} and t1['B'] == {'NEW1': 'b new'}
    # a second run changes nothing
    again, t2, said = run(out, good, t)
    assert again == out and json.loads(t2)['shops'] == t1 and ' 0 entries' in said
    # damaged titles: the prices still move, and a line says so
    for bad in ('{"shops": {"A"', '[]'):
        out2, t, said = run(DAY, good, bad)
        assert out2 == out and t == bad and 'titles did not' in said
    # no titles file is fine
    assert run(DAY, good, None)[0] == out
    # the job's own lines: script missing, damaged or without its function, then the list missing or damaged
    script = open(os.path.join(HERE, 'retired_codes.py'), encoding='utf-8').read()
    for bad in (None, 'def move_all(:', 'raise ValueError("x")', script[:len(script) // 2]):
        result, said = run_job(bad, good)
        assert result == DAY and 'not moved' in said, bad
    for text in (None, '', '{"OLD1": "NE'):
        result, said = run_job(script, text)
        assert result == DAY and 'not moved' in said, text
    assert run_job(script, good)[0] == out, 'the normal case, through the job'
    # the real list: no bare year in it, so a price under 1969 stays there and never goes to a kept car
    real = open(os.path.join(HERE, 'retired_codes.json'), encoding='utf-8').read()
    assert not [k for k in json.loads(real) if re.fullmatch(r'(19|20)\d\d', k.strip())], 'a bare year in retired_codes.json'
    day = {'shops': {'A': {'in': {'1969': [5, 'a/69'], '181756': [9, 'a/kept']}, 'out': {'1946': 'a/46'}, 'sp': {}}}}
    out, t, said = run(day, real, None)
    assert out == day and ' 0 entries' in said
    print('retired numbers: all tests passed')


if __name__ == '__main__':
    main()
