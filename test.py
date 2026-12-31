from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch()
    page = browser.new_page(viewport={"width": 780, "height": 870})
    page.goto(Path("index.html").resolve().as_uri())
    fields = page.locator("input")
    assert page.is_disabled("#save")
    for i, value in enumerate([32, 4, 16, 3, 30, 6, 14, 2]):
        fields.nth(i).fill(str(value))
    assert page.inner_text("#score") == "88,25 net"
    page.click("#save")
    for value in ["40","-1","1.5"]:
        fields.first.fill(value)
        assert page.is_disabled("#save")
    page.set_viewport_size({"width": 360, "height": 800})
    assert page.evaluate("document.body.scrollWidth <= innerWidth")
    page.reload()
    assert "88,25" in page.inner_text("#past")
    browser.close()
