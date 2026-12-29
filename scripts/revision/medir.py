# uso: medir.py <base> <salida> <farmateca|sitio>
import asyncio, json, sys, os, re
from playwright.async_api import async_playwright
base, out, que = sys.argv[1:4]
F = ['/farmateca','/farmateca/blog','/farmateca/community','/farmateca/contact','/farmateca/docs','/farmateca/eliminar-cuenta','/farmateca/features','/farmateca/pricing','/farmateca/privacy','/farmateca/terms','/farmateca/web','/farmateca/web/login','/farmateca/web/register','/farmateca/web/forgot-password','/farmateca/web/privacidad','/farmateca/web/terminos','/farmateca/web/app','/farmateca/web/app/search','/farmateca/web/app/paywall','/farmateca/no-existe']
SI = ['/','/soluciones','/soluciones/resto-web','/como-trabajamos','/diagnostico','/proyectos','/contacto','/contacto/gracias','/faq','/privacidad','/terminos','/eliminacion-de-datos','/sobre-nosotros','/en','/en/solutions','/en/faq','/en/privacy']
JS = '''() => { const cs = [...document.body.querySelectorAll('*')].filter(e=>!['SCRIPT','STYLE','NEXT-ROUTE-ANNOUNCER','TEMPLATE'].includes(e.tagName)&&!e.closest('next-route-announcer')&&!e.closest('[data-sonner-toaster]'));
 return { url: location.pathname, titulo: document.title, html: document.documentElement.outerHTML.match(/^<html[^>]*>/)[0].replace(/class="[^"]*"/,''), alto: document.documentElement.scrollHeight, body: getComputedStyle(document.body).cssText?1:[getComputedStyle(document.body).backgroundColor,getComputedStyle(document.body).fontFamily,getComputedStyle(document.body).color],
 el: cs.map(e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);return [e.tagName,Math.round(r.x),Math.round(r.y+scrollY),Math.round(r.width),Math.round(r.height),c.color,c.backgroundColor,c.fontSize,c.fontWeight,c.fontFamily.replace(/_[0-9a-f]+/g,''),c.margin,c.padding,c.lineHeight,c.display].join('|')}) } }'''
async def main():
    os.makedirs(out, exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch(); sem = asyncio.Semaphore(6); res = {}
        async def una(r, w, h):
            async with sem:
                c = await b.new_context(viewport={'width':w,'height':h}, reduced_motion='reduce', locale='es-CL')
                pg = await c.new_page(); err=[]
                pg.on('pageerror', lambda e: err.append(str(e)[:200]))
                resp = await pg.goto(base + r, wait_until='load'); await pg.wait_for_timeout(4500)
                d = await pg.evaluate(JS); d['estado']=resp.status; d['err']=err
                n = re.sub(r'\W+','_', r).strip('_') or 'inicio'
                await pg.screenshot(path=f'{out}/{n}-{w}.png', full_page=True); res[f'{r} {w}'] = d; await c.close()
        await asyncio.gather(*[una(r,w,h) for r in (F if que=='farmateca' else SI) for w,h in ((1440,900),(390,844))])
        json.dump(res, open(f'{out}/medidas.json','w')); await b.close()
        for k in sorted(res): print(res[k]['estado'], k, '->', res[k]['url'], len(res[k]['el']), res[k]['alto'], res[k]['err'][:1])
asyncio.run(main())
