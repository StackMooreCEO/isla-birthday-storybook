# 🎂 Isla's Birthday Storybook

A picture-book adventure game made as a birthday present. No accounts, and after the
first visit no internet either.

**Play it:** https://stackmooreceo.github.io/isla-birthday-storybook/

## Giving the gift

- **Tablet (as an app):** open the link once while online, then add it to the home screen:
  - **iPad:** Safari → Share → *Add to Home Screen*.
  - **Android:** Chrome → ⋮ menu → *Add to Home screen* / *Install app*.

  It gets the pink **Isla** icon, opens full-screen with no browser bars, and keeps working offline.
  On an iPad the home-screen app keeps its own saves, separate from Safari — so add it to the
  home screen first and let her start from the icon.
- **Computer:** open the link, or double-click `index.html`. (Opened as a plain file, the recorded
  voices can't load, so the computer's own voice is used instead.)

Turn the sound on. Every page is **read aloud by a recorded storyteller**, so no reading is needed.

## What happens

1. A spinning 3-D present → tap it → the lid flies off towards you → **Happy Birthday Isla!**
2. A turning 3-D cake. Tap it (or blow out the candles): it explodes into confetti and streamers that
   fly out of the screen, and the birthday wish escapes into the storybook.
3. A screen offers **Continue** or **New Game**. Continue is greyed out until there is a saved story;
   with several saves it asks "Who is playing?" and she taps her own hero's picture.
   Once a story is saved, **New Game has to be pressed and held** until it fills up — a tap does nothing —
   so nobody starts over by accident.
4. New Game shows the **six story slots** as big cards. Each saved one shows its hero and two progress bars
   (🏅 badges and 💎 treasures found). She taps an **empty** slot for her new story. If every slot is full,
   one has to be deleted first (see below).
5. Then **character design**: pick one of 8 heroes, then restyle hair, colours, outfits, hats,
   wings/capes/wands and face extras. 🎲 makes a surprise outfit. The story is only created when she
   presses ✅; closing with ✕ goes back without using a slot.
6. Chase the wish through **20 pages** in any order. Choices are big picture buttons.
   Friends she makes travel with her, and what she carries changes the story and which birthday party she gets.
7. **The story never ends.** After a birthday party the wish zooms off again and she carries on exploring
   with the same hero, friends and treasures — there are eight different parties and plenty of secrets to find.

### Two children, one tablet

Each of the six stories belongs to its hero: it has its **own friends, sticker book, badges and treasures**.
A sister holds **New Game**, designs her own hero, and from then on picks her own picture under Continue.
A new story always goes into an empty slot that she picks, so it can never replace someone else's.

**Deleting a story** (🗑️ on a slot) asks twice, out loud, with a huge **No!** and a small "yes" that has to be **held down** until it fills up:

1. "Are you sure you want to delete your sister's game?" — small button: *yes, I want to get in trouble*
2. "I want to delete my sister's game and go to my room in time out and be grounded." — small button: *yes*

Only two held yeses in a row delete it; a tap on yes does nothing. The yes sits in a different corner each time.

Things to do on the pages:

- **Pick things up.** Blocks, balls, snowballs, moon rocks, gems, starfish… carry them, throw them,
  drop them on characters. Moon rocks fall in slow motion; sea toys sink gently; apples float in honey.
- **Friends help.** Tap a friend and they whisper a hint — each in their own voice.
- **Hiding monsters.** A few places have eyes peeping out. Tap for a big friendly "BOO!" that
  turns into giggles. Some monsters are shy: they peep out and duck back down until she brings
  them something or changes the page.
- **Bigger puzzles.** Each world has one that takes several steps, and two of them need the help of a
  friend from another world. Whatever she builds, lights or grows **stays that way** in her story.
- **Action.** Smash asteroids on the comet ride, launch the rocket on the moon, pop balloons, feed a black hole.
- If she sits still for a few seconds, a glowing ring shows something to tap.

## The buttons

| Button | What it opens |
| --- | --- |
| 🏠 | **Stories.** Six story slots. Each saves by itself and remembers its own hero — the hero's picture is how you tell them apart. ▶ returns to one, ✏️ gives it a name. **Press and hold** ➕ on an empty slot to start a new story there; 🗑️ deletes one after asking twice. Also the cake and sound switches. |
| 📖 | **Sticker book** of the story being played: friends, badges and birthday parties found. |
| 💎 | **Treasures** of the story being played: the 20 collectibles, in five rarities. |
| 👗 | **Dress up:** change the hero's look at any time. ✕, Cancel or tapping outside closes it without changing anything. |
| 🗣️ 🎵 | Storyteller on/off, music on/off. A switch that is off turns grey with a red line through it; tap it again to turn it back on (the storyteller starts reading, the music starts playing). The same switches, plus 🔔 sounds, are in the top row of the 🏠 menu. |

## Personalising

`src/a-core.js` starts with the name and the number of candles:

```js
const NAME = 'Isla';
const AGE  = 5;
```

After changing story words or the name, re-record the voices and rebuild:

```bash
tools/.voice/venv/bin/python tools/make-voice.py
```

```bash
python3 build.py
```

Then commit and push; the link updates within a couple of minutes.

## Project layout

| File | What it is |
| --- | --- |
| `index.html` | The finished app (built — don't edit by hand) |
| `voice/` | The recorded storyteller and character voices, one clip per sentence |
| `music/` | The soundtrack: one short looping track per world (credits in `music/CREDITS.txt`) |
| `icons/`, `manifest.webmanifest`, `sw.js` | Home-screen icon, app details, offline copy |
| `src/a-core.js` | Name/age, friends, collectibles, badges, endings, saves, sound, storyteller |
| `src/b-art.js`, `src/b2-hero.js` | All artwork (drawn by code) and the dress-up wardrobe |
| `src/c-fx.js` | Confetti and streamers, liquid, jelly and gravity simulations, ray-tracing shaders |
| `src/c2-3d.js` | Small 3-D engine: gift box, cake, balloons |
| `src/c3-toys.js` | Things to pick up and throw; the jump-scare monsters |
| `src/d-engine.js`, `src/d2-ui.js` | Game engine, birthday intro, dress-up, stories menu, sticker book, treasures |
| `src/e…h-scenes-*.js`, `src/i-pages-extra.js` | The story pages, and the toys/monsters/action on each |
| `src/fonts/` | Berkshire Swash title font (SIL Open Font License) |
| `build.py` | Bundles `src/` into `index.html` |
| `tools/make-voice.py` | Records the voices with Kokoro, an open-source neural voice |
| `tools/make-music.py` | Fetches the soundtrack and trims each track to a small loop |
| `tools/icon.html`, `tools/make-icons.sh` | Re-draws the icon in every size |

Grown-up shortcut for checking a page: add `#page=cavern` (or any page id) to the address;
add `&all` to arrive with every friend.

## Credits

- **Music:** "Upbeat Forever", "Carefree", "Rainbows", "Winter Chimes", "Voxel Revolution", "Wallpaper" and
  "Island Meet and Greet" by Kevin MacLeod (incompetech.com), licensed under
  [Creative Commons: By Attribution 4.0](https://creativecommons.org/licenses/by/4.0/). Each is shortened to a loop.
- **Voices:** generated with [Kokoro](https://github.com/thewh1teagle/kokoro-onnx), an open-source neural voice (Apache 2.0).
- **Title font:** Berkshire Swash by Astigmatic, SIL Open Font License 1.1 (`src/fonts/`).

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
<summary>The 20 treasures</summary>

| Rarity | Treasure | Where and how |
| --- | --- | --- |
| Common (easy) | 🍬 Gumdrop | Gumdrop Path — tap a big gumdrop |
| Common | 🍯 Honey Pot | Honey River — catch the floating pot |
| Common | ❄️ Snowflake | Snowflake Bridge — catch a big snowflake |
| Common | 🧀 Moon Cheese | Moon Meadow — tap the big crater 3 times, or throw rocks into it |
| Common | ✨ Stardust | Comet Ride — catch a shooting star (or make an orbit in the Gravity Garden) |
| Uncommon (medium) | 🍄 Glow Mushroom | Lantern Hollow — find all 3 glowing mushrooms |
| Uncommon | 💌 Birthday Letter | Snowflake Bridge — catch the sliding penguin |
| Uncommon | 🐚 Pearl Shell | Mermaid Lagoon — tap all 3 shells while they are open |
| Uncommon | 🦉 Owl Feather | Lantern Hollow — tap the two eyes in the dark tree |
| Uncommon | ⛄ Snowman Buddy | Mirror Pond — carry the 3 snowballs to the dotted circles |
| Rare (hard) | 🦋 Rainbow Butterfly | Gumdrop Path — butterflies pink → yellow → blue |
| Rare | 👑 Snow Tiara | Ice Palace — dance on 5 glowing tiles |
| Rare | 🍪 Candy Cottage Cookie | Cookie Cottage — stick 4 candies on the house |
| Rare | 🧦 The Lost Sock | Gulp the Black Hole — feed him 5 snacks |
| Epic (difficult) | 🌰 Golden Acorn | Cookie Cottage — bears big → middle → little, or arrive carrying stardust |
| Epic | 💎 Ice Heart | Crystal Cavern — tap the big glass ball 3 times |
| Epic | 🌟 Star Seed | Planet Fluffernova with a snowflake, or 3 orbits in the Gravity Garden |
| Legendary (very difficult) | 🔱 Mermaid Trident | Mermaid Lagoon — seahorses little → middle → big |
| Legendary | 🔔 Caticorn Bell | The secret page — make friends with Sprinkles |
| Legendary | 💫 Golden Wishing Star | Anywhere, about 1 page in 20 — catch it as it drifts across |
</details>

<details>
<summary>The big puzzles (they stay solved for the rest of the story)</summary>

| Where | Steps | Needs a friend? |
| --- | --- | --- |
| Mirror Pond | Carry 3 snowballs to build the snowman → he wants to skate but is too heavy → come back with **Crumb** → carry the snowman onto the pond. He skates there for ever. | Crumb (from the Woods) |
| Lantern Hollow | Find the 3 glowing mushrooms → hold the magic light on each of the 5 old lanterns until it lights. The forest is never dark again. | No |
| Moon Meadow | Tap the big crater 3 times for the moon cheese → a sprout appears → come back with **Twinkle** and tap it 3 times to water it. A giant star flower grows and becomes a new way up to the Rainbow Crossroads. | Twinkle (from the Ice world) |

Each gives a badge; all three give the **Dream Team** badge. The owl, the mushrooms and the pearls also stay found.
</details>

<details>
<summary>Secrets, monsters and action</summary>

- Crystal balls pink → yellow → green → blue → purple = a golden door to the **secret page**.
- Feed Gulp 5 snacks = a wormhole shortcut to the Nest of Stars.
- Squeeze 4 clouds at the Crossroads = a rainbow.
- The star stairs at the Crossroads only appear once she has at least one friend.
- The runaway wish visits every page — tickle it on 8 different pages for a badge.
- **Monsters** hide in the tree stump (Gumdrop Path), behind the curtain (Ice Palace), in the snow pile
  (Aurora Peak), hanging in the Crystal Cavern, in a little moon crater, and in a rock in the lagoon.
  Three frights earn a badge; all six earn another.
- **Shy monsters** only peep out until: the palace ghost is brought a **gem**; a **snowball** is dropped on
  the snow pile; she is carrying the **moon cheese** (the little alien); a **jellyfish is poked** so it
  lights up the water (the fish in the rock). After the first fright they come out on a tap.
  The stump and the bat are not shy.
- **Action:** smash 6 asteroids on the Comet Ride; tap the rocket on the moon to launch it.
</details>

<details>
<summary>The eight birthday parties</summary>

Chosen at the Nest of Stars. After the party the story carries on, so she can come back for another:

| Party | Needs |
| --- | --- |
| The Cozy Birthday | No friends (only reachable through Gulp's wormhole) |
| Party with Friends | 1–4 friends |
| The Biggest Party Ever | 5 or more friends |
| Gingerbread Feast / Snowflake Ball / Starlight Parade | Crumb / the Snow Tiara / Nebby — offered for whichever of those worlds she visited **first** |
| Queen of the Rainbow | All three Epic treasures |
| The Caticorn Wish | Sprinkles |
</details>
