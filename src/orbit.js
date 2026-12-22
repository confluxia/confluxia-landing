// Render a twisted ring of fine strands once at high resolution.
export function drawOrbit(canvas) {
  canvas.width = canvas.height = 1800;
  const ctx = canvas.getContext("2d");
  ctx.translate(900, 900);
  ctx.scale(3, 3);
  ctx.rotate(-0.59);
  const tau = Math.PI * 2;
  let seed = 727;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  function orbit(rx, ry, angle, points) {
    ctx.save();
    ctx.rotate(angle);
    ctx.strokeStyle = "#4389ea75";
    ctx.lineWidth = 0.55;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, tau);
    ctx.stroke();
    for (const a of points) {
      const x = rx * Math.cos(a),
        y = ry * Math.sin(a);
      ctx.beginPath();
      ctx.arc(x, y, 7, 0, tau);
      ctx.stroke();
      ctx.fillStyle = "#0964ff";
      ctx.beginPath();
      ctx.arc(x, y, 3.4, 0, tau);
      ctx.fill();
    }
    ctx.restore();
  }
  orbit(260, 183, 0.12, [0.42, 3.78]);
  orbit(277, 116, -0.23, [2.97, 5.96]);
  orbit(245, 207, 0.42, [1.39, 4.69]);
  for (let j = 0; j < 240; j++) {
    const phase = (tau * j) / 240;
    const scatter = j % 6 === 0;
    const color = ["#063cca", "#0064ff", "#009dff", "#074be2", "#0730a9"][
      Math.floor(random() * 5)
    ];
    ctx.fillStyle = color;
    for (let k = 0; k < 570; k++) {
      const u = (tau * (k + random() * 0.36)) / 570;
      const v = phase + 2 * u + 0.36 * Math.sin(3 * u);
      const tube =
        65 +
        12 * Math.sin(3 * v - 4 * u) +
        9 * Math.sin(2 * u) +
        (scatter ? 46 * random() : 0);
      const r = 151 + tube * Math.cos(v) + 9 * Math.sin(3 * u);
      const x = r * Math.cos(u);
      const y =
        0.715 * r * Math.sin(u) +
        tube * 0.69 * Math.sin(v) +
        16 * Math.sin(2 * u + 0.6);
      const size = 0.5 + random() * 0.95;
      ctx.globalAlpha = scatter
        ? 0.11 + random() * 0.28
        : 0.36 + (0.42 * (1 + Math.cos(phase * 7))) / 2;
      ctx.fillRect(x, y, size, size);
    }
  }
}
