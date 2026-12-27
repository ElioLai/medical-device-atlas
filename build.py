"""Build the offline atlas with Python only. No downloads or external writes."""
import base64, hashlib, json, re, argparse
from pathlib import Path as P
from urllib.parse import quote

ROOT = P(__file__).resolve().parent
SRC = ROOT / "src"
REVIEW = ROOT / "审阅"
CHECKS = ROOT / "checks/v2"
IDS = re.findall(r"'(\w+)'", re.search(r"const order=\[(.*?)\]", (SRC/"content.js").read_text(encoding="utf8"))[1])
NAMES = {i: re.search(r"title:'([^|]+)", text[m.end():])[1]
         for p in sorted((SRC/"lessons").glob("*.js"))
         for text in [p.read_text(encoding="utf8")]
         for m in re.finditer(r"lesson\('(\w+)'", text)
         for i in [m[1]]}

def read(path):
    return (ROOT/path).read_text(encoding="utf8").strip()

def dump(obj):
    return json.dumps(obj,ensure_ascii=False,separators=(',', ':'))

def engine():
    box = read("vendor/RoundedBoxGeometry.js").split("from 'three';")[1].split("export {")[0]
    return """async function loadEngine(){
    const url=s=>URL.createObjectURL(new Blob([s],{type:'text/javascript'}))
    const core=url("""+dump(read("vendor/three.core.js"))+""")
    const mod=url("""+dump(read("vendor/three.module.js"))+""".replaceAll('./three.core.js',core))
    const T=await import(mod)
    URL.revokeObjectURL(mod);URL.revokeObjectURL(core)
    const {BoxGeometry,Vector3}=T
    """+box+"""
    return [T,RoundedBoxGeometry]
}"""

def build(preview=False,thumbs=False):
    out=CHECKS/"preview" if preview else REVIEW
    out.mkdir(parents=True,exist_ok=True)
    CHECKS.mkdir(parents=True,exist_ok=True)
    for asset in ('icon.svg','manifest.webmanifest'):
        (out/asset).write_bytes((SRC/asset).read_bytes())
    pics={p.stem:'data:image/webp;base64,'+base64.b64encode(p.read_bytes()).decode() for p in sorted((SRC/'thumbs').glob('*.webp'))}
    assert len(NAMES)==len(IDS)==16
    if not preview:
        assert set(pics)==set(IDS),"Generate thumbnails with tools/render.py first"
    scripts=['content.js','terms.js',*sorted((SRC/'lessons').glob('*.js')),'signals.js','imaging.js','icons.js','model.js',*sorted((SRC/'models').glob('*.js')),'plot.js','library.js','app.js']
    body='\n'.join(read(SRC/p) for p in scripts)
    if thumbs:
        body+='\n'+read('tools/preview.js')
    wrap="(()=>{\n'use strict'\nconst initial='__INITIAL__',landing='__LANDING__'\n"
    code=wrap+"const sources="+dump(json.loads(read("src/sources.json")))+"\nconst thumbs="+dump(pics)+"\n"+engine()+"\n"+body+"\n})()"
    html=read("src/page.html").replace("/*style*/",read("src/style.css")).replace("/*code*/",code.replace('</script','<\\/script'))
    html=html.replace('<head>', '<head>\n<!--\n'+read("vendor/THREE-LICENSE.txt")+'\n-->')
    def write(file,default='pulse'):
        name=NAMES.get(default,'设备总览' if default=='catalog' else '医疗器械图谱')
        final=html.replace('__INITIAL__',default if default in IDS else 'pulse').replace('__LANDING__',default).replace('__BASE__','../' if P(file).parent!=P('.') else './').replace('<title>医疗器械图谱','<title>'+name)
        (out/file).write_bytes(final.encode())
    write('index.html')
    if preview:
        (CHECKS/'bundle.js').write_text(code,encoding="utf8")
        print('preview',len(html),len(pics))
        return
    pages=P("设备")
    (out/pages).mkdir(exist_ok=True)
    write('设备总览.html','catalog')
    outputs={}
    for i,k in enumerate(IDS,1):
        dest=pages/f"{i:02d} {NAMES[k]}.html"
        write(dest,k)
        outputs[k]=dest.as_posix()
    key=hashlib.sha256((out/'index.html').read_bytes()).hexdigest()[:12]
    (out/'sw.js').write_text(read('src/sw.js').replace('__KEY__',key).replace('__PAGES__',dump(list(outputs.values()))),encoding='utf8')
    (CHECKS/'pages.json').write_text(json.dumps(outputs,ensure_ascii=False,indent=2),encoding="utf8")
    print('build',key,len(outputs),'device pages',len(pics),'posters')

if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--preview',action='store_true')
    parser.add_argument('--thumbs',action='store_true')
    args=parser.parse_args()
    build(args.preview,args.thumbs)
