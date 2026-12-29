import json
G=json.load(open("glyphs.json"))
def glyph_path(name, x, y_base, scale, **attrs):
    a=" ".join(f'{k.replace("_","-")}="{v}"' for k,v in attrs.items())
    return f'<path d="{G[name]["d"]}" transform="translate({x:.1f} {y_base:.1f}) scale({scale} {-scale})" {a}/>'
def word(text, x, y_base, scale, gap=40, **attrs):
    parts=[]; cx=x
    for ch in text:
        n="lat_"+ch; parts.append(glyph_path(n,cx,y_base,scale,**attrs)); cx+= (G[n]["adv"]+gap)*scale
    return parts, cx-x-gap*scale
def mark(full_bleed=True, krb=True, plate=True, chip_on=True):
    # Devanagari अ, centred
    s=0.54 if chip_on else 0.66; b=G["a_deva"]["bounds"]; w=(b[2]-b[0])*s; h=(b[3]-b[1])*s
    ax=(548 if chip_on else 500)-w/2-b[0]*s; ay=512+h/2+ (0 if not krb else -40)
    sun=f'<circle cx="{ax+ (b[2])*s - 70:.0f}" cy="{ay-h-10:.0f}" r="{105 if chip_on else 120}" fill="url(#sun)"/>'
    deva_shadow=glyph_path("a_deva",ax+10,ay+16,s,fill="#000",opacity=".22",filter="url(#blur)")
    deva_side=glyph_path("a_deva",ax+4,ay+9,s,fill="#11151b")
    deva=glyph_path("a_deva",ax,ay,s,fill="url(#ink)")
    deva_hi=glyph_path("a_deva",ax,ay,s,fill="none",stroke="url(#rim)",stroke_width=f"{3/s:.1f}")
    # latin a chip, top-left
    chip=(f'<g filter="url(#chipshadow)"><rect x="190" y="236" width="128" height="128" rx="34" fill="url(#chip)"/></g>'
          f'<rect x="192" y="238" width="124" height="124" rx="32" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="3"/>'
          + glyph_path("lat_a",254-(284*0.15),342,0.15,fill="#fff"))
    arrow='<path d="M232 384 C 226 470, 250 520, 300 548" fill="none" stroke="#ff6a3d" stroke-width="14" stroke-linecap="round"/><path d="M270 544 L 304 550 L 292 518" fill="none" stroke="#ff6a3d" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>'
    if not chip_on: chip=arrow=""
    parts=[]
    if krb:
        ws,wd=word("KRB",0,0,0.085)
        ws,wd=word("KRB",512-wd/2,772,0.085,fill="#2a303a")
        parts+=ws
    return sun+deva_shadow+deva_side+deva+deva_hi+chip+arrow+"".join(parts)
DEFS='''<defs>
<linearGradient id="tile" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e3e8f0"/></linearGradient>
<radialGradient id="plate" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#f1f3f8"/><stop offset="1" stop-color="#e6eaf2"/></radialGradient>
<radialGradient id="sun" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#ff9a6b"/><stop offset=".6" stop-color="#ff6a3d"/><stop offset="1" stop-color="#e94e22"/></radialGradient>
<linearGradient id="ink" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a414d"/><stop offset="1" stop-color="#1f242c"/></linearGradient>
<linearGradient id="rim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".35"/><stop offset=".4" stop-color="#ffffff" stop-opacity="0"/></linearGradient>
<linearGradient id="chip" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff8a5c"/><stop offset="1" stop-color="#e9552a"/></linearGradient>
<filter id="blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="10"/></filter>
<filter id="chipshadow" x="-40%" y="-40%" width="180%" height="180%"><feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#c2401a" flood-opacity=".35"/></filter>
<filter id="plateshadow" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="18" stdDeviation="20" flood-color="#5a6a85" flood-opacity=".28"/><feDropShadow dx="0" dy="-6" stdDeviation="8" flood-color="#ffffff" flood-opacity=".9"/></filter>
</defs>'''
def svg(body): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">{DEFS}{body}</svg>'
PLATE='<g filter="url(#plateshadow)"><circle cx="512" cy="500" r="372" fill="url(#plate)"/></g><circle cx="512" cy="500" r="370" fill="none" stroke="#fff" stroke-width="4"/>'
TILE_FULL='<rect width="1024" height="1024" fill="url(#tile)"/>'
# full-bleed master (iOS/Android legacy/Windows/Linux/macOS base)
open("icon.svg","w").write(svg(TILE_FULL+PLATE+mark()))
# rounded tile with transparent corners (favicon, PWA any, macOS-ish)
open("icon-rounded.svg","w").write(svg('<rect x="0" y="0" width="1024" height="1024" rx="228" fill="url(#tile)"/>'+PLATE+mark()))
# adaptive / maskable foreground (content scaled to 66% safe zone) and background
fg=f'<g transform="translate(512 512) scale(.66) translate(-512 -512)">{PLATE}{mark()}</g>'
open("icon-foreground.svg","w").write(svg(fg))
open("icon-maskable.svg","w").write(svg(TILE_FULL+fg))
open("icon-background.svg","w").write(svg(TILE_FULL))
# small mark (favicon 16/32): no plate, no KRB text, bigger glyph
small=svg('<rect width="1024" height="1024" rx="228" fill="url(#tile)"/><g transform="translate(512 560) scale(1.2) translate(-512 -512)">'+mark(krb=False,chip_on=False)+'</g>')
open("icon-small.svg","w").write(small)
