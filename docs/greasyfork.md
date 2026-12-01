Makes [Simply Wall St](https://simplywall.st/) stock pages readable when you're not logged in.

## What it does

- **Unblurs** the blurred sections: valuation, analyst narratives, financial health and the rest. SVG charts are left as they are.
- **Hides the sign-up modal** and any other "create a free account / unlock" overlays.
- **Brings scrolling back** when the page locks it, so sections further down load as you scroll.
- **Hides the full-screen "We are hiring!" bear** banner.
- **Keeps working as you scroll:** sections that load later are cleaned up too.

Overlays are hidden with CSS, not deleted, so the page itself keeps working. The site's top navigation bar is always left alone.

## Install notes

- **Chrome / Edge:** open `chrome://extensions`, open **Details** for Tampermonkey or Violentmonkey, and turn on **Allow user scripts**. Manifest V3 browsers won't run any userscript without it.
- Tested with Tampermonkey on Chrome.
- The script only uses `GM_addStyle`. It makes no network requests and stores nothing.

## Limitations

The script can't show data the site never sends. If Simply Wall St sends placeholder numbers to logged-out visitors, unblurring shows the placeholders. A free account shows real data for a limited number of companies.

## Something came back?

The site changes its layout from time to time. Please [open an issue on GitHub](https://github.com/maximunited/simplywallst-unwall/issues/new/choose) with the page URL and the element's outer HTML. To get it, right-click the overlay, choose Inspect, then right-click the element and choose Copy → Copy outerHTML.

Source, tests and changelog: [github.com/maximunited/simplywallst-unwall](https://github.com/maximunited/simplywallst-unwall)

Based on [Sorry, simplywall.st](https://greasyfork.org/en/scripts/394960-sorry-simplywall-st) by Anton. Not affiliated with Simply Wall St.
