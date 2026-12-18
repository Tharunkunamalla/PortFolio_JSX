import {flushSync} from "react-dom";

const tau = Math.PI * 2;
const clamp = value => Math.max(0, Math.min(1, value));

// Sample the same rippling surface in both directions.
function draw(ctx, reach, progress) {
  const radius = reach * progress;
  const swell = reach * Math.sin(Math.PI * progress);
  const surface = new Path2D();
  for (let i = 0; i < 480; i++) {
    const a = tau * i / 480;
    const r = radius + swell * (
      .065 * Math.sin(9*a + progress*6) +
      .032 * Math.sin(23*a - progress*8) +
      .012 * Math.cos(49*a)
    );
    surface.lineTo(r*Math.cos(a), r*Math.sin(a));
  }
  surface.closePath();
  ctx.fillStyle = "#030407";
  ctx.fill(surface);
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = "#364150";
  ctx.stroke(surface);

  for (let i = 0; i < 54; i++) {
    const angle = tau * (i + .31*Math.sin(i*17)) / 54;
    const length = swell * (.19 + .115*Math.sin(i*87));
    const width = Math.min(48, swell*.042) * (.62 + .36*Math.cos(i*13));
    const start = radius - swell*.17;
    if (width < .1) continue;
    ctx.save();
    ctx.rotate(angle);
    const strand = new Path2D();
    const ridge = new Path2D();
    for (let j = 0; j <= 64; j++) {
      const t = j <= 32 ? j/32 : (64-j)/32;
      const x = start + (length + swell*.17)*t;
      const y = length*t*(.19*Math.sin(7*t + i + progress*5) +
        .055*Math.sin(14*t - progress*9 + i));
      const w = width*((1-t)**2 + .08*Math.sin(Math.PI*t) + .035);
      strand.lineTo(x, y + (j <= 32 ? -w : w));
      if (j <= 32) ridge.lineTo(x, y - w*.69);
    }
    strand.closePath();
    const sheen = ctx.createLinearGradient(start, 0, radius + length, 0);
    sheen.addColorStop(0, "#030407");
    sheen.addColorStop(.48, "#10151f");
    sheen.addColorStop(1, "#020306");
    ctx.fillStyle = sheen;
    ctx.fill(strand);
    const gloss = ctx.createLinearGradient(start, 0, radius + length, 0);
    for (const [stop, alpha] of [[0,0],[.32,.08],[.52,.55],[.6,.06],[.84,.68],[1,0]]) {
      gloss.addColorStop(stop, `rgba(202,224,255,${alpha})`);
    }
    ctx.strokeStyle = gloss;
    ctx.lineWidth = Math.min(2, width*.12);
    ctx.stroke(ridge);
    ctx.restore();
  }
}

export function animateTheme(button, dark, apply) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!document.startViewTransition || !ctx || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    apply();
    return;
  }
  const {left, top, width, height} = button.getBoundingClientRect();
  const x = left + width/2, y = top + height/2;
  const reach = Math.hypot(Math.max(x, innerWidth-x), Math.max(y, innerHeight-y)) + 4;
  const scale = Math.min(devicePixelRatio, 1.5);
  canvas.width = innerWidth*scale;
  canvas.height = innerHeight*scale;
  canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:2147483647;pointer-events:none";
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.viewTransitionName = "tendrils";
  ctx.scale(scale, scale);
  ctx.translate(x, y);

  const root = document.documentElement;
  let frame;
  let cancelled = false;
  function paint(progress) {
    const swell = reach * Math.sin(Math.PI * progress);
    const inner = reach * progress - .125 * swell;
    // Keep the circular boundary inside the opaque part of the rippling edge.
    root.style.setProperty("--theme-radius", `circle(${inner + .009*swell}px at ${x}px ${y}px)`);
    ctx.clearRect(-x, -y, canvas.width/scale, canvas.height/scale);
    if (progress === 0 || progress === 1) return;
    draw(ctx, reach, progress);
    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(0, 0, inner, 0, tau);
    ctx.fillStyle = "black";
    ctx.fill();
    ctx.restore();
  }

  root.dataset.themeSweep = dark ? "grow" : "shrink";
  paint(dark ? 0 : 1);
  const transition = document.startViewTransition(() => {
    if (cancelled) return;
    root.classList.add("theme-switching");
    try {
      flushSync(apply);
      document.body.append(canvas);
      void root.offsetWidth;
    } finally {
      root.classList.remove("theme-switching");
    }
  });

  function cleanup() {
    if (cancelled) return;
    cancelled = true;
    cancelAnimationFrame(frame);
    canvas.remove();
    delete root.dataset.themeSweep;
    root.style.removeProperty("--theme-radius");
  }

  transition.ready.then(() => {
    if (cancelled) return;
    const start = performance.now();
    function tick(now) {
      const t = clamp((now - start)/1200);
      const p = t*t*(3 - 2*t);
      paint(dark ? p : 1-p);
      if (t < 1) frame = requestAnimationFrame(tick);
      else transition.skipTransition();
    }
    frame = requestAnimationFrame(tick);
  }, cleanup);
  transition.finished.then(cleanup, cleanup);
  return () => {
    transition.skipTransition();
    cleanup();
  };
}
