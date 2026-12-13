"""Check enquiry exports without launching an email client or contacting Telegram.

Run python tests/request.py while npm run preview is serving a production build.
Set SITE to override the URL and CHROMIUM to use an installed Chromium binary.
"""

import os
from urllib.parse import parse_qs, urlsplit

from playwright.sync_api import sync_playwright

SITE = os.getenv("SITE", "http://localhost:4173/")
FIELDS = {
    "name": "Әлия & Даниил + O'Neil",
    "reply": "customer+test@example.org / +7 000 000 00 00",
    "brief": "Бот «Съёмка»? Серия #5 & 20%\nБаға: ₸ + 3 💡",
    "budget": "80 000",
    "deadline": "30/12/2030",
    "wishes": "A=B#test & %0A\nҚазақша 💬",
}
MOCK = """
window.drafts = []
window.clip = null
window.deny = false
Object.defineProperty(navigator, 'clipboard', { value: {
  async writeText(text) {
    if (window.deny) throw new DOMException('Permission denied', 'NotAllowedError')
    window.clip = text
  }
}})
document.addEventListener('click', event => {
  const link = event.target.closest('a')
  if (link && (link.protocol === 'mailto:' || link.hostname === 't.me')) {
    event.preventDefault()
    window.drafts.push(link.href)
  }
}, true)
"""


def check_exports(page, lang, width):
    page.set_viewport_size({"width": width, "height": 844})
    page.goto(SITE)
    page.wait_for_function("document.documentElement.dataset.theme")
    page.locator(".language").click()
    page.locator(f".dropdown [lang={lang}]").click()
    page.wait_for_function(f"document.documentElement.lang === '{lang}'")
    form = page.locator("#contacts form")
    field = lambda name: form.locator(f'[name="{name}"]')
    submit = lambda name: form.locator(f'button[value="{name}"]').click()
    field("name").fill("   ")
    for action in ("telegram", "email", "copy", "download"):
        submit(action)
        assert not form.evaluate("f => f.checkValidity()")
    assert page.evaluate("drafts.length === 0 && clip === null")

    # Configure the quote in the contact form and verify two-way synchronization.
    field("service").select_option("app")
    field("level").select_option("2")
    form.locator("summary").click()
    for choice in form.locator("input[type=checkbox]").all():
        choice.check()
    assert page.locator("#calculator select").input_value() == "app"
    assert page.locator("#calculator input[type=checkbox]:checked").count() == 5
    assert page.evaluate("document.documentElement.scrollWidth") <= width
    for name, value in FIELDS.items():
        field(name).fill(value)
    submit("copy")
    text = page.evaluate("clip")
    assert all(value in text for value in FIELDS.values())
    for name in ("service", "level"):
        assert field(name).locator("option:checked").inner_text() in text
    for label in form.locator(".order-toggle span:first-of-type").all_text_contents():
        assert label in text
    cost = form.locator(".order-attached strong").text_content()
    assert cost in text and "₸" in cost
    assert "".join(c for c in cost if c.isdigit()) == "75800"
    assert page.locator("#calculator .order-total strong").text_content() == cost

    with page.expect_download() as export:
        submit("download")
    assert export.value.suggested_filename == "lokzso-request.txt"
    assert export.value.path().read_bytes().decode("utf-8") == text

    submit("telegram")
    submit("email")
    telegram, email = map(urlsplit, page.evaluate("drafts"))
    chat = form.locator(".order-chat").get_attribute("href")
    recipient = form.locator('.order-fallback a[href^="mailto:"]').get_attribute("href")
    assert telegram.scheme == "https" and telegram.netloc == "t.me"
    assert telegram._replace(query="").geturl() == chat
    assert email.scheme == "mailto" and email._replace(query="").geturl() == recipient
    assert parse_qs(telegram.query, strict_parsing=True) == {"text": [text]}
    assert parse_qs(email.query, strict_parsing=True) == {
        "subject": [text.splitlines()[0]],
        "body": [text.replace("\n", "\r\n")],
    }

    # No silent truncation for Telegram. Verify full manual selection on clipboard denial.
    field("brief").fill("Қ" * 4000)
    field("wishes").fill("A" * 1000)
    submit("telegram")
    assert page.evaluate("drafts.length") == 2
    assert form.locator(".order-chat").is_visible()
    page.evaluate("window.deny = true")
    submit("copy")
    manual = form.locator("textarea[readonly]")
    assert "Қ" * 4000 in manual.input_value() and "A" * 1000 in manual.input_value()
    assert manual.evaluate(
        "el => el.selectionStart === 0 && el.selectionEnd === el.value.length"
    )
    assert page.evaluate("document.documentElement.scrollWidth") <= width
    field("brief").fill("New task")
    assert not manual.count() and not form.locator(".order-fallback").count()
    print(lang, width, "enquiry exports OK")


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM"))
    context = browser.new_context(reduced_motion="reduce")
    context.add_init_script(MOCK)
    # Reject outbound HTTP requests even if an app change bypasses the mock.
    context.route(
        "**/*",
        lambda route: (
            route.continue_()
            if urlsplit(route.request.url).netloc == urlsplit(SITE).netloc
            else route.abort()
        ),
    )
    page = context.new_page()
    page.set_default_timeout(5000)
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    for lang, width in [("ru", 1366), ("kk", 320), ("en", 390)]:
        check_exports(page, lang, width)
    assert not errors, errors
    browser.close()
