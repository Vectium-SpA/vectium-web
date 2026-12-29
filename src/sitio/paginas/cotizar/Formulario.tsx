'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { leerDato } from '@/lib/contacto/dato';
import { enviarCotizacion } from '@/lib/contacto/cliente';
import type { Idioma } from '@/lib/idioma/rutas';
import { enlaceWhatsApp, ir } from '@/sitio/direcciones';
import { Icono, Palabras } from '@/sitio/piezas/basicas';
import type { NombreIcono } from '@/sitio/piezas/trazos';
import { cotizar } from '@/sitio/textos/cotizar';
import { OPCIONES, pedirFigura } from './opciones';

interface Datos {
  elegidas: string[];
  nombre: string;
  dato: string;
  mensaje: string;
}

const VACIO: Datos = { elegidas: [], nombre: '', dato: '', mensaje: '' };
// Sobrevive al cambio de idioma y a pasear por el sitio. No se guarda en el navegador.
const memoria = { datos: VACIO };

interface PropsCampo {
  id: string;
  icono: NombreIcono;
  etiqueta: string;
  valor: string;
  bien: boolean;
  maximo: number;
  completa?: string;
  alEscribir: (v: string) => void;
}

function Campo({ id, icono, etiqueta, valor, bien, maximo, completa, alEscribir }: PropsCampo) {
  return (
    <label className={`camp${bien ? ' bien' : ''}`}>
      <Icono n={icono} />
      <input
        id={id}
        value={valor}
        maxLength={maximo}
        autoComplete={completa ?? 'off'}
        placeholder=" "
        onChange={(e) => alEscribir(e.target.value)}
      />
      <span>{etiqueta}</span>
      <em aria-hidden="true">
        <Icono n="check" />
      </em>
    </label>
  );
}

export function Formulario({ idioma }: { idioma: Idioma }) {
  const t = cotizar[idioma];
  const [f, setF] = useState<Datos>(memoria.datos);
  const [estado, setEstado] = useState<'escribe' | 'envia' | 'lista'>('escribe');
  const [aviso, setAviso] = useState<string | null>(null);
  const trampa = useRef<HTMLInputElement>(null);
  const gracias = useRef<HTMLHeadingElement>(null);
  const privacidad = useRef<HTMLDialogElement>(null);

  const cambiar = (parte: Partial<Datos>) => {
    setF({ ...f, ...parte });
    setAviso(null);
  };
  useEffect(() => {
    memoria.datos = f;
  }, [f]);

  // /cotizar?asunto=… llega desde otras páginas: queda escrito en el mensaje, a la vista
  useEffect(() => {
    const asunto = new URLSearchParams(location.search).get('asunto')?.slice(0, 200);
    if (asunto) setF((x) => (x.mensaje ? x : { ...x, mensaje: asunto }));
  }, []);

  useEffect(() => {
    if (estado === 'lista') gracias.current?.focus();
  }, [estado]);

  const elegir = (id: string) => {
    const elegidas = f.elegidas.includes(id) ? f.elegidas.filter((x) => x !== id) : [...f.elegidas, id];
    cambiar({ elegidas });
    const ultima = OPCIONES.find((o) => o.id === elegidas.at(-1));
    pedirFigura(ultima ? ultima.figura : null);
  };

  const nombre = f.nombre.trim();
  const nombres = f.elegidas.map((id) => {
    const n = t.o[OPCIONES.findIndex((o) => o.id === id)];
    return n === 'WhatsApp' ? n : n.toLowerCase();
  });
  const lista = nombres.length > 1 ? nombres.slice(0, -1).join(', ') + t.y + nombres.at(-1) : (nombres[0] ?? '');
  const porWhatsApp =
    t.wam +
    (lista ? t.wao + lista : '') +
    '.' +
    (nombre ? t.soy.replace('{n}', nombre) : '') +
    (f.mensaje.trim() ? ' ' + f.mensaje.trim() : '');

  const enviar = async (e: FormEvent) => {
    e.preventDefault();
    if (estado === 'envia') return;
    const falta = nombre.length < 2 || !f.dato.trim();
    if (falta || !leerDato(f.dato)) {
      setAviso(falta ? t.falta : t.dudoso);
      document.getElementById(nombre.length < 2 ? 'q-nombre' : 'q-dato')?.focus();
      return;
    }
    setEstado('envia');
    setAviso(t.enviando);
    const r = await enviarCotizacion({
      name: nombre,
      dato: f.dato.trim(),
      necesita: f.elegidas,
      message: f.mensaje.trim(),
      idioma,
      website: trampa.current?.value ?? '',
    });
    if (r.success) {
      setAviso(null);
      setEstado('lista');
      pedirFigura(0);
    } else {
      setEstado('escribe');
      setAviso(r.status === 429 ? t.muchas : t.fallo);
    }
  };

  const otra = () => {
    cambiar({ elegidas: [], mensaje: '' });
    setEstado('escribe');
    pedirFigura(null);
  };

  return (
    <div className={estado === 'lista' ? 'lista' : ''}>
      <div className="cuer">
        <h1>
          <Palabras>{t.h}</Palabras>
        </h1>
        <p className="p">{t.p}</p>
        <form noValidate onSubmit={enviar}>
          <div className="ops" role="group" aria-label={t.p}>
            {OPCIONES.map((o, i) => (
              <button
                key={o.id}
                type="button"
                className="op"
                aria-pressed={f.elegidas.includes(o.id)}
                onClick={() => elegir(o.id)}
              >
                <i aria-hidden="true">
                  <Icono n="check" />
                </i>
                <span className="ico">
                  <Icono n={o.icono} />
                </span>
                {t.o[i]}
              </button>
            ))}
          </div>
          <div className="dosc">
            <Campo
              id="q-nombre"
              icono="user"
              etiqueta={t.n}
              valor={f.nombre}
              bien={nombre.length > 1}
              maximo={100}
              completa="name"
              alEscribir={(v) => cambiar({ nombre: v })}
            />
            <Campo
              id="q-dato"
              icono="phone"
              etiqueta={t.d}
              valor={f.dato}
              bien={leerDato(f.dato) !== null}
              maximo={254}
              alEscribir={(v) => cambiar({ dato: v })}
            />
          </div>
          <Campo
            id="q-mensaje"
            icono="edit"
            etiqueta={t.m}
            valor={f.mensaje}
            bien={f.mensaje.trim().length > 1}
            maximo={1000}
            alEscribir={(v) => cambiar({ mensaje: v })}
          />
          <input ref={trampa} className="trampa" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <div className={`boleto${lista && nombre ? ' va' : ''}`} aria-live="polite">
            <Icono n="receipt" />
            <div>
              {!lista ? (
                t.vac
              ) : (
                <>
                  {nombre ? <b>{nombre}</b> : null}
                  {nombre ? t.quiere.replace('{n}', '') : t.quieres}
                  <b>{lista}</b>.
                </>
              )}
            </div>
          </div>
          <div className="fila">
            <button className="bt lleno manda" disabled={estado === 'envia'}>
              <span>{t.env}</span>
              <b className="fl">
                <Icono n="send" />
              </b>
            </button>
            <a className="bt v2 wa" target="_blank" rel="noopener" href={enlaceWhatsApp(porWhatsApp)}>
              <span>{t.wa}</span>
              <b className="fl">
                <Icono n="chat" />
              </b>
            </a>
          </div>
        </form>
        <p className="leg">
          <span role="status">{aviso ?? t.leg}</span>{' '}
          <button type="button" onClick={() => privacidad.current?.showModal()}>
            {t.priv}
          </button>
        </p>
      </div>

      <div className="gracias">
        <span className="ico">
          <Icono n="check" />
        </span>
        <h2 ref={gracias} tabIndex={-1}>
          {t.ok.replace('{n}', nombre.split(' ')[0])}
        </h2>
        <p className="p">{t.okp}</p>
        <div className="fila">
          <button className="bt v2 otra" type="button" onClick={otra}>
            <span>{t.otra}</span>
            <b className="fl">
              <Icono n="refresh" />
            </b>
          </button>
        </div>
      </div>

      <dialog ref={privacidad} className="aviso-pri" aria-labelledby="pri-titulo">
        <h2 id="pri-titulo">{t.pri.t}</h2>
        <ul>
          {t.pri.p.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <p>
          {t.pri.n} <Link href={ir(idioma)('/privacidad')}>{t.pri.ver}</Link>.
        </p>
        <button className="bt lleno" type="button" onClick={() => privacidad.current?.close()}>
          {t.pri.x}
        </button>
      </dialog>
    </div>
  );
}
