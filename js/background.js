/* ═══════════════════════════════════════
   PORTAFOLIO — AGUSTINA LEIVA DAZA
   background.js · Partículas animadas
   ═══════════════════════════════════════ */

(function () {
  const canvas = document.createElement('canvas');
  const ctx    = canvas.getContext('2d');

  canvas.style.cssText = 'position:fixed;inset:0;z-index:0;pointer-events:none;opacity:0.4';
  document.querySelector('.bg-canvas').appendChild(canvas);

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const stars = Array.from({ length: 120 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: Math.random() * 1.2 + 0.2,
    o: Math.random() * 0.5 + 0.1,
    s: Math.random() * 0.0003 + 0.0001,
  }));

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => {
      s.o += Math.sin(Date.now() * s.s) * 0.003;
      ctx.beginPath();
      ctx.arc(s.x * canvas.width, s.y * canvas.height, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(200,169,110,${Math.max(0.05, Math.min(0.6, s.o))})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }
  draw();
})();
