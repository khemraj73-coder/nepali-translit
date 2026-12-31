# SPDX-License-Identifier: LicenseRef-KRB-Source-Available
# Copyright (c) 2026 Khemraj Bhattarai
"""Rasterise icon SVGs: python render.py SRC.svg OUT.png SIZE [SRC OUT SIZE ...]"""
import asyncio
import sys

from playwright.async_api import async_playwright

FULL = 'width="1024" height="1024"'


async def main(pairs):
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page(viewport={"width": 1024, "height": 1024})
        for src, dst, size in pairs:
            svg = open(src, encoding="utf-8").read().replace(FULL, f'width="{size}" height="{size}"')
            await page.set_content('<html><body style="margin:0;background:transparent">' + svg + "</body></html>")
            await page.locator("svg").screenshot(path=dst, omit_background=True)
        await browser.close()


args = sys.argv[1:]
asyncio.run(main([(args[i], args[i + 1], int(args[i + 2])) for i in range(0, len(args), 3)]))
