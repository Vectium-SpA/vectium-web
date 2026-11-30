import { Fragment } from "react";
import { PageHero } from "@/components/layout/PageHero";
import { SiteAurora } from "@/components/site/SiteAurora";

/**
 * Documento legal por bloques, con el mismo aspecto de /privacidad y /terminos. Lo usan las
 * versiones en inglés (el encabezado va en español: lo traduce PageHero). En los textos, **negrita** y [enlace](destino).
 */
export type Bloque =
  | { h2: string }
  | { h3: string }
  | { p: string }
  | { ul: string[] }
  | { aviso: Bloque[] }
  | { ficha: string[] };

function Texto({ children }: { children: string }) {
  return children.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).map((parte, i) => {
    const enlace = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(parte);
    if (enlace)
      return (
        <a key={i} href={enlace[2]} className="text-site-accent hover:underline">
          {enlace[1]}
        </a>
      );
    if (parte.startsWith("**")) return <strong key={i}>{parte.slice(2, -2)}</strong>;
    return <Fragment key={i}>{parte}</Fragment>;
  });
}

function Bloques({ bloques }: { bloques: Bloque[] }) {
  return bloques.map((b, i) => {
    if ("h2" in b) return <h2 key={i} className="mb-4 mt-12 text-2xl font-bold text-site-ink first:mt-0">{b.h2}</h2>;
    if ("h3" in b) return <h3 key={i} className="mb-3 mt-6 text-xl font-semibold text-site-ink">{b.h3}</h3>;
    if ("p" in b) return <p key={i} className="mb-4 text-lg leading-relaxed text-site-ink"><Texto>{b.p}</Texto></p>;
    if ("ul" in b)
      return (
        <ul key={i} className="mb-4 list-disc space-y-2 pl-6 text-lg text-site-ink">
          {b.ul.map((x) => <li key={x}><Texto>{x}</Texto></li>)}
        </ul>
      );
    if ("aviso" in b)
      return (
        <div key={i} className="my-6 border-l-4 border-yellow-400 bg-yellow-50 p-6 site-dark:bg-yellow-400/10">
          <Bloques bloques={b.aviso} />
        </div>
      );
    return (
      <div key={i} className="rounded-lg border border-site-border bg-site-surface p-6 text-lg text-site-ink">
        {b.ficha.map((x) => <p key={x} className="mt-2 first:mt-0"><Texto>{x}</Texto></p>)}
      </div>
    );
  });
}

export function DocumentoLegal({ badge, title, description, bloques }: { badge: string; title: string; description: string; bloques: Bloque[] }) {
  return (
    <div className="min-h-screen bg-site-bg">
      <PageHero badge={badge} title={title} description={description} />
      <div className="relative isolate overflow-hidden">
        <SiteAurora variant="left" />
        <div className="relative z-[2] mx-auto max-w-4xl px-6 py-16 lg:px-8">
          <article className="mx-auto">
            <Bloques bloques={bloques} />
          </article>
        </div>
      </div>
    </div>
  );
}
