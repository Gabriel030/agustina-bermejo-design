const KIND = {
  state: { badge: 'Estado no dibujado en el prototipo', line: '#b45309', fill: '#fffbeb', dia: '#fde68a', ink: '#78350f' },
  rule: { badge: 'Regla a confirmar con el dueño', line: '#7c3aed', fill: '#f5f3ff', dia: '#ddd6fe', ink: '#4c1d95' }
};

export function drawFlow(f, ctx) {
  const { M, stemOf, SCREENS, H, link, thumb } = ctx;
  const hasBoard = ctx.hasBoard || (() => true);
  const COLW = 600, X0 = 130, TOP = 330, ROWPAD = 190, TW = 420;
  const missing = [];
  const byId = {};
  for (const n of f.nodes) byId[n.id] = n;
  const isPend = (n) => n.type === 'pending' || (n.type === 'decision' && !!n.pend && (n.pendBy.length === 0 || n.pendBy.some((id) => byId[id] && byId[id].type === 'pending')));

  for (const n of f.nodes) {
    n.cx = X0 + TW / 2 + n.col * COLW;
    if (n.type === 'screen') {
      const d = hasBoard(n.ref) ? M[stemOf(n.ref, 'dl')] : null;
      n.d = d; n.scr = SCREENS.find((s) => s.k === n.ref);
      n.th = thumb(n.ref);
      n.thumbH = n.th ? n.th.h : 200; n.w = TW; n.h = n.thumbH + 96;
    } else if (n.type === 'decision') { n.w = 500; n.h = 310; }
    else if (n.type === 'end') { n.w = 400; n.h = 140; }
    else if (n.type === 'pending') { n.w = 420; n.h = 210; }
    else { n.w = 400; n.h = 120; }
  }
  const nrows = Math.max(...f.nodes.map((n) => n.row)) + 1;
  const rowH = Array.from({ length: nrows }, (_, r) => Math.max(0, ...f.nodes.filter((n) => n.row === r).map((n) => n.h)));
  const rowY = []; let acc = TOP;
  for (let r = 0; r < nrows; r++) { rowY.push(acc); acc += (rowH[r] || 120) + ROWPAD; }
  for (const n of f.nodes) { n.cy = rowY[n.row] + (rowH[n.row] || 120) / 2; n.l = Math.round(n.cx - n.w / 2); n.t = Math.round(n.cy - n.h / 2); }
  const ncols = Math.max(...f.nodes.map((n) => n.col)) + 1;
  const W = X0 + ncols * COLW + 60, HH = acc + 180;

  const port = (n, s) => ({ r: [n.l + n.w, n.t + n.h / 2], l: [n.l, n.t + n.h / 2], t: [n.l + n.w / 2, n.t], b: [n.l + n.w / 2, n.t + n.h] }[s]);
  const horiz = (s) => s === 'r' || s === 'l';
  let arrows = '', labels = '', hid = 0;
  const SW = 3;

  for (const e of f.edges) {
    const a = byId[e.from], b = byId[e.to];
    if (!a || !b) throw new Error(`arista inválida ${e.from}->${e.to}`);
    const pa = isPend(a), pb = isPend(b);
    const pend = pa || pb || !!e.hold;
    const kd = (pa && a.tipo === 'rule') || (pb && b.tipo === 'rule') ? 'rule' : 'state';
    const col = e.loop && !pend ? '#ea580c' : pend ? KIND[kd].line : '#475569';
    const dash = e.loop || pend ? 'stroke-dasharray: 10 8; ' : '';
    const [sa, sb] = e.s || (a.row === b.row ? ['r', 'l'] : a.row < b.row ? ['b', 't'] : ['t', 'b']);
    const P0 = port(a, sa), P3 = port(b, sb);
    let pts;
    if (e.loop && sa === sb && (sa === 'b' || sa === 't')) {
      const dy = (e.dy || 80) + 30;
      const yo = sa === 'b' ? Math.max(P0[1], P3[1]) + dy : Math.min(P0[1], P3[1]) - dy;
      pts = [P0, [P0[0], yo], [P3[0], yo], P3];
    } else if (horiz(sa) && horiz(sb)) {
      if (Math.abs(P0[1] - P3[1]) < 2) pts = [P0, P3];
      else { const xm = Math.round((P0[0] + P3[0]) / 2); pts = [P0, [xm, P0[1]], [xm, P3[1]], P3]; }
    } else if (!horiz(sa) && !horiz(sb)) {
      if (Math.abs(P0[0] - P3[0]) < 2) pts = [P0, P3];
      else { const ym = Math.round((P0[1] + P3[1]) / 2); pts = [P0, [P0[0], ym], [P3[0], ym], P3]; }
    } else if (horiz(sa)) pts = [P0, [P3[0], P0[1]], P3];
    else pts = [P0, [P0[0], P3[1]], P3];
    pts = pts.map((p) => [Math.round(p[0]), Math.round(p[1])]);
    const segs = [];
    for (let i = 0; i < pts.length - 1; i++) { const [x1, y1] = pts[i], [x2, y2] = pts[i + 1]; if (x1 !== x2 || y1 !== y2) segs.push([x1, y1, x2, y2]); }
    const last = segs.length - 1;
    segs.forEach((sg, i) => {
      let [x1, y1, x2, y2] = sg;
      const head = i === last;
      if (head) { if (x1 === x2) y2 += y2 > y1 ? -1 : 1; else x2 += x2 > x1 ? -1 : 1; }
      const hh = head ? 8 : 0;
      const aria = head ? `role="img" aria-label="De ${H(a.label || a.q || a.id)} a ${H(b.label || b.q || b.id)}${e.label ? ': ' + H(e.label) : ''}"` : 'aria-hidden="true"';
      const style = `position: absolute; overflow: visible; fill: none; stroke: ${col}; stroke-width: ${SW}; stroke-linecap: round; stroke-linejoin: round; ${dash}`;
      const defs = head ? `<defs><marker id="dc-arrow-head-filled-${++hid}" orient="auto" markerWidth="5" markerHeight="5" refX="2" refY="2" overflow="visible"><path d="M0 0 L4 2 L0 4 Z" fill="${col}" stroke="none" style="stroke: none; fill: ${col}; fill: context-stroke"/></marker></defs>` : '';
      const mk = head ? ` marker-end="url(#dc-arrow-head-filled-${hid})"` : '';
      if (y1 === y2) {
        const n = Math.abs(x2 - x1), x = Math.min(x1, x2), right = x2 > x1;
        const d = right ? `M 0 6 L ${n - hh} 6` : `M ${n} 6 L ${hh} 6`;
        arrows += `<svg ${aria} width="${n}" height="12" viewBox="0 0 ${n} 12" preserveAspectRatio="none" style="${style} left: ${x}px; top: ${y1 - 6}px; width: ${n}px; height: 12px">${defs}<path d="${d}"${mk}></path></svg>`;
      } else {
        const n = Math.abs(y2 - y1), y = Math.min(y1, y2), down = y2 > y1;
        const d = down ? `M 6 0 L 6 ${n - hh}` : `M 6 ${n} L 6 ${hh}`;
        arrows += `<svg ${aria} width="12" height="${n}" viewBox="0 0 12 ${n}" preserveAspectRatio="none" style="${style} left: ${x1 - 6}px; top: ${y}px; width: 12px; height: ${n}px">${defs}<path d="${d}"${mk}></path></svg>`;
      }
    });
    if (e.label) {
      let best = segs[0], bl = 0;
      for (const sg of segs) { const l = Math.abs(sg[2] - sg[0]) + Math.abs(sg[3] - sg[1]); if (l > bl) { bl = l; best = sg; } }
      const w = Math.round(e.label.length * 11.4 + 28);
      const [x1, y1, x2, y2] = best;
      const pill = `height: 32px; box-sizing: border-box; padding: 0 12px; border-radius: 16px; background: #ffffff; border: 2px solid ${col}; color: ${col}; font: ${pend ? 'italic ' : ''}700 19px/28px Manrope, sans-serif; white-space: nowrap; text-align: center`;
      if (y1 === y2) {
        const mx = (x1 + x2) / 2;
        labels += `<div style="position: absolute; left: ${Math.round(mx - w / 2)}px; top: ${y1 - 46}px; width: ${w}px; ${pill}">${H(e.label)}</div>`;
      } else {
        const my = (y1 + y2) / 2;
        labels += `<div style="position: absolute; left: ${x1 + 16}px; top: ${Math.round(my - 16)}px; width: ${w}px; ${pill}">${H(e.label)}</div>`;
      }
    }
  }

  let cards = '', hots = '';
  for (const n of f.nodes) {
    const pos = `position: absolute; left: ${n.l}px; top: ${n.t}px; width: ${n.w}px; height: ${n.h}px; box-sizing: border-box;`;
    if (n.type === 'screen') {
      const img = n.th ? `<img src="${n.th.src}" alt="" width="${n.th.w}" height="${n.th.h}" style="display: block; width: ${n.th.w}px; height: ${n.th.h}px">` : '';
      cards += `<div style="${pos} background: #ffffff; border: 2px solid #cbd5e1; border-radius: 14px; overflow: hidden; box-shadow: 0 2px 6px rgba(15, 23, 42, 0.16)"><div style="position: relative; width: ${n.w}px; height: ${n.thumbH}px; overflow: hidden; background: #f1f5f9; border-bottom: 1px solid #e2e8f0">${img}</div><div style="padding: 10px 14px; font: 700 20px/25px Manrope, sans-serif; color: #111827">${H(n.label)}<br><span style="font-weight: 600; font-size: 15px; color: #4b5563">#${H(n.scr ? n.scr.h : n.ref)}${n.wasPending ? ' · antes pendiente, ya dibujado' : ''}</span></div></div>`;
      if (n.d) hots += `<a href="${link(n.ref)}" aria-label="Abrir ${H(n.label)}" style="position: absolute; left: ${n.l}px; top: ${n.t}px; width: ${n.w}px; height: ${n.thumbH}px; display: block; box-sizing: border-box; border: 3px solid #ff6b1a; border-radius: 14px 14px 0 0; background: rgba(255, 107, 26, 0.06)"></a><div aria-hidden="true" style="position: absolute; left: ${n.l + 10}px; top: ${n.t + 10}px; padding: 0 12px; height: 30px; border-radius: 15px; background: #ff6b1a; color: #ffffff; font: 800 16px/30px Manrope, sans-serif; pointer-events: none">▶ Play</div>`;
    } else if (n.type === 'decision') {
      const pend = isPend(n);
      const k = KIND[n.tipo] || KIND.state;
      cards += `<div style="${pos} display: flex; align-items: center; justify-content: center; text-align: center; padding: 0 130px; background: ${pend ? k.dia : '#dbeafe'}; color: ${pend ? k.ink : '#1e3a8a'}; clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%)"><span style="font: 700 21px/26px Manrope, sans-serif">${H(n.q)}${pend ? `<br><span style="display: block; margin-top: 6px; font: 800 13px/16px Manrope, sans-serif; text-transform: uppercase; letter-spacing: 0.04em">${H(k.badge)}</span><i style="font: 600 15px/18px Manrope, sans-serif">${H(n.pend)}</i>` : ''}</span></div>`;
      if (pend) missing.push({ type: n.tipo === 'rule' ? 'regla a confirmar con el dueño' : 'estado no dibujado en el prototipo', node: n.q, route: '', state: `Decisión sin ramas dibujadas: ${n.pend}` });
    } else if (n.type === 'end') {
      cards += `<div style="${pos} display: flex; align-items: center; justify-content: center; text-align: center; padding: 8px 18px; background: #dcfce7; color: #14532d; border: 3px solid #16a34a; border-radius: 70px; font: 700 20px/25px Manrope, sans-serif"><span>${H(n.label)}</span></div>`;
    } else if (n.type === 'pending') {
      const k = KIND[n.tipo] || KIND.state;
      cards += `<div style="${pos} display: flex; align-items: center; justify-content: center; text-align: center; padding: 10px 16px; background: ${k.fill}; color: ${k.ink}; border: 3px dashed ${k.line}; border-radius: 14px"><span><span style="display: block; margin-bottom: 6px; font: 800 13px/16px Manrope, sans-serif; text-transform: uppercase; letter-spacing: 0.04em; color: ${k.line}">${H(k.badge)}</span><span style="font: 700 20px/25px Manrope, sans-serif">${H(n.label)}</span><br><i style="font: 600 15px/19px Manrope, sans-serif">${H(n.note || '')}</i></span></div>`;
      missing.push({ type: n.tipo === 'rule' ? 'regla a confirmar con el dueño' : 'estado no dibujado en el prototipo', node: n.label, route: n.miss ? n.miss.route : '', state: n.miss ? n.miss.state : n.note });
    } else {
      cards += `<div style="${pos} display: flex; align-items: center; justify-content: center; text-align: center; padding: 8px 18px; background: #ffedd5; color: #7c2d12; border: 3px solid #ea580c; border-radius: 18px; font: 700 20px/25px Manrope, sans-serif"><span>${H(n.label)}</span></div>`;
    }
  }
  const lg = (c, t, dash) => `<span style="display: inline-flex; align-items: center; gap: 8px"><span style="display: inline-block; width: 28px; height: 0; border-top: 3px ${dash ? 'dashed' : 'solid'} ${c}"></span><span style="color: ${c}">${t}</span></span>`;
  const html = `<div style="position: relative; width: ${W}px; height: ${HH}px; background: #ffffff; font-family: Manrope, sans-serif">
<div style="position: absolute; left: 64px; top: 40px; font: 800 44px/52px Manrope, sans-serif; color: #111827">${H(f.title)}</div>
<div style="position: absolute; left: 64px; top: 110px; width: ${Math.min(W - 128, 2600)}px; font: 500 22px/30px Manrope, sans-serif; color: #374151">${H(f.intro)}</div>
<div style="position: absolute; left: 64px; top: 232px; display: flex; flex-wrap: wrap; gap: 14px 36px; font: 700 18px/24px Manrope, sans-serif"><span style="color: #1e3a8a">◆ Decisión</span><span style="color: #14532d">⬭ Fin</span>${lg('#ea580c', '↺ Bucle de reintento', true)}${lg('#b45309', 'Estado no dibujado en el prototipo', true)}${lg('#7c3aed', 'Regla a confirmar con el dueño', true)}<span style="color: #c2410c">▶ Play abre la pantalla real</span></div>
${arrows}${cards}${labels}${hots}
</div>`;
  return { w: W, h: HH, html, missing };
}
