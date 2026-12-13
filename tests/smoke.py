"""Run with python tests/smoke.py against npm run preview."""

import os
import re
from hashlib import sha256
from pathlib import Path

from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=os.getenv("CHROMIUM"))
    p = b.new_page(
        reduced_motion="reduce", permissions=["clipboard-read", "clipboard-write"]
    )
    p.set_default_timeout(10000)
    errors = []
    p.on("pageerror", lambda e: errors.append(str(e)))
    p.on(
        "console", lambda e: errors.append(e.text[:180]) if e.type == "error" else None
    )
    p.on("response", lambda r: errors.append(r.url) if r.status >= 400 else None)
    p.goto(os.getenv("SITE", "http://localhost:4173/"))
    p.wait_for_function("document.documentElement.dataset.theme==='dark'")
    q = p.locator
    for l in ["ru", "kk", "en"]:
        q(".language").click()
        q(".dropdown [lang=" + l + "]").click()
        p.reload()
        p.wait_for_function(
            f"document.documentElement.lang==='{l}' && document.documentElement.dataset.theme"
        )
        for w in [
            320,
            360,
            375,
            390,
            412,
            490,
            512,
            600,
            760,
            768,
            820,
            960,
            981,
            1024,
            1280,
            1440,
            1920,
        ]:
            p.set_viewport_size({"width": w, "height": 844})
            p.evaluate("document.fonts.ready")
            assert p.evaluate("document.documentElement.scrollWidth") <= w, (l, w)
            if p.evaluate(
                'document.querySelector("h1").offsetHeight/parseFloat(getComputedStyle(document.querySelector("h1")).lineHeight)>2.25'
            ):
                print("3 lines", l, w)
            if w == 390:
                q(".burger").click()
                q(".mobile-nav a").first.click()
                assert p.url.endswith("#projects")
        q(".theme").click()
        p.reload()
        p.wait_for_function(
            f"document.documentElement.lang==='{l}' && document.documentElement.dataset.theme==='light'"
        )
        q(".theme").click()
        for width in (360, 1280):
            p.set_viewport_size({"width": width, "height": 844})
            for section in ("#top", "#contacts"):
                q(section + " .resume-preview").click()
                q("dialog[open] img").evaluate("el=>el.decode()")
                assert q("dialog[open]").evaluate("el=>el.scrollWidth<=el.clientWidth")
                p.keyboard.press("Escape")
                q("dialog[open]").wait_for(state="detached")
                with p.expect_download() as download:
                    q(section + " .resume-actions > .resume-download").click()
                doc = download.value
                assert doc.suggested_filename == "Resume_Daniil.pdf"
                assert (
                    sha256(doc.path().read_bytes()).digest()
                    == sha256(Path("public/Resume_Daniil.pdf").read_bytes()).digest()
                )
            q(".project").first.locator(".more").click()
            q("dialog[open] .try-demo").click()
            q("dialog[open]").wait_for(state="detached")
            assert p.url.endswith("#demo")
            assert not q("#demo input,#demo textarea").count()
            q(".demo-service").nth(1).click()
            q(".demo-date").first.click()
            q(".demo-time").last.click()
            q(".demo-back").click()
            q(".demo-time").first.click()
            q(".demo-confirm").click()
            assert q(".demo-result").is_visible()
            assert "15000" in re.sub(r"\D", "", q(".demo-receipt").inner_text())
            assert "10:00" in q(".demo-receipt").inner_text()
            q(".demo-reset").click()
            assert not q(".demo-result").count() and q(".demo-service").count() == 3
        print(l, "done")
    q(".language").click()
    q("[lang=ru]").click()
    for width in [390, 1366]:
        p.set_viewport_size({"width": width, "height": 890})
        for i in range(3):
            q(".terminal").click()
        for i, count in [(1, 1), (2, 2), (0, 3)]:
            q(".filters button").nth(i).click()
            assert (
                q(".project").count()
                == count
                == int(q(".filter-count").nth(i).text_content())
            )
        assert set(q(".project h3").all_inner_texts()) == {
            "LOKZSO Business Bot",
            "OmniConvert Bot",
            "KIP & Electrician Simulator",
        }
        for i in range(q(".project").count()):
            q(".more").nth(i).click()
            assert q("dialog[open]").count() == 1
            if q(".screenshot").count():
                q(".screenshot").click()
                q(".lightbox img").evaluate("el=>el.decode()")
                p.keyboard.press("Escape")
                q(".lightbox").wait_for(state="detached")
            q(".dismiss").click()
            q(".project-dialog").wait_for(state="detached")
            assert q(".more").nth(i).evaluate("e=>document.activeElement===e")
        print(width, "dialogs ok")
        for i, service in enumerate(
            ["bot", "leads", "site", "app", "automation", "ai", "scripts"]
        ):
            q(".service-list a").nth(i).click()
            assert q("#calculator select").input_value() == service
            if i == 5:
                assert "договор" in q(".order-total strong").inner_text().lower()
        q("#calculator select").select_option("app")
        q(".order-levels label").last.click()
        for el in q("#calculator .order-toggle input").all():
            el.check()
        assert "75800" in re.sub("\\D", "", q(".order-total strong").inner_text())
        q("#calculator button[type=submit]").click()
        assert "75" in p.evaluate("navigator.clipboard.readText()")
        q("#calculator a").click()
        assert q("#contacts select[name=service]").input_value() == "app"
        q("#contacts button[value=copy]").click()
        assert not q("#contacts form").evaluate("f=>f.checkValidity()")
        for el, txt in zip(
            q("#contacts input:not([type=checkbox])").all(),
            ["test", "test@example.org", "budget", "deadline"],
        ):
            el.fill(txt)
        q("#contacts textarea[name=brief]").fill("brief")
        q("#contacts textarea[name=wishes]").fill("wishes")
        q("#contacts button[value=copy]").click()
        text = p.evaluate("navigator.clipboard.readText()")
        assert all(
            t in text
            for t in [
                "test@example.org",
                "budget",
                "deadline",
                "brief",
                "wishes",
                "75",
            ]
        )
        q("#contacts select[name=level]").select_option("0")
        assert q("#calculator input[type=radio]").first.is_checked()
        for el in q("summary").all():
            el.click()
            el.click()
        for el in q(".actions a,footer a").all():
            el.click()
            assert p.url.endswith(el.get_attribute("href"))
        print(width, "forms passed")
        p.reload()
        p.wait_for_function("document.documentElement.dataset.theme==='dark'")
    assert p.evaluate(
        "[...document.links].filter(el=>el.hash).every(el=>document.querySelector(el.hash))"
    )
    p.goto(os.getenv("SITE", "http://localhost:4173/") + "404.html")
    q("a").click()
    q("h1").wait_for()
    print("errors:", errors)
    assert not errors

    b.close()
