"""robots.txt check for the daily shop price read (standard library only).

allowed(robots_text, path, agent) follows the robots exclusion rules: the group for our own
product token if there is one, else the "*" group; the longest matching rule wins and Allow
wins a tie; "*" and a trailing "$" work in a rule. A missing or empty robots.txt allows
everything. crawl_delay() returns the group's Crawl-delay in seconds, or 0.
"""
import re

TOKEN = "myMINI164-price-check"


def _groups(text):
    groups, agents, rules, last_was_agent = [], [], [], False
    for raw in (text or "").splitlines():
        line = raw.split("#", 1)[0].strip()
        if ":" not in line:
            continue
        k, v = [x.strip() for x in line.split(":", 1)]
        k = k.lower()
        if k == "user-agent":
            if not last_was_agent and (agents or rules):
                groups.append((agents, rules))
                agents, rules = [], []
            agents.append(v.lower())
            last_was_agent = True
        else:
            last_was_agent = False
            if k in ("allow", "disallow", "crawl-delay"):
                rules.append((k, v))
    if agents or rules:
        groups.append((agents, rules))
    return groups


def _rules_for(text, agent=TOKEN):
    token = agent.lower().split("/")[0].split(" ")[0]
    own, star = [], []
    for agents, rules in _groups(text):
        for a in agents:
            if a == "*":
                star += rules
            elif a and a in token:
                own += rules
    return own or star


def _match(rule, path):
    pat = re.escape(rule).replace(r"\*", ".*")
    if pat.endswith(r"\$"):
        pat = pat[:-2] + "$"
    return re.match(pat, path) is not None


def allowed(text, path, agent=TOKEN):
    best_len, verdict = -1, True
    for kind, value in _rules_for(text, agent):
        if kind == "crawl-delay" or value == "":
            continue
        if _match(value, path):
            n = len(value.replace("*", ""))
            if n > best_len or (n == best_len and kind == "allow"):
                best_len, verdict = n, (kind == "allow")
    return verdict


def crawl_delay(text, agent=TOKEN):
    for kind, value in _rules_for(text, agent):
        if kind == "crawl-delay":
            try:
                return float(value)
            except ValueError:
                return 0.0
    return 0.0
