# 🎂 Isla's Birthday Storybook

A picture-book adventure game made as a birthday present. It is one self-contained
file — **`index.html`** — with no downloads, no accounts and no internet needed.

## Giving the gift

- **Computer:** double-click `index.html` (Chrome, Edge, Firefox or Safari).
- **Tablet (as an app):** host this folder (GitHub Pages works well — see below) and open the link once
  while online. Then add it to the home screen:
  - **iPad:** Safari → Share → *Add to Home Screen*.
  - **Android:** Chrome → ⋮ menu → *Add to Home screen* / *Install app*.

  It gets the pink **Isla** icon, opens full-screen with no browser bars, and after that first
  visit it works with no internet.
- Turn the sound on. The story is **read aloud** on every page, so no reading is needed.

Progress saves automatically on that device. The 🏠 menu also has three bookmarks.
On an iPad the home-screen app keeps its own saves, separate from Safari — so add it to the
home screen first and let her start her story from the icon.

## What happens

1. A spinning 3-D present → tap it → the lid flies off towards you → **Happy Birthday Isla!** and a cake.
   The balloons are 3-D too: they turn as they drift, bump each other, and pop when tapped.
2. Tap the candles: the cake explodes into 3-D confetti and streamers that fly out of the screen
   (a few pieces even stick to the glass and slide down), and the birthday wish flies away
   into the storybook. (Tap the cake as often as you like.)
3. **Dress-up studio:** pick one of 8 heroes, then restyle hair, colours, outfits, hats,
   wings/capes/wands and face extras. 🎲 makes a surprise outfit.
4. Chase the wish through **20 pages** in any order. Choices are big picture buttons.
   Friends she makes travel with her, and what she carries changes the story and the ending.

If she sits still for a few seconds a little hand points at something to tap, and tapping a
friend makes them whisper a hint.

## Personalising

Open `src/a-core.js` — the first two lines are the name and the number of candles:

```js
const NAME = 'Isla';
const AGE  = 5;
```

Then rebuild the single file:

```bash
python3 build.py
```

## Project layout

| File | What it is |
| --- | --- |
| `index.html` | The finished gift (built — don't edit by hand) |
| `src/a-core.js` | Name/age, friends, treasures, badges, endings, saves, sound, storyteller voice |
| `src/b-art.js`, `src/b2-hero.js` | All artwork (drawn by code) and the dress-up wardrobe |
| `src/c-fx.js` | 3-D confetti and streamers, liquid, jelly and gravity simulations, ray-tracing shaders |
| `src/c2-3d.js` | Small 3-D engine: the spinning gift box, and balloons that rotate, bump and pop |
| `src/d-engine.js`, `src/d2-ui.js` | Game engine, birthday intro, dress-up studio, menu, sticker book |
| `src/e…h-scenes-*.js` | The story pages |
| `build.py` | Bundles `src/` into `index.html` |
| `icons/`, `manifest.webmanifest` | The Isla home-screen icon and app details |
| `sw.js` | Saves a copy on the tablet so the app opens offline |
| `tools/icon.html`, `tools/make-icons.sh` | Re-draws the icon in every size |

Grown-up shortcut for checking a page: add `#page=cavern` (or any page id) to the address;
add `&all` to arrive with every friend.

## Hosting on GitHub Pages

Push this folder to a GitHub repository, then *Settings → Pages → Deploy from branch → main / root*.
The gift will be at `https://<your-name>.github.io/<repo>/`.

---

## 🤫 Spoilers for grown-ups

<details>
<summary>The 20 pages</summary>

Birthday Room · **Woods:** Gumdrop Path, Cookie Cottage, Lantern Hollow, Honey River, Fairy Ring ·
**Ice:** Snowflake Bridge, Ice Palace, Mirror Pond, Aurora Peak, Crystal Cavern ·
**Space:** Moon Meadow, Planet Fluffernova, Gravity Garden, Comet Ride, Gulp the Black Hole ·
Rainbow Crossroads · Mermaid Lagoon · Nest of Stars · The Birthday Party — plus one secret page.
</details>

<details>
<summary>Friends</summary>

| Friend | Where | How |
| --- | --- | --- |
| Crumb the gingerbread cub | Cookie Cottage | Tap him 3 times |
| Glimmer the firefly | Lantern Hollow | Shine the light on him, then tap (he opens the Crystal tunnel) |
| Pip the fairy | Fairy Ring | Copy her 3-mushroom tune |
| Waddles the penguin | Snowflake Bridge | Catch him sliding |
| Twinkle the narwhal | Mirror Pond | Tap 3 times when he pops up (he lets you dive to the lagoon) |
| Flurry the snow dragon | Aurora Peak | Tap 3 times when he peeks — or arrive carrying honey (he lets you fly to the rainbow) |
| Nebby the cosmic fluffy | Planet Fluffernova | Pet all five fluffies |
| Sprinkles the caticorn | Secret page | Boop 3 times |
</details>

<details>
<summary>The three great treasures (order of travel matters)</summary>

- **Golden Acorn** — tap the bears big → middle → little, *or* arrive at the cottage carrying stardust.
- **Ice Heart** — tap the big glass ball in the Crystal Cavern 3 times.
- **Star Seed** — bring a snowflake to Planet Fluffernova, *or* make 3 stars orbit in the Gravity Garden.
</details>

<details>
<summary>Secrets and combos</summary>

- Butterflies pink → yellow → blue (Gumdrop Path) = Rainbow Butterfly.
- Crystal balls pink → yellow → green → blue → purple = a golden door to the **secret page**.
- Seahorses little → middle → big = the treasure chest opens.
- Feed Gulp 5 snacks = a wormhole shortcut to the Nest of Stars (and a lost sock).
- Squeeze 4 clouds at the Crossroads = a rainbow.
- The star stairs at the Crossroads only appear once she has at least one friend.
- The runaway wish visits every page — tickle it on 8 different pages for a badge.
- Very rarely (about 1 page in 20) a **Golden Wishing Star** drifts across. Catch it!
</details>

<details>
<summary>The eight endings</summary>

Chosen at the Nest of Stars:

| Ending | Needs |
| --- | --- |
| The Cozy Birthday | No friends (only reachable through Gulp's wormhole) |
| Party with Friends | 1–4 friends |
| The Biggest Party Ever | 5 or more friends |
| Gingerbread Feast / Snowflake Ball / Starlight Parade | Crumb / the Snow Tiara / Nebby — offered for whichever of those worlds she visited **first** |
| Queen of the Rainbow | All three great treasures |
| The Caticorn Wish | Sprinkles |
</details>
