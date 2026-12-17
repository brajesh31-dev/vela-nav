import os
from playwright.sync_api import sync_playwright, expect

BASE="http://127.0.0.1:8765/node-navigation/"
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.environ.get("CHROMIUM_EXECUTABLE"),args=["--no-sandbox"])
    page=b.new_page(viewport={"width":1100,"height":700},reduced_motion="reduce")
    page.goto(BASE+"full.html")
    assert page.get_by_role("navigation").bounding_box()["width"]==847
    canvas=page.locator("canvas")
    assert canvas.evaluate("(c)=>c.width>200&&c.height>20")
    before=canvas.evaluate("(c)=>c.toDataURL()")
    services=page.get_by_role("link",name="Services")
    services.hover()
    expect(services).to_have_attribute("data-active","")
    assert canvas.evaluate("(c)=>c.toDataURL()")!=before
    pricing=page.get_by_role("link",name="Pricing")
    pricing.focus()
    expect(pricing).to_have_attribute("data-active","")
    expect(services).not_to_have_attribute("data-active","")
    a=b.new_page()
    a.goto(BASE+"showcase.html")
    expect(a.get_by_role("link",name="About")).to_have_attribute("data-active","",timeout=4500)
    m=b.new_page(viewport={"width":390,"height":844},is_mobile=True,has_touch=True,reduced_motion="reduce")
    m.goto(BASE+"showcase.html")
    button=m.get_by_role("button",name="Menu")
    expect(m.get_by_role("link",name="About")).to_have_count(0)
    button.tap()
    expect(m.get_by_role("link",name="About")).to_be_visible()
    m.keyboard.press("Escape")
    expect(button).to_be_focused()
    expect(button).to_have_attribute("aria-expanded","false")
    print("Node Navigation geometry, canvas output, hover, keyboard, autoplay and mobile verified.")
