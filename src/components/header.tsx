"use client";

import { useEffect, useId, useRef, useState } from "react";
import { WA } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

const LINKS = [
  { href: "#servicios", label: "Servicios", n: "01" },
  { href: "#galeria", label: "Galería", n: "02" },
  { href: "#ubicacion", label: "Ubicación", n: "03" },
  { href: "#contacto", label: "Contacto", n: "04" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? "border-b border-blanco/10 bg-negro/80 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#inicio" className="flex min-h-11 items-center gap-3 text-blanco">
          <span className="grid h-10 w-10 place-items-center border-2 border-vino bg-negro font-display text-[0.8rem] tracking-tight text-blanco" aria-hidden="true">
            M.A
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-[1.05rem] uppercase tracking-tight">M.A Barber</span>
            <span className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.34em] text-arena">Studio · Comas</span>
          </span>
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group inline-flex min-h-11 items-center gap-1.5 px-4 text-sm font-medium uppercase tracking-[0.12em] text-blanco/85 transition-colors hover:text-blanco"
            >
              <span className="text-[0.65rem] text-vino-claro">{l.n}</span>
              {l.label}
            </a>
          ))}
          <a
            href={WA.cita}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-3 inline-flex min-h-11 items-center gap-2 bg-vino px-5 text-sm font-bold uppercase tracking-[0.08em] text-blanco transition-colors hover:bg-blanco hover:text-negro"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Reservar cita
          </a>
        </nav>

        <button
          ref={buttonRef}
          type="button"
          className="inline-flex h-12 w-12 items-center justify-center border border-blanco/25 text-blanco md:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-4 w-6" aria-hidden="true">
            <span className={`absolute left-0 top-0 h-0.5 w-6 bg-current transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`} />
            <span className={`absolute left-0 top-[7px] h-0.5 w-6 bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 top-[14px] h-0.5 w-6 bg-current transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      <div id={menuId} hidden={!open} className="border-t border-blanco/10 bg-negro md:hidden">
        <nav aria-label="Menú móvil" className="mx-auto flex max-w-7xl flex-col px-5 pb-6 pt-2">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex min-h-14 items-center gap-4 border-b border-blanco/10 font-display text-2xl uppercase text-blanco"
            >
              <span className="text-sm text-vino-claro">{l.n}</span>
              {l.label}
            </a>
          ))}
          <a
            href={WA.cita}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 bg-vino px-6 font-bold uppercase tracking-[0.08em] text-blanco"
          >
            <WhatsAppIcon />
            Reservar cita por WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
