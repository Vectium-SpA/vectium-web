/* eslint-disable */
// @ts-nocheck
// Los dibujos animados de cada función, en SVG de 360 × 220. paso(n, t) depende solo de t.
// Los títulos y textos viven en src/sitio/textos/fuertes.ts.
import { O, P, S, $ } from './utiles.js';

const L = (a, b, t) => a + (b - a) * t,
  q = (n, s) => n.querySelector(s),
  qq = (n, s) => [...n.querySelectorAll(s)];
const at = (n, o) => {
    if (n) for (const k in o) n.setAttribute(k, o[k]);
  },
  tf = (n, v) => n && n.setAttribute('transform', v),
  op = (n, v) => n && n.setAttribute('opacity', Math.max(0, Math.min(1, v)).toFixed(3)),
  tx = (n, v) => {
    if (n && n.textContent !== v) n.textContent = v;
  };
const icg = (n, x, y, s = 1, c = 'var(--ink)') =>
  `<g transform="translate(${x - 12 * s} ${y - 12 * s}) scale(${s})" fill="none" stroke="${c}" stroke-width="${1.7 / Math.sqrt(s)}" stroke-linecap="round" stroke-linejoin="round"><path d="${P[n]}"/></g>`;
const caja = (x, y, w, h, r = 14, c = 'f') => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`,
  t = (x, y, s, z = 15, a = 'start', c = '') =>
    `<text x="${x}" y="${y}" font-size="${z}" text-anchor="${a}" class="${c}">${s}</text>`;
const F = {
  escaneo: {
    T: 5,
    svg: `<g class="pp" transform="translate(92 112) rotate(-7)"><rect x="-56" y="-84" width="112" height="168" rx="8" fill="#f6f7fa"/>${[-62, -36, -18, 0, 18, 44].map((y, i) => `<rect x="-42" y="${y}" width="${[44, 84, 70, 80, 58, 36][i]}" height="${i ? 6 : 10}" rx="3" fill="${i ? '#c4cbd8' : '#5b6780'}"/>`).join('')}<rect class="hz" x="-64" y="-90" width="128" height="3" fill="var(--ac)"/><rect class="hz2" x="-64" y="-130" width="128" height="40" fill="url(#hz)"/></g><path class="vi" d="M22 34V20h14M148 20h14v14M162 190v14h-14M36 204H22v-14" fill="none" stroke="var(--ac)" stroke-width="3" stroke-linecap="round"/>${[0, 1, 2].map((i) => `<g class="r${i}">${caja(196, 32 + i * 54, 144, 44, 13, 'f2')}<circle cx="216" cy="${54 + i * 54}" r="8" fill="var(--ac)" opacity="${1 - i * 0.28}"/><rect x="232" y="${46 + i * 54}" width="${[52, 40, 60][i]}" height="6" rx="3" class="s"/><rect x="232" y="${57 + i * 54}" width="30" height="5" rx="2.500" class="s" opacity=".5"/>${t(328, 60 + i * 54, '+' + [24, 12, 30][i], 16, 'end', 'b')}</g>`).join('')}<defs><linearGradient id="hz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--ac)" stop-opacity="0"/><stop offset="1" stop-color="var(--ac)" stop-opacity=".5"/></linearGradient></defs>`,
    paso: (n, x) => {
      const k = S(0.3, 2.1, x) * 178;
      tf(q(n, '.hz'), `translate(0 ${k})`);
      tf(q(n, '.hz2'), `translate(0 ${k})`);
      const v = 1 + 0.05 * Math.sin((x * 6.283) / 2.5);
      tf(q(n, '.vi'), `translate(92 112) scale(${v}) translate(-92 -112)`);
      [0, 1, 2].forEach((i) => {
        const o = O(1 + i * 0.4, 1.7 + i * 0.4, x) * (1 - S(4.6, 5, x)),
          g = q(n, '.r' + i);
        op(g, o);
        tf(g, `translate(${(1 - O(1 + i * 0.4, 1.7 + i * 0.4, x)) * -110} ${(1 - o) * (30 - i * 30)})`);
      });
    },
  },
  stock: {
    T: 6,
    svg: (() => {
      const c = (x, y, z, k) => {
        const X = 128 + (x - y) * 33,
          Y = 150 + (x + y) * 18 - z * 38;
        return `<g class="c${k}" data-y="0"><path d="M${X} ${Y - 36}l33 18-33 18-33-18z" class="ta"/><path d="M${X - 33} ${Y - 18}v35l33 18v-35z" class="iz"/><path d="M${X + 33} ${Y - 18}v35l-33 18v-35z" class="de"/></g>`;
      };
      let h = '',
        k = 0;
      for (let z = 0; z < 3; z++) for (let x = 0; x < 2; x++) for (let y = 0; y < 2; y++) h += c(x, y, z, k++);
      return h + `${t(344, 106, '', 58, 'end', 'b nn')}${t(344, 132, '', 14, 'end', 'su av')}`;
    })(),
    paso: (n, x) => {
      let v = 0;
      for (let k = 0; k < 12; k++) {
        const g = q(n, '.c' + k),
          j = 11 - k;
        let o = 1,
          y = 0;
        const s = 0.5 + j * 0.42;
        if (j < 7) {
          const a = S(s, s + 0.35, x);
          o = 1 - a;
          y = -26 * a;
        }
        const e = 4.2 + (6 - j) * 0.16,
          b = j < 7 ? O(e, e + 0.45, x) : 1;
        if (j < 7 && x > 4.2) {
          o = b;
          y = -70 * (1 - b);
        }
        op(g, o);
        tf(g, `translate(0 ${y})`);
        v += o;
      }
      const u = Math.round(v * 4);
      tx(q(n, '.nn'), u + '');
      const lo = u < 24;
      q(n, '.nn').style.fill = lo ? 'var(--al)' : '';
      tx(q(n, '.av'), x > 4.2 ? '✓' : lo ? '!' : '');
    },
  },
  utilidad: {
    T: 6,
    mano: 1,
    svg: `<circle cx="96" cy="104" r="68" fill="none" class="tr" stroke-width="17"/><circle class="an" cx="96" cy="104" r="68" fill="none" stroke="url(#mt)" stroke-width="17" stroke-linecap="round" stroke-dasharray="427.300" transform="rotate(-90 96 104)"/>${t(96, 114, '', 31, 'middle', 'b pc')}<defs><linearGradient id="mt"><stop stop-color="var(--ac)"/><stop offset="1" stop-color="var(--pl)"/></linearGradient></defs>${[0, 1, 2, 3, 4, 5].map((i) => `<rect class="b${i}" x="${198 + i * 25}" y="0" width="16" height="10" rx="6" fill="${i === 2 ? 'var(--ac)' : 'var(--pl)'}" opacity="${i === 2 ? 1 : 0.32}"/>`).join('')}<rect x="198" y="184" width="141" height="8" rx="4" class="tr2"/><circle class="kn" cy="188" r="13" fill="var(--ink)"/>${t(268, 164, '', 17, 'middle', 'b pr')}`,
    paso: (n, x) => {
      const k = n._k ?? 0.5 - 0.5 * Math.cos((x / 6) * 6.283),
        p = 8000 + k * 6000,
        m = 1 - 6000 / p;
      at(q(n, '.an'), { 'stroke-dashoffset': 427.3 * (1 - m) });
      tx(q(n, '.pc'), Math.round(m * 100) + ' %');
      tx(q(n, '.pr'), $(Math.round(p / 100) * 100));
      at(q(n, '.kn'), { cx: 198 + k * 141 });
      [62, 48, 0, 84, 40, 66].forEach((h, i) => {
        const a = i === 2 ? 20 + m * 170 : h * 0.95 + 6 * Math.sin(x + i);
        at(q(n, '.b' + i), { y: 138 - a, height: a });
      });
    },
    liga: (n) => {
      const s = q(n, 'svg'),
        f = (e) => {
          const r = s.getBoundingClientRect();
          n._k = Math.min(1, Math.max(0, (((e.clientX - r.left) / r.width) * 360 - 198) / 141));
        };
      s.style.touchAction = 'pan-y';
      s.onpointerdown = (e) => {
        f(e);
        try {
          s.setPointerCapture(e.pointerId);
        } catch {}
        s.onpointermove = f;
      };
      s.onpointerup = s.onpointercancel = () => (s.onpointermove = null);
    },
  },
  roles: {
    T: 6,
    mano: 1,
    svg: `${['gen', 'caja', 'stock'].map((i, k) => `<g class="u u${k}" data-k="${k}" style="cursor:pointer"><rect x="18" y="${18 + k * 64}" width="112" height="54" rx="27" class="f"/><circle cx="46" cy="${45 + k * 64}" r="17" class="ci"/>${icg(i, 46, 45 + k * 64, 0.74, 'var(--fo)')}${t(72, 50 + k * 64, ['Dueño', 'Caja', 'Bodega'][k], 14, 'start', 'b')}</g>`).join('')}${caja(156, 18, 186, 182, 20, 'f2')}${['Ventas', 'Caja', 'Inventario', 'Utilidades', 'Precios', 'Equipo'].map((x, i) => `<g class="m m${i}"><circle cx="182" cy="0" r="5" fill="var(--ac)"/>${t(198, 5, x, 14.5, 'start')}<path d="M314 -4l4 4 8-9" fill="none" stroke="var(--ok)" stroke-width="2.400" stroke-linecap="round"/></g>`).join('')}`,
    paso: (n, x) => {
      const k = n._r ?? Math.floor(x / 2) % 3,
        v = [
          [1, 1, 1, 1, 1, 1],
          [1, 1, 0, 0, 0, 0],
          [0, 0, 1, 0, 0, 0],
        ][k];
      n._y ??= [0, 0, 0, 0, 0, 0].map((_, i) => ({ y: 40 + i * 28, o: 1 }));
      let y = 40;
      v.forEach((a, i) => {
        const s = n._y[i];
        s.y += ((a ? y : y) - s.y) * 0.16;
        s.o += (a - s.o) * (a ? 0.14 : 0.34);
        if (a) y += 28;
        const g = q(n, '.m' + i);
        tf(g, `translate(${(1 - s.o) * 26} ${s.y})`);
        op(g, s.o);
      });
      [0, 1, 2].forEach((i) => q(n, '.u' + i).classList.toggle('on', i === k));
    },
    liga: (n) => qq(n, '.u').forEach((u) => (u.onclick = () => (n._r = +u.dataset.k))),
  },
  sinred: {
    T: 7,
    mano: 1,
    svg: `<g class="nu"><path d="M150 66a24 24 0 0 1 4-47 32 32 0 0 1 60-3 25 25 0 0 1 3 50z" class="f2"/><g class="wi">${icg('wifi', 182, 42, 1.25, 'var(--ac)')}</g><path class="xx" d="M168 30l28 26" stroke="var(--al)" stroke-width="4" stroke-linecap="round"/></g>${caja(96, 142, 172, 62, 18, 'f')}${t(182, 194, '', 13, 'middle', 'su es')}${Array.from({ length: 6 }, (_, i) => `<rect class="d${i}" x="-13" y="-9" width="26" height="18" rx="6" fill="var(--ac)"/>`).join('')}<path d="M182 76v56" class="tr" stroke-width="2" stroke-dasharray="3 7" stroke-linecap="round" fill="none"/>`,
    paso: (n, x) => {
      const off = n._off ?? (x > 1.2 && x < 4.6);
      n._f ??= 0;
      n._f += ((off ? 1 : 0) - n._f) * 0.12;
      op(q(n, '.xx'), n._f);
      op(q(n, '.wi'), 1 - 0.7 * n._f);
      n._c ??= Array.from({ length: 6 }, (_, i) => ({ y: 160, o: 0, p: i / 6 }));
      n._c.forEach((c, i) => {
        const g = q(n, '.d' + i),
          sx = 119 + i * 25;
        if (off) {
          c.p = Math.min(1, c.p + 0.02 / (1 + i * 0.55));
          const o = c.lleno ? 1 : 0;
          c.x = c.x ?? sx;
          c.x += (sx - c.x) * 0.14;
          c.y += (164 - c.y) * 0.14;
          c.t = (c.t || 0) + 1;
          c.o += ((c.t > i * 22 ? 1 : 0) - c.o) * 0.14;
          c.s = i * 0.16;
        } else {
          c.t = 0;
          c.s = c.s ?? i * 0.16;
          c.s += 0.0085;
          const k = c.s % 1;
          c.x = (c.x ?? 182) + (182 - (c.x ?? 182)) * 0.16;
          c.y = 158 - k * 92;
          c.o = S(0, 0.15, k) * (1 - S(0.8, 1, k));
        }
        tf(g, `translate(${c.x} ${c.y})`);
        op(g, c.o);
      });
      tx(q(n, '.es'), off ? (n._en ? 'Offline, saving' : 'Sin internet, guardando') : n._en ? 'All synced' : 'Todo sincronizado');
    },
    liga: (n) => {
      q(n, 'svg').style.cursor = 'pointer';
      q(n, 'svg').onclick = () => (n._off = !(n._off ?? false));
    },
  },
  web: {
    T: 5,
    svg: `${caja(14, 42, 168, 118, 14)}<rect x="14" y="42" width="38" height="118" rx="14" class="s" opacity=".16"/>${[0, 1, 2, 3].map((i) => `<rect x="24" y="${62 + i * 20}" width="18" height="6" rx="3" class="s" opacity=".5"/>`).join('')}<rect x="66" y="60" width="60" height="8" rx="4" class="s"/>${caja(66, 84, 98, 40, 12, 'f2')}${t(115, 110, '', 18, 'middle', 'b p1')}<rect class="gu" x="66" y="134" width="50" height="14" rx="7" fill="var(--ac)"/><path id="ca" d="M182 102C218 102 214 112 246 112" fill="none" class="tr" stroke-width="2.500" stroke-dasharray="4 6" stroke-linecap="round"/><circle class="pu" r="6" fill="var(--ac)"/><rect x="246" y="14" width="94" height="192" rx="20" class="f"/><rect x="278" y="22" width="30" height="7" rx="3.500" class="s"/><rect x="258" y="42" width="70" height="66" rx="12" fill="url(#mt2)"/><rect x="258" y="118" width="48" height="7" rx="3.500" class="s"/>${t(258, 148, '', 17, 'start', 'b p2')}<rect x="258" y="166" width="70" height="24" rx="12" fill="var(--ac)" opacity=".9"/><defs><linearGradient id="mt2" x2="1" y2="1"><stop stop-color="var(--pl)"/><stop offset="1" stop-color="var(--ac)"/></linearGradient></defs>`,
    paso: (n, x) => {
      const a = '$12.900',
        b = '$10.900',
        k = S(1.7, 2.5, x);
      tx(q(n, '.p1'), x < 0.7 ? a : x < 1.3 ? a.slice(0, 7 - Math.ceil((x - 0.7) * 8)) + '|' : b);
      at(q(n, '.gu'), { opacity: 0.5 + 0.5 * (S(1.4, 1.6, x) - S(1.7, 2, x)) });
      const c = q(n, '.pu'),
        u = 1 - k,
        X = u * u * u * 182 + 3 * u * u * k * 218 + 3 * u * k * k * 214 + k * k * k * 246,
        Y = u * u * u * 102 + 3 * u * u * k * 102 + 3 * u * k * k * 112 + k * k * k * 112;
      at(c, { cx: X, cy: Y });
      op(c, S(0, 0.1, k) * (1 - S(0.9, 1, k)));
      const p = q(n, '.p2');
      tx(p, x > 2.45 && x < 4.8 ? b : a);
      at(p, { 'font-size': 17 + 3 * (S(2.4, 2.6, x) - S(2.7, 3.1, x)) });
    },
  },
  pagos: {
    T: 5,
    svg: `<g class="ta1"><rect x="20" y="56" width="138" height="88" rx="15" fill="url(#mt3)"/><rect x="36" y="82" width="26" height="20" rx="5" fill="#e9eef8" opacity=".85"/><rect x="36" y="118" width="66" height="7" rx="3.500" fill="#fff" opacity=".6"/></g><defs><linearGradient id="mt3" x2="1" y2="1"><stop stop-color="var(--pl)"/><stop offset=".5" stop-color="var(--ac)"/><stop offset="1" stop-color="#17233d"/></linearGradient></defs>${caja(230, 34, 112, 152, 20, 'f2')}${icg('caja', 286, 74, 1.5, 'var(--ac)')}${t(286, 124, '', 21, 'middle', 'b sa')}${t(286, 150, 'Tu cuenta', 13, 'middle', 'su tc')}${[0, 1, 2, 3].map((i) => `<circle class="m${i}" r="7" fill="var(--ac)"/>`).join('')}<g class="ok"><circle cx="286" cy="186" r="17" fill="var(--ok)"/><path d="M278 186l6 6 11-12" fill="none" stroke="#06140d" stroke-width="3" stroke-linecap="round"/></g>`,
    paso: (n, x) => {
      tf(q(n, '.ta1'), `rotate(${-5 + 4 * Math.sin((x / 5) * 6.283)} 89 100)`);
      [0, 1, 2, 3].forEach((i) => {
        const k = S(0.7 + i * 0.22, 1.7 + i * 0.22, x),
          c = q(n, '.m' + i);
        at(c, { cx: L(150, 250, k), cy: 100 - Math.sin(k * 3.1416) * (34 - i * 8) });
        op(c, S(0, 0.1, k) * (1 - S(0.88, 1, k)));
      });
      tx(q(n, '.sa'), $(248000 + Math.round(O(1.6, 2.7, x) * 129) * 100));
      const o = O(2.5, 2.9, x) * (1 - S(4.6, 5, x)),
        g = q(n, '.ok');
      op(g, o);
      tf(g, `translate(286 186) scale(${0.4 + 0.6 * o}) translate(-286 -186)`);
      tx(q(n, '.tc'), n._en ? 'Your account' : 'Tu cuenta');
    },
  },
  chat: {
    T: 6,
    svg: [
      ['s', 18, 14, 176, 'Tienen hora para hoy?', 'Any slot today?'],
      ['y', 128, 64, 214, 'Sí, a las 17:00 o 18:30', 'Yes, 5:00 or 6:30'],
      ['s', 18, 114, 142, 'A las 18:30', '6:30 please'],
      ['y', 150, 164, 192, 'Listo, quedó agendado', 'Done, it is booked'],
    ]
      .map(
        (m, i) =>
          `<g class="b${i}"><rect x="${m[1]}" y="${m[2]}" width="${m[3]}" height="40" rx="20" class="${m[0] === 'y' ? 'ac' : 'f2'}"/><text x="${m[1] + 18}" y="${m[2] + 25}" font-size="14.500" data-en="${m[5]}" data-es="${m[4]}" ${m[0] === 'y' ? 'style="fill:var(--fo)"' : ''}>${m[4]}</text></g>`,
      )
      .join(''),
    paso: (n, x) =>
      [0, 1, 2, 3].forEach((i) => {
        const s = 0.2 + i * 0.95,
          o = O(s, s + 0.45, x) * (1 - S(5.6, 6, x)),
          g = q(n, '.b' + i),
          r = i % 2 ? 340 : 20;
        op(g, o);
        tf(g, `translate(${r} ${34 + i * 50}) scale(${0.7 + 0.3 * O(s, s + 0.45, x)}) translate(${-r} ${-34 - i * 50})`);
      }),
  },
  clave: {
    T: 6,
    svg: `<circle cx="180" cy="62" r="40" fill="none" class="tr" stroke-width="5"/><circle class="re" cx="180" cy="62" r="40" fill="none" stroke="var(--ac)" stroke-width="5" stroke-linecap="round" stroke-dasharray="251.300" transform="rotate(-90 180 62)"/>${icg('escudo', 180, 62, 1.7)}${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${32 + i * 50 + (i > 2 ? 6 : 0)}" y="130" width="42" height="58" rx="13" class="f2"/><g class="d${i}">${t(53 + i * 50 + (i > 2 ? 6 : 0), 169, '', 29, 'middle', 'b')}</g>`).join('')}`,
    paso: (n, x) => {
      const h = x % 3,
        c = x < 3 ? '482915' : '706348',
        a = x < 3 ? '706348' : '482915';
      at(q(n, '.re'), { 'stroke-dashoffset': 251.3 * (h / 3) });
      [0, 1, 2, 3, 4, 5].forEach((i) => {
        const k = S(i * 0.06, 0.3 + i * 0.06, h),
          g = q(n, '.d' + i);
        tx(g.firstChild, k > 0.5 ? c[i] : a[i]);
        tf(g, `translate(0 ${159 * (1 - Math.abs(k * 2 - 1))}) scale(1 ${Math.max(0.02, Math.abs(k * 2 - 1))})`);
      });
    },
  },
  impresora: {
    T: 5,
    svg: `<g clip-path="url(#ci)"><g class="tk"><path d="M118 92h124v150l-10.300-8-10.300 8-10.300-8-10.300 8-10.300-8-10.400 8-10.300-8-10.300 8-10.300-8-10.300 8-10.400-8-10.300 8z" fill="#f6f7fa"/>${[0, 1, 2, 3, 4].map((i) => `<rect x="134" y="${112 + i * 21}" width="${[56, 80, 66, 74, 44][i]}" height="${i ? 6 : 10}" rx="3" fill="${i ? '#bcc4d2' : '#4d5a74'}"/>${i ? `<rect x="214" y="${112 + i * 21}" width="14" height="6" rx="3" fill="#7e8aa3"/>` : ''}`).join('')}</g></g><clipPath id="ci"><rect x="100" y="93" width="160" height="140"/></clipPath><path d="M82 92V54a22 22 0 0 1 22-22h152a22 22 0 0 1 22 22v38a10 10 0 0 1-10 10H92a10 10 0 0 1-10-10z" class="me"/><rect x="108" y="86" width="144" height="7" rx="3.500" fill="#05070c"/><circle class="lu" cx="254" cy="56" r="5" fill="var(--ok)"/><rect x="104" y="52" width="58" height="8" rx="4" class="s" opacity=".45"/>`,
    paso: (n, x) => {
      const pasos = [0.3, 0.7, 1.1, 1.5, 1.9, 2.3];
      let k = 0;
      pasos.forEach((s) => (k += S(s, s + 0.22, x) / 6));
      const y = L(-150, -6, k),
        c = S(4, 4.7, x);
      tf(q(n, '.tk'), `translate(${c * 60} ${y + c * 90}) rotate(${c * 14} 180 160)`);
      op(q(n, '.tk'), 1 - c);
      op(q(n, '.lu'), x < 2.6 ? 0.4 + 0.6 * Math.abs(Math.sin(x * 9)) : 1);
    },
  },
  marca: {
    T: 6,
    svg: `<g class="gr" stroke="var(--ac)" stroke-width=".8" fill="none" opacity=".5"><circle cx="110" cy="110" r="82"/><circle cx="110" cy="110" r="50"/><path d="M28 110h164M110 28v164M52 52l116 116M168 52L52 168"/></g><rect class="ba" x="52" y="52" width="116" height="116" rx="32" fill="url(#mt4)"/><g class="lo"></g><defs><linearGradient id="mt4" x2="1" y2="1"><stop class="g1"/><stop offset="1" class="g2"/></linearGradient></defs>${[
      [230, 74, 46],
      [290, 80, 32],
      [330, 86, 18],
    ]
      .map(
        (c, i) =>
          `<g class="z${i}"><rect x="${c[0] - c[2] / 2}" y="${c[1] - c[2] / 2}" width="${c[2]}" height="${c[2]}" rx="${c[2] * 0.27}" fill="url(#mt4)"/><g class="lo" data-s="${c[2] / 116}" data-x="${c[0]}" data-y="${c[1]}"></g></g>`,
      )
      .join(
        '',
      )}${[0, 1, 2, 3].map((i) => `<circle class="k${i}" cx="${222 + i * 34}" cy="142" r="12"/>`).join('')}${t(208, 188, 'Aa Bb 123', 20, 'start', 'b')}`,
    paso: (n, x) => {
      const k = Math.floor(x / 1.5) % 4,
        M = [
          ['plato', '#ffb13d', '#e2552e', '#130c08', '#fff4e6'],
          ['hoja', '#8fb84a', '#3f7a43', '#f4f0e3', '#c65f2b'],
          ['bolsa', '#7a7cff', '#ef3f7f', '#ffffff', '#121a30'],
          ['tuerca', '#28d3b0', '#0f6d74', '#f2d64b', '#191e20'],
        ][k];
      if (n._m !== k) {
        n._m = k;
        at(q(n, '.g1'), { 'stop-color': M[1] });
        at(q(n, '.g2'), { 'stop-color': M[2] });
        qq(n, '.lo').forEach((g) => {
          const s = +(g.dataset.s || 1) * 2.9,
            X = +(g.dataset.x || 110),
            Y = +(g.dataset.y || 110);
          g.innerHTML = icg(M[0], X, Y, s, '#fff');
        });
        [1, 2, 3, 4].forEach((c, i) => q(n, '.k' + i).setAttribute('fill', M[c]));
      }
      const h = x % 1.5,
        o = O(0, 0.5, h);
      tf(q(n, '.ba'), `translate(110 110) scale(${0.86 + 0.14 * o}) translate(-110 -110)`);
      tf(q(n, '.gr'), `rotate(${(1 - o) * -30} 110 110)`);
      [0, 1, 2].forEach((i) => op(q(n, '.z' + i), O(0.1 + i * 0.1, 0.45 + i * 0.1, h)));
    },
  },
  guia: {
    T: 6,
    svg: `${caja(20, 24, 212, 134, 18, 'f2')}<g class="v"></g><rect class="cu" x="44" y="50" width="74" height="26" rx="9" fill="none" stroke="var(--ac)" stroke-width="3"/>${[0, 1, 2].map((i) => `<rect x="${50}" y="${56 + i * 32}" width="${[62, 86, 50][i]}" height="14" rx="7" class="s" opacity=".5"/><rect x="164" y="${56 + i * 32}" width="48" height="14" rx="7" class="s" opacity=".28"/>`).join('')}<path class="fl" d="M0 0l0 19 5-4.500 3.500 8 4-1.800-3.500-7.700 6.500-.5z" fill="var(--ink)" stroke="var(--fo)" stroke-width="1.500"/><rect x="20" y="176" width="212" height="6" rx="3" class="tr2"/><rect class="pg" x="20" y="176" width="1" height="6" rx="3" fill="var(--ac)"/>${[0, 1, 2].map((i) => `<g class="p${i}"><circle cx="270" cy="${48 + i * 54}" r="16" class="ci"/>${t(270, 53.5 + i * 54, i + 1, 15, 'middle', 'b nu')}<rect x="296" y="${40 + i * 54}" width="44" height="6" rx="3" class="s"/><rect x="296" y="${51 + i * 54}" width="30" height="6" rx="3" class="s" opacity=".45"/></g>`).join('')}`,
    paso: (n, x) => {
      const k = Math.min(2, Math.floor(x / 2)),
        h = x - k * 2,
        p = [
          [44, 50, 74],
          [44, 82, 98],
          [158, 114, 60],
        ],
        a = p[(k + 2) % 3],
        b = p[k],
        e = O(0, 0.7, h);
      at(q(n, '.cu'), { x: L(a[0], b[0], e), y: L(a[1], b[1], e), width: L(a[2], b[2], e) });
      tf(
        q(n, '.fl'),
        `translate(${L(a[0] + a[2], b[0] + b[2], e) - 14} ${L(a[1], b[1], e) + 18}) scale(${1 - 0.14 * (S(0.9, 1, h) - S(1.05, 1.2, h))})`,
      );
      at(q(n, '.pg'), { width: (x / 6) * 212 });
      [0, 1, 2].forEach((i) => {
        op(q(n, '.p' + i), i <= k ? 1 : 0.35);
        q(n, '.p' + i).classList.toggle('on', i === k);
      });
    },
  },
  contrato: {
    T: 5,
    svg: `<rect x="98" y="26" width="140" height="184" rx="12" fill="#dfe4ee" transform="rotate(7 168 118)" opacity=".5"/><rect x="92" y="18" width="146" height="190" rx="12" fill="#f8f9fc"/>${[42, 66, 82, 98, 114].map((y, i) => `<rect class="l${i}" x="112" y="${y}" width="${[58, 104, 94, 100, 66][i]}" height="${i ? 6 : 10}" rx="3" fill="${i ? '#c3cad8' : '#4a5772'}"/>`).join('')}<path d="M112 184h88" stroke="#aeb7c7" stroke-width="2"/><path class="fi" pathLength="1" d="M114 176c12-4 12-34 22-34 9 0-7 34 3 34 8 0 9-20 16-20 6 0-1 18 6 18 7 0 7-13 13-13 5 0 1 11 8 11" fill="none" stroke="#1b4fe0" stroke-width="3.500" stroke-linecap="round" stroke-dasharray="1"/><g class="se"><circle cx="262" cy="160" r="30" fill="var(--ok)"/><path d="M248 160l10 10 18-20" fill="none" stroke="#06140d" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`,
    paso: (n, x) => {
      [0, 1, 2, 3, 4].forEach((i) => {
        const w = [58, 104, 94, 100, 66][i];
        at(q(n, '.l' + i), { width: w * O(0.1 + i * 0.16, 0.7 + i * 0.16, x) });
      });
      at(q(n, '.fi'), { 'stroke-dashoffset': 1 - S(1.5, 2.8, x) });
      const o = O(2.9, 3.3, x) * (1 - S(4.7, 5, x)),
        g = q(n, '.se');
      op(g, o);
      tf(g, `translate(262 160) scale(${1.9 - 0.9 * o}) rotate(${(1 - o) * -30}) translate(-262 -160)`);
    },
  },
  reportes: {
    T: 5,
    svg: `${caja(20, 20, 200, 180, 18, 'f2')}${Array.from({ length: 7 }, (_, i) => `<rect class="b${i}" x="${40 + i * 24}" width="15" rx="5" fill="${i === 5 ? 'var(--ac)' : 'var(--pl)'}" opacity="${i === 5 ? 1 : 0.38}"/>`).join('')}<path class="li" pathLength="1" d="M47 122C70 118 78 84 95 90S126 118 143 100 172 42 191 50" fill="none" stroke="var(--ink)" stroke-width="3" stroke-dasharray="1" stroke-linecap="round"/>${['Excel', 'PDF', 'XML'].map((x, i) => `<g class="f${i}"><path d="M250 ${24 + i * 60}h54l18 16v30a6 6 0 0 1-6 6h-66a6 6 0 0 1-6-6v-40a6 6 0 0 1 6-6z" class="f"/><path d="M304 ${24 + i * 60}v16h18" fill="none" class="tr" stroke-width="2"/>${t(282, 57 + i * 60, x, 14.5, 'middle', 'b')}</g>`).join('')}`,
    paso: (n, x) => {
      [54, 76, 62, 96, 70, 128, 104].forEach((h, i) => {
        const a = h * O(0.1 + i * 0.08, 0.9 + i * 0.08, x);
        at(q(n, '.b' + i), { y: 182 - a, height: Math.max(1, a) });
      });
      at(q(n, '.li'), { 'stroke-dashoffset': 1 - S(0.8, 2.2, x) });
      [0, 1, 2].forEach((i) => {
        const o = O(1.7 + i * 0.3, 2.3 + i * 0.3, x);
        op(q(n, '.f' + i), o * (1 - S(4.7, 5, x)));
        tf(q(n, '.f' + i), `translate(${(1 - o) * -70} 0)`);
      });
    },
  },
  vivo: {
    T: 6,
    svg: `${caja(16, 16, 328, 188, 20, 'f2')}${[0, 1, 2, 3].map((i) => `<path d="M36 ${50 + i * 38}h288" class="tr" stroke-width="1"/>`).join('')}${[
      ['AM', 0, 40, 150],
      ['CA', 1, 90, 210],
      ['BO', 2, 60, 110],
      ['VE', 3, 170, 130],
    ]
      .map(
        (x, i) =>
          `<rect class="h${i}" x="${x[2] + 30}" y="${33 + i * 42}" width="${x[3]}" height="24" rx="12" fill="${i % 2 ? 'var(--pl)' : 'var(--ac)'}" opacity="${i % 2 ? 0.35 : 0.8}"/>`,
      )
      .join(
        '',
      )}${['Dueño', 'Caja', 'Bodega', 'Ventas'].map((x, i) => `<g class="c${i}"><path d="M0 0l0 17 4.500-4 3 7 3.600-1.500-3.100-7 6-.5z" fill="${['var(--ac)', 'var(--al)', 'var(--ok)', 'var(--pl)'][i]}"/><rect x="12" y="15" width="${x.length * 8.5 + 18}" height="23" rx="11.500" fill="${['var(--ac)', 'var(--al)', 'var(--ok)', 'var(--pl)'][i]}"/><text x="21" y="31" font-size="13" style="fill:#07101f;font-weight:650">${x}</text></g>`).join('')}`,
    paso: (n, x) => {
      const w = (x / 6) * 6.283;
      [
        [110, 40, 54, 14, 0],
        [230, 84, 46, 20, 1.7],
        [84, 126, 40, 16, 3],
        [236, 152, 44, 12, 4.4],
      ].forEach((c, i) =>
        tf(
          q(n, '.c' + i),
          `translate(${c[0] + c[2] * Math.sin(w + c[4])} ${c[1] + c[3] * Math.cos(w * (i % 2 ? 2 : 1) + c[4])})`,
        ),
      );
      [150, 210, 110, 130].forEach((v, i) => at(q(n, '.h' + i), { width: v * (0.72 + 0.28 * Math.sin(w + i * 1.3)) }));
    },
  },
  compras: {
    T: 6,
    svg: `<path d="M24 150C80 150 84 96 136 96S206 150 262 150h74" fill="none" class="tr" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round"/><path class="ru" pathLength="1" d="M24 150C80 150 84 96 136 96S206 150 262 150h74" fill="none" stroke="var(--ac)" stroke-width="4" stroke-dasharray="1" stroke-linecap="round"/>${[
      [24, 150],
      [136, 96],
      [336, 150],
    ]
      .map((c, i) => `<circle class="n${i}" cx="${c[0]}" cy="${c[1]}" r="10"/>`)
      .join(
        '',
      )}<g class="ca"><rect x="-26" y="-22" width="52" height="38" rx="12" fill="var(--ink)"/>${icg('cam2', 0, -3, 1.25, 'var(--fo)')}</g>${caja(190, 22, 150, 62, 16, 'f2')}${t(208, 48, 'Factura', 13, 'start', 'su')}${t(208, 70, '$184.000', 18, 'start', 'b')}<path class="su2" d="M306 62l9-12 9 12z" fill="var(--al)"/>${t(24, 190, 'Pedido', 13, 'start', 'su')}${t(336, 190, 'En tu bodega', 13, 'end', 'su')}`,
    paso: (n, x) => {
      const k = S(0.3, 4.6, x),
        r = q(n, '.ru');
      at(r, { 'stroke-dashoffset': 1 - k });
      if (!n._l) {
        try {
          r.removeAttribute('pathLength');
          n._l = r.getTotalLength();
          r.setAttribute('pathLength', 1);
        } catch {}
      }
      try {
        const o = r.getPointAtLength(n._l * k);
        tf(q(n, '.ca'), `translate(${o.x} ${o.y - 24})`);
      } catch {}
      [0, 0.4, 0.98].forEach((v, i) =>
        at(q(n, '.n' + i), { fill: k >= v ? 'var(--ac)' : 'var(--pl)', opacity: k >= v ? 1 : 0.4 }),
      );
      op(q(n, '.su2'), S(1.8, 2.1, x));
    },
  },
  cierre: {
    T: 5,
    svg: `<path d="M70 128h220l14 58a14 14 0 0 1-14 18H70a14 14 0 0 1-14-18z" class="me"/><g class="ga"><rect x="82" y="150" width="196" height="34" rx="8" fill="#0b1322"/>${[0, 1, 2, 3].map((i) => `<rect x="${90 + i * 46}" y="156" width="42" height="22" rx="5" fill="${['#7fb2ff', '#a9c6f2', '#c9d6ea', '#8fa6cc'][i]}"/>`).join('')}</g>${['tar', 'caja', 'fac'].map((k, i) => `<g class="r${i}">${caja(58, 14 + i * 36, 244, 31, 10, 'f2')}${icg(k, 78, 29.5 + i * 36, 0.72, 'var(--ac)')}<rect x="98" y="${26 + i * 36}" width="${[66, 50, 78][i]}" height="7" rx="3.500" class="s"/>${t(288, 35 + i * 36, '', 14.5, 'end', 'b v' + i)}</g>`).join('')}<g class="ok"><circle cx="180" cy="128" r="19" fill="var(--ok)"/><path d="M171 128l6 6 12-13" fill="none" stroke="#06140d" stroke-width="3.400" stroke-linecap="round"/></g>`,
    paso: (n, x) => {
      [142500, 386200, 97300].forEach((v, i) => {
        const o = O(0.1 + i * 0.22, 0.7 + i * 0.22, x),
          g = q(n, '.r' + i),
          b = S(2.2, 3, x) * (1 - S(4.5, 5, x));
        op(g, o * (1 - b * 0.75));
        tf(g, `translate(0 ${b * (96 - i * 30)}) scale(1)`);
        tx(q(n, '.v' + i), $(Math.round((v * O(0.3 + i * 0.2, 1.5 + i * 0.2, x)) / 100) * 100));
      });
      const o = O(2.9, 3.3, x) * (1 - S(4.6, 5, x)),
        g = q(n, '.ok');
      op(g, o);
      tf(g, `translate(180 128) scale(${0.4 + 0.6 * o}) translate(-180 -128)`);
    },
  },
  agenda: {
    T: 5,
    svg: `${caja(24, 20, 312, 184, 20, 'f2')}<rect x="24" y="20" width="312" height="34" rx="17" class="s" opacity=".12"/>${['L', 'M', 'M', 'J', 'V'].map((d, i) => t(66 + i * 57, 43, d, 14, 'middle', 'b')).join('')}${[0, 1, 2, 3].map((i) => `<path d="M38 ${88 + i * 34}h284" class="tr"/>`).join('')}${[
      [0, 62, 40],
      [1, 96, 58],
      [2, 66, 28],
      [3, 122, 44],
      [4, 70, 62],
    ]
      .map(
        (b, i) =>
          `<rect x="${42 + b[0] * 57}" y="${b[1]}" width="48" height="${b[2]}" rx="9" fill="${i % 2 ? 'var(--pl)' : 'var(--ac)'}" opacity="${i % 2 ? 0.4 : 0.75}"/>`,
      )
      .join(
        '',
      )}<g class="nv"><rect x="-24" y="-20" width="48" height="40" rx="10" fill="var(--ink)"/><path d="M-9 0l6 6 11-12" fill="none" stroke="var(--fo)" stroke-width="3" stroke-linecap="round"/></g>`,
    paso: (n, x) => {
      const a = [66, 40],
        P1 = [66 + 57, 122],
        P2 = [66 + 114, 122],
        k1 = S(0.3, 1.3, x),
        k2 = O(1.7, 2.3, x),
        s = x > 1.3 && x < 1.7 ? Math.sin((x - 1.3) * 60) * 5 : 0,
        g = q(n, '.nv');
      tf(g, `translate(${L(L(300, P1[0], k1), P2[0], k2) + s} ${L(L(-10, P1[1], k1), P2[1], k2)})`);
      op(g, S(0.2, 0.5, x) * (1 - S(4.6, 5, x)));
      g.firstChild.style.fill = x > 1.3 && x < 1.8 ? 'var(--al)' : x > 2.2 ? 'var(--ok)' : 'var(--ink)';
      op(g.lastChild, S(2.2, 2.4, x));
    },
  },
  codigos: {
    T: 5,
    svg: `<g class="et"><path d="M36 60h150l28 28v78a14 14 0 0 1-14 14H36a14 14 0 0 1-14-14V74a14 14 0 0 1 14-14z" fill="#f6f8fc"/><circle cx="188" cy="82" r="7" fill="#c3ccdc"/>${
      [3, 7, 4, 9, 3, 5, 8, 3, 6, 4, 9, 3, 5].reduce(
        (a, w, i) => {
          a.h += `<rect x="${a.x}" y="106" width="${w * 0.62}" height="46" fill="#18233c"/>`;
          a.x += w * 0.62 + 5.2;
          return a;
        },
        { x: 42, h: '' },
      ).h
    }<rect x="42" y="78" width="78" height="9" rx="4.500" fill="#56637e"/><rect x="42" y="160" width="46" height="7" rx="3.500" fill="#b7c1d3"/></g><rect class="la" x="24" y="0" width="188" height="3" rx="1.500" fill="#ff5d6c"/><rect class="lb" x="24" y="0" width="188" height="26" fill="#ff5d6c" opacity=".16"/><g class="fx">${caja(236, 66, 104, 104, 20, 'f2')}${icg('stock', 288, 102, 1.35, 'var(--ac)')}${t(288, 150, '$12.900', 16, 'middle', 'b')}</g>`,
    paso: (n, x) => {
      const y = 92 + 74 * (0.5 - 0.5 * Math.cos((Math.min(x, 2.1) / 2.1) * 6.283));
      at(q(n, '.la'), { y });
      at(q(n, '.lb'), { y: y - 26 });
      const v = 1 - S(2, 2.2, x);
      op(q(n, '.la'), v);
      op(q(n, '.lb'), v * 0.16);
      const o = O(1.9, 2.5, x) * (1 - S(4.6, 5, x));
      op(q(n, '.fx'), o);
      tf(q(n, '.fx'), `translate(${(1 - o) * -90} 0)`);
      tf(q(n, '.et'), `rotate(${-3 + 2 * Math.sin((x / 5) * 6.283)} 118 120)`);
    },
  },
  cotizacion: {
    T: 5.5,
    svg: `<g class="do"><rect x="26" y="34" width="112" height="152" rx="13" fill="#f8f9fc"/>${[54, 78, 94, 110].map((y, i) => `<rect x="42" y="${y}" width="${[48, 78, 66, 74][i]}" height="${i ? 6 : 10}" rx="3" fill="${i ? '#c3cad8' : '#4a5772'}"/>`).join('')}<rect x="42" y="146" width="40" height="9" rx="4.500" fill="#1b4fe0"/><rect x="92" y="146" width="30" height="9" rx="4.500" fill="#4a5772"/></g><path d="M146 110h70" class="tr" stroke-width="2.500" stroke-dasharray="4 7" stroke-linecap="round"/><g class="li"><rect x="-22" y="-14" width="44" height="28" rx="14" fill="var(--ac)"/>${icg('chat', 0, 0, 0.72, 'var(--fo)')}</g><rect x="226" y="14" width="98" height="192" rx="21" class="f"/><rect x="260" y="22" width="30" height="7" rx="3.500" class="s"/><g class="ce"><rect x="238" y="44" width="74" height="86" rx="11" fill="#f8f9fc"/><rect x="248" y="56" width="34" height="7" rx="3" fill="#4a5772"/><rect x="248" y="74" width="54" height="5" rx="2.500" fill="#c3cad8"/><rect x="248" y="86" width="46" height="5" rx="2.500" fill="#c3cad8"/><rect x="248" y="108" width="54" height="9" rx="4.500" fill="#1b4fe0"/></g><rect class="bo" x="238" y="144" width="74" height="30" rx="15" fill="var(--ac)"/><path class="ch" pathLength="1" d="M264 159l8 8 15-17" fill="none" stroke="var(--fo)" stroke-width="4" stroke-linecap="round" stroke-dasharray="1"/>`,
    paso: (n, x) => {
      const k = S(0.5, 1.5, x);
      tf(q(n, '.li'), `translate(${L(146, 226, k)} ${110 - Math.sin(k * 3.1416) * 26})`);
      op(q(n, '.li'), S(0.3, 0.5, x) * (1 - S(1.4, 1.6, x)));
      const o = O(1.5, 2, x) * (1 - S(5, 5.5, x));
      op(q(n, '.ce'), o);
      tf(q(n, '.ce'), `translate(0 ${(1 - o) * 26})`);
      const p = S(2.9, 3, x);
      q(n, '.bo').style.fill = p > 0.5 && x < 5.2 ? 'var(--ok)' : 'var(--ac)';
      tf(q(n, '.bo'), `translate(275 159) scale(${1 - 0.1 * (S(2.75, 2.9, x) - S(2.95, 3.15, x))}) translate(-275 -159)`);
      at(q(n, '.ch'), { 'stroke-dashoffset': 1 - S(3, 3.5, x) * (1 - S(5, 5.3, x)) });
    },
  },
  mesaqr: {
    T: 5.5,
    svg: `<ellipse cx="104" cy="172" rx="88" ry="24" class="f2"/><path d="M58 164l12-104a10 10 0 0 1 10-9h48a10 10 0 0 1 10 9l12 104z" fill="#f6f8fc"/><g transform="translate(76 68)">${['1110111', '1010101', '1110111', '0001000', '1110101', '1010010', '1110111'].map((f, y) => [...f].map((c, xx) => (c === '1' ? `<rect class="qz" x="${xx * 8}" y="${y * 8}" width="7.200" height="7.200" rx="1.800" fill="#18233c"/>` : '')).join('')).join('')}</g><rect x="84" y="136" width="40" height="8" rx="4" fill="#b7c1d3"/>${[0, 1, 2].map((i) => `<g class="p${i}">${caja(216, 28 + i * 56, 126, 47, 14, 'f2')}<circle cx="238" cy="${51.5 + i * 56}" r="10" fill="var(--ac)" opacity="${1 - i * 0.25}"/><rect x="258" y="${43 + i * 56}" width="${[60, 44, 54][i]}" height="7" rx="3.500" class="s"/><rect x="258" y="${55 + i * 56}" width="32" height="5" rx="2.500" class="s" opacity=".5"/></g>`).join('')}<circle class="pu" r="7" fill="var(--ac)"/>`,
    paso: (n, x) => {
      qq(n, '.qz').forEach((c, i) =>
        c.setAttribute('opacity', (0.35 + 0.65 * S(-0.1, 0.3, Math.sin(x * 2.285 - i * 0.22) + 0.6)).toFixed(2)),
      );
      const h = x % 1.5,
        i = Math.floor(x / 1.5),
        k = S(0.2, 0.9, h),
        c = q(n, '.pu');
      at(c, { cx: L(128, 216, k), cy: L(100, 51 + Math.min(i, 2) * 56, k) });
      op(c, i < 3 ? S(0.1, 0.3, h) * (1 - S(0.85, 1, h)) : 0);
      [0, 1, 2].forEach((j) => {
        const o = O(j * 1.5 + 0.85, j * 1.5 + 1.3, x) * (1 - S(5.1, 5.5, x));
        op(q(n, '.p' + j), 0.12 + 0.88 * o);
        tf(q(n, '.p' + j), `translate(${(1 - o) * 18} 0)`);
      });
    },
  },
  avisos: {
    T: 5,
    svg: `<rect x="112" y="10" width="136" height="206" rx="28" class="f"/><rect x="160" y="20" width="40" height="9" rx="4.500" class="s"/>${t(180, 66, '9:41', 27, 'middle', 'b')}${['caja', 'stock', 'cal'].map((k, i) => `<g class="a${i}"><rect x="56" y="${84 + i * 44}" width="248" height="38" rx="15" fill="var(--ink)" opacity=".96"/>${icg(k, 80, 103 + i * 44, 0.82, 'var(--fo)')}<rect x="104" y="${94 + i * 44}" width="${[96, 80, 110][i]}" height="7" rx="3.500" fill="var(--fo)" opacity=".85"/><rect x="104" y="${106 + i * 44}" width="${[150, 128, 92][i]}" height="5" rx="2.500" fill="var(--fo)" opacity=".4"/><circle cx="284" cy="${103 + i * 44}" r="5" fill="${['#2f7bff', '#ff9d3d', '#23b877'][i]}"/></g>`).join('')}`,
    paso: (n, x) =>
      [0, 1, 2].forEach((i) => {
        const s = 0.3 + i * 0.9,
          o = O(s, s + 0.5, x) * (1 - S(4.6, 5, x)),
          g = q(n, '.a' + i),
          cy = 103 + i * 44;
        op(g, o);
        tf(
          g,
          `translate(180 ${cy}) scale(${0.8 + 0.2 * O(s, s + 0.5, x)}) translate(-180 ${-cy - (1 - O(s, s + 0.5, x)) * -40})`,
        );
      }),
  },
  turnos: {
    T: 5,
    svg: `${caja(18, 22, 324, 176, 20, 'f2')}${['AM', 'CA', 'VE', 'RE'].map((k, i) => `<circle cx="48" cy="${52 + i * 39}" r="14" class="ci"/><text x="48" y="${56.5 + i * 39}" font-size="11.500" text-anchor="middle" style="fill:var(--fo);font-weight:700">${k}</text><rect x="74" y="${47 + i * 39}" width="180" height="10" rx="5" class="tr2"/><rect class="b${i}" x="0" y="${43 + i * 39}" width="10" height="18" rx="9" fill="${i % 2 ? 'var(--pl)' : 'var(--ac)'}"/>${t(328, 57 + i * 39, '', 14, 'end', 'b v' + i)}`).join('')}<path class="ah" d="M0 34v152" stroke="var(--al)" stroke-width="2.500" stroke-linecap="round"/>`,
    paso: (n, x) => {
      const k = x / 5;
      [
        [0.02, 0.5],
        [0.28, 0.62],
        [0.1, 0.38],
        [0.5, 0.48],
      ].forEach((b, i) => {
        const a = 74 + b[0] * 180,
          w = Math.max(18, Math.min(b[1], Math.max(0, k * 1.15 - b[0])) * 180);
        at(q(n, '.b' + i), { x: a, width: w });
        tx(q(n, '.v' + i), $(Math.round((w * [310, 240, 280, 190][i]) / 100) * 100));
      });
      at(q(n, '.ah'), { transform: `translate(${74 + Math.min(1, k * 1.15) * 180} 0)` });
      op(q(n, '.ah'), 1 - S(4.5, 5, x));
    },
  },
  reparto: {
    T: 6,
    svg: `${caja(18, 16, 324, 188, 20, 'f2')}<g opacity=".5"><path d="M18 74h324M18 142h324M92 16v188M182 16v188M268 16v188M40 204L150 16" class="tr" stroke-width="7" fill="none"/></g><path class="ru" pathLength="1" d="M56 176V142H182V74H268V44H306" fill="none" stroke="var(--ac)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1"/><circle cx="56" cy="178" r="9" fill="var(--pl)"/><g class="de"><path d="M306 44c-10-13-13-17-13-23a13 13 0 0 1 26 0c0 6-3 10-13 23z" fill="var(--al)"/><circle cx="306" cy="21" r="5" fill="#fff"/></g><g class="mo"><circle r="17" fill="var(--ink)"/>${icg('cam2', 0, 0, 0.95, 'var(--fo)')}</g>`,
    paso: (n, x) => {
      const k = S(0.3, 4.7, x),
        r = q(n, '.ru');
      at(r, { 'stroke-dashoffset': 1 - k });
      if (!n._l) {
        try {
          r.removeAttribute('pathLength');
          n._l = r.getTotalLength();
          r.setAttribute('pathLength', 1);
        } catch {}
      }
      try {
        const o = r.getPointAtLength(n._l * k);
        tf(q(n, '.mo'), `translate(${o.x} ${o.y})`);
      } catch {}
      const b = Math.abs(Math.sin(x * 3)) * (1 - S(4.4, 4.7, x)) * 5;
      tf(q(n, '.de'), `translate(0 ${-b})`);
    },
  },
  q_costo: {
    T: 4.5,
    svg: `<rect x="96" y="12" width="168" height="196" rx="16" fill="#f8f9fc"/><rect x="118" y="34" width="70" height="11" rx="5" fill="#4a5772"/>${[0, 1].map((i) => `<rect x="118" y="${68 + i * 26}" width="${[62, 34][i]}" height="8" rx="4" fill="#b7c1d3"/><rect class="v${i}" x="0" y="${68 + i * 26}" width="1" height="8" rx="4" fill="#7e8aa3"/>`).join('')}<path d="M118 124h124" stroke="#d5dbe6" stroke-width="2"/><rect x="118" y="142" width="44" height="12" rx="6" fill="#4a5772"/><rect class="to" x="0" y="140" width="1" height="16" rx="8" fill="#1b5fe8"/><g class="se"><circle cx="254" cy="186" r="23" fill="var(--ok)"/><path d="M244 186l7 7 13-14" fill="none" stroke="#06140d" stroke-width="4" stroke-linecap="round"/></g>`,
    paso: (n, x) => {
      [
        [56, 0.3],
        [32, 0.7],
      ].forEach((v, i) => {
        const w = v[0] * O(v[1], v[1] + 0.6, x);
        at(q(n, '.v' + i), { x: 242 - w, width: Math.max(1, w) });
      });
      const w = 72 * O(1.2, 1.9, x);
      at(q(n, '.to'), { x: 242 - w, width: Math.max(1, w) });
      const o = O(2, 2.4, x) * (1 - S(4.2, 4.5, x));
      op(q(n, '.se'), o);
      tf(q(n, '.se'), `translate(254 186) scale(${1.7 - 0.7 * o}) translate(-254 -186)`);
    },
  },
  q_plazo: {
    T: 5,
    svg: `${[0, 1, 2, 3].map((i) => `<rect x="${28 + i * 78}" y="${138 - i * 30}" width="70" height="${54 + i * 30}" rx="14" class="f2"/><rect class="e${i}" x="${28 + i * 78}" y="0" width="70" height="1" rx="14" fill="var(--ac)" opacity="${0.45 + i * 0.18}"/>`).join('')}<g class="ba"><path d="M0 0v-34" stroke="var(--ink)" stroke-width="3.500" stroke-linecap="round"/><path d="M0-34h24l-6 8 6 8H0z" fill="var(--al)"/></g>`,
    paso: (n, x) => {
      let c = 0;
      [0, 1, 2, 3].forEach((i) => {
        const h = (54 + i * 30) * O(0.2 + i * 0.8, 0.9 + i * 0.8, x);
        if (h > 20) c = i;
        at(q(n, '.e' + i), { y: 192 - h, height: Math.max(1, h) });
      });
      n._x = (n._x ?? 63) + (63 + c * 78 - (n._x ?? 63)) * 0.14;
      n._y = (n._y ?? 138) + (138 - c * 30 - (n._y ?? 138)) * 0.14;
      if (x < 0.1) {
        n._x = 63;
        n._y = 138;
      }
      tf(q(n, '.ba'), `translate(${n._x} ${n._y})`);
    },
  },
  q_sistema: {
    T: 4.5,
    svg: `<path d="M8 110H70" stroke="var(--pl)" stroke-width="9" stroke-linecap="round"/><path d="M290 110h62" stroke="var(--ac)" stroke-width="9" stroke-linecap="round"/><g class="a"><rect x="64" y="72" width="70" height="76" rx="18" fill="var(--pl)"/><path d="M134 94h22M134 126h22" stroke="var(--pl)" stroke-width="10" stroke-linecap="round"/></g><g class="b"><rect x="214" y="72" width="82" height="76" rx="18" fill="var(--ac)"/><path d="M216 94h14M216 126h14" stroke="var(--fo)" stroke-width="12" stroke-linecap="round" opacity=".6"/></g>${[0, 1, 2, 3, 4, 5].map((i) => `<path class="c" d="M180 110" stroke="var(--al)" stroke-width="4" stroke-linecap="round"/>`).join('')}`,
    paso: (n, x) => {
      const k = O(0.5, 1.3, x) * (1 - S(3.9, 4.5, x));
      tf(q(n, '.a'), `translate(${k * 58} 0)`);
      tf(q(n, '.b'), `translate(${k * -6} 0)`);
      const e = S(1.1, 1.25, x) * (1 - S(1.5, 1.9, x));
      qq(n, '.c').forEach((c, i) => {
        const a = (i / 6) * 6.283 + 0.5,
          r = 34 + 26 * S(1.1, 1.8, x);
        c.setAttribute('d', `M${206 + Math.cos(a) * r} ${110 + Math.sin(a) * r}l${Math.cos(a) * 14} ${Math.sin(a) * 14}`);
        op(c, e);
      });
    },
  },
  q_datos: {
    T: 4.5,
    svg: `<g class="ho">${[0, 1, 2].map((i) => `<g class="h${i}"><rect x="120" y="20" width="96" height="112" rx="11" fill="${['#cfe0fb', '#e4ecfa', '#f8f9fc'][i]}"/>${[0, 1, 2].map((j) => `<rect x="134" y="${40 + j * 22}" width="${[50, 66, 40][j]}" height="8" rx="4" fill="${j ? '#b7c1d3' : ['#1b5fe8', '#23b877', '#d9831a'][i]}"/>`).join('')}</g>`).join('')}</g><path d="M68 96h70l14 18h140a14 14 0 0 1 14 14v62a16 16 0 0 1-16 16H70a16 16 0 0 1-16-16v-80a14 14 0 0 1 14-14z" class="me"/><g class="ca"><rect x="160" y="146" width="42" height="34" rx="9" fill="#0d1626"/><path class="ar" d="M169 146v-9a12 12 0 0 1 24 0v9" fill="none" stroke="#0d1626" stroke-width="6"/></g>`,
    paso: (n, x) => {
      [0, 1, 2].forEach((i) => {
        const o = O(0.6 + i * 0.3, 1.4 + i * 0.3, x) * (1 - S(3.7, 4.3, x));
        tf(q(n, '.h' + i), `translate(${(i - 1) * 62 * o} ${74 - o * 78}) rotate(${(i - 1) * 9 * o} 168 76)`);
      });
      at(q(n, '.ar'), { transform: `translate(0 ${-9 * O(0.2, 0.6, x) * (1 - S(4.1, 4.4, x))})` });
    },
  },
  q_guia: {
    T: 5,
    svg: `<path d="M180 52c-30-18-72-20-116-8v128c44-12 86-10 116 8 30-18 72-20 116-8V44c-44-12-86-10-116 8z" fill="#f6f8fc"/><path d="M180 52v128" stroke="#cbd4e3" stroke-width="3"/>${[0, 1, 2].map((i) => `<g class="p${i}"><circle cx="90" cy="${78 + i * 32}" r="11" fill="#1b5fe8"/><path d="M85 ${78 + i * 32}l4 4 7-8" fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round"/></g><rect x="110" y="${74 + i * 32}" width="${[50, 42, 54][i]}" height="8" rx="4" fill="#b7c1d3"/>`).join('')}<g class="pl"><rect x="204" y="70" width="70" height="52" rx="10" fill="#cfe0fb"/><path d="M232 84l18 12-18 12z" fill="#1b5fe8"/></g><rect x="204" y="136" width="70" height="7" rx="3.500" fill="#d5dbe6"/><rect class="pr" x="204" y="136" width="1" height="7" rx="3.500" fill="#1b5fe8"/><rect x="204" y="152" width="44" height="7" rx="3.500" fill="#d5dbe6"/>`,
    paso: (n, x) => {
      [0, 1, 2].forEach((i) => {
        const o = O(0.5 + i * 1.2, 0.9 + i * 1.2, x) * (1 - S(4.7, 5, x)),
          g = q(n, '.p' + i),
          cy = 78 + i * 32;
        op(g, o);
        tf(g, `translate(90 ${cy}) scale(${o}) translate(-90 ${-cy})`);
      });
      at(q(n, '.pr'), { width: Math.max(1, 70 * Math.min(1, x / 4.5)) });
    },
  },
};
export const FUERTES = {
  F,
  ids: Object.keys(F),
  crear: (id, en) => {
    const f = F[id],
      n = document.createElement('div');
    n.className = 'fz';
    n.dataset.id = id;
    let h = f.svg;
    const u = id + Math.random().toString(36).slice(2, 6);
    h = h.replace(/id="(\w+)"/g, `id="$1${u}"`).replace(/url\(#(\w+)\)/g, `url(#$1${u})`);
    n.innerHTML = `<svg viewBox="0 0 360 220" aria-hidden="true">${h}</svg>`;
    n._en = en;
    if (en) qq(n, '[data-en]').forEach((x) => (x.textContent = x.dataset.en));
    n._t = Math.random() * 2;
    f.liga?.(n);
    f.paso(n, 0.01);
    return n;
  },
  paso: (n, dt) => {
    const f = F[n.dataset.id];
    n._t = (n._t + dt) % f.T;
    f.paso(n, n._t);
  },
  reinicia: (n) => (n._t = 0),
};
