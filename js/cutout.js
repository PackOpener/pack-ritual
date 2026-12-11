// Cuts the white studio background out of a wrapper photo, in the browser.
// The white that touches the photo's edge becomes transparent; shiny spots inside
// the silver crimp are kept; the empty margin is trimmed. Resolves to
// { src, ar } with a PNG data URL, or null when the photo can't be read
// (for example when its server doesn't allow it to be read by a page).

const WHITE_MIN = 242;   // every channel at least this bright
const GREY_SPREAD = 14;  // and close to grey

export function cutoutPixels(data, w, h) {
  const n = w * h;
  const white = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    const r = data[i * 4], g = data[i * 4 + 1], b = data[i * 4 + 2];
    const lo = Math.min(r, g, b), hi = Math.max(r, g, b);
    if (lo >= WHITE_MIN && hi - lo <= GREY_SPREAD) white[i] = 1;
  }
  // flood the white in from the edges
  const bg = new Uint8Array(n);
  const stack = [];
  const seed = (i) => { if (white[i] && !bg[i]) { bg[i] = 1; stack.push(i); } };
  for (let x = 0; x < w; x++) { seed(x); seed((h - 1) * w + x); }
  for (let y = 0; y < h; y++) { seed(y * w); seed(y * w + w - 1); }
  while (stack.length) {
    const i = stack.pop(), x = i % w;
    if (x > 0) seed(i - 1);
    if (x < w - 1) seed(i + 1);
    if (i >= w) seed(i - w);
    if (i < n - w) seed(i + w);
  }
  // keep a pixel when the pack lies on both sides of it across its row and down
  // its column: this fills shiny spots the flood reached but keeps the crimp's teeth
  const rowLo = new Int32Array(h).fill(-1), rowHi = new Int32Array(h).fill(-1);
  const colLo = new Int32Array(w).fill(-1), colHi = new Int32Array(w).fill(-1);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (bg[y * w + x]) continue;
      if (rowLo[y] < 0) rowLo[y] = x;
      rowHi[y] = x;
      if (colLo[x] < 0) colLo[x] = y;
      colHi[x] = y;
    }
  }
  const fg = new Uint8Array(n);
  let minX = w, minY = h, maxX = -1, maxY = -1;
  for (let y = 0; y < h; y++) {
    if (rowLo[y] < 0) continue;
    for (let x = rowLo[y]; x <= rowHi[y]; x++) {
      if (colLo[x] >= 0 && y >= colLo[x] && y <= colHi[x]) {
        fg[y * w + x] = 1;
        if (x < minX) minX = x; if (x > maxX) maxX = x;
        if (y < minY) minY = y; if (y > maxY) maxY = y;
      }
    }
  }
  // soften the edge a little: alpha is the share of foreground in the 3x3 around it
  const alpha = new Uint8ClampedArray(n);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let s = 0, c = 0;
      for (let dy = -1; dy <= 1; dy++) {
        const yy = y + dy; if (yy < 0 || yy >= h) continue;
        for (let dx = -1; dx <= 1; dx++) {
          const xx = x + dx; if (xx < 0 || xx >= w) continue;
          s += fg[yy * w + xx]; c++;
        }
      }
      alpha[y * w + x] = fg[y * w + x] ? Math.round(255 * Math.max(s / c, 0.5)) : (s ? Math.round(255 * s / c / 3) : 0);
    }
  }
  if (maxX < 0) return null;
  return { alpha, box: { x: minX, y: minY, w: maxX - minX + 1, h: maxY - minY + 1 } };
}

export function cutoutImage(url) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    const done = (v) => { clearTimeout(timer); resolve(v); };
    const timer = setTimeout(() => done(null), 15000);
    img.onerror = () => done(null);
    img.onload = () => {
      try {
        const w = img.naturalWidth, h = img.naturalHeight;
        const cv = document.createElement('canvas');
        cv.width = w; cv.height = h;
        const ctx = cv.getContext('2d', { willReadFrequently: true });
        ctx.drawImage(img, 0, 0);
        const pix = ctx.getImageData(0, 0, w, h); // throws if the photo can't be read
        const res = cutoutPixels(pix.data, w, h);
        if (!res) return done(null);
        for (let i = 0; i < w * h; i++) pix.data[i * 4 + 3] = res.alpha[i];
        ctx.putImageData(pix, 0, 0);
        const { box } = res;
        const out = document.createElement('canvas');
        out.width = box.w; out.height = box.h;
        out.getContext('2d').drawImage(cv, box.x, box.y, box.w, box.h, 0, 0, box.w, box.h);
        done({ src: out.toDataURL('image/png'), ar: box.w / box.h });
      } catch (e) {
        done(null);
      }
    };
    img.src = url;
  });
}
