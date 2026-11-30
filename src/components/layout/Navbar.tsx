"use client";

import { useState, useEffect } from "react";
import { Enlace as Link } from "@/lib/idioma/Enlace";
import { useIdioma, useTraductorDe } from "@/lib/idioma/contexto";
import { marco } from "@/lib/idioma/en/marco";
import { ruta } from "@/lib/idioma/rutas";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { vectiumTheme } from "@/styles/theme";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { IdiomaToggle } from "@/components/layout/IdiomaToggle";
import { VectiumIsotipo, VectiumPalabra } from "@/components/site/VectiumLogo";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const idioma = useIdioma();
  const t = useTraductorDe(marco);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // Farmateca tiene su propio chrome (nav/footer). Ocultar el corporativo en /farmateca/*
  if (pathname.startsWith("/farmateca")) return null;

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-site-bg/95 backdrop-blur-md border-b border-site-border"
          : "bg-transparent"
      )}
    >
      {/*
        `px-4` en el escalon mas chico y no `px-6` fijo: a 320px de ancho
        (Galaxy A/iPhone SE en zoom) los 48px de padding + el logo + los dos
        botones no caben, la barra medía 341px y ensanchaba el DOCUMENTO
        ENTERO. Se veia como scroll horizontal en todas las paginas, no solo en
        el nav, y era el unico desborde real del sitio.
      */}
      <nav className="mx-auto flex max-w-[1200px] items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">
        {/* min-w-0 deja que el logo se encoja en vez de empujar la fila. */}
        {/* Logo oficial (2026-11-11): el triángulo y la palabra VECTIUM en trazos.
            El isologo con la palabra cruzando no se lee a esta altura; por eso aquí
            van lado a lado. Toman el color del texto, así sirven en los dos temas. */}
        <Link href="/" className="flex min-w-0 items-center gap-3 text-site-ink-strong" aria-label={t("Vectium, inicio")}>
          <VectiumIsotipo className="h-7 w-auto shrink-0" />
          <VectiumPalabra className="h-[11px] w-auto shrink-0 min-[360px]:h-3" />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-8 lg:flex">
          <ul className="flex items-center gap-8">
            {vectiumTheme.navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "relative font-[family-name:var(--font-site-sans)] text-[14.5px] transition-colors duration-200",
                    pathname === ruta(link.href, idioma)
                      ? "text-site-ink-strong"
                      : "text-site-muted hover:text-site-ink-strong"
                  )}
                >
                  {t(link.label)}
                  {pathname === ruta(link.href, idioma) && (
                    <motion.span
                      layoutId="navbar-indicator"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-site-accent"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <IdiomaToggle />
            <ThemeToggle />
          </div>
        </div>

        {/* Mobile: idioma, selector de tema + boton de menu */}
        <div className="flex items-center gap-2 lg:hidden">
          <IdiomaToggle />
          <ThemeToggle />
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-site-ink-strong"
            aria-label={t("Abrir o cerrar el menú")}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-b border-site-border bg-site-bg/98 backdrop-blur-lg lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-6 pb-6">
              {vectiumTheme.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "block rounded-lg px-4 py-3 font-[family-name:var(--font-site-sans)] text-[15px] transition-colors",
                      pathname === ruta(link.href, idioma)
                        ? "bg-site-surface text-site-ink-strong"
                        : "text-site-muted hover:bg-site-surface hover:text-site-ink-strong"
                    )}
                  >
                    {t(link.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
