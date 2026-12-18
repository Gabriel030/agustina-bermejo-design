import math, re, json, subprocess, sys
import os
REPO = os.environ.get('APP_REPO', os.path.expanduser('~/Documentos No SYNC/proyectos/agustina-bermejo-app'))
REF = sys.argv[1] if len(sys.argv) > 1 else 'origin/develop'
src = subprocess.run(['git', '-C', REPO, 'show', f'{REF}:frontend/src/theme/tokens.css'], capture_output=True, text=True, check=True).stdout

def to_hex(L, C, h, a=1.0):
    A = C * math.cos(math.radians(h)); B = C * math.sin(math.radians(h))
    l_ = L + 0.3963377774 * A + 0.2158037573 * B
    m_ = L - 0.1055613458 * A - 0.0638541728 * B
    s_ = L - 0.0894841775 * A - 1.2914855480 * B
    l, m, s = l_ ** 3, m_ ** 3, s_ ** 3
    rgb = (4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
           -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
           -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s)
    f = lambda x: 12.92 * max(0, min(1, x)) if max(0, min(1, x)) <= 0.0031308 else 1.055 * max(0, min(1, x)) ** (1 / 2.4) - 0.055
    out = '#%02X%02X%02X' % tuple(round(f(v) * 255) for v in rgb)
    return out + ('%02X' % round(a * 255) if a < 1 else '')

def parse_block(text):
    d = {}
    for name, val in re.findall(r'--([\w-]+):\s*([^;]+);', text):
        d[name] = val.strip()
    return d

def resolve(name, d, seen=()):
    v = d.get(name)
    if v is None or name in seen: return None
    m = re.fullmatch(r'oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)(?:\s*/\s*([\d.]+))?\s*\)', v)
    if m:
        L = float(m.group(1)) / (100 if m.group(2) else 1)
        return (L, float(m.group(3)), float(m.group(4)), float(m.group(5) or 1))
    m = re.fullmatch(r'var\(--([\w-]+)\)', v)
    if m: return resolve(m.group(1), d, seen + (name,))
    m = re.fullmatch(r'color-mix\(in oklch,\s*var\(--([\w-]+)\)\s+(\d+)%,\s*(black|white)\)', v)
    if m:
        base = resolve(m.group(1), d, seen + (name,))
        if not base: return None
        p = int(m.group(2)) / 100; L, C, h, a = base
        tgt = 0.0 if m.group(3) == 'black' else 1.0
        return (p * L + (1 - p) * tgt, p * C, h, a)
    return None

light = parse_block(re.search(r':root \{(.*?)\n\}', src, re.S).group(1))
dark_raw = parse_block(re.search(r":root\[data-theme='dark'\] \{(.*?)\n\}", src, re.S).group(1))
dark = {**light, **dark_raw}
KEEP = ['bg1','surface','table-head','border','ink','ink-soft','ink-faint','accent','accent-soft','accent-ink','on-accent',
        'highlight','highlight-bg','highlight-ink','on-highlight','success','success-bg','success-ink','warning','warning-bg','warning-ink',
        'danger','danger-bg','danger-ink','neutral-bg','neutral-ink','dialog-bg','btn-primary-border','btn-primary-bg-hover',
        'row-hover','row-selected','overlay-bg','disabled-fg','disabled-bg','popover-edge']
def build(d):
    out = {}
    for k in KEEP:
        r = resolve(k, d)
        if r: out['color.' + k] = to_hex(*r)
    return out
r = lambda v: round(float(v.replace('rem','')) * 16)
radii = {'radius.sm': r(light['r-small']), 'radius.control': r(light['r-medium']), 'radius.card': r(light['r-large']), 'radius.dialog': r(light['r-dialog'])}
print(json.dumps({'ref': REF, 'sets': {'b/light': build(light), 'b/dark': build(dark), 'b/base': radii}}, indent=1))
