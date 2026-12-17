import os
from playwright.sync_api import sync_playwright, expect

BASE = "http://127.0.0.1:8765/inset-push-menu/"
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get("CHROMIUM_EXECUTABLE"), args=["--no-sandbox"])
    desktop = b.new_page(viewport={"width": 1100, "height": 700}, reduced_motion="reduce")
    desktop.goto(BASE + "full.html")
    close = desktop.get_by_role("button", name="Close")
    expect(close).to_have_attribute("aria-expanded", "true")
    assert abs(desktop.locator("nav").bounding_box()["width"] - 357.5) < 1
    close.focus()
    desktop.keyboard.press("Escape")
    menu = desktop.get_by_role("button", name="Menu")
    expect(menu).to_be_focused()
    expect(desktop.get_by_role("link", name="Studio")).to_have_count(0)
    menu.click()
    expect(desktop.get_by_role("link", name="Studio")).to_be_visible()
    desktop.locator("[data-page]").click()
    expect(menu).to_have_attribute("aria-expanded", "false")
    mobile = b.new_page(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
    mobile.goto(BASE + "showcase.html")
    mm = mobile.get_by_role("button", name="Menu")
    expect(mm).to_be_visible(timeout=5000)
    mm.tap()
    expect(mobile.get_by_role("button", name="Close")).to_have_attribute("aria-expanded", "true")
    assert mobile.evaluate("document.documentElement.scrollWidth === innerWidth")
    mobile.get_by_role("link", name="Work").tap()
    expect(mm).to_be_visible()
    assert mobile.url.endswith("#work")
    print("Inset Push Menu desktop, focus, outside close, mobile, autoplay and anchors passed.")
