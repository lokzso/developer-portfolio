"""Run with python tests/smoke.py against npm run preview."""
from playwright.sync_api import sync_playwright
import re, os
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    p = b.new_page(reduced_motion='reduce', permissions=['clipboard-read', 'clipboard-write'])
    p.set_default_timeout(3000)
    errors = []
    p.on('pageerror', lambda e: errors.append(str(e)))
    p.on('console', lambda e: errors.append(e.text[:180]) if e.type == 'error' else None)
    p.on('response', lambda r: errors.append(r.url) if r.status >= 400 else None)
    p.goto(os.getenv('SITE', 'http://localhost:4173/'))
    p.wait_for_function("document.documentElement.dataset.theme==='dark'")
    q = p.locator
    for l in ['ru', 'kk', 'en']:
        q('.language').click()
        q('.dropdown [lang=' + l + ']').click()
        p.reload()
        p.wait_for_function(f"document.documentElement.lang==='{l}' && document.documentElement.dataset.theme")
        for w in [320, 360, 375, 390, 412, 490, 512, 600, 760, 768, 820, 960, 981, 1024, 1280, 1440, 1920]:
            p.set_viewport_size({'width': w, 'height': 844})
            p.evaluate('document.fonts.ready')
            assert p.evaluate('document.documentElement.scrollWidth') <= w, (l, w)
            if p.evaluate('document.querySelector("h1").offsetHeight/parseFloat(getComputedStyle(document.querySelector("h1")).lineHeight)>2.25'):
                print('3 lines', l, w)
            if w == 390:
                q('.burger').click()
                q('.mobile-nav a').first.click()
                assert p.url.endswith('#projects')
        q('.theme').click()
        p.reload()
        p.wait_for_function(f"document.documentElement.lang==='{l}' && document.documentElement.dataset.theme==='light'")
        q('.theme').click()
        print(l, 'done')
    q('.language').click()
    q('[lang=ru]').click()
    for width in [390, 1366]:
        p.set_viewport_size({'width': width, 'height': 890})
        for i in range(3):
            q('.terminal').click()
        for i, count in [(1, 1), (2, 2), (0, 3)]:
            q('.filters button').nth(i).click()
            assert q('.project').count() == count
        for i in range(3):
            q('.more').nth(i).click()
            assert q('dialog[open]').count() == 1
            if i != 1:
                q('.screenshot').click()
                assert q('.lightbox img').evaluate('el=>el.naturalWidth') > 0
                p.keyboard.press('Escape')
                q('.lightbox').wait_for(state='detached')
            q('.dismiss').click()
            q('dialog').wait_for(state='detached')
            assert q('.more').nth(i).evaluate('e=>document.activeElement===e')
        print(width, 'dialogs ok')
        for i, service in enumerate(['bot', 'leads', 'site', 'app', 'automation', 'ai', 'scripts']):
            q('.service-list a').nth(i).click()
            assert q('#calculator select').input_value() == service
            if i == 5:
                assert 'договор' in q('.order-total strong').inner_text().lower()
        q('#calculator select').select_option('app')
        q('.order-levels label').last.click()
        for el in q('.order-toggle input').all():
            el.check()
        assert '75800' in re.sub('\\D', '', q('.order-total strong').inner_text())
        q('#calculator button[type=submit]').click()
        assert '75' in p.evaluate('navigator.clipboard.readText()')
        q('#calculator a').click()
        assert q('#contacts select').input_value() == 'app'
        q('#contacts button[type=submit]').click()
        assert not q('#contacts form').evaluate('f=>f.checkValidity()')
        for el, txt in zip(q('#contacts input').all(), ['test', 'test@example.org', 'budget', 'deadline']):
            el.fill(txt)
        q('#contacts textarea').fill('brief')
        q('#contacts button[type=submit]').click()
        text = p.evaluate('navigator.clipboard.readText()')
        assert all((t in text for t in ['test@example.org', 'budget', 'deadline', 'brief', '75']))
        q('.order-attached button').click()
        for el in q('summary').all():
            el.click()
            el.click()
        for el in q('.actions a,footer a').all():
            el.click()
            assert p.url.endswith(el.get_attribute('href'))
        print(width, 'forms passed')
        p.reload()
        p.wait_for_function("document.documentElement.dataset.theme==='dark'")
    print(p.evaluate('Array.from(new Set([...document.links].map(el=>el.href).filter(url=>!url.includes("#"))))'))
    assert p.evaluate('[...document.links].filter(el=>el.hash).every(el=>document.querySelector(el.hash))')
    p.goto(os.getenv('SITE', 'http://localhost:4173/') + '404.html')
    q('a').click()
    q('h1').wait_for()
    print('errors:', errors)
    assert not errors
