"""把公開 repo 裡的互動網頁做成 demo/。用法：python tools/build-demos.py <放 repo 的資料夾> <慢信 repo 的資料夾>
慢信要先在它的 demo 分支跑 npm run build:demo，這裡只複製 apps/demo/dist。
合唱團原本的角色模型有版權，這裡換成 src/doll.js 的木偶；其餘程式沿用原 repo。"""
import re, shutil, subprocess, sys
from pathlib import Path
R, D = Path(sys.argv[1]), Path(__file__).resolve().parent.parent / 'demo'
def put(name, text): (D / name).mkdir(parents=True, exist_ok=True); (D / name / 'index.html').write_text(text, encoding='utf8', newline='\n')
shutil.rmtree(D / 'manxin', ignore_errors=True); shutil.copytree(Path(sys.argv[2]) / 'apps/demo/dist', D / 'manxin')
put('esun', (R / 'esun-agent/research/results/compare/compare.html').read_text('utf8'))

s = (R / 'minion-choir/index.html').read_text('utf8')
sha = subprocess.check_output(['git', '-C', str(R / 'minion-choir'), 'rev-parse', 'HEAD'], text=True).strip()
def sub(a, b, n=1):
    global s
    assert s.count(a) >= 1 and (n is None or s.count(a) == n), (a, s.count(a)); s = s.replace(a, b)
who = [('mummy', '阿紅', '慢吞吞'), ('dino', '小青', '愛裝兇'), ('banana', '阿黃', '傻呼呼'), ('boxer', '小綠', '靜不下來'), ('football', '阿紫', '熱血'), ('lifeguard', '小橘', '愛現'), ('cybersec', '阿藍', '一本正經'), ('cupid', '小桃', '害羞'), ('bee', '小湖', '過動')]
for i, (k, zh, trait) in enumerate(who):
    s, n = re.subn(rf"(\n  {k}:\s*\{{ )file: '[^']+',\s*zh: '[^']+', trait: '[^']+',\s*idle: [^\n]*\n", rf"\1i: {i}, zh: '{zh}', trait: '{trait}', static: true, size: 1.05, turn: 0, breakers: [],\n", s); assert n == 1, k
sub("import * as SkeletonUtils", "import { doll } from './doll.js';\nimport * as SkeletonUtils")
sub("loader.loadAsync('models/' + MODELS[id].file).then(fixOldMaterials)", "Promise.resolve({ scene: doll(MODELS[id].i), animations: [] })")
sub("    const s = m.sing, B = m.bones;\n", "    const s = m.sing, B = m.bones;\n    if (m.def.static) { const mo = m.mo ||= m.model.getObjectByName('mouth'), v = VISEME[m.vowel] || VISEME.a; mo.scale.y = 0.45 + s * v.jaw * 2.4; mo.scale.x = 0.8 + s * v.wide * 0.16; }\n")
cdn = f'https://cdn.jsdelivr.net/gh/toolmenj/minion-choir@{sha}/voice/'
sub("fetch('voice/bank.json')", f"fetch('{cdn}bank.json')"); sub("fetch('voice/' + def.file)", f"fetch('{cdn}' + def.file)")
# 人聲約 22 MB：先開場，載入完成前用合成音唱
sub("  await bankLoading;\n", "  const note = document.createElement('p'); note.className = 'hint'; note.textContent = '人聲載入中（約 22 MB），現在點也會用合成音唱。'; document.querySelector('header').append(note); bankLoading.then(() => note.remove());\n")
sub("小小兵語", "木偶語", None); sub("小小兵", "木偶", None); sub("點任何一隻", "點任何一位")
sub('</style>', '  @media (max-width: 760px) { .label small { display: none; } }\n</style>')
put('choir', s)
shutil.copy(D.parent / 'src/doll.js', D / 'choir/doll.js')
print('demo OK', sha[:7])
