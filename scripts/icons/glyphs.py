from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
import json
out={}
def glyph(fontfile, ch, name):
    f=TTFont(fontfile); gs=f.getGlyphSet(); cmap=f.getBestCmap(); g=cmap[ord(ch)]
    p=SVGPathPen(gs); gs[g].draw(p); b=BoundsPen(gs); gs[g].draw(b)
    out[name]={"d":p.getCommands(),"bounds":b.bounds,"adv":gs[g].width,"upm":f["head"].unitsPerEm}
glyph("NotoSansDevanagari.ttf","अ","a_deva")
for c in "aKRB": glyph("NotoSans-Bold.ttf",c,"lat_"+c)
json.dump(out,open("glyphs.json","w"))
for k,v in out.items(): print(k,v["bounds"],v["adv"],v["upm"])
