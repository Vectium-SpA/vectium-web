"""Vuelve a grabar public/sitio/video/trio.mp4: las pantallas de los tres equipos de Inicio.

Uso, desde la raíz del repo: ~/.venvs/cariola/bin/python scripts/revision/grabar_equipos.py [salida.mp4]

Dibuja cada cuadro con `src/sitio/motor/paneles.js` (datos de ejemplo), así que no depende del
tiempo real. Son dos tramos de 7 s: el celular muestra un pedido y después un chat. El lugar de
cada equipo dentro del cuadro es el que lee `motor/escenas/inicio.ts` (DE_COMPUTADOR, etc.).
"""
import asyncio, mimetypes, pathlib, subprocess, sys, tempfile
from playwright.async_api import async_playwright

RAIZ = pathlib.Path(__file__).resolve().parents[2]
SALIDA = sys.argv[1] if len(sys.argv) > 1 else str(RAIZ / "public/sitio/video/trio.mp4")
CUADROS, TRAMO, PAGINAS = 30, 7, 6
HTML = """<!doctype html><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@100..125,400..800&display=block">
<link rel="stylesheet" href="/src/sitio/estilos/paneles.css">
<style>*{box-sizing:border-box;min-width:0}body{margin:0;background:#0a0e17}.vx{--font-archivo:'Archivo'}
.sitio{position:absolute;transform-origin:0 0}</style><body><div class="vx"></div><script type="module">
import { crear, paso } from '/src/sitio/motor/paneles.js';
const lugar = [['inicio', 0, 0, 1], ['cajaPad', 0, 800, 1060 / 1180], ['pedido', 1338, 0, 710 / 390], ['chat', 1338, 0, 710 / 390]];
const p = lugar.map(([v, x, y, s]) => { const d = document.createElement('div'); d.className = 'sitio';
  d.style.cssText = `left:${x}px;top:${y}px;transform:scale(${s})`; d.append(crear(v, 'base')); document.querySelector('.vx').append(d); return d; });
window.cuadro = (t) => { p.forEach((d) => paso(d.firstChild, t % 7)); p[2].hidden = t >= 7; p[3].hidden = t < 7; };
await document.fonts.load('500 17px Archivo'); await document.fonts.ready; window.listo = document.fonts.check('500 17px Archivo');
</script>"""


async def main():
    with tempfile.TemporaryDirectory() as tmp:
        async with async_playwright() as p:
            nav = await p.chromium.launch()

            async def servir(ruta):
                camino = ruta.request.url.split("grabar.local")[1]
                if camino == "/":
                    return await ruta.fulfill(body=HTML, content_type="text/html")
                f = RAIZ / camino.lstrip("/")
                await ruta.fulfill(body=f.read_bytes(), content_type=mimetypes.guess_type(f.name)[0])

            async def grabar(k):
                pg = await nav.new_page(viewport={"width": 2048, "height": 1536})
                await pg.route("http://grabar.local/**", servir)
                await pg.goto("http://grabar.local/")
                await pg.wait_for_function("window.listo === true")
                await pg.add_style_tag(content="*{transition:none!important}")
                for i in range(k, CUADROS * TRAMO * 2, PAGINAS):
                    await pg.evaluate("t => cuadro(t)", i / CUADROS)
                    await pg.screenshot(path=f"{tmp}/{i:04d}.png")

            await asyncio.gather(*[grabar(k) for k in range(PAGINAS)])
            await nav.close()
        subprocess.run(
            ["ffmpeg", "-v", "error", "-y", "-framerate", str(CUADROS), "-i", f"{tmp}/%04d.png", "-c:v", "libx264", "-preset", "slow",
             # un cuadro completo solo donde parte cada tramo, que es donde salta la página: pesa un tercio
             "-crf", "25", "-pix_fmt", "yuv420p", "-g", "210", "-force_key_frames", "0,7", "-movflags", "+faststart", SALIDA],
            check=True,
        )


asyncio.run(main())
