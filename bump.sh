#!/bin/sh
# 올리기 전에 실행: js·css 주소에 파일 내용 번호를 붙여서, 예전 파일과 새 파일이 섞여 열리지 않게 해요
cd "$(dirname "$0")" && python3 - <<'P'
import re,hashlib
for h in('index.html','teacher.html'):
    t=open(h,encoding='utf-8').read()
    n=re.sub(r'((?:src|href)=")((?:js|css)/[\w.-]+)(?:\?v=\w+)?"',lambda m:f'{m[1]}{m[2]}?v={hashlib.sha1(open(m[2],"rb").read()).hexdigest()[:8]}"',t)
    if n!=t: open(h,'w',encoding='utf-8').write(n)
P
