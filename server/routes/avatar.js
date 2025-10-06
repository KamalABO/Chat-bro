const router = require("express").Router();

// Generate a simple deterministic SVG avatar based on the seed.
// This avoids any external API calls and possible 403/410 errors.
router.get('/:seed', (req, res) => {
  try {
    const { seed } = req.params;
    // simple hash to hue
    let h = 0;
    for (let i = 0; i < seed.length; i++) {
      h = (h << 5) - h + seed.charCodeAt(i);
      h |= 0;
    }
    const hue = Math.abs(h) % 360;
    const bg = `hsl(${hue} 70% 60%)`;
    const fg = `hsl(${(hue + 180) % 360} 50% 20%)`;
    const svg = `<?xml version="1.0" encoding="UTF-8"?>\n` +
      `<svg xmlns='http://www.w3.org/2000/svg' width='256' height='256' viewBox='0 0 256 256'>` +
      `<rect width='100%' height='100%' fill='${bg}' />` +
      `<g transform='translate(128,128)'>` +
      `<circle r='80' fill='rgba(255,255,255,0.15)' />` +
      `<text x='0' y='10' font-family='Arial, Helvetica, sans-serif' font-size='52' fill='${fg}' text-anchor='middle'>` +
      `${String(seed).slice(0,4)}` +
      `</text>` +
      `</g></svg>`;
    res.setHeader('Content-Type', 'image/svg+xml');
    return res.send(svg);
  } catch (err) {
    console.error('avatar local generator error', err && err.message);
    return res.status(500).json({ error: 'Failed to generate avatar', details: err.message });
  }
});

module.exports = router;
