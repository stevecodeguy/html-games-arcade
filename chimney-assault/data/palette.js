// Edit this file to change game colors. The HTML loads it via <script>,
// so reloading the page is enough. No build step, works on file:// too.
window.PALETTE = {
  // Night sky, top to bottom
  sky: [
    { stop: 0,    color: '#0b1430' },
    { stop: 0.45, color: '#1d2f5e' },
    { stop: 0.8,  color: '#3c4f86' },
    { stop: 1,    color: '#6f7fb0' }
  ],
  stars: '#ffffff',
  hills: {
    back:  '#2b3d6e',   // far hills
    front: '#d7e3f4'    // near snowy hills
  },
  ground: '#f4f8ff',     // snow the houses sit on
  snowflakes: '#ffffff',
  smoke: 'rgba(230, 236, 248, 0.55)',

  // Text, HUD and buttons
  ui: {
    accent: '#ffd25e',   // gold: score, buttons
    good:   '#7dffb0',   // "+10" pop-ups
    bad:    '#ff6b6b',   // "Naughty list!" and misses
    text:   '#ffffff',
    panel:  'rgba(11, 20, 48, 0.6)'
  }
};
