/* eslint-disable */
// @ts-nocheck
import { crearCalidad } from './calidad';
// Motor propio, sin librerías: una escena WebGL2 y encima vidrio con refracción real.
// La escena se dibuja en una textura; una segunda pasada la compone y curva la luz dentro de cada panel (.v).
// Así el vidrio se ve igual en Chrome, Safari y Firefox, y no se usa backdrop-filter sobre algo que se mueve.
// lo que aguantó este equipo en la página anterior: la siguiente parte desde ahí
let aprendida;

const TACTIL = typeof matchMedia !== 'undefined' && matchMedia('(hover: none) and (pointer: coarse)').matches;

export function Motor({
  raiz, signal, alFallar, lienzo, escena, maxPanel = 8, extra = '', comun = '', texturas = {} }) {
  const gl = lienzo.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  const VS = '#version 300 es\nvoid main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0,1);}';
  const COMP = `#version 300 es
  precision highp float;uniform sampler2D uT;uniform vec2 uR;uniform float uD,uDia,uVid;uniform int uN;uniform vec4 uP[${maxPanel}],uQ[${maxPanel}];uniform vec3 uTin,uBorde;uniform float uAlto;out vec4 o;${comun}${extra}
  float caja(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
  float az(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
  vec3 suave(vec2 u,float l,float g){vec3 c=vec3(0);vec2 s=exp2(l)/vec2(textureSize(uT,0));for(int i=0;i<10;i++){float a=float(i)*2.39996+g*6.283,r=sqrt((float(i)+.5)/10.)*1.9;c+=textureLod(uT,u+vec2(cos(a),sin(a))*r*s,l).rgb;}return c*.1;}
  void main(){vec2 f=vec2(gl_FragCoord.x,uR.y-gl_FragCoord.y),uv=gl_FragCoord.xy/uR;vec4 c4=textureLod(uT,uv,0.);vec3 c=c4.rgb;${extra ? 'c=pantalla(f,c,c4.a);' : ''}float g=az(gl_FragCoord.xy);
  // en los teléfonos el fondo se funde con el color de las barras del navegador, antes de dibujar el vidrio
  if(uAlto>0.){float y=f.y/uD;c=mix(c,uBorde,max(1.-smoothstep(0.,64.,y),smoothstep(uAlto-150.,uAlto-4.,y)));}
  for(int i=0;i<uN;i++){vec4 P=uP[i],Q=uQ[i];if(Q.y<.004)continue;vec2 h=P.zw*.5,p=f-P.xy-h;float r=min(Q.x,min(h.x,h.y)),d=caja(p,h,r);
    float so=caja(p-vec2(0.,16.*uD),h-6.*uD,r);if(d>0.)c*=1.-Q.y*mix(.42,.40,uDia)*pow(smoothstep(mix(52.,64.,uDia)*uD,-14.*uD,so),1.6);
    if(d<1.){vec2 n=normalize(vec2(caja(p+vec2(1,0),h,r)-caja(p-vec2(1,0),h,r),caja(p+vec2(0,1),h,r)-caja(p-vec2(0,1),h,r))+1e-5);
      float an=min(30.*uD,min(h.x,h.y)*.8),t=clamp(1.+d/an,0.,1.),le=t*t*t*(uVid*mix(46.,62.,uDia)*uD+6.);vec2 q=vec2(-n.x,n.y)*le/uR;float l=Q.z*(.35+.65*uVid)*(1.-.55*t);
      vec3 v=vec3(suave(uv+q*.86,l,g).r,suave(uv+q,l,g).g,suave(uv+q*1.16,l,g).b);
      v=mix(v,vec3(dot(v,vec3(.3,.59,.11))),-.22-.55*uDia);v=mix(v,uTin,Q.w*mix(1.35,.75,uVid));
      v+=mix(.05,.10,uDia)*(1.-smoothstep(-h.y,h.y*.4,p.y));
      float bo=smoothstep(-2.2*uD,-.4*uD,d),L=dot(n,normalize(vec2(-.55,-.83)));v+=bo*(pow(max(L,0.),2.)*.62+pow(max(-L,0.),3.)*.26+.07)*(1.-uDia*.4);v-=uDia*smoothstep(-20.*uD,0.,d)*(1.-max(L,0.))*vec3(.20,.13,.03);
      v+=smoothstep(-9.*uD,0.,d)*.05;c=mix(c,v,smoothstep(1.,-1.,d)*Q.y);}}
  o=vec4(c+(g-.5)/170.,1);}`;
  const sh = (t, s) => {
    const x = gl.createShader(t);
    gl.shaderSource(x, s);
    gl.compileShader(x);
    return x;
  };
  const PAR = gl.getExtension('KHR_parallel_shader_compile');
  const prog = (fs) => {
    const p = gl.createProgram(),
      f = sh(gl.FRAGMENT_SHADER, fs);
    gl.attachShader(p, sh(gl.VERTEX_SHADER, VS));
    gl.attachShader(p, f);
    gl.linkProgram(p);
    return { p, f, u: null };
  };
  const mira = (P) => {
    if (P.u) return true;
    if (PAR && !gl.getProgramParameter(P.p, PAR.COMPLETION_STATUS_KHR)) return false;
    if (!gl.getProgramParameter(P.p, gl.LINK_STATUS)) {
      if (!muerto) console.error('[Sitio] La escena no compiló:', gl.getShaderInfoLog(P.f) || gl.getProgramInfoLog(P.p));
      fallar();
      return false;
    }
    P.u = {};
    const n = gl.getProgramParameter(P.p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) {
      const a = gl.getActiveUniform(P.p, i),
        k = a.name.replace('[0]', '');
      P.u[k] = [gl.getUniformLocation(P.p, a.name), a.type, a.size];
    }
    return true;
  };
  // Sin tarjeta gráfica (o si el navegador se la quita a la página) queda la imagen fija.
  let muerto = false;
  const fallar = () => {
    if (muerto) return;
    muerto = true;
    raiz.classList.remove('encendida');
    alFallar();
  };
  lienzo.addEventListener('webglcontextlost', fallar, { signal });
  let lista = 0,
    naci = performance.now();
  const E = prog('#version 300 es\nprecision highp float;out vec4 o;uniform vec2 uR;' + comun + escena),
    C = prog(COMP);
  gl.bindVertexArray(gl.createVertexArray());
  const tex = gl.createTexture(),
    fb = gl.createFramebuffer();
  let W = 1,
    H = 1,
    D = 1,
    w = 0,
    h = 0,
    ant = 0,
    medida = '',
    calidad = null;

  const pon = (P, k, v) => {
    const u = P.u[k];
    if (!u || v === undefined) return;
    const [l, t, n] = u;
    if (t === gl.FLOAT) n > 1 ? gl.uniform1fv(l, v) : gl.uniform1f(l, v);
    else if (t === gl.INT || t === gl.SAMPLER_2D) gl.uniform1i(l, v);
    else if (t === gl.FLOAT_VEC2) gl.uniform2fv(l, v);
    else if (t === gl.FLOAT_VEC3) gl.uniform3fv(l, v);
    else if (t === gl.FLOAT_VEC4) gl.uniform4fv(l, v);
  };
  // el lienzo va al menos a 2 puntos por punto en el celular (1,5 en el computador), y crece con la escena
  const acomodar = () => {
    const real = devicePixelRatio || 1;
    D = Math.max(Math.min(real, innerWidth < 700 ? 2 : 1.5), calidad.densidad);
    const ancho = Math.round(innerWidth * D),
      alto = Math.round(lienzo.clientHeight * D);
    if (ancho === W && alto === H) return;
    W = lienzo.width = ancho;
    H = lienzo.height = alto;
  };
  const medir = () => {
    // en el celular la barra del navegador aparece y desaparece: eso no cambia el lienzo ni lo aprendido
    const nueva = [innerWidth, lienzo.clientHeight, devicePixelRatio].join();
    if (nueva === medida) return;
    medida = nueva;
    const area = innerWidth * lienzo.clientHeight,
      real = Math.min(devicePixelRatio || 1, 3),
      base = Math.min(real, innerWidth < 700 ? 2 : 1.5, Math.sqrt(1.5e6 / area)),
      maxima = Math.max(base, Math.min(real, Math.sqrt(4.2e6 / area)));
    calidad = crearCalidad(base, maxima, aprendida);
    acomodar();
  };
  medir();
  addEventListener('resize', medir, { signal });
  const TX = Object.entries(texturas).map(([k, src], i) => {
    const t = gl.createTexture(),
      u = i + 1;
    gl.activeTexture(gl.TEXTURE0 + u);
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([12, 17, 28, 255]));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return { k, src, t, u, sucia: true, ult: -1, hora: 0 };
  });
  let cuadro = 0,
    turno = -1;
  const AN = gl.getExtension('EXT_texture_filter_anisotropic');
  if (AN)
    TX.forEach((x) => {
      gl.activeTexture(gl.TEXTURE0 + x.u);
      gl.texParameterf(gl.TEXTURE_2D, AN.TEXTURE_MAX_ANISOTROPY_EXT, 8);
    });
  const subir = (x) => {
    const v = x.src;
    if (!v || x.quieta) return;
    const vid = v instanceof HTMLVideoElement;
    if (vid && (turno === cuadro || performance.now() - x.hora < 50)) return;
    if (
      vid ? v.readyState < 2 || (v.paused && x.ult >= 0) || v.currentTime === x.ult : !x.sucia || !v.complete || !v.naturalWidth
    )
      return;
    gl.activeTexture(gl.TEXTURE0 + x.u);
    gl.bindTexture(gl.TEXTURE_2D, x.t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, v);
    gl.generateMipmap(gl.TEXTURE_2D);
    x.sucia = false;
    x.ult = vid ? v.currentTime : 0;
    if (vid) {
      turno = cuadro;
      x.hora = performance.now();
    }
  };
  const P = new Float32Array(maxPanel * 4),
    Q = new Float32Array(maxPanel * 4);
  return {
    gl,
    TX,
    get densidad() {
      return calidad.densidad;
    },
    // paneles: [{el, a (opacidad), r (radio), b (desenfoque), t (tinte)}]
    destruir() {
      muerto = true;
      raiz.classList.remove('encendida');
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    },
    // devuelve true cuando ya dibujó de verdad (los programas se compilan en paralelo)
    pintar(u, paneles, glob) {
      if (muerto) return true;
      if (lista < 3) {
        if (!mira(E) || !mira(C) || (!PAR && performance.now() - naci < 350)) return muerto;
        if (++lista === 3) raiz.classList.add('encendida');
      }
      const ahora = performance.now(),
        dt = ahora - ant;
      ant = ahora;
      if (calidad.cuadro(dt)) {
        aprendida = calidad.densidad;
        acomodar();
      }
      const w2 = Math.max(2, Math.round(innerWidth * calidad.densidad)),
        h2 = Math.max(2, Math.round(lienzo.clientHeight * calidad.densidad));
      cuadro++;
      for (let i = 0; i < TX.length; i++) subir(TX[(i + cuadro) % TX.length]);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      if (w2 !== w || h2 !== h) {
        w = w2;
        h = h2;
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.MIRRORED_REPEAT);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.MIRRORED_REPEAT);
        gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      }
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
      gl.viewport(0, 0, w, h);
      gl.useProgram(E.p);
      pon(E, 'uR', [w, h]);
      for (const k in u) pon(E, k, u[k]);
      TX.forEach((x) => pon(E, x.k, x.u));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.viewport(0, 0, W, H);
      gl.useProgram(C.p);
      // Los paneles se ubican respecto del lienzo, no de la ventana: al estirar la página más allá del
      // borde, Safari corre las medidas de todo lo fijo aunque en pantalla no se mueva.
      const marco = lienzo.getBoundingClientRect();
      let n = 0;
      for (const x of paneles) {
        if (n >= maxPanel || x.a < 0.004) continue;
        const r = x.el.getBoundingClientRect();
        const arriba = r.top - marco.top;
        if (arriba + r.height < -80 || arriba > innerHeight + 80 || !r.width) continue;
        P.set([(r.left - marco.left) * D, arriba * D, r.width * D, r.height * D], n * 4);
        Q.set([x.r * D, x.a, x.b, x.t], n * 4);
        n++;
      }
      if (extra) {
        for (const k in u) pon(C, k, u[k]);
        TX.forEach((x) => pon(C, x.k, x.u));
      }
      pon(C, 'uT', 0);
      pon(C, 'uR', [W, H]);
      pon(C, 'uD', D);
      pon(C, 'uN', n);
      pon(C, 'uDia', glob.dia);
      pon(C, 'uVid', glob.vidrio);
      pon(C, 'uTin', glob.tinte);
      pon(C, 'uBorde', glob.borde);
      pon(C, 'uAlto', TACTIL ? innerHeight : 0);
      if (n) {
        gl.uniform4fv(C.u.uP[0], P);
        gl.uniform4fv(C.u.uQ[0], Q);
      }
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      return lista >= 3;
    },
  };
}
