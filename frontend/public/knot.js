// Sample a tube around a parametric trefoil. Adjacent particles form
// filaments. Projection is only recomputed on resize and user input.
const canvas = document.querySelector('#sculpture');
if (canvas) {
  const ctx = canvas.getContext('2d');
  const { sin, cos, PI, hypot } = Math;
  const unit = (a) => {
    const length = hypot(...a);
    return a.map((x) => x / length);
  };
  const cross = ([a, b, c], [x, y, z]) => [b * z - c * y, c * x - a * z, a * y - b * x];
  const center = (t) => [sin(t) + 2.35 * sin(2 * t), cos(t) - 2.35 * cos(2 * t), -1.1 * sin(3 * t)];
  let seed = 517;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const points = [],
    strands = 96,
    steps = 420;
  for (let i = 0; i < steps; i++) {
    const t = (2 * PI * i) / steps,
      p = center(t);
    const tangent = unit(center(t + 0.001).map((x, k) => x - p[k]));
    const n = unit(cross(tangent, [0, 0, 1])),
      b = cross(tangent, n);
    for (let j = 0; j < strands; j++) {
      const u = (j * 2 * PI) / strands + 2 * t + 0.45 * sin(3 * t);
      const scatter = random() < 0.065 ? random() ** 3 * 1.02 : 0;
      const radius = 0.7 + 0.11 * cos(3 * t + 0.3) + 0.06 * sin(u * 3 + 2 * t) + scatter;
      const xyz = p.map((x, k) => x + radius * (cos(u) * n[k] + sin(u) * b[k]));
      points.push([...xyz, scatter, random()]);
    }
  }
  let yaw = -0.1,
    pitch = 0.11,
    roll = 0.19,
    drag,
    frame;
  function draw() {
    const w = canvas.width,
      h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    const ca = cos(yaw),
      sa = sin(yaw),
      cb = cos(pitch),
      sb = sin(pitch),
      cc = cos(roll),
      sc = sin(roll);
    const positions = new Float32Array(points.length * 3);
    const layers = Array.from({ length: 18 }, () => []);
    let minX = Infinity,
      minY = Infinity,
      maxX = -Infinity,
      maxY = -Infinity;
    for (let i = 0; i < points.length; i++) {
      const [x, y, z, s] = points[i];
      const ax = x * ca + z * sa,
        az = z * ca - x * sa,
        by = y * cb - az * sb,
        bz = az * cb + y * sb;
      const X = ax * cc - by * sc,
        Y = ax * sc + by * cc;
      positions[i * 3] = X;
      positions[i * 3 + 1] = Y;
      positions[i * 3 + 2] = bz;
      if (!s) {
        minX = Math.min(minX, X);
        minY = Math.min(minY, Y);
        maxX = Math.max(maxX, X);
        maxY = Math.max(maxY, Y);
      }
      layers[Math.max(0, Math.min(17, Math.floor(9 + 2.7 * bz)))].push(i);
    }
    const scale = Math.min((w * 0.9) / (maxX - minX), (h * 0.773) / (maxY - minY));
    ctx.save();
    ctx.translate((w - scale * (minX + maxX)) / 2, (h - scale * (minY + maxY)) / 2);
    ctx.scale(scale, scale);
    layers.forEach((layer, l) => {
      ctx.fillStyle = 'rgb(' + Math.floor(65 - 3.7 * l) + ',' + Math.floor(120 - 3.2 * l) + ',235)';
      ctx.strokeStyle = ctx.fillStyle;
      ctx.lineWidth = 0.006;
      ctx.globalAlpha = 0.19 + l * 0.012;
      ctx.beginPath();
      for (const i of layer) {
        const k = (i + strands) % points.length;
        if (points[i][3] || points[k][3] || i % 2 === 0) continue;
        ctx.moveTo(positions[i * 3], positions[i * 3 + 1]);
        ctx.lineTo(positions[k * 3], positions[k * 3 + 1]);
      }
      ctx.stroke();
      ctx.beginPath();
      ctx.globalAlpha = 0.36 + 0.031 * l;
      for (const i of layer) {
        const r = (0.0075 + 0.00046 * l) * (0.63 + points[i][4] * 0.9);
        const x = positions[i * 3],
          y = positions[i * 3 + 1];
        ctx.moveTo(x + r, y);
        ctx.arc(x, y, r, 0, 2 * PI);
      }
      ctx.fill();
    });
    ctx.restore();
  }
  function paint() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(draw);
  }
  new ResizeObserver(() => {
    canvas.width = Math.round(canvas.clientWidth * Math.min(2, devicePixelRatio));
    canvas.height = Math.round(canvas.clientHeight * Math.min(2, devicePixelRatio));
    paint();
  }).observe(canvas);
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    drag = [e.clientX, e.clientY, yaw, pitch];
  };
  canvas.onpointermove = (e) => {
    if (!drag) return;
    yaw = drag[2] + (e.clientX - drag[0]) * 0.008;
    pitch = drag[3] - (e.clientY - drag[1]) * 0.008;
    paint();
  };
  canvas.onlostpointercapture = () => (drag = null);
  function reset() {
    yaw = -0.1;
    pitch = 0.11;
    paint();
  }
  canvas.ondblclick = reset;
  canvas.onkeydown = (e) => {
    if (!['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown', 'Home', 'Enter'].includes(e.key)) return;
    e.preventDefault();
    if (e.key === 'Enter' || e.key === 'Home') return reset();
    yaw += e.key === 'ArrowRight' ? 0.18 : e.key === 'ArrowLeft' ? -0.18 : 0;
    pitch += e.key === 'ArrowUp' ? 0.18 : e.key === 'ArrowDown' ? -0.18 : 0;
    paint();
  };
}
