# Simply Wall St Unwall

[![ci](https://github.com/maximunited/simplywallst-unwall/actions/workflows/ci.yml/badge.svg)](https://github.com/maximunited/simplywallst-unwall/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
![Userscript](https://img.shields.io/badge/userscript-Tampermonkey%20%7C%20Violentmonkey-green)
[![Greasy Fork](https://img.shields.io/greasyfork/v/608369?label=greasy%20fork)](https://greasyfork.org/en/scripts/608369-simply-wall-st-unwall)
[![Greasy Fork installs](https://img.shields.io/greasyfork/dt/608369)](https://greasyfork.org/en/scripts/608369-simply-wall-st-unwall)

A userscript that cleans up [simplywall.st](https://simplywall.st/) stock pages when you're not logged in. It removes the blur, the sign-up overlays, the scroll lock and the full-screen "We are hiring" bear.

## Install

1. Install a userscript manager: [Tampermonkey](https://www.tampermonkey.net/) or [Violentmonkey](https://violentmonkey.github.io/).
2. **Chrome / Edge (Manifest V3):** open `chrome://extensions`, open the manager's **Details**, and turn on **Allow user scripts**. Userscripts don't run without it.
3. Install from **[Greasy Fork](https://greasyfork.org/en/scripts/608369-simply-wall-st-unwall)**, or straight from GitHub: **[simplywallst-unwall.user.js](https://raw.githubusercontent.com/maximunited/simplywallst-unwall/main/simplywallst-unwall.user.js)**. Either way, the manager opens an install page.
4. Reload any `simplywall.st/stocks/...` page.

Installs from GitHub update from this repository through `@updateURL`. Installs from Greasy Fork update from Greasy Fork, which syncs from `main`.

## What it does

| Problem | Fix |
| ------- | --- |
| Blurred sections | Clears CSS `filter` / `backdrop-filter` on page content (SVG charts are untouched) |
| Sign-up modal | Hides `div[data-cy-id^="modal-ModalPortal-"]` plus any high z-index fixed layer that mentions sign up, unlock, free account, etc. |
| Page won't scroll | Restores `overflow` on `html` / `body`, including inline locks set later by JS |
| "We are hiring" bear | Hides careers/hiring links and images, and the fixed container around them |
| Content loaded while scrolling | A `MutationObserver` plus a 1.5 s sweep cleans new sections as they load |

Elements are hidden with a CSS class instead of being deleted, so the React tree stays intact. The site's top nav bar is never hidden.

## Limitations

- **The script can't reveal data that was never sent.** If Simply Wall St sends placeholder numbers to logged-out visitors, unblurring shows the placeholders. A free account shows real data for a limited number of companies.
- The site's markup changes over time. If something comes back, [open an issue](https://github.com/maximunited/simplywallst-unwall/issues/new/choose) with the element's outer HTML.
- uBlock Origin Lite (MV3) can only hide elements. It can't remove a blur filter or undo a scroll lock, which is why this is a userscript. Its element picker still works well alongside the script for one-off leftovers.

## Development

```bash
npm install
npm run ci   # eslint + metadata check + jsdom tests
```

When you change the script, bump `@version` in `simplywallst-unwall.user.js` **and** `version` in `package.json`. `npm run check:meta` fails if they differ, and userscript managers only update when the version goes up.

See [CONTRIBUTING.md](CONTRIBUTING.md) and [CHANGELOG.md](CHANGELOG.md).

## Credits

The `modal-ModalPortal-` selector and the `#root` unblur come from [Sorry, simplywall.st](https://greasyfork.org/en/scripts/394960-sorry-simplywall-st) by Anton (2020).

## Disclaimer

This is for personal use, to make pages readable in your own browser. It doesn't fetch, store or redistribute any Simply Wall St data. Using it may conflict with the site's terms of service, so that's your call. Not affiliated with Simply Wall St.

## License

[MIT](LICENSE)
