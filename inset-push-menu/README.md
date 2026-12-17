# Inset Push Menu

A dependency-free, right-hand navigation panel with large editorial links. Open it to reveal the plum panel and push back the blue-gray page. Escape or a click on the page closes the panel and returns focus to the toggle. Reduced motion removes transitions and disables the showcase loop.

## Use
Import the module and stylesheet, then adapt the light-DOM markup in `full.html`. Retain a unique nav ID paired with the toggle’s `aria-controls`. Replace the example page and links with real content and destinations. Leave `autoplay` off in production. Use `open` to select the initial state.

## Verify
Serve the repository at port 8765 and run `python inset-push-menu/test/browser.py` with Playwright and Chromium installed.
