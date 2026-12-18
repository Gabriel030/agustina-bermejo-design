export async function makeEncoder(browser) {
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  await page.setContent('<!doctype html><body></body>');
  let chain = Promise.resolve();
  const run = (fn) => { const p = chain.then(fn); chain = p.catch(() => {}); return p; };
  const encode = (buf, o) => run(async () => {
    const b64 = buf.toString('base64');
    const out = await page.evaluate(async ({ b64, mime, o }) => {
      const img = new Image();
      await new Promise((ok, ko) => { img.onload = ok; img.onerror = ko; img.src = `data:${mime};base64,${b64}`; });
      const sw = img.naturalWidth, sh = img.naturalHeight;
      const tw = o.maxW ? Math.min(sw, o.maxW) : sw;
      const k = tw / sw;
      const cropH = o.cropH ? Math.min(sh, Math.round(o.cropH * (sw / (o.refW || sw)))) : sh;
      const th = Math.max(1, Math.round(cropH * k));
      const cv = document.createElement('canvas');
      cv.width = tw; cv.height = th;
      const c = cv.getContext('2d');
      c.imageSmoothingQuality = 'high';
      c.drawImage(img, 0, 0, sw, cropH, 0, 0, tw, th);
      const url = cv.toDataURL('image/webp', o.q || 0.8);
      return { b64: url.slice(url.indexOf(',') + 1), w: tw, h: th };
    }, { b64, mime: o.mime || 'image/png', o });
    return { buf: Buffer.from(out.b64, 'base64'), w: out.w, h: out.h };
  });
  return { encode, close: () => ctx.close() };
}
