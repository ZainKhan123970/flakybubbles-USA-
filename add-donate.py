#!/usr/bin/env python3
"""
Har HTML page ke "More" dropdown (desktop + mobile) aur footer Quick Links mein
"Donate" link add karta hai.

Use: apni website ke folder mein ye file rakho aur chalao:
    python3 add-donate.py
Ya folder ka path do:
    python3 add-donate.py /path/to/website

Safe hai: jis file mein donate.html pehle se ho usko skip karta hai,
aur jahan Fun Fact link nahi milta wahan batata hai taake aap haath se add kar sako.
"""
import re, sys, pathlib

folder = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else '.')
more = re.compile(r'(?m)^([ \t]*)(<a href="fun-facts?\.html"([^>]*)>\s*Fun Facts?\s*</a>)')
foot = re.compile(r'(?m)^([ \t]*)(<li><a href="career\.html" class="flink">Career</a></li>)')

for p in sorted(folder.glob('*.html')):
    if p.name == 'donate.html':
        continue
    s = p.read_text(encoding='utf-8')
    if 'href="donate.html"' in s:
        print(f'skip   {p.name} (already has Donate)')
        continue
    s, n_more = more.subn(lambda m: f'{m.group(1)}{m.group(2)}\n{m.group(1)}<a href="donate.html"{m.group(3)}>Donate</a>', s)
    s, n_foot = foot.subn(lambda m: f'{m.group(1)}{m.group(2)}\n{m.group(1)}<li><a href="donate.html" class="flink">Donate</a></li>', s)
    if n_more or n_foot:
        p.write_text(s, encoding='utf-8')
        print(f'done   {p.name}: More menus +{n_more}, footer +{n_foot}')
    else:
        print(f'CHECK  {p.name}: koi More/Fun Fact link nahi mila, haath se add karo')
