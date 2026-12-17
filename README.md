# Vela Nav

Vela Nav is a collection of original, browser-native navigation components. Demos run directly in the light gallery and are also available as full-page examples.

| Component | Behavior |
|---|---|
| [Modern Navbar](modern-navbar/) | Black capsule navigation with rolling desktop labels and an accessible mobile menu. |

| [Inset Push Menu](inset-push-menu/) | Editorial side panel with a page reveal and native links. |
| [Pill Dropdown Nav](pill-dropdown-nav/) | Floating product navigation with sliding highlights and mobile accordions. |
| [Liquid Shader Navbar](liquid-shader-navbar/) | Frosted rail with a reactive indigo field and edge light. |
| [Compact Dropdown Nav](compact-dropdown-nav/) | Glass bar with distinct product and download menus over original mountain art. |
| [Node Navigation](node-navigation/) | Black pill with a live node web and an orange hover underline. |

## Preview locally
Run `python -m http.server 8765` at the repository root and open `http://localhost:8765`.

## Use the component
See the component's README and full-page example for its import and markup. The live showcase uses the same component code as the standalone example; autoplay is a showcase-only option.

## Verification
The GitHub Pages workflow runs the desktop and mobile Chromium checks before deploying. Local checks require `pip install -r requirements-browser.txt` and `python -m playwright install chromium` with the server already running on port 8765.

Original code is MIT-licensed. Vela Rooms is an example studio wordmark, and the doorway image is original generated artwork.

## Install and release

See the [release guide](docs/COLLECTION-RELEASE.md) for individual and collection packages, direct archive downloads and checksums. Read the [accessibility notes](docs/ACCESSIBILITY.md) before integrating a menu into a live site.
