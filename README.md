# Pack Ritual

A fan-made booster pack opener for the first four Magic: The Gathering printings: Limited Edition Alpha, Limited Edition Beta, Unlimited Edition and Revised Edition.

- Pick a pack from the shelf, swipe across the top to tear it open (or tap "Tap to open").
- Flick through the 15 cards one at a time. The rare comes last, face down, and flips with a flourish.
- See the whole pack at once, with "New" on cards you didn't have yet. Tap any card to zoom.
- The binder shows every card in each set as nine-pocket pages (or one grid), with copy counts, completion by rarity, search, and filters for collected, missing, duplicates, rarity and colour.
- Export and import the collection as a JSON file, or reset it.

Each pack holds 11 commons (basic lands come from the common slot), 3 uncommons and 1 rare, the way these sets were sold. Cards are picked evenly within each rarity, which is close to, but not exactly, the old print-sheet odds.

## How it works

A static site: `index.html`, `styles.css`, `js/core.js` (pack and collection logic) and `js/app.js` (the interface). No build step.

Card lists and images come live from the [Scryfall API](https://scryfall.com/docs/api). Each set's list is cached in the browser for 30 days. The collection is saved in the browser's localStorage, so it stays on the device and browser where it was opened.

## Publishing on GitHub Pages

1. Push these files to the root of the repository's `main` branch.
2. In the repository, open Settings, then Pages.
3. Under "Build and deployment", pick "Deploy from a branch", choose `main` and `/ (root)`, and save.
4. After a minute the site is at `https://<user>.github.io/<repository>/`.

On a free GitHub plan, Pages needs the repository to be public.

## Credits

Card images and data: Scryfall. The pack wrappers, card back, logo and app are original designs for this project. Magic: The Gathering, its card names and art are property of Wizards of the Coast. This is unofficial fan content, not approved or endorsed by Wizards of the Coast.
