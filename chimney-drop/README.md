# Chimney Drop (v3)

Unused images were removed on Dec 11, 2026: every file in `images/chimney-drop/` is used by the game.

Open `chimney-drop.html` in a browser.

- **Move Santa:** arrow keys or WASD. On phones, a thumbstick: touch anywhere in the bottom-left corner and slide in any direction (push further to go faster).
- **Drop a gift:** Space. On phones, the DROP button in the bottom right (tapping the sky also drops).
- To see the phone controls on a computer, add `?controls=1` to the page address, or set `controls.show: 'always'` in `data/sprites.js`.

## Swap images

1. Save the new PNG in `images/chimney-drop/`.
2. Either use the same filename as the old one, or change the filename in `data/sprites.js`.
3. Reload the page.

Any PNG size works. `h` in `data/sprites.js` sets how tall it's drawn (the screen is 800 tall). A missing file shows as a red box with its filename.

| File | What it is | Notes |
|---|---|---|
| `sleighDown.png` | Santa with no reindeer, shown when the last pair flies away | Size on the ground: `sleighDown.h` |
| `sleigh.png` + `reindeer-sprite.png` | Santa's team: the game puts the sleigh on the left and the reindeer animation right after it | `reindeer-sprite.png` = 6 frames side by side, each 170 × 148. Frame count, nudges and bob are under `santa.build` in `sprites.js`. Set `dropX` so gifts fall from the sleigh |
| (no file) | Rudolph's glowing red nose on the lead reindeer | Drawn by the game. If the reindeer art changes, update the nose spot for each frame in `santa.build.noseGlow.points` (`sprites.js`) |
| `airplane.png`, `hotAirBalloon.png`, `hotAirBalloonReindeer.png`, `ufo.png` | Things to avoid | Fly in from the right. Add more under `obstacles.types` in `sprites.js` |
| `incoming.png` | Warning that flashes at the right edge just before an obstacle arrives | FPO |
| `joystick-base.png`, `joystick-knob.png` | On-screen joystick (phones, bottom left). Steers in any direction; push further to go faster | FPO. Sizes under `controls.stick`. |
| `drop-button.png` | On-screen DROP button (phones, bottom right) | FPO. Shown square, at `controls.drop.size` |
| `level-letter-L.png`, `level-letter-E.png`, `level-letter-V.png`, `level-digit-0.png` … `level-digit-9.png`, `level-bang.png`, `level-sparkle.png` | The "LEVEL 12!" banner, one piece per letter, digit and "!", plus the corner star | The game puts the pieces side by side, so any level number works. Keep all pieces the same height. If the spacing looks off, change `levelBanner.overlap` and `space`. |
| `gift-0.png` … `gift-2.png` | Falling gifts | One picked at random per drop. Add more by adding lines in `sprites.js` |
| `house-0.png` … `house-4.png` | Houses | Set `chimneyX`, `chimneyY`, `roofY` per house in `sprites.js` so the chimney sits on the roof |
| `chimney.png` | Chimney | Drawn behind the house, so its base can hide under the roof |
| `naughty-sign.png` | Sign on naughty houses | |
| `elf-sprite.png` | Dancing elf, 6 frames side by side (`frames: 6` in `sprites.js`) | Elves dance in front of nice houses and jump with a spin when a gift lands in their chimney. Some do backflips (`backflipChance`). Settings: `elves` in `sprites.js` (delete the line to turn them off) |
| `six12-logo-neg.png` | SIX12 logo in the sky (replaces the moon) | Size, position, opacity and glow are under `skyLogo` in `sprites.js` |
| `cloud.png`, `tree-0.png`, `tree-1.png` | Background | The moon is turned off and `moon.png` has been removed; to bring it back, add a `moon.png` and remove the `//` before `moon:` in `sprites.js`. It sits behind the clouds. The old-engraving man-in-the-moon face (big happy grin, eyes that follow Santa) is drawn by the game on top of `moon.png`; set `moon.face: false` for a plain moon. On desktop it sits just left of the SIX12 logo (`moon.besideLogo` = the gap in px); on phones it uses `x` / `top`. Position and size: `moon` in `sprites.js` |
| (no file) | Shooting stars | Drawn by the game now and then. Settings: `shootingStars` in `sprites.js` (delete the line to turn them off) |

## Levels and speed

All in `data/sprites.js`:
- `gameSpeed`: overall speed multiplier for everything in play (1.6 = 60% faster).
- `levelUpEvery`: gifts landed in chimneys to go up a level (5 = level 2 at 5, level 3 at 10, and so on).
- `levels`: one line per level. `speed` = how fast the town scrolls. `avoidEvery` = shortest and longest wait between obstacles, in seconds. `maxOnScreen` = most obstacles at once (1 for levels 1–2, 2 from level 3).
- `levelBreak`: on a level-up, obstacles already flying fade away, then this many seconds pass with no new houses and no new obstacles (just snow). Play keeps going. Then the new level's speed and obstacles start.
- `levelClearHouses`: `true` = at a level-up, houses still ahead of Santa fade away, so it's only snow in front of him. `false` = they stay and scroll past.
- `levelBanner`: the "LEVEL N!" banner. Each letter bounces in one at a time (`stagger` seconds apart, `drop` seconds to land), then stars twinkle at the corners. It fades out after `show` seconds. Fly the middle of Santa into it to pop it early. It shrinks to fit phone screens.

## Things to avoid

`obstacles` in `sprites.js`. A warning flashes at the right edge, then the obstacle flies in. Getting hit costs `hitGifts` gifts (default 1) and `hitScore` points (default 0), resets the streak, and Santa blinks for `safeTime` seconds, during which he can't be hit again.

## Santa

`santa` in `sprites.js`: `speed` (how fast he moves), `top` / `bottom` (how high and low he can fly; `bottom` keeps him above the tallest chimney), and `smallBelow` / `smallScale` (smaller Santa on narrow phone screens so there's room to move).

## Naughty houses

`naughty` in `sprites.js`: `skipFirst` safe houses at the start, `chance` per house after that, and at least one every `atLeastEvery` houses. Two never appear in a row. The sign sits at the left front of each house; `signX` / `signXMirrored` move it per house.

## House order

Houses are dealt from a shuffled deck: all of them appear once before any repeats, and the same house never appears more than twice in a row. Each house is also mirrored at random, which doubles the variety (set `houseFlip: false` in `sprites.js` to turn that off). Adding a house PNG and a line in `sprites.js` adds it to the deck automatically.

The dotted line from the sleigh to the ground is off. Set `dropLine: true` in `sprites.js` to bring it back.

## Change colours

Edit `data/palette.js` (sky, hills, snow, text and button colours).

## Music and sound effects

Settings are in `data/sounds.js`. Sound files go in `sounds/`.
- **Music:** `sounds/jingle-bells.mp3` loops while you play. To change it, drop in a new mp3 and update `music.file`. `music.volume` goes from 0 to 1.
- **Effects:** the game makes each sound itself: drop, chimney, perfect, bonus gift, naughty, miss, hit by an obstacle, level up, banner pop, start and game over. To use a recorded sound instead, put the file in `sounds/` and its name next to the effect, e.g. `drop: 'whoosh.mp3'`.
- **On/off:** music and sound effects switch separately. Buttons on the start screen and in the Gifts left box (🎵 music, 🔊 sounds), or keys M (music) and N (sounds). Both choices are remembered.
- Browsers only allow sound after a tap or key press, so sound starts when you press Start.

Music credit: "Jingle Bells" by ChristmasSongs, CC0 (public domain, no credit needed): https://opengameart.org/node/107904

## Scoring

- Chimney: +10. Dead centre: +5 more.
- Each hit in a row adds +5 more. Every 3 in a row gives a bonus gift.
- Naughty house: -10 and the streak resets.
- Hit by an obstacle: -1 gift and the streak resets.
- 15 gifts (`startGifts`). The game ends when they run out.

## Testing only box (start screen)

A red dashed box under the "FPO - Testing Only" stamp:
- **Infinite gifts**: gifts never run out (shown as ∞), so you can't lose. Getting hit still blinks Santa but costs nothing.
- **Start level**: start the game at any level from 1 to 20. Each level-up after that still needs 5 landed gifts.

To remove it for the full game, delete the `<div id="testBox">` block in `chimney-drop.html`. It sits on top of the page (not in the layout), so nothing else moves, and the code falls back to a normal game when the box is gone.

## Publishing

GitHub Pages lets phones keep a saved copy of each file for up to 10 minutes. Each time you publish, raise the build number in `chimney-drop.html` (`BUILD`, plus the three `?v=` numbers on the script tags). Phones then fetch the matching settings files, and the Testing only box shows which build you are running.

## lulz version

- Santa has 8 reindeer: `santa.build.pairs` (4 pairs) in `sprites.js`.
- Elves throw snowballs (white circles drawn by the game): 1 near the end of level 1, 3 spread through level 2, 5 through level 3 and every level after. Set per level with `snowballs` in `levels` (`sprites.js`): one number per throw, the gifts landed in that level before it comes. Each thrower holds a snowball over its head for a moment, then lobs it in an arc at where Santa is right then, so moving out of the way dodges it. Snowballs only hit Santa's sleigh (they pass through the reindeer), and only elves ahead of the sleigh throw, never from underneath it. Obstacles still hit the whole team. Settings: `elves.snowballs`; delete it to stop the throwing.
- Any hit, from an obstacle or a snowball, unhitches the front pair of reindeer and they gallop off into the sky. When the last pair is gone, Santa switches to `sleighDown.png` (no reindeer, holding the empty reins), glides down, lands in the snow and slides to a stop (`sleighDown.h` sets how big he is on the ground), and the game ends ("The reindeer got away!").
- Things to avoid: airplane (`airplane.png`, 6 frames), two hot air balloons (`hotAirBalloon.png`, `hotAirBalloonReindeer.png`) and the UFO (`ufo.png`). They come round in a shuffled order, never the same one twice in a row. The UFO appears at most once per game, at a random moment (`perGame` and `chance`), so in a short game it may not show up at all.
- Elf: `elf-sprite.png`, 6 frames (a full jump: crouch, rise, peak, fall, land). A strip whose file name doesn't end in `-4f` needs `frames: 4` next to it in `sprites.js`.
