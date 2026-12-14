"""Verify the production WebGL2 control and its accessible CSS fallback."""

import os

from playwright.sync_api import sync_playwright


def verify(chromium, mode, width, reduced=False):
    webgl = mode == "webgl"
    args = ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"] if webgl else ["--disable-webgl"]
    browser = chromium.launch(executable_path=os.getenv("CHROMIUM"), args=args)
    try:
        page = browser.new_page(viewport={"width": width, "height": 900},
                                reduced_motion="reduce" if reduced else "no-preference")
        errors = []
        requests = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
        page.on("request", lambda request: requests.append(request.url))
        page.goto(os.getenv("SITE", "http://localhost:4173/"))
        control = page.locator('.actions a[href="#contacts"]')
        if webgl:
            page.locator("[data-glass-ready]").wait_for()
            assert page.locator("[data-glass-host]").count() == 1
        elif width >= 800 and not reduced:
            page.locator("[data-glass-host]").wait_for()
            assert not page.locator("[data-glass-ready]").count()
        else:
            page.wait_for_timeout(750)
            assert not any("/glass-button-" in url for url in requests)
        page.locator(".theme").click()
        control.focus()
        page.keyboard.press("Enter")
        assert page.url.endswith("#contacts")
        assert not errors, errors
        print(mode, "OK")
    finally:
        browser.close()


with sync_playwright() as playwright:
    verify(playwright.chromium, "webgl", 1366)
    verify(playwright.chromium, "no-webgl", 1366)
    verify(playwright.chromium, "mobile", 390)
    verify(playwright.chromium, "reduced-motion", 1366, reduced=True)
