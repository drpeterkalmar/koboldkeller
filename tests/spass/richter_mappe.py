# Richter-Mappe: Bilder einer Szenario-Gruppe als nummerierte Bildbögen + kurze Spur (Eingaben/Ereignisse/HUD-Zustand),
# damit der getrennte Vision-Richter NUR Bilder + Spur sieht (keinen Code).
#   python3 tests/spass/richter_mappe.py g1 [g2 g3 g2_neu …]  →  tests/spass/shots/<gruppe>/richter/bogen_<gerät>_N.jpg + spur.txt
import sys, os, json, glob
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))


def font(sz):
    for p in ['/System/Library/Fonts/Supplemental/Arial Bold.ttf', '/System/Library/Fonts/Helvetica.ttc']:
        if os.path.exists(p): return ImageFont.truetype(p, sz)
    return ImageFont.load_default()


def mappe(gruppe):
    d = os.path.join(HERE, 'shots', gruppe); out = os.path.join(d, 'richter'); os.makedirs(out, exist_ok=True)
    for f in glob.glob(os.path.join(out, '*')): os.remove(f)
    nr = 0; index = []; nummer = {}
    for ger in ['hoch', 'quer']:
        files = sorted(glob.glob(os.path.join(d, f'{ger}_*.jpg')) + glob.glob(os.path.join(d, f'{ger}_*.png')))
        tw = 250 if ger == 'hoch' else 430
        cols = 6 if ger == 'hoch' else 3; per = cols * 2 if ger == 'hoch' else cols * 4
        for b in range(0, len(files), per):
            chunk = files[b:b + per]; tiles = []
            for f in chunk:
                nr += 1; nummer[os.path.basename(f)] = nr
                im = Image.open(f).convert('RGB'); im = im.resize((tw, round(im.height * tw / im.width)))
                dr = ImageDraw.Draw(im); dr.rectangle([0, 0, 58, 30], fill=(0, 0, 0)); dr.text((4, 2), f'#{nr}', fill=(255, 255, 0), font=font(24))
                tiles.append(im); index.append(f'#{nr} = {os.path.basename(f)}')
            th = max(t.height for t in tiles); rows = (len(tiles) + cols - 1) // cols
            sheet = Image.new('RGB', (cols * tw + (cols + 1) * 6, rows * th + (rows + 1) * 6), (40, 40, 40))
            for i, t in enumerate(tiles): sheet.paste(t, (6 + (i % cols) * (tw + 6), 6 + (i // cols) * (th + 6)))
            sheet.save(os.path.join(out, f'bogen_{ger}_{b // per + 1:02d}.jpg'), quality=78)
    tr = json.load(open(os.path.join(d, 'trace.json')))
    lines = [f"Gruppe {gruppe}, Seed {tr['seed']}, Regler '{tr['q']}'",
             'Bild #N = Dateiname (Name sagt, wann das Bild entstand; „_1/_2/_3“ = Serie in ~0,3 s Abstand)'] + index + ['',
             'Spur (Sekunde | Eingabe | Ziel | Zustand: Bildschirm, Ebene, ❤️, Level, Münzen, 🫧, ✨, Gegner, Besiegt, Boss, Treppe, Oma-Text, Fenster, Meldungen):']
    for ger, x in tr['geraete'].items():
        lines.append(f'== {ger} (Abbruch: {x["abbruch"]}, Seitenfehler: {len(x["fehler"])}, Knopfgrößen px: ' +
                     ', '.join(f'{k} {v["w"]}×{v["h"]}' for k, v in x.get('knoepfe', {}).items()) + ')')
        for e in x['spur']:
            if 'eingabe' in e:
                z = e['zustand']
                lines.append(f"{e['takt']:>6} | {e['eingabe']} | {e.get('ziel', '')} | {z.get('screen')}, E{z.get('ebene')}, ❤️{z.get('hp')}/{z.get('maxHp')}, Lv{z.get('lvl')}, 🪙{z.get('gold')}, 🫧{z.get('ammo')}, ✨{z.get('spec')}, Gegner {z.get('gegner')}, besiegt {z.get('kills')}, Boss {z.get('boss')}, Treppe {z.get('treppe')}, Oma: {z.get('oma') or '-'}, Fenster: {z.get('fenster')}, Meldungen: {z.get('toasts')}")
            elif 'ereignisse' in e:
                lines.append(f"{e['takt']:>6} | Ereignisse: {', '.join(e['ereignisse'])}")
            elif 'bild' in e:
                lines.append(f"{e['takt']:>6} | Bild #{nummer.get(e['bild'], '?')}")
    open(os.path.join(out, 'spur.txt'), 'w').write('\n'.join(lines))
    print(gruppe, nr, 'Bilder,', len(glob.glob(os.path.join(out, 'bogen_*'))), 'Bögen')


if __name__ == '__main__':
    for g in sys.argv[1:]: mappe(g)
