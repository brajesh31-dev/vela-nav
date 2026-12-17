# Contributing

Serve the root with `python -m http.server 8765`, then use the standalone demo for the component you are editing. Install the browser test dependencies from `requirements-browser.txt` and run the component's `test/browser.py`.

Preserve real links and focus order. Temporary states should end on Escape or blur where appropriate, and demos should support keyboard and touch without relying on a hover event. Review the reference composition before changing artwork or a color palette; generated assets should be original and checked in alongside the owning component.

Keep work focused and preserve release tags. Report unchanged tests as such and never include authentication credentials or private demo content.
