# Vela Nav v1.0.0

Six browser-native navigation components are available as separate archives and in one collection. The same source powers the compact live gallery and standalone demos.

| Component | GitHub Package |
| --- | --- |
| Modern Navbar | `@brajesh31-dev/modern-navbar` |
| Inset Push Menu | `@brajesh31-dev/inset-push-menu` |
| Pill Dropdown Nav | `@brajesh31-dev/pill-dropdown-nav` |
| Liquid Shader Navbar | `@brajesh31-dev/liquid-shader-navbar` |
| Compact Dropdown Nav | `@brajesh31-dev/compact-dropdown-nav` |
| Node Navigation | `@brajesh31-dev/node-navigation` |
| All six | `@brajesh31-dev/vela-nav` |

## Install

Set `@brajesh31-dev:registry=https://npm.pkg.github.com` in the project’s `.npmrc`. Authenticate for GitHub Packages using a credential that can read the package. Do not commit a token. Then run:

```sh
npm i @brajesh31-dev/modern-navbar
# or
npm i @brajesh31-dev/vela-nav
```

For an individual package import its module and exported `style.css`. With the collection use a component subpath such as `@brajesh31-dev/vela-nav/modern-navbar` and append `/style.css` for the CSS. Use the standalone HTML as a working example and adjust the placeholder links. JavaScript is intended to run in the browser after the custom-element APIs are available.

## Without a registry

Download the starter ZIP or the required tarball. Match the file to `SHA256SUMS` before extracting or installing. The starter is an ordinary static site; launch it with a local HTTP server. GitHub Pages verifies desktop behavior, keyboard focus, touch interaction and autoplay before deploying.
