#!/usr/bin/env python3
"""Patch-Version erhöhen: alle ?v=A.B in index.html → ?v=A.(B+1), dann committen. Für claude_job.py zusammenfuehren --vorher.
   python3 tools/version_patch.py "<Commit-Text, {v} = neue Version>" """
import re, subprocess, sys
p = 'index.html'; s = open(p, encoding='utf-8').read()
vs = sorted(set(re.findall(r'\?v=(\d+)\.(\d+)', s)), key=lambda t: (int(t[0]), int(t[1])))
a, b = vs[-1]; neu = f'{a}.{int(b) + 1}'
s = re.sub(r'\?v=\d+\.\d+', '?v=' + neu, s); open(p, 'w', encoding='utf-8').write(s)
msg = (sys.argv[1] if len(sys.argv) > 1 else 'Version {v}').replace('{v}', neu)
subprocess.run(['git', 'add', p], check=True); subprocess.run(['git', 'commit', '-q', '-m', msg], check=True)
print('Version', neu)
