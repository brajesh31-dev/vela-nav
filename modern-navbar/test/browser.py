import os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_EXECUTABLE'),args=['--no-sandbox'])
 d=b.new_page(viewport={'width':1186,'height':700})
 d.goto('http://127.0.0.1:8765/modern-navbar/showcase.html')
 d.wait_for_selector('a[data-demo-active]')
 assert d.locator('nav').bounding_box()['width']==1110
 assert d.locator('img').evaluate('(i)=>i.complete && i.naturalWidth>0')
 d.get_by_role('link',name='About').hover()
 assert d.locator('[data-demo-active]').count()==0
 d.wait_for_function("getComputedStyle(document.querySelector('[data-stack]')).transform !== 'none'")
 d.add_style_tag(content='*{animation:none!important;transition:none!important}')
 assert d.get_by_role('link',name='About').count()==1
 m=b.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,reduced_motion='reduce')
 m.goto('http://127.0.0.1:8765/modern-navbar/full.html')
 assert not m.get_by_role('link',name='Blog').is_visible()
 button=m.get_by_role('button',name='Menu'); button.click()
 assert button.get_attribute('aria-expanded')=='true'
 m.keyboard.press('Escape')
 assert button.get_attribute('aria-expanded')=='false' and button.evaluate('(b)=>b===document.activeElement')
 button.click()
 m.get_by_role('link',name='Blog').click()
 assert m.url.endswith('#blog') and button.get_attribute('aria-expanded')=='false'
 assert m.evaluate('document.documentElement.scrollWidth===innerWidth')
 print('Verified desktop geometry, asset decode, viewport autoplay, hover, unique accessible text, mobile toggle, Escape and anchor navigation.')
