from pathlib import Path
from datetime import datetime
import json, shutil
from babel.messages import pofile, mofile
root=Path(__file__).resolve().parent
p=root/'devtest-time-under-construction@vitor'
q=root/'spices-draft/time-under-construction@vitor/files/time-under-construction@vitor'
(p/'desklet.js').write_text(''.join(x.read_text() for x in sorted((root/'src').glob('*.js'))))
for name in ['desklet.js','settings-schema.json','stylesheet.css','icon.png','po','sounds']:
    a=p/name;b=q/name
    if a.is_dir(): shutil.copytree(a,b,dirs_exist_ok=True)
    else: shutil.copy2(a,b)
m=json.loads((p/'metadata.json').read_text());m['uuid']=q.name
m['description']='A living and interactive pixel art clock where workers build the current time. Features animated construction, worker profiles, real-time weather, interactive equipment, achievements, system monitoring, alarms and customizable scenery.'
(q/'metadata.json').write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n')
for f in (q/'po').glob('*.po'):
    import re
    text=f.read_text(encoding='utf-8')
    text=re.sub(r'(?m)^"PO-Revision-Date:.*"$',lambda _: '"PO-Revision-Date: '+datetime.now().astimezone().strftime('%Y-%m-%d %H:%M%z')+'\\n"',text)
    text=re.sub(r'(?m)^"Last-Translator:.*"$',lambda _: '"Last-Translator: Vitor Myra Moreira\\n"',text)
    f.write_text(text,encoding='utf-8')
    with f.open('rb') as stream: c=pofile.read_po(stream)
    with (p/'po'/f.name).open('wb') as stream: pofile.write_po(stream,c)
    with (p/'locale'/f.stem/'LC_MESSAGES'/(p.name+'.mo')).open('wb') as stream: mofile.write_mo(stream,c)
with (q/'po/en.po').open('rb') as stream: c=pofile.read_po(stream)
for msg in c:
    if msg.id: msg.string=tuple('' for _ in msg.string) if isinstance(msg.string,tuple) else ''
with (q/'po'/(q.name+'.pot')).open('wb') as stream: pofile.write_po(stream,c,ignore_obsolete=True)
for f in q.rglob('*.mo'): f.unlink()
