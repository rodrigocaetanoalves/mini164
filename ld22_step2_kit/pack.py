import json,re
L=None

def unesc(s):
    out=[];i=0
    while i<len(s):
        c=s[i]
        if c=='\\':
            n=s[i+1]
            if n=='x': out.append(chr(int(s[i+2:i+4],16))); i+=4
            elif n=='u': out.append(chr(int(s[i+2:i+6],16))); i+=6
            else: out.append(n); i+=2
        else: out.append(c); i+=1
    return ''.join(out)
def esc(s): return s.replace('\\','\\\\').replace("'","\\'").replace('<','\\x3c')
def unpack_line(L):
    return json.loads(unesc(L[len("const CAT_SRC='"):-2]))
def pack_line(o):
    return "const CAT_SRC='"+esc(json.dumps(o,separators=(',',':')))+"';"
