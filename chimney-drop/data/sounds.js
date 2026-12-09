// Edit this file to change the music and sound effects. Reload the page to see the change.
// Put new sound files in the sounds/ folder (mp3 works everywhere).
window.SOUNDS_CONFIG = {
  dir: 'sounds/',

  // Background music, loops. volume 0 to 1.
  // jingle-bells.mp3: "Jingle Bells" by ChristmasSongs, CC0 (public domain, no credit needed)
  // https://opengameart.org/node/107904
  music: { file: 'jingle-bells.mp3', volume: 0.18 },

  // Sound effects volume, 0 to 1
  effectsVolume: 0.6,

  // Each effect is made by the game itself (null). To use a sound file instead,
  // put the file name in quotes, e.g.  drop: 'whoosh.mp3'
  effects: {
    start:     null,   // Start pressed: sleigh bells
    drop:      null,   // gift dropped: jingle + slide-whistle "wheee"
    chimney:   null,   // gift down a chimney
    perfect:   null,   // gift dead centre
    bonus:     null,   // 3 in a row: +1 gift
    naughty:   null,   // gift down a naughty chimney: coal clunk + sad trombone
    miss:      null,   // gift hit a roof or the snow
    hit:       null,   // Santa hit by an owl, plane...: bonk, boing, spilled sleigh bells
    levelUp:   null,   // next level
    bannerPop: null,   // Santa flew into the LEVEL picture
    gameOver:  null    // sleigh empty
  }
};
