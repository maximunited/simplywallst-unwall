# Contributing

Thanks for helping keep simplywallst-unwall working.

## Setup

```bash
git clone https://github.com/maximunited/simplywallst-unwall.git
cd simplywallst-unwall
npm install
```

## Development

1. Edit `simplywallst-unwall.user.js`.
2. To test it live, paste the file into a new Tampermonkey script, or point Tampermonkey at your local file (enable **Allow access to file URLs** for the extension).
3. Run `npm run ci`.

Keep the script dependency-free and readable. Greasy Fork rejects minified or obfuscated code.

## Pull Requests

1. Branch from `main`.
2. Keep changes focused.
3. Add or update a test in `test/` when the behavior changes.
4. Bump `@version` in the userscript and `version` in `package.json`, and add a `CHANGELOG.md` entry.
5. Use [conventional commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `docs:`, `chore:`, `test:`).

## Reporting Bugs

Use the bug report template. The outer HTML of the element that's back is the most useful thing you can include.
