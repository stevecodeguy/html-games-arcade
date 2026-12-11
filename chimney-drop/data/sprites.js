// Edit this file to swap or resize images. Drop new PNGs in images/chimney-drop/
// and point to them here. Reload the page to see the change.
//
// h       = how tall the image is drawn, in game pixels (the screen is 800 tall).
//           Width follows the image's own shape, so any PNG size works.
// -2f.png = a filename ending in -2f, -3f, ... is an animation strip:
//           that many frames side by side, same width each.
// A missing image is drawn as a coloured box, so the game never breaks.
// Santa's team is built from sleigh.png + reindeer-sprite.png (see santa.build).
window.SPRITES_CONFIG = {
  // Overall game speed. 1 = original, 2.08 = 108% faster (town, gifts, obstacles, everything in play).
  gameSpeed: 2.08,

  startGifts: 15,      // gifts in the sleigh at the start

  // ---------------- Levels ----------------
  // levelUpEvery = how many gifts you must land in chimneys to go up a level (5 = level 2 at 5, level 3 at 10...).
  // levelBreak   = seconds of empty snow after a level-up: no new houses, no new obstacles. Then the new level starts.
  // Each line below is one level:
  //   speed       = how fast the town scrolls past (the old game started at 170)
  //   avoidEvery  = [shortest, longest] wait between obstacles, in seconds
  //   maxOnScreen = most obstacles flying at the same time
  // After the last line, every new level keeps the last line's settings.
  levelUpEvery: 5,
  levelBreak: 1.5,
  // true = at a level-up, houses still ahead of Santa fade away so there's only snow in front of him.
  // false = they stay and scroll past (on wide screens the snow then reaches Santa a few seconds later).
  levelClearHouses: true,
  // snowballs  = elves' snowball throws in this level. One number per throw: how many gifts must be landed
  //               in this level before that throw (0 = soon after the level starts). [4] = one throw near the end.
  levels: [
    { speed: 140, avoidEvery: [6, 9],     maxOnScreen: 1, snowballs: [4] },               // Level 1: slow, few obstacles, 1 snowball near the end
    { speed: 160, avoidEvery: [4.5, 6.5], maxOnScreen: 1, snowballs: [0, 2, 4] },         // Level 2: 3 snowballs, spread out
    { speed: 180, avoidEvery: [3.5, 5],   maxOnScreen: 2, snowballs: [0, 1, 2, 3, 4] },   // Level 3: 5 snowballs; two obstacles at once from here on
    { speed: 200, avoidEvery: [3, 4.5],   maxOnScreen: 2, snowballs: [0, 1, 2, 3, 4] },
    { speed: 220, avoidEvery: [2.5, 4],   maxOnScreen: 2, snowballs: [0, 1, 2, 3, 4] },
    { speed: 240, avoidEvery: [2.2, 3.5], maxOnScreen: 2, snowballs: [0, 1, 2, 3, 4] },
    { speed: 260, avoidEvery: [2, 3],     maxOnScreen: 2, snowballs: [0, 1, 2, 3, 4] },
    { speed: 280, avoidEvery: [1.8, 2.6], maxOnScreen: 2, snowballs: [0, 1, 2, 3, 4] }
  ],
  // "LEVEL 12!" banner, built from one picture per letter, so any level number works.
  // word = the letters, each from letter ({c} = the letter, e.g. level-letter-E.png). digit ({d} = 0..9) and bang = the "!".
  // sparkle = the little star that twinkles at the corners once the letters land.
  // All pieces are the same height. overlap = picture pixels each piece slides under the one before it
  // (the pieces have empty space at their sides). space = extra gap between the word and the number.
  // Each piece bounces in `stagger` seconds after the one before, taking `drop` seconds to land.
  // The banner fades out after `show` seconds. Fly Santa into it to pop it early.
  levelBanner: { word: 'LEVEL', letter: 'level-letter-{c}.png', digit: 'level-digit-{d}.png', bang: 'level-bang.png',
                 sparkle: 'level-sparkle.png', h: 110, overlap: 35, space: 36, stagger: 0.07, drop: 0.4, fadeIn: 0.15, show: 2.2 },

  dir: 'images/chimney-drop/',

  // ---------------- Santa ----------------
  // One animation strip with Santa, sleigh and reindeer together (santa-6f.png = 6 frames side by side).
  // h      = how tall it is drawn. dropX = where across the picture the gift falls from (0 = left edge,
  //          1 = right edge; 0.234 is the middle of the sleigh). fps = animation speed.
  // speed  = how fast Santa moves with the keys or the pad, in game pixels per second.
  // top / bottom = how high and how low Santa can fly (top edge / bottom edge of the picture).
  //          The game also never lets Santa's picture dip into the tallest house or its chimney, so he can
  //          skim just over the highest roof. Obstacles always fly high enough that Santa can duck under the lowest one.
  // smallBelow / smallScale = on screens narrower than smallBelow (phones held upright),
  //          Santa is drawn at smallScale size so there is room to move.
  // shortBelow / shortScale = on screens shorter than shortBelow screen pixels (phones on their side),
  //          Santa is drawn at shortScale size so he has room to fly up and down.
  santa: { file: 'santa-6f.png', h: 127,   // file = an internal name only now (the picture is built from sleigh.png + reindeer-sprite.png)
           dropX: 0.234, fps: 8, speed: 360, top: 70, bottom: 480,
           smallBelow: 600, smallScale: 0.72, shortBelow: 500, shortScale: 0.8,
           // build = put the team together from two pictures instead of using santa-6f.png:
           //   sleigh.png on the left, the reindeer strip (reindeerFrames frames side by side) right after it.
           //   sleighY / reindeerY push each picture down that many pixels; sleighBob = extra sleigh bob (keep 0: any bob breaks the reins, which line up edge to edge).
           // Keep this line: santa-6f.png (the old single strip) has been removed.
           build: { sleigh: 'sleigh.png', reindeer: 'reindeer-sprite.png', reindeerFrames: 6, sleighY: 8, reindeerY: 8, sleighBob: 0,
                   // pairs = how many reindeer pairs pull the sleigh (4 = 8 reindeer). Each hit, the front pair unhitches and flies off.
                   // When the last pair is gone, Santa glides down, lands in the snow and the game ends.
                   pairs: 4,
                   // Rudolph nose: a glowing red dot on the lead reindeer. points = the nose in each reindeer frame
                   // (x, y in reindeer-sprite.png pixels, frame 1 first). New reindeer art = new points. size = glow size,
                   // pulse = how fast it throbs, color = red, green, blue. Delete noseGlow to turn it off.
                   noseGlow: { points: [[154, 52], [155, 74], [154, 71], [158, 63], [134, 40], [138, 48]], size: 11, pulse: 6, color: '255, 40, 40' } } },

  // Santa with no reindeer: shown when the last pair flies away. It grows from the flying sleigh's size to h
  // as it glides down, so on the ground it's bigger than the elves (elves are drawn at elves.h).
  sleighDown: { file: 'sleighDown.png', h: 150 },

  // ---------------- Things to avoid ----------------
  // They fly in from the right. A flashing warning shows at the right edge for warnTime seconds first.
  // Getting hit costs hitGifts gifts and hitScore points, resets the streak, and Santa blinks
  // (can't be hit) for safeTime seconds.
  // Each type: h = drawn height. speed = how fast it flies on its own (it also gets half the town's
  // speed added). wave / waveRate = how far and how fast it bobs up and down. fps = animation speed.
  // Add a new one by saving an animation strip (name-4f.png etc.) and adding a line.
  obstacles: {
    warnTime: 0.9,
    incoming: { file: 'incoming.png', h: 44 },
    hitGifts: 1, hitScore: 0, safeTime: 1.5,
    // They come round in a shuffled order: every type once before any repeats, never the same one twice in a row.
    // frames = how many frames side by side, for strips whose file name doesn't end in -4f etc.
    // perGame = the most times it can appear in one game. chance = how likely it is to be in each round of
    // the shuffle until it has appeared (so the UFO turns up at a random moment, or not at all in a short game).
    types: [
      { name: 'airplane',        file: 'airplane.png', frames: 6,   h: 48,  speed: 300, wave: 0,  waveRate: 0,   fps: 21 },
      { name: 'balloon',         file: 'hotAirBalloon.png',         h: 130, speed: 30,  wave: 16, waveRate: 1 },
      { name: 'reindeerBalloon', file: 'hotAirBalloonReindeer.png', h: 130, speed: 30,  wave: 16, waveRate: 1.2 },
      { name: 'ufo',             file: 'ufo.png',                   h: 62,  speed: 180, wave: 55, waveRate: 4,   perGame: 1, chance: 0.4 }
    ]
  },

  // ---------------- On-screen controls (phones) ----------------
  // show: 'touch' = only on touch screens, 'always' = on every screen (handy for testing on a
  // computer), 'never' = hidden. Adding ?controls=1 to the page address also forces them on.
  // size = how wide each is drawn, in screen pixels.
  // stick = the joystick (bottom left). It steers in any direction; pushing the knob further goes faster.
  //   base / knob = the two pictures. knobSize = how wide the knob is drawn.
  //   reach = how far the knob can travel from the centre, as a share of the base's width (0.32 = 32%).
  //   deadZone = share of that reach in the middle that does nothing, so a resting thumb doesn't drift.
  //   floating: true = touch anywhere in the bottom-left corner and the stick centres under your thumb
  //             (like a real thumbstick, you always start from neutral). false = the stick stays put.
  controls: {
    show: 'touch',
    stick: { base: 'joystick-base.png', knob: 'joystick-knob.png', size: 150, knobSize: 66, reach: 0.32, deadZone: 0.12, floating: true },
    drop: { file: 'drop-button.png', size: 120 }
  },

  dir: 'images/chimney-drop/',

  // One is picked at random for each drop
  gifts: [
    { file: 'gift-0.png', h: 40 },
    { file: 'gift-1.png', h: 38 },
    { file: 'gift-2.png', h: 38 }
  ],

  // chimneyX = where the chimney stands, across the house (0 = left edge, 1 = right edge)
  // chimneyY = where the chimney's base sits, down from the top (0 = top, 1 = bottom).
  //            The chimney is drawn BEHIND the house, so its base can hide under the roof.
  // roofY    = how far down the roof edge is at the chimney (gifts that hit below this bounce off)
  // signX    = optional: where the naughty sign's centre sits across the house (0-1). Leave out for the
  //            default (near the left edge). signXMirrored does the same for the mirrored house.
  houses: [
    { file: 'house-0.png', h: 250, chimneyX: 0.72, chimneyY: 0.24, roofY: 0.16 },
    { file: 'house-1.png', h: 300, chimneyX: 0.30, chimneyY: 0.22, roofY: 0.15 },
    { file: 'house-2.png', h: 220, chimneyX: 0.74, chimneyY: 0.26, roofY: 0.17 },
    { file: 'house-3.png', h: 280, chimneyX: 0.28, chimneyY: 0.29, roofY: 0.15, signXMirrored: 0.22 },   // wide snow bank on the right (left when mirrored)
    { file: 'house-4.png', h: 240, chimneyX: 0.74, chimneyY: 0.24, roofY: 0.16 }
  ],
  // Mirror houses at random for more variety (set to false to turn off)
  houseFlip: true,
  // Elves dancing on the snow in front of nice houses (not naughty ones). They jump and cheer when a gift lands in their chimney.
  // elf-sprite.png = 6 frames side by side (a whole jump). perHouse = [fewest, most] elves per house. hop = dance bounce, cheer = cheer jump (game pixels).
  // backflipChance = share of elves that do backflips, every [shortest, longest] seconds, flipHeight high. Delete this line to turn elves off.
  elves: { file: 'elf-sprite.png', frames: 6, h: 84, fps: 9.6, perHouse: [1, 3], hop: 14, cheer: 70,
           backflipChance: 0.4, backflipEvery: [2.5, 4.5], flipHeight: 60, flipTime: 0.875,
           // Snowballs (plain white circles drawn by the game). How many per level: `snowballs` on each line of `levels`.
           // For each throw, a random elf on screen holds a snowball over its head for windUp seconds, then lobs it in an arc
           // at where Santa is right then, so Santa can dodge by moving. It takes between minTime and maxTime seconds to
           // arrive (speed sets which), gravity = how curved the arc is, size = radius. Delete `snowballs` to stop the throwing.
           snowballs: { windUp: 0.4, speed: 420, minTime: 0.8, maxTime: 1.5, gravity: 420, size: 10 } },
  dropLine: false,     // true = dotted line from the sleigh to the ground showing where a gift will fall
  chimney: { file: 'chimney.png', h: 80 },
  naughtySign: { file: 'naughty-sign.png', h: 88 },

  // Background
  // SIX12 logo where the moon used to be. right / top = distance from the screen's
  // top-right corner. On phones (where the reindeer would cover it at the start) it moves up
  // between the score boxes, above Santa, at narrowH tall; narrowSleighDrop
  // starts Santa a little lower to make room. glow: null = none; to add one back, use
  // glow: { color: 'rgba(190, 215, 255, 0.55)', blur: 22 }
  // To bring the moon back: file: 'moon.png', h: 90, glow: null
  skyLogo: { file: 'six12-logo-neg.png', h: 52, right: 50, top: 100, narrowH: 42, narrowSleighDrop: 20, alpha: 0.95,
             glow: null },
  // Moon behind the clouds. besideLogo = gap in px between the moon and the left edge of the SIX12 logo (desktop).
  // x / top = spot on phones, or everywhere if besideLogo is removed (x: 0 = left, 1 = right; top = distance from the top).
  // face: true = the game draws an old-engraving man-in-the-moon face on it (big happy grin, eyes follow Santa). false = plain moon.png.
  // Moon turned off in v4 and moon.png removed. To bring it back, add moon.png and remove the // at the start of the next line.
  // moon: { file: 'moon.png', h: 120, besideLogo: 30, x: 0.55, top: 95, face: true },
  // Shooting stars, drawn by the game (no picture): one every [shortest, longest] seconds. Delete this line to turn them off.
  shootingStars: { every: [4, 9], speed: 900, tail: 0.12 },
  cloud: { file: 'cloud.png', h: 60 },
  trees: [
    { file: 'tree-0.png', h: 120 },
    { file: 'tree-1.png', h: 110 }
  ]
};
