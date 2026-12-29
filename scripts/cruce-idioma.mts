/**
 * Revisa que todo texto del sitio tenga su versión en inglés.
 *
 *   node scripts/cruce-idioma.mts
 *
 * Junta las frases en español (t("…"), títulos de página y los datos que se muestran) y las
 * cruza con `src/lib/idioma/en/*.ts`. Falla si falta alguna; avisa de las que sobran.
 * No mira Farmateca (no se traduce) ni las páginas legales en inglés, que son aparte.
 */
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const DICS = { marco: 'src/lib/idioma/en/marco.ts', sitio: 'src/lib/idioma/en/sitio.ts', diagnostico: 'src/lib/idioma/en/diagnostico.ts' };
const PROPS = new Set(['title', 'description', 'label', 'titulo', 'texto', 'nombre', 'cap', 'alt', 'subtitle', 'q', 'a', 'bajada', 'status', 'ayuda', 'descripcion', 'queResuelve', 'cta', 'ley', 't', 'd', 'n', 'l', 'v', 'txt', 'plazo', 'plan', 'precio', 'year', 'location']);
const LISTAS = new Set(['items', 'features', 'tags', 'incluye']);
const TITULARES = new Set(['PageHero', 'SectionHeading', 'DiagnosticoCTA', 'DocumentoLegal']);
const ATRIBUTOS = new Set(['badge', 'title', 'titleAccent', 'subtitle', 'description', 'eyebrow', 'titulo', 'texto']);
// Datos que se ven en el sitio pero viven en archivos sin t().
const DATOS = ['src/app/data/projects.ts', 'src/app/faq/preguntas.ts', 'src/lib/diagnostico/datos.ts', 'src/lib/validations/contact.ts', 'src/styles/theme.ts'];
// No pasan por t(): marcas, certificaciones y nombres de tecnologías.
const SIN_TRADUCIR = new Set(['src/components/sections/TechStackSection.tsx|nombre']);

const texto = (n: ts.Node): string | null => (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n) ? n.text : null);
const leer = (f: string) => ts.createSourceFile(f, fs.readFileSync(f, 'utf8'), ts.ScriptTarget.Latest, true, f.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);

function archivos(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return ['farmateca', 'en', 'api', 'idioma'].includes(e.name) ? [] : archivos(p);
    return /\.tsx?$/.test(e.name) ? [p] : [];
  });
}

function frases(f: string): Set<string> {
  const out = new Set<string>();
  const sumar = (s: string | null) => { if (s && /[A-Za-zÁ-ú]/.test(s)) out.add(s); };
  const literales = (n: ts.Node) => { sumar(texto(n)); if (!ts.isCallExpression(n)) ts.forEachChild(n, literales); };
  const esDato = DATOS.includes(f);
  const conTraductor = fs.readFileSync(f, 'utf8').includes('useTraductor');
  const visitar = (n: ts.Node): void => {
    if (ts.isCallExpression(n) && n.expression.getText() === 't' && n.arguments[0]) {
      const a = n.arguments[0];
      if (ts.isConditionalExpression(a)) { literales(a.whenTrue); literales(a.whenFalse); }
      else if (ts.isBinaryExpression(a)) literales(a.right);
      else sumar(texto(a));
    }
    if (f.endsWith('contact.ts') && ts.isCallExpression(n) && /\.(min|max|email|regex)$/.test(n.expression.getText())) n.arguments.forEach((a) => sumar(texto(a)));
    if (ts.isJsxAttribute(n) && n.initializer && ts.isStringLiteral(n.initializer) && ATRIBUTOS.has(n.name.getText()) && TITULARES.has((n.parent.parent as ts.JsxOpeningElement).tagName.getText())) sumar(n.initializer.text);
    if (ts.isBindingElement(n) && n.initializer && f.endsWith('DiagnosticoCTA.tsx')) sumar(texto(n.initializer));
    if (esDato || conTraductor) {
      const enMetadatos = (() => { for (let p = n.parent; p; p = p.parent) if (ts.isVariableDeclaration(p)) return p.name.getText() === 'metadata'; return false; })();
      const enToast = ts.isPropertyAssignment(n) && ts.isCallExpression(n.parent.parent) ;
      if (ts.isPropertyAssignment(n) && !enMetadatos && !enToast) {
        const k = n.name.getText().replace(/['"]/g, '');
        if (PROPS.has(k) && !SIN_TRADUCIR.has(`${f}|${k}`)) sumar(texto(n.initializer));
        if (LISTAS.has(k) && ts.isArrayLiteralExpression(n.initializer)) n.initializer.elements.forEach((e) => sumar(texto(e)));
      }
      if (ts.isVariableDeclaration(n) && LISTAS.has(n.name.getText()) && n.initializer && ts.isArrayLiteralExpression(n.initializer)) n.initializer.elements.forEach((e) => sumar(texto(e)));
      if (ts.isVariableDeclaration(n) && n.name.getText() === 'categoryLabels' && n.initializer) literales(n.initializer);
    }
    ts.forEachChild(n, visitar);
  };
  visitar(leer(f));
  return out;
}

function claves(f: string): Set<string> {
  const out = new Set<string>();
  const v = (n: ts.Node): void => {
    if (ts.isPropertyAssignment(n)) { const k = ts.isStringLiteral(n.name) || ts.isIdentifier(n.name) ? n.name.text : n.name.getText(); if (out.has(k)) console.log(`REPETIDA en ${f}: «${k}»`); out.add(k); }
    ts.forEachChild(n, v);
  };
  v(leer(f));
  return out;
}

const marco = claves(DICS.marco);
const sitio = new Set([...marco, ...claves(DICS.sitio)]);
const diagnostico = new Set([...sitio, ...claves(DICS.diagnostico)]);
const usadas = new Set<string>();
let faltan = 0;

for (const f of archivos('src')) {
  const src = fs.readFileSync(f, 'utf8');
  const interesa = DATOS.includes(f) || /useTraductor|PageHero|DiagnosticoCTA/.test(src);
  if (!interesa) continue;
  const dic = /diagnostico\/(Asistente|datos)/.test(f) ? diagnostico : src.includes('useTraductorDe(marco)') ? marco : sitio;
  for (const s of frases(f)) {
    usadas.add(s);
    if (!dic.has(s)) { faltan++; console.log(`FALTA ${f}: «${s}»`); }
  }
}
for (const k of diagnostico) if (!usadas.has(k) && process.argv.includes('--sobran')) console.log(`sobra «${k}»`);
console.log(faltan ? `${faltan} sin traducir` : `Sin errores (${diagnostico.size} frases en inglés)`);
process.exit(faltan ? 1 : 0);
