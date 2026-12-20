// Background graph: one drifting node per skill listed in the Skills section.
// Edges and labels brighten near the cursor.
(function () {
  const canvas = document.getElementById('graph');
  const ctx = canvas.getContext('2d');
  const labels = [...document.querySelectorAll('#skills li')].map((li) => li.textContent.trim());
  console.assert(labels.length > 0, 'graph: no skills found in #skills');

  // Colours come from css/styles.css, so the palette is changed in one place.
  const palette = getComputedStyle(document.documentElement);
  const chalk = palette.getPropertyValue('--chalk').trim();
  const highlighter = palette.getPropertyValue('--highlighter').trim();

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const REACH = 240;  // px around the cursor that lights up
  const LEAN = 0.25;  // how far nodes lean toward the cursor (0 = not at all)
  const pointer = { x: -9999, y: -9999, calm: false };
  let width, height, linkLength, nodes;

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    width = innerWidth;
    height = innerHeight;
    linkLength = Math.min(190, Math.sqrt(width * height) / 6); // keeps the graph sparse on phones
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    for (const n of nodes || []) {
      n.x = Math.min(n.x, width);
      n.y = Math.min(n.y, height);
    }
  }

  function seed() {
    nodes = labels.map((label) => ({
      label,
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
    }));
  }

  function drift() {
    for (const n of nodes) {
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > width) n.vx *= -1;
      if (n.y < 0 || n.y > height) n.vy *= -1;
    }
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    // glow: 0 far from the cursor, 1 on it. Halved over the reading column.
    const points = nodes.map((n) => {
      const distance = Math.hypot(n.x - pointer.x, n.y - pointer.y);
      const glow = Math.max(0, 1 - distance / REACH) * (pointer.calm ? 0.5 : 1);
      return {
        label: n.label,
        glow,
        x: n.x + (pointer.x - n.x) * glow * LEAN,
        y: n.y + (pointer.y - n.y) * glow * LEAN,
      };
    });
    const colour = (glow) => (glow > 0 ? highlighter : chalk);

    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const a = points[i];
        const b = points[j];
        const length = Math.hypot(a.x - b.x, a.y - b.y);
        if (length > linkLength) continue;
        const glow = (a.glow + b.glow) / 2;
        ctx.globalAlpha = (1 - length / linkLength) * (0.4 + 0.6 * glow);
        ctx.strokeStyle = colour(glow);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }

    ctx.font = '500 13px "Hanken Grotesk", system-ui, sans-serif';
    for (const p of points) {
      ctx.globalAlpha = 0.55 + 0.45 * p.glow;
      ctx.fillStyle = colour(p.glow);
      ctx.beginPath();
      ctx.arc(p.x, p.y, 2.5 + 2.5 * p.glow, 0, Math.PI * 2);
      ctx.fill();
      if (p.glow > 0 && !pointer.calm) {
        ctx.globalAlpha = p.glow;
        ctx.fillStyle = chalk;
        ctx.fillText(p.label, p.x + 10, p.y + 4);
      }
    }
  }

  function frame() {
    drift();
    draw();
    requestAnimationFrame(frame);
  }

  addEventListener('resize', () => {
    resize();
    if (still) draw();
  });
  addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return; // a finger leaves the glow stuck where it lifted
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.calm = Boolean(e.target.closest && e.target.closest('main'));
    if (still) draw();
  });
  document.documentElement.addEventListener('mouseleave', () => {
    pointer.x = pointer.y = -9999;
    if (still) draw();
  });

  resize();
  seed();
  // Reduced motion: no drift, the graph only redraws when the cursor moves.
  if (still) draw();
  else requestAnimationFrame(frame);
})();
