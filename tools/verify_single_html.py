#!/usr/bin/env python3
"""Verify the single-file game in isolation (only that HTML in a temp folder)."""
from __future__ import annotations

import argparse
import asyncio
import json
import shutil
import tempfile
from pathlib import Path

from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_HTML = ROOT / "where-is-brysa-melbey.html"


async def main(html_path: Path, shot_dir: Path):
    html_path = html_path.resolve()
    if not html_path.is_file():
        raise SystemExit(f"Missing {html_path}")
    shot_dir.mkdir(parents=True, exist_ok=True)

    tmp = Path(tempfile.mkdtemp(prefix="wibm-isolated-"))
    try:
        isolated = tmp / "where-is-brysa-melbey.html"
        shutil.copy2(html_path, isolated)
        others = [p.name for p in tmp.iterdir() if p.name != isolated.name]
        if others:
            raise SystemExit(f"Isolation folder was not empty: {others}")
        url = isolated.as_uri()
        print(f"Opening {url}")
        print(f"Isolated dir contents: {[p.name for p in tmp.iterdir()]}")

        console = []
        failed = []
        requests = []

        async with async_playwright() as p:
            browser = await p.chromium.launch(
                executable_path="/usr/bin/google-chrome",
                args=["--autoplay-policy=no-user-gesture-required"],
            )
            page = await browser.new_page(viewport={"width": 1600, "height": 900})
            page.on("console", lambda m: console.append({"type": m.type, "text": m.text}))
            page.on("pageerror", lambda e: console.append({"type": "pageerror", "text": str(e)}))
            page.on("requestfailed", lambda r: failed.append({"url": r.url, "err": r.failure}))
            page.on("request", lambda r: requests.append(r.url))

            await page.goto(url, wait_until="domcontentloaded")
            await page.wait_for_timeout(2500)

            fonts = await page.evaluate(
                """async () => {
                  await document.fonts.ready;
                  const names = [...document.fonts].map(f => f.family);
                  return {ready: true, families: [...new Set(names)], count: document.fonts.size};
                }"""
            )
            print("FONTS", fonts)

            await page.screenshot(path=str(shot_dir / "iso_00_boot.png"))
            await page.mouse.click(800, 450)
            await page.wait_for_timeout(2800)
            await page.screenshot(path=str(shot_dir / "iso_01_title.png"))

            # Confirm title art and Bungee loaded
            checks = await page.evaluate(
                """() => {
                  const logo = document.querySelector('.logo .name') || document.querySelector('.logo');
                  const ff = logo ? getComputedStyle(logo).fontFamily : '';
                  const bg = document.querySelector('#title .bg');
                  const bgImg = bg ? getComputedStyle(bg).backgroundImage : '';
                  return {
                    screen: document.querySelector('.screen')?.id,
                    fontFamily: ff,
                    titleHasDataUri: (bgImg || '').startsWith('url("data:image'),
                    wibmKeys: typeof WIBM_IMG === 'object' ? Object.keys(WIBM_IMG).length : 0,
                  };
                }"""
            )
            print("TITLE_CHECKS", checks)

            await page.click(".menu .btn[data-a=new]")
            await page.wait_for_timeout(2200)
            await page.screenshot(path=str(shot_dir / "iso_03_select.png"))

            # Confirm detective portraits are data URIs and actually displayed
            det = await page.evaluate(
                """() => {
                  const img = document.querySelector('.det-card img');
                  return {
                    srcIsData: !!(img && img.src.startsWith('data:image')),
                    complete: img ? img.complete : false,
                    w: img ? img.naturalWidth : 0,
                    h: img ? img.naturalHeight : 0,
                    font: getComputedStyle(document.querySelector('.screen-title')).fontFamily,
                  };
                }"""
            )
            print("SELECT_CHECKS", det)

            await page.click('.det-card[data-i="0"]')
            await page.wait_for_timeout(2800)
            await page.keyboard.press("Escape")
            await page.wait_for_timeout(2500)
            await page.screenshot(path=str(shot_dir / "iso_05_city.png"))

            city = await page.evaluate(
                """() => {
                  const bg = document.querySelector('#city .scene .bg');
                  const img = document.querySelector('#city .hud .me img');
                  const bgImg = bg ? getComputedStyle(bg).backgroundImage : '';
                  return {
                    screen: document.querySelector('.screen')?.id,
                    cityBgData: (bgImg || '').startsWith('url("data:image') || (bgImg || '').startsWith('url(data:image'),
                    portraitData: !!(img && img.src.startsWith('data:image')),
                    portraitW: img ? img.naturalWidth : 0,
                    clockFont: getComputedStyle(document.querySelector('.clock .tt') || document.body).fontFamily,
                    titleFont: getComputedStyle(document.querySelector('.hud .cn') || document.body).fontFamily,
                  };
                }"""
            )
            print("CITY_CHECKS", city)

            # Jump to the final city with a valid warrant and play the arrest
            await page.evaluate(
                """() => {
                  const c = __WIBM.C;
                  c.stage = 6;
                  c.cur = c.route[6];
                  c.warrant = c.alias;
                  c.correct = 16;
                  c.wrong = 2;
                  c.flightsGood = 6;
                  c.flightsBad = 1;
                  c.time = 90;
                  c.startReal = Date.now() - 17.5 * 60000;
                }"""
            )
            await page.evaluate("setTimeout(() => __WIBM.go.finale(), 10)")
            await page.wait_for_function(
                "() => document.querySelector('.cine .big') && /GOTCHA/.test(document.querySelector('.cine .big').textContent)",
                timeout=20000,
            )
            await page.wait_for_timeout(800)
            await page.screenshot(path=str(shot_dir / "iso_13_arrest.png"))

            await page.wait_for_function(
                "() => document.querySelector('#score') || document.querySelector('.cine .big') && /GARNET/.test(document.querySelector('.cine .big').textContent)",
                timeout=20000,
            )
            # If still on gem shot, wait for score
            await page.wait_for_function("() => !!document.querySelector('#score')", timeout=20000)
            await page.wait_for_timeout(2500)
            await page.screenshot(path=str(shot_dir / "iso_18_score.png"))

            await page.keyboard.press("k")
            await page.keyboard.press("t")
            await page.wait_for_timeout(300)
            await page.keyboard.press("Enter")
            await page.wait_for_function("() => !!document.querySelector('#fame')", timeout=15000)
            await page.wait_for_timeout(2500)
            await page.screenshot(path=str(shot_dir / "iso_20_fame.png"))

            fame = await page.evaluate(
                """() => ({
                  screen: document.querySelector('.screen')?.id,
                  rows: document.querySelectorAll('.fame-row').length,
                  me: !!document.querySelector('.fame-row.me'),
                  ini: document.querySelector('.fame-row.me .ini')?.textContent,
                })"""
            )
            print("FAME_CHECKS", fame)

            await browser.close()

        errors = [c for c in console if c["type"] in ("error", "pageerror")]
        warnings = [c for c in console if c["type"] == "warning"]
        # Ignore purely internal Chrome/devtools noise; flag anything else
        ext_failed = [f for f in failed if not f["url"].startswith(("devtools://", "blob:"))]
        ext_req = [u for u in requests if not (
            u.startswith("data:") or u.startswith("blob:") or u.startswith("file:")
            or u.startswith("devtools://") or u.startswith("chrome://")
        )]

        print("REQUEST_COUNT", len(requests), "EXTERNAL", ext_req[:10])
        print("FAILED", ext_failed)
        print("ERRORS", json.dumps(errors, indent=1))
        print("WARNINGS", json.dumps(warnings, indent=1)[:2000])

        ok = (
            not errors
            and not ext_failed
            and not ext_req
            and checks.get("titleHasDataUri")
            and checks.get("wibmKeys", 0) >= 40
            and "Bungee" in (checks.get("fontFamily") or "")
            and det.get("srcIsData")
            and det.get("w", 0) > 0
            and city.get("cityBgData")
            and city.get("portraitW", 0) > 0
            and "Bungee" in (city.get("titleFont") or "")
            and fame.get("screen") == "fame"
            and fame.get("me")
        )
        print("VERIFY", "PASS" if ok else "FAIL")
        return 0 if ok else 1
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--html", type=Path, default=DEFAULT_HTML)
    ap.add_argument("--shots", type=Path, default=ROOT / "screenshots-review")
    args = ap.parse_args()
    raise SystemExit(asyncio.run(main(args.html, args.shots)))
