/* eslint-disable */
// @ts-nocheck
// Paneles de ejemplo dibujados en HTML: ningún dato es de un cliente. Cada vista tiene html(datos) y paso(raiz, t).
import { O, S, $, ic } from './utiles.js';

const RUB = {
  base: {
    n: 'Tu negocio',
    i: 'caja',
    p: [
      ['Producto uno', 12900, 42, 38],
      ['Producto dos', 8500, 18, 51],
      ['Producto tres', 21900, 7, 29],
      ['Producto cuatro', 5400, 64, 46],
      ['Producto cinco', 15200, 23, 34],
      ['Producto seis', 9900, 31, 40],
    ],
    c: ['#7fb2ff', '#a9c0e6', '#5b86d6', '#c8d6ee', '#6f9be0', '#8fa9d4'],
    ped: 'Pedido',
    sitio: 'Tu tienda',
  },
  resto: {
    n: 'Tu restaurante',
    i: 'plato',
    p: [
      ['Plato de la casa', 12900, 42, 61],
      ['Tabla para dos', 18500, 18, 54],
      ['Hamburguesa', 9900, 7, 48],
      ['Limonada', 3900, 64, 72],
      ['Postre del día', 5200, 23, 58],
      ['Café', 2400, 31, 70],
    ],
    c: ['#ff9a3d', '#e2552e', '#c9843a', '#ffd45c', '#b8523c', '#8a5a3a'],
    ped: 'Mesa',
    sitio: 'Tu carta',
  },
  vivero: {
    n: 'Tu vivero',
    i: 'hoja',
    p: [
      ['Limonero injertado', 14900, 42, 38],
      ['Lavanda', 4500, 18, 51],
      ['Tierra de hoja', 6900, 7, 32],
      ['Olivo', 32900, 12, 44],
      ['Macetero greda', 11200, 23, 40],
      ['Riego por goteo', 9900, 31, 36],
    ],
    c: ['#8fb84a', '#8a78c8', '#8a6242', '#7f9a62', '#c8703f', '#4f94a8'],
    ped: 'Venta',
    sitio: 'Tu catálogo',
  },
  tienda: {
    n: 'Tu tienda',
    i: 'bolsa',
    p: [
      ['Polera básica', 12900, 42, 52],
      ['Jeans recto', 29900, 18, 47],
      ['Zapatilla urbana', 45900, 7, 39],
      ['Gorro', 8900, 64, 58],
      ['Mochila', 34900, 23, 44],
      ['Calcetines', 3900, 31, 61],
    ],
    c: ['#7a7cff', '#3f57c9', '#ef5f93', '#ffb23f', '#39b6a5', '#9a6be0'],
    ped: 'Venta',
    sitio: 'Tu vitrina',
  },
  kiuw: {
    n: 'Kiuw',
    i: 'plato',
    p: [
      ['Roll de la casa', 8900, 42, 61],
      ['Tabla para dos', 18500, 18, 54],
      ['Hamburguesa', 7900, 7, 48],
      ['Gohan', 6900, 64, 58],
      ['Gyozas', 4900, 23, 62],
      ['Limonada', 3200, 31, 71],
    ],
    c: ['#f2b630', '#ef5a41', '#b8742c', '#f3a6c2', '#d9c29a', '#9cc85a'],
    ped: 'Mesa',
    sitio: 'La carta',
  },
  mhj: {
    n: 'Mercado Huerto y Jardín',
    i: 'hoja',
    p: [
      ['Limonero injertado', 14900, 42, 38],
      ['Lavanda', 4500, 18, 51],
      ['Tierra de hoja', 6900, 7, 32],
      ['Palto', 24900, 12, 44],
      ['Macetero de greda', 11200, 23, 40],
      ['Riego por goteo', 9900, 31, 36],
    ],
    c: ['#8fb84a', '#8a78c8', '#8a6242', '#5f8f4a', '#c8703f', '#4f94a8'],
    ped: 'Venta',
    sitio: 'Catálogo',
  },
  yoyos: {
    n: "Yoyo's",
    i: 'plato',
    p: [
      ['Pizza familiar', 14900, 42, 57],
      ['Pizza individual', 6900, 18, 52],
      ['Tabla', 12900, 7, 49],
      ['Ceviche', 11900, 14, 44],
      ['Schop', 3500, 53, 63],
      ['Pisco sour', 4000, 31, 66],
    ],
    c: ['#ffcc03', '#ff7a3d', '#be1622', '#2bd4ff', '#ffb52e', '#ff2e88'],
    ped: 'Mesa',
    sitio: 'La carta',
  },
  taller: {
    n: 'Tu taller',
    i: 'tuerca',
    p: [
      ['Cambio de aceite', 34900, 42, 45],
      ['Pastillas de freno', 28900, 18, 38],
      ['Batería', 62900, 7, 27],
      ['Filtro de aire', 11900, 64, 49],
      ['Alineación', 24900, 23, 66],
      ['Ampolleta', 5900, 31, 53],
    ],
    c: ['#28d3b0', '#f2d64b', '#7d95a0', '#5fb7e6', '#e08b3f', '#d6e36a'],
    ped: 'Orden',
    sitio: 'Tu página',
  },
};
const q = (r, s) => r.querySelector(s),
  qq = (r, s) => [...r.querySelectorAll(s)],
  tx = (n, v) => {
    if (n && n.textContent !== v) n.textContent = v;
  },
  st = (n, k, v) => {
    if (n) n.style[k] = v;
  },
  cl = (n, c, v) => n && n.classList.toggle(c, v);
const MENU = [
  ['inicio', 'casa', 'Inicio'],
  ['caja', 'caja', 'Caja'],
  ['stock', 'stock', 'Inventario'],
  ['facturas', 'fac', 'Facturas'],
  ['margen', 'mar', 'Utilidad'],
  ['equipo', 'gen', 'Equipo'],
  ['clientes', 'chat', 'Clientes'],
  ['prov', 'cam2', 'Proveedores'],
  ['web', 'web', 'Página web'],
  ['rep', 'rep', 'Reportes'],
  ['aj', 'aj', 'Ajustes'],
];
const marco = (d, v, t, cuerpo, pil = 'En vivo') =>
  `<div class="lat"><div class="mar"><em>${ic(d.i)}</em>${d.n}</div>${MENU.map((m) => `<div class="me ${m[0] === v ? 'on' : ''}">${ic(m[1])}${m[2]}</div>`).join('')}</div><div class="cu"><div class="ar"><h4>${t}</h4><span class="pi">${pil}</span><span class="pi no">Hoy</span><span class="av">TÚ</span></div>${cuerpo}</div>`;
const HO = [18, 34, 52, 78, 64, 40, 36, 58, 88, 100, 82, 46];
const ruta = (w, h) => {
  const p = HO.map((v, i) => [(i * w) / (HO.length - 1), h - (v / 100) * h * 0.86 - 6]);
  return p
    .map((a, i) => {
      if (!i) return `M${a[0]} ${a[1].toFixed(1)}`;
      const b = p[i - 1],
        m = (a[0] + b[0]) / 2;
      return `C${m} ${b[1].toFixed(1)} ${m} ${a[1].toFixed(1)} ${a[0].toFixed(1)} ${a[1].toFixed(1)}`;
    })
    .join('');
};
const VIVO = (d) => [
  ['caja', `${d.ped} 128: cobro listo`, d.p[0][1]],
  ['stock', `Queda poco: ${d.p[2][0]}`, 0],
  ['web', 'Pedido nuevo desde la web', d.p[1][1]],
  ['fac', 'Factura leída y aprobada', 0],
  ['tar', 'Pago con tarjeta', d.p[4][1]],
  ['chat', 'Pedido por WhatsApp', d.p[3][1]],
];
const V = {
  inicio: {
    T: 7,
    html: (d) =>
      marco(
        d,
        'inicio',
        'Hoy en ' + d.n.toLowerCase(),
        `<div class="kp">${[
          ['Ventas de hoy', 'v0', '▲ 12 %'],
          ['Utilidad', 'v1', 'por cada $100'],
          ['Pedidos', 'v2', '18 en curso'],
          ['Por reponer', 'v3', 'ver lista'],
        ]
          .map(
            (k, i) =>
              `<div class="ca"><span class="s">${k[0]}</span><b class="${k[1]}"></b><span class="su ${i === 3 ? 'al' : ''}">${k[2]}</span></div>`,
          )
          .join(
            '',
          )}</div><div class="g2" style="grid-template-columns:1.72fr 1fr;grid-template-rows:minmax(0,1.55fr) minmax(0,1fr);overflow:hidden"><div class="ca"><h5>Ventas por hora<span>10:00 a 21:00</span></h5><svg viewBox="0 0 590 208" style="width:100%;height:calc(100% - 34px);overflow:visible" preserveAspectRatio="none"><defs><linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--a)" stop-opacity=".55"/><stop offset="1" stop-color="var(--a)" stop-opacity="0"/></linearGradient><clipPath id="cp"><rect class="cp" x="0" y="-20" width="590" height="260"/></clipPath></defs>${[40, 92, 144, 196].map((y) => `<path d="M0 ${y}H590" stroke="var(--li)"/>`).join('')}<g clip-path="url(#cp)"><path d="${ruta(590, 208)}L590 208L0 208Z" fill="url(#gr)"/><path d="${ruta(590, 208)}" fill="none" stroke="var(--a)" stroke-width="4" stroke-linecap="round"/></g></svg></div><div class="ca" style="overflow:hidden"><h5>En vivo<span class="hh">ahora</span></h5><div class="vv" style="position:relative;height:300px"></div></div><div class="ca" style="grid-column:1;padding-bottom:8px"><h5>Lo que más deja<span>utilidad por producto</span></h5>${d.p
          .slice(0, 3)
          .map(
            (p, i) =>
              `<div class="fi" style="min-height:42px"><span style="width:170px">${p[0]}</span><div class="ba"><i class="m${i}"></i></div><b style="width:52px;text-align:right">${p[3]} %</b></div>`,
          )
          .join(
            '',
          )}</div><div class="ca" style="grid-column:2;display:flex;align-items:center;gap:16px"><div style="flex:1"><h5 style="margin:0 0 6px;font-size:16px">Equipo ahora</h5><div style="display:flex">${['AM', 'JP', 'CR', 'LS'].map((x, i) => `<span class="av" style="margin-left:${i ? -8 : 0}px;box-shadow:0 0 0 3px var(--b1)">${x}</span>`).join('')}</div></div><span class="pi">4 activos</span></div></div>`,
      ),
    paso: (r, t, d) => {
      const k = O(0.1, 1.6, t),
        ex = S(3.4, 3.8, t) * 12900 + S(5.4, 5.8, t) * 8500;
      tx(q(r, '.v0'), $(k * 1284500 + ex));
      tx(q(r, '.v1'), (k * 38.4).toFixed(1).replace('.', ',') + ' %');
      tx(q(r, '.v2'), Math.round(k * 64) + (t > 3.6 ? 1 : 0) + (t > 5.6 ? 1 : 0) + '');
      tx(q(r, '.v3'), t > 4.5 ? '4' : '3');
      const c = q(r, '.cp');
      c && c.setAttribute('width', 590 * O(0.2, 2.4, t));
      d.p
        .slice(0, 3)
        .forEach((p, i) => st(q(r, '.m' + i), 'transform', `scaleX(${(p[3] / 80) * O(0.5 + i * 0.15, 1.8 + i * 0.15, t)})`));
      const v = q(r, '.vv'),
        L = VIVO(d);
      if (v && !v.children.length)
        v.innerHTML = L.map(
          (x) =>
            `<div class="fi" style="position:absolute;left:0;right:0;top:0;border:0;height:58px"><span style="color:var(--a)">${ic(x[0], 'g')}</span><span style="font-size:15px">${x[1]}</span><b style="font-size:15px">${x[2] ? $(x[2]) : ''}</b></div>`,
        ).join('');
      if (v) {
        const s = (t / 7) * 6;
        [...v.children].forEach((n, i) => {
          const e = Math.floor(s) + S(0.0, 0.35, s % 1),
            y = (((i * -1 + e + 5) % 6) + 6) % 6;
          n.style.transform = `translateY(${(y - 0.0) * 58 - 0}px)`;
          n.style.opacity = y < 0.9 ? S(0, 0.9, y) : 1 - S(3.5, 4.6, y);
          qq(n, 'svg').forEach((z) => {
            z.style.width = z.style.height = '21px';
          });
        });
      }
    },
  },
  facturas: {
    T: 7,
    html: (d) =>
      marco(
        d,
        'facturas',
        'Lector de facturas',
        `<div class="g2" style="grid-template-columns:1fr 1.18fr"><div class="ca" style="display:grid;place-items:center;background:var(--b2)"><div class="hoja" style="width:370px;height:560px;transform:rotate(-2deg)"><div style="display:flex;justify-content:space-between"><b style="font-size:20px">FACTURA</b><b>N° 1042</b></div><div style="display:grid;gap:8px;margin:18px 0 22px"><u style="width:62%"></u><u style="width:46%"></u></div>${d.p
          .slice(0, 4)
          .map(
            (p, i) =>
              `<div class="ln"><span>${[24, 12, 6, 30][i]} × ${p[0]}</span><span>${$(p[1] * 0.6 * [24, 12, 6, 30][i])}</span></div>`,
          )
          .join(
            '',
          )}<div style="display:grid;gap:8px;margin:24px 0 20px 48%"><u></u><u style="width:80%"></u></div><div style="display:flex;justify-content:space-between;font-size:19px;font-weight:700"><span>Total</span><span>${$(d.p.slice(0, 4).reduce((a, p, i) => a + p[1] * 0.6 * [24, 12, 6, 30][i], 0) * 1.19)}</span></div><i class="haz"></i></div></div><div style="display:flex;flex-direction:column;gap:14px"><div class="ca" style="flex:1"><h5><span class="ee" style="color:var(--t);font-weight:640;font-size:16px">Leyendo</span><span class="pc">0 %</span></h5><div class="ba" style="margin-bottom:12px"><i class="pb"></i></div>${d.p
          .slice(0, 4)
          .map(
            (p, i) =>
              `<div class="fi r" style="min-height:64px"><span class="av" style="background:${d.c[i]}"></span><span><b>${p[0]}</b><br><span class="s" style="font-size:14px">Costo ${$(p[1] * 0.6)}</span></span><b style="color:var(--ok)">+${[24, 12, 6, 30][i]}</b></div>`,
          )
          .join(
            '',
          )}</div><div class="ca ap1" style="display:flex;align-items:center;justify-content:space-between"><span><b class="a1">Revisa y aprueba</b><br><span class="s a2" style="font-size:14px">Nada se guarda sin tu visto bueno</span></span><span class="bt2 a3">Aprobar</span></div></div></div>`,
        'Lectura con IA',
      ),
    paso: (r, t) => {
      const k = S(0.2, 3.2, t);
      st(q(r, '.haz'), 'transform', `translateY(${-90 + k * 650}px)`);
      st(q(r, '.haz'), 'opacity', 1 - S(3, 3.3, t));
      st(q(r, '.pb'), 'transform', `scaleX(${k})`);
      tx(q(r, '.pc'), Math.round(k * 100) + ' %');
      tx(q(r, '.ee'), k > 0.98 ? 'Lectura lista' : 'Leyendo');
      qq(r, '.r').forEach((n, i) => {
        const o = O(1 + i * 0.5, 1.6 + i * 0.5, t);
        n.style.opacity = o;
        n.style.transform = `translateX(${(1 - o) * -60}px)`;
      });
      const ap = t > 4.9,
        a = q(r, '.a3');
      tx(q(r, '.a1'), ap ? 'Stock y costos al día' : 'Revisa y aprueba');
      tx(q(r, '.a2'), ap ? '72 unidades ingresadas' : 'Nada se guarda sin tu visto bueno');
      tx(a, ap ? '✓ Listo' : 'Aprobar');
      st(a, 'scale', 1 - 0.07 * (S(4.7, 4.85, t) - S(4.9, 5.1, t)));
    },
  },
  stock: {
    T: 7,
    html: (d) =>
      marco(
        d,
        'stock',
        'Inventario en vivo',
        `<div class="g2" style="grid-template-columns:1.7fr 1fr"><div class="ca"><h5>Productos<span>mínimo marcado en cada barra</span></h5>${d.p.map((p, i) => `<div class="fi" style="min-height:89px;gap:16px"><span style="width:56px;height:56px;border-radius:15px;background:radial-gradient(circle at 34% 28%,color-mix(in srgb,${d.c[i]} 80%,#fff),${d.c[i]} 55%,color-mix(in srgb,${d.c[i]} 60%,#000));flex:none"></span><span><b>${p[0]}</b><div class="ba" style="margin-top:9px;height:11px"><i class="l${i}"></i><i style="left:22%;width:3px;background:var(--t);opacity:.55;border-radius:0"></i></div></span><b class="n${i}" style="width:62px;text-align:right;font-size:23px"></b></div>`).join('')}</div><div style="display:flex;flex-direction:column;gap:14px"><div class="ca"><h5>Última venta</h5><b style="font-size:21px" class="uv"></b><br><span class="s">Se descontó sola del stock</span></div><div class="ca av1" style="flex:1"><h5>Aviso<span class="al" style="color:var(--al)">queda poco</span></h5><b style="font-size:25px;line-height:1.2;display:block;letter-spacing:-.02em">${d.p[2][0]}</b><p class="s" style="margin:10px 0 20px">Bajó del mínimo. El pedido al proveedor ya está armado.</p><div class="fi"><span>Proveedor</span><span></span><b>Habitual</b></div><div class="fi"><span>Cantidad</span><span></span><b>24</b></div><div class="fi"><span>Último costo</span><span></span><b>${$(d.p[2][1] * 0.6)}</b></div><div class="bt2 pe" style="margin-top:22px">Enviar pedido</div></div></div></div>`,
      ),
    paso: (r, t, d) => {
      const ven = [
        [1.0, 0],
        [2.0, 3],
        [3.0, 2],
        [4.1, 5],
      ];
      let u = -1;
      d.p.forEach((p, i) => {
        let n = p[2];
        ven.forEach((v) => {
          if (v[1] === i && t > v[0]) {
            n -= i === 2 ? 2 : 1;
          }
        });
        ven.forEach((v) => {
          if (t > v[0]) u = v[1];
        });
        const k = O(0.1 + i * 0.06, 1 + i * 0.06, t);
        tx(q(r, '.n' + i), Math.round(n * k) + '');
        const b = q(r, '.l' + i);
        st(b, 'transform', `scaleX(${Math.min(1, (n / 64) * 0.96 + 0.04) * k})`);
        st(b, 'background', i === 2 && t > 3 ? 'var(--al)' : '');
        st(q(r, '.n' + i), 'color', i === 2 && t > 3 ? 'var(--al)' : '');
      });
      tx(q(r, '.uv'), u < 0 ? 'Esperando' : '1 × ' + d.p[u][0]);
      const a = q(r, '.av1'),
        o = O(3.2, 3.9, t);
      st(a, 'opacity', 0.25 + 0.75 * o);
      st(a, 'transform', `translateY(${(1 - o) * 26}px)`);
      tx(q(r, '.pe'), t > 5.5 ? '✓ Enviado' : 'Enviar pedido');
    },
  },
  margen: {
    T: 7,
    html: (d) =>
      marco(
        d,
        'margen',
        'Utilidad',
        `<div class="g2" style="grid-template-columns:1fr 1.45fr"><div class="ca" style="display:flex;flex-direction:column"><h5>Global del mes</h5><div style="flex:1;display:grid;place-items:center;position:relative"><svg viewBox="0 0 200 200" width="290"><circle cx="100" cy="100" r="80" fill="none" stroke="var(--b2)" stroke-width="20"/><circle class="an" cx="100" cy="100" r="80" fill="none" stroke="var(--a)" stroke-width="20" stroke-linecap="round" stroke-dasharray="503" transform="rotate(-90 100 100)"/></svg><div style="position:absolute;text-align:center"><b class="gl" style="font-size:54px;letter-spacing:-.04em"></b><br><span class="s">de utilidad</span></div></div>${[
          ['Ventas', 28400000],
          ['Costos', 17494400],
          ['Queda', 10905600],
        ]
          .map(
            (x, i) =>
              `<div class="fi"><span>${x[0]}</span><span></span><b class="t${i}" ${i === 2 ? 'style="color:var(--ok);font-size:20px"' : ''}>${$(x[1])}</b></div>`,
          )
          .join(
            '',
          )}</div><div style="display:flex;flex-direction:column;gap:14px"><div class="ca" style="flex:1"><h5>Por producto<span>precio menos costo</span></h5>${d.p
          .slice(0, 5)
          .map(
            (p, i) =>
              `<div class="fi" style="min-height:60px"><span style="width:170px">${p[0]}</span><div class="ba" style="height:14px"><i class="b${i}"></i></div><b class="c${i}" style="width:60px;text-align:right"></b></div>`,
          )
          .join(
            '',
          )}</div><div class="ca"><h5>Si cambio el precio de ${d.p[0][0]}<span class="px" style="color:var(--t);font-weight:700;font-size:22px"></span></h5><div style="height:12px;border-radius:6px;background:var(--b2);position:relative;margin:16px 12px 14px"><i class="kn" style="position:absolute;top:-10px;width:32px;height:32px;margin-left:-16px;border-radius:16px;background:var(--a);box-shadow:0 0 0 6px color-mix(in srgb,var(--a) 28%,transparent)"></i></div><span class="s">La utilidad de ese producto y la global cambian al instante.</span></div></div></div>`,
      ),
    paso: (r, t, d) => {
      const k = O(0.1, 1.7, t),
        s = S(2.2, 3.8, t) - S(4.8, 6.2, t) * 0.6,
        pr = d.p[0][1] * (1 + 0.24 * s),
        co = d.p[0][1] * (1 - d.p[0][3] / 100),
        m0 = (1 - co / pr) * 100,
        g = 38.4 + 2.6 * s;
      tx(q(r, '.gl'), (g * k).toFixed(1).replace('.', ',') + ' %');
      const a = q(r, '.an');
      a && a.setAttribute('stroke-dashoffset', 503 * (1 - (g / 100) * k));
      d.p.slice(0, 5).forEach((p, i) => {
        const m = i ? p[3] : m0;
        st(q(r, '.b' + i), 'transform', `scaleX(${(m / 90) * O(0.2 + i * 0.1, 1.5 + i * 0.1, t)})`);
        tx(q(r, '.c' + i), Math.round(m * k) + ' %');
      });
      tx(q(r, '.px'), $(Math.round(pr / 100) * 100));
      st(q(r, '.kn'), 'left', 28 + s * 52 + '%');
      tx(q(r, '.t2'), $(10905600 + s * 738400));
    },
  },
  equipo: {
    T: 7,
    html: (d) =>
      marco(
        d,
        'equipo',
        'Equipo y permisos',
        `<div class="g2" style="grid-template-columns:1fr 1.35fr"><div class="ca"><h5>Ahora mismo</h5>${[
          ['AM', 'Administración', 'Aprobó una factura'],
          ['CA', 'Caja', 'Cobrando'],
          ['BO', 'Bodega', 'Contando stock'],
          ['VE', 'Ventas', 'Tomando un pedido'],
          ['RE', 'Reparto', 'En camino'],
        ]
          .map(
            (x, i) =>
              `<div class="fi" style="min-height:84px"><span class="av" style="width:48px;height:48px;border-radius:24px;font-size:16px">${x[0]}</span><span><b>${x[1]}</b><br><span class="s e${i}" style="font-size:15px">${x[2]}</span></span><i class="pp${i}" style="width:11px;height:11px;border-radius:6px;background:var(--ok)"></i></div>`,
          )
          .join(
            '',
          )}</div><div class="ca"><h5>Qué puede hacer cada uno<span>se cambia con un toque</span></h5><div class="mt"><span></span><span>Dueño</span><span>Caja</span><span>Bodega</span><span>Ventas</span>${['Ver utilidades', 'Cobrar', 'Hacer descuentos', 'Anular una venta', 'Cambiar precios', 'Ajustar stock', 'Aprobar facturas', 'Ver reportes', 'Editar la web'].map((f, i) => `<span>${f}</span>` + [1, [0, 1, 0, 0, 0, 0, 0, 0, 0][i], [0, 0, 0, 0, 0, 1, 0, 0, 0][i], [0, 1, 0, 0, 0, 0, 0, 0, 0][i]].map((v, j) => `<span><i class="sw ${v ? 'on' : ''} w${i}${j}"></i></span>`).join('')).join('')}</div></div></div>`,
      ),
    paso: (r, t) => {
      cl(q(r, '.w21'), 'on', t > 1.6 && t < 6.7);
      cl(q(r, '.w62'), 'on', t > 2.7 && t < 6.7);
      cl(q(r, '.w71'), 'on', t > 3.8 && t < 6.7);
      cl(q(r, '.w13'), 'on', t < 4.7 || t > 6.7);
      [0, 1, 2, 3, 4].forEach((i) => st(q(r, '.pp' + i), 'opacity', 0.35 + 0.65 * Math.abs(Math.sin(t * 1.795 * 1 + i * 1.1))));
      tx(q(r, '.e1'), t > 3 ? 'Venta cobrada' : 'Cobrando');
      tx(q(r, '.e3'), t > 4.7 ? 'Pedido enviado' : 'Tomando un pedido');
    },
  },
  web: {
    T: 7,
    html: (d) =>
      marco(
        d,
        'web',
        'Página web',
        `<div class="g2" style="grid-template-columns:1.35fr 1fr"><div class="ca"><h5>Editar producto<span>se ve al instante</span></h5><div class="pr" style="--c:${d.c[0]};border:0;padding:0"><div class="fo" data-i style="height:190px"></div></div><div class="fi" style="min-height:62px;margin-top:8px"><span class="s">Nombre</span><span></span><b>${d.p[0][0]}</b></div><div class="fi" style="min-height:62px"><span class="s">Precio</span><span></span><b class="pc1" style="font-size:24px;padding:5px 13px;border-radius:12px"></b></div><div class="fi" style="min-height:62px"><span class="s">Etiqueta</span><span></span><b>Nuevo</b><i class="sw s1"></i></div><div class="fi" style="min-height:62px"><span class="s">Disponible</span><span></span><i class="sw on"></i></div><div class="bt2 gu" style="margin-top:16px">Guardar</div></div><div class="ca" style="display:grid;place-items:center;background:var(--b2)"><div style="width:268px;height:560px;border-radius:42px;background:var(--b0);box-shadow:0 0 0 8px #0a0a0c,0 0 0 10px #a5adb9,0 30px 60px -20px rgba(0,0,0,.6);padding:38px 16px 0;overflow:hidden"><b style="font-size:22px">${d.sitio}</b><div class="pr" style="--c:${d.c[0]};margin-top:14px;position:relative"><div class="fo" data-i style="height:150px"></div><i class="nv" style="position:absolute;left:22px;top:22px;background:var(--a);color:var(--b0);font-size:13px;font-weight:700;border-radius:10px;padding:4px 10px">Nuevo</i><b>${d.p[0][0]}</b><b class="pc2" style="color:var(--a);font-size:21px;transform-origin:0 50%"></b></div><div class="pr" style="--c:${d.c[1]};margin-top:12px"><div class="fo" data-i style="height:96px"></div><b>${d.p[1][0]}</b></div></div></div></div>`,
        'Conectada',
      ),
    paso: (r, t, d) => {
      const a = d.p[0][1],
        b = Math.round((a * 0.85) / 100) * 100,
        e = t > 1.5 && t < 2.9,
        n = t > 2.6;
      const s = $(n ? b : a);
      tx(q(r, '.pc1'), e && !n ? s.slice(0, Math.max(1, s.length - Math.floor((t - 1.5) * 5))) + '|' : s);
      st(q(r, '.pc1'), 'boxShadow', e ? 'inset 0 0 0 2px var(--a)' : 'none');
      cl(q(r, '.s1'), 'on', t > 3.4);
      const g = t > 4.3;
      tx(q(r, '.gu'), g ? '✓ Publicado' : 'Guardar');
      tx(q(r, '.pc2'), $(g ? b : a));
      st(q(r, '.pc2'), 'transform', `scale(${1 + 0.28 * (S(4.3, 4.5, t) - S(4.6, 5.1, t))})`);
      st(q(r, '.nv'), 'transform', `scale(${g ? O(4.5, 4.9, t) : 0})`);
    },
  },
  /* tablet */
  cajaPad: {
    T: 7,
    k: 'pad',
    html: (d) =>
      `<div style="display:grid;grid-template-columns:1fr 370px;height:100%"><div style="padding:26px"><div class="ar" style="margin-bottom:18px"><h4>Caja</h4><span class="pi">En línea</span></div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:15px">${[...d.p, ...d.p.slice(0, 3)].map((p, i) => `<div class="pr p${i}" style="--c:${d.c[i % 6]}"><div class="fo" data-i style="height:104px"></div><b>${p[0]}</b><span class="s">${$(p[1])}</span></div>`).join('')}</div></div><div style="background:var(--b1);border-left:1px solid var(--li);padding:28px 24px;display:flex;flex-direction:column"><b style="font-size:23px">${d.ped} 128</b><span class="s">Atiende ventas</span><div style="margin-top:14px;flex:1">${[0, 3, 1].map((x, i) => `<div class="fi o${i}" style="min-height:62px"><b>${i + 1 === 2 ? 2 : 1}×</b><span>${d.p[x][0]}</span><b>${$(d.p[x][1] * (i === 1 ? 2 : 1))}</b></div>`).join('')}</div><div class="fi" style="font-size:28px;min-height:70px"><b>Total</b><span></span><b class="to"></b></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:8px 0 12px"><span class="pi no" style="justify-content:center;height:50px">Efectivo</span><span class="pi no tj" style="justify-content:center;height:50px">Tarjeta</span></div><div class="bt2 co" style="height:64px;font-size:20px">Cobrar</div></div></div>`,
    paso: (r, t, d) => {
      const c = [0.7, 1.7, 2.7],
        P3 = [0, 3, 1],
        val = [d.p[0][1], d.p[3][1] * 2, d.p[1][1]];
      let to = 0;
      c.forEach((x, i) => {
        const o = O(x, x + 0.4, t);
        st(q(r, '.o' + i), 'opacity', o);
        st(q(r, '.o' + i), 'transform', `translateX(${(1 - o) * -80}px)`);
        to += val[i] * o;
        const p = q(r, '.p' + P3[i]);
        st(p, 'scale', 1 - 0.06 * (S(x - 0.15, x, t) - S(x, x + 0.25, t)));
        st(p, 'boxShadow', t > x - 0.1 && t < x + 0.5 ? '0 0 0 3px var(--a)' : 'none');
      });
      tx(q(r, '.to'), $(to));
      st(q(r, '.tj'), 'boxShadow', t > 3.8 ? 'inset 0 0 0 2px var(--a)' : 'none');
      tx(q(r, '.co'), t > 5.1 ? '✓ Pagado' : t > 4.3 ? 'Registrar pago' : 'Cobrar');
      st(q(r, '.co'), 'background', t > 5.1 ? 'var(--ok)' : 'var(--a)');
    },
  },
  cocina: {
    T: 7,
    k: 'pad',
    html: (d) =>
      `<div style="padding:26px;height:100%;display:flex;flex-direction:column"><div class="ar" style="margin-bottom:20px"><h4>Pedidos en curso</h4><span class="pi">3 equipos conectados</span></div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;flex:1;position:relative">${['Recibido', 'Preparando', 'Listo'].map((x) => `<div class="ca" style="background:color-mix(in srgb,var(--b1) 60%,transparent)"><h5>${x}</h5></div>`).join('')}${[0, 1, 2, 3].map((i) => `<div class="ca k${i}" style="position:absolute;left:16px;top:58px;width:calc(33.33% - 43px);height:148px;background:var(--b2)"><h5>${d.ped} ${12 + i}<span>${2 + i * 3} min</span></h5><div>${1 + (i % 2)}× ${d.p[i][0]}</div><div class="s">1× ${d.p[(i + 3) % 6][0]}</div></div>`).join('')}${[
        [0, 2],
        [1, 2],
        [2, 1],
        [2, 2],
        [0, 3],
        [1, 3],
      ]
        .map(
          ([c, f], i) =>
            `<div class="ca" style="position:absolute;left:calc(16px + ${c}*382.7px);top:${58 + f * 164}px;width:calc(33.33% - 43px);height:148px;background:var(--b2);opacity:${c === 2 ? 0.62 : 1}"><h5>${d.ped} ${[7, 4, 9, 2, 3, 8][i]}<span>${c === 2 ? '✓' : 4 + i * 2 + ' min'}</span></h5><div>${1 + ((i + 1) % 2)}× ${d.p[(i + 2) % 6][0]}</div><div class="s">1× ${d.p[(i + 5) % 6][0]}</div></div>`,
        )
        .join('')}</div></div>`,
    paso: (r, t) => {
      const w = 382.7,
        k = [
          [S(2.6, 3.2, t) + S(5, 5.6, t), 0],
          [1 + S(1.2, 1.8, t), 0],
          [1, 1 - S(1.3, 1.9, t)],
          [0, S(0.2, 0.8, t) - S(2.7, 3.3, t)],
        ];
      k.forEach((p, i) => {
        const n = q(r, '.k' + i);
        st(n, 'transform', `translate(${p[0] * w}px,${p[1] * 164 + (i === 0 ? 0 : i === 3 ? 0 : 0)}px)`);
        st(n, 'opacity', i === 3 ? O(0.1, 0.7, t) : 1);
      });
    },
  },
  mesas: {
    T: 7,
    k: 'pad',
    html: (d) =>
      `<div style="padding:26px;height:100%;display:grid;grid-template-columns:1fr 316px;gap:20px"><div style="display:flex;flex-direction:column"><div class="ar" style="margin-bottom:20px"><h4>Mesas</h4><span class="pi">En vivo</span></div><div style="display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:1fr;gap:14px;flex:1">${Array.from({ length: 12 }, (_, i) => `<div class="ca z${i}" style="border-radius:${i % 5 === 3 ? 90 : 24}px;display:grid;place-content:center;text-align:center;padding:8px;transition:background .5s,box-shadow .5s"><b style="font-size:27px">${i + 1}</b><span class="s u${i}" style="font-size:14px">Libre</span></div>`).join('')}</div></div><div class="ca" style="display:flex;flex-direction:column"><h5>Mesa 6<span>4 personas</span></h5>${[0, 1, 4].map((x, i) => `<div class="fi l${i}" style="min-height:60px"><b>${[1, 2, 3][i]}×</b><span>${d.p[x][0]}</span><b>${$(d.p[x][1] * [1, 2, 3][i])}</b></div>`).join('')}<div class="fi" style="margin-top:auto;font-size:23px;min-height:64px"><b>Total</b><span></span><b class="tt"></b></div><div class="bt2 cc" style="height:58px">Enviar a cocina</div></div></div>`,
    paso: (r, t, d) => {
      const ev = [
        [1, 0.4, 'Ocupada', 1],
        [5, 1, 'Pidiendo', 2],
        [8, 1.9, 'Reservada', 3],
        [5, 3.4, 'En cocina', 1],
        [2, 4.3, 'Por cobrar', 2],
        [5, 5.7, 'Lista', 4],
        [10, 0, 'Ocupada', 1],
        [3, 0, 'Ocupada', 1],
      ];
      for (let i = 0; i < 12; i++) {
        const e = ev
            .filter((x) => x[0] === i && t > x[1])
            .sort((a, b) => a[1] - b[1])
            .pop(),
          n = q(r, '.z' + i),
          c = e
            ? [
                '',
                'color-mix(in srgb,var(--a) 22%,var(--b1))',
                'color-mix(in srgb,var(--al) 30%,var(--b1))',
                'var(--b1)',
                'color-mix(in srgb,var(--ok) 32%,var(--b1))',
              ][e[3]]
            : 'var(--b1)';
        st(n, 'background', c);
        st(n, 'boxShadow', e ? `inset 0 0 0 2px ${['', 'var(--a)', 'var(--al)', 'var(--s)', 'var(--ok)'][e[3]]}` : 'none');
        tx(q(r, '.u' + i), e ? e[2] : 'Libre');
      }
      let to = 0;
      [0, 1, 4].forEach((x, i) => {
        const o = O(1.1 + i * 0.6, 1.5 + i * 0.6, t),
          n = q(r, '.l' + i);
        st(n, 'opacity', o);
        st(n, 'transform', `translateX(${(1 - o) * -40}px)`);
        to += o * d.p[x][1] * [1, 2, 3][i];
      });
      tx(q(r, '.tt'), $(to));
      const b = q(r, '.cc');
      tx(b, t > 3.4 ? '✓ En cocina' : 'Enviar a cocina');
      st(b, 'background', t > 3.4 ? 'var(--ok)' : 'var(--a)');
    },
  },
  /* celular */
  pedido: {
    T: 7,
    k: 'tel',
    html: (d) =>
      `<div class="hora"><span>9:41</span><span>${ic('wifi')}</span></div><div style="padding:8px 18px;display:flex;flex-direction:column;height:calc(100% - 54px)"><b style="font-size:29px;letter-spacing:-.03em">${d.ped} 12</b><span class="s" style="margin-bottom:14px">Toca para agregar</span>${d.p
        .slice(0, 5)
        .map(
          (p, i) =>
            `<div class="fi" style="min-height:80px"><span style="width:56px;height:56px;border-radius:16px;background:radial-gradient(circle at 34% 28%,color-mix(in srgb,${d.c[i]} 80%,#fff),${d.c[i]});flex:none"></span><span><b>${p[0]}</b><br><span class="s">${$(p[1])}</span></span><b class="q${i}" style="width:38px;height:38px;border-radius:19px;background:var(--b2);display:grid;place-items:center">+</b></div>`,
        )
        .join('')}<div class="bt2 en" style="margin:auto 0 26px;height:62px;border-radius:22px;font-size:19px"></div></div>`,
    paso: (r, t, d) => {
      let to = 0,
        n = 0;
      [
        [0.8, 0],
        [1.6, 2],
        [2.4, 0],
        [3.3, 3],
      ].forEach((v) => {
        if (t > v[0]) {
          to += d.p[v[1]][1];
          n++;
        }
      });
      [0, 1, 2, 3, 4].forEach((i) => {
        const c = [
            [0.8, 0],
            [1.6, 2],
            [2.4, 0],
            [3.3, 3],
          ].filter((v) => v[1] === i && t > v[0]).length,
          b = q(r, '.q' + i);
        tx(b, c ? c + '' : '+');
        st(b, 'background', c ? 'var(--a)' : 'var(--b2)');
        st(b, 'color', c ? 'var(--b0)' : '');
      });
      tx(q(r, '.en'), t > 4.7 ? '✓ Enviado' : n ? `Enviar · ${$(to)}` : 'Enviar');
      st(q(r, '.en'), 'background', t > 4.7 ? 'var(--ok)' : 'var(--a)');
    },
  },
  chat: {
    T: 7,
    k: 'tel',
    html: (d) =>
      `<div class="hora"><span>9:41</span><span>${ic('wifi')}</span></div><div style="padding:6px 18px;display:flex;flex-direction:column;gap:11px;height:calc(100% - 54px)"><div style="display:flex;align-items:center;gap:12px;padding-bottom:12px;border-bottom:1px solid var(--li)"><span class="av" style="width:46px;height:46px;border-radius:23px">${ic(d.i)}</span><span><b style="font-size:18px">${d.n}</b><br><span class="s" style="font-size:14px">Responde al instante</span></span></div>${[
        ['yo', `Hola, tienen ${d.p[0][0].toLowerCase()}?`],
        ['', `Sí, quedan ${d.p[0][2]}. Cuesta ${$(d.p[0][1])}. Te aparto uno?`],
        ['yo', 'Dale, lo paso a buscar hoy'],
        ['', 'Listo. Te dejo el link para pagar'],
        ['p', ''],
      ]
        .map((m, i) =>
          m[0] === 'p'
            ? `<div class="bu m${i}" style="width:80%;max-width:none"><b>Pago seguro</b><div style="display:flex;justify-content:space-between;margin-top:8px"><span class="s">Total</span><b>${$(d.p[0][1])}</b></div><div class="bt2 pg" style="margin-top:10px;height:42px">Pagar</div></div>`
            : `<div class="bu ${m[0]} m${i}">${m[1]}</div>`,
        )
        .join(
          '',
        )}<div class="ca m5" style="margin-top:auto;margin-bottom:28px;display:flex;gap:12px;align-items:center;padding:14px 16px"><span style="color:var(--ok)">${ic('caja')}</span><span><b>Entró a tu panel</b><br><span class="s" style="font-size:14px">y se reservó del stock</span></span></div></div>`,
    paso: (r, t) => {
      [0.3, 1.1, 2.2, 3, 3.6, 5.2].forEach((x, i) => {
        const o = O(x, x + 0.5, t),
          n = q(r, '.m' + i);
        st(n, 'opacity', o);
        st(n, 'transform', `translateY(${(1 - o) * 24}px) scale(${0.94 + 0.06 * o})`);
      });
      tx(q(r, '.pg'), t > 4.9 ? '✓ Pagado' : 'Pagar');
      qq(r, '.m5 svg,.av svg').forEach((z) => {
        z.style.width = z.style.height = '24px';
      });
    },
  },
  tiendaTel: {
    T: 7,
    k: 'tel',
    html: (d) =>
      `<div class="hora"><span>9:41</span><span>${ic('wifi')}</span></div><div class="de" style="padding:8px 18px"><b style="font-size:31px;letter-spacing:-.035em;line-height:1.05;display:block">${d.sitio}</b><div class="pr" style="--c:${d.c[0]};margin-top:16px"><div class="fo" data-i style="height:230px"></div><b style="font-size:19px">${d.p[0][0]}</b><b style="color:var(--a);font-size:20px">${$(d.p[0][1])}</b></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px">${[1, 2, 3, 4].map((i) => `<div class="pr" style="--c:${d.c[i]}"><div class="fo" data-i style="height:120px"></div><b>${d.p[i][0]}</b><span class="s">${$(d.p[i][1])}</span></div>`).join('')}</div></div><div class="bt2" style="position:absolute;left:18px;right:18px;bottom:26px;height:60px;border-radius:22px;font-size:19px"><span class="cb"></span></div>`,
    paso: (r, t, d) => {
      st(q(r, '.de'), 'transform', `translateY(${-190 * (S(1.2, 2.8, t) - S(5.3, 6.5, t))}px)`);
      tx(q(r, '.cb'), t > 3.5 ? `Ver pedido · ${$(d.p[1][1])}` : 'Pedir ahora');
    },
  },
};
const crear = (v, rub = 'base', piel = rub) => {
  const n = document.createElement('div'),
    k = V[v].k || 'mac';
  n.className = 'ap ' + k;
  n.dataset.piel = piel;
  n.innerHTML = V[v].html(RUB[rub]);
  n._v = v;
  n._d = RUB[rub];
  qq(n, '.fo').forEach((x) => (x.innerHTML = ic(RUB[rub].i)));
  V[v].paso(n, 0, n._d);
  return n;
};
const paso = (n, t) => V[n._v].paso(n, t % V[n._v].T, n._d);
const DIM = { mac: [1280, 800], pad: [1180, 820], tel: [390, 844] };
// equipo con su pantalla: se escala solo; con varias vistas, pon() cambia con un fundido
const equipo = (tipo, v, rub, piel) => {
  const e = document.createElement('div');
  e.className = 'eq eq-' + tipo;
  e.innerHTML =
    tipo === 'mac'
      ? '<div class="tapa"><div class="pan"></div></div><div class="pie2"></div>'
      : '<div class="marco"><div class="pan"></div></div>';
  const pan = q(e, '.pan');
  let ap = null,
    t0 = 0;
  const esc = () => {
    if (ap) {
      const s = Math.max(pan.clientWidth / DIM[tipo][0], pan.clientHeight / DIM[tipo][1]);
      if (s) ap.style.transform = `scale(${s})`;
    }
  };
  e.pon = (v, rub = 'base', piel = rub) => {
    const x = crear(v, rub, piel),
      viejo = ap;
    ap = x;
    t0 = performance.now();
    pan.append(x);
    esc();
    if (viejo) {
      x.animate(
        [
          { opacity: 0, clipPath: 'inset(0 0 100% 0)' },
          { opacity: 1, clipPath: 'inset(0 0 0 0)' },
        ],
        { duration: 620, easing: 'cubic-bezier(.2,.8,.2,1)' },
      ).finished.then(
        () => viejo.remove(),
        () => viejo.remove(),
      );
    }
    e.v = v;
  };
  // La web grabada se copia cuadro a cuadro en un lienzo y el video queda transparente. Si el video se
  // viera directo, Chrome bajaría toda la página a sus 30 cuadros por segundo.
  let video = null;
  let lienzo = null;
  let hora = -1;
  e.video = (src, foto) => {
    if (!video) {
      video = document.createElement('video');
      Object.assign(video, { muted: true, loop: true, playsInline: true, preload: 'none' });
      video.setAttribute('playsinline', '');
      video.setAttribute('muted', '');
      lienzo = document.createElement('canvas');
      const lugar = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 0;';
      video.style.cssText = lugar + 'opacity:0';
      lienzo.style.cssText = lugar + 'background:50% 0/cover no-repeat';
      pan.replaceChildren(video, lienzo);
      ap = null;
    }
    if (video._s !== src) {
      video._s = src;
      video.src = src;
      hora = -1;
      lienzo.width = lienzo.width; // borra el cuadro del cliente anterior y deja ver la foto del nuevo
      lienzo.style.backgroundImage = `url(${foto})`;
      lienzo.animate(
        [
          { opacity: 0, transform: 'scale(1.06)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 700, easing: 'cubic-bezier(.2,.8,.2,1)' },
      );
    }
    return video;
  };
  /** Muestra una captura del panel, con un fundido desde la anterior. */
  e.foto = (src) => {
    if (e._foto === src) return;
    e._foto = src;
    const n = new Image();
    n.alt = '';
    n.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:0 0';
    n.src = src;
    const lista = () => {
      if (e._foto !== src) return;
      const antes = [...pan.children];
      pan.append(n);
      ap = null;
      n.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 380, easing: 'ease-out' }).finished.then(
        () => antes.forEach((x) => x.remove()),
        () => {},
      );
    };
    n.decode().then(lista, lista);
  };
  /** Copia el cuadro actual del video, si cambió. */
  e.copia = () => {
    if (!video || video.readyState < 2 || video.currentTime === hora) return;
    hora = video.currentTime;
    if (lienzo.width !== video.videoWidth) {
      lienzo.width = video.videoWidth;
      lienzo.height = video.videoHeight;
    }
    lienzo.getContext('2d').drawImage(video, 0, 0);
  };
  e.anda = () => {
    if (ap) paso(ap, (performance.now() - t0) / 1000);
  };
  const tam = new ResizeObserver(esc);
  tam.observe(pan);
  e.apagar = () => tam.disconnect();
  e.pon(v, rub, piel);
  return e;
};
export { crear, paso, equipo };
