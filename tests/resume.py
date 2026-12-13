"""Compare the two downloads with the original PDF using Playwright device profiles."""

import os
from hashlib import sha256
from pathlib import Path

from playwright.sync_api import sync_playwright

site = os.getenv("SITE", "http://localhost:4173/")
original = Path("public/Resume_Daniil.pdf")
digest = sha256(original.read_bytes()).digest()
with sync_playwright() as pw:
    for device in ["iPhone 13", "Pixel 7", "Desktop Chrome"]:
        profile = pw.devices[device].copy()
        engine = profile.pop("default_browser_type")
        path = os.getenv("CHROMIUM") if engine == "chromium" else None
        browser = getattr(pw, engine).launch(executable_path=path)
        page = browser.new_page(**profile, reduced_motion="reduce")
        page.set_default_timeout(15000)
        page.goto(site)
        page.wait_for_function("document.documentElement.dataset.theme")
        for section in ["#top", "#contacts"]:
            links = page.locator(section + " .resume-actions")
            links.locator(".resume-preview").click()
            dialog = links.locator("dialog[open]")
            dialog.locator("img").evaluate("img=>img.decode()")
            dialog.locator("button").click()
            with page.expect_download() as download:
                links.locator(":scope > a[download]").click()
            pdf = download.value
            assert pdf.suggested_filename == original.name
            assert sha256(pdf.path().read_bytes()).digest() == digest
        print(device, engine, "OK")
        browser.close()
