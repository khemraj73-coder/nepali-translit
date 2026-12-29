import sys, asyncio
from playwright.async_api import async_playwright
async def main(pairs):
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":1024,"height":1024})
        for src,dst,size in pairs:
            svg=open(src).read()
            await pg.set_content(f'<html><body style="margin:0;background:transparent">{svg.replace("width=\"1024\" height=\"1024\"", f"width=\"{size}\" height=\"{size}\"")}</body></html>')
            await pg.locator("svg").screenshot(path=dst, omit_background=True)
        await b.close()
args=sys.argv[1:]; pairs=[(args[i],args[i+1],int(args[i+2])) for i in range(0,len(args),3)]
asyncio.run(main(pairs))
