import type { Metadata } from "next";
import Link from "next/link";
import { CREDITS } from "@/lib/credits";

export const metadata: Metadata = {
  title: "Créditos de fotos",
  description: "Créditos de las fotografías de Pexels usadas en el sitio de demostración de M.A BARBER STUDIO.",
  alternates: { canonical: "/creditos" },
  robots: { index: false, follow: true },
};

export default function CreditosPage() {
  return (
    <>
      <header className="border-b border-blanco/10 bg-negro">
        <div className="mx-auto flex h-[4.25rem] max-w-4xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="flex min-h-11 items-center gap-3 text-blanco">
            <span className="grid h-10 w-10 place-items-center border-2 border-vino font-display text-[0.8rem]" aria-hidden="true">
              M.A
            </span>
            <span className="font-display text-[1.05rem] uppercase">M.A Barber Studio</span>
          </Link>
          <Link href="/" className="inline-flex min-h-11 items-center text-sm font-semibold uppercase tracking-[0.1em] text-arena hover:text-blanco">
            Volver al inicio
          </Link>
        </div>
      </header>
      <main id="contenido" className="flex-1 bg-blanco text-negro">
        <div className="mx-auto max-w-4xl px-5 py-14 sm:px-8 md:py-20">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.34em] text-vino">Créditos</p>
          <h1 className="mt-3 font-display text-5xl uppercase leading-none sm:text-6xl">Créditos de fotos</h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-gris">
            Las fotografías de este sitio de demostración son imágenes de stock de Pexels, usadas bajo la{" "}
            <a href="https://www.pexels.com/license/" target="_blank" rel="noopener noreferrer" className="font-semibold text-vino underline underline-offset-4">
              Licencia de Pexels
            </a>
            . Son referenciales y no muestran necesariamente el local ni al equipo de M.A BARBER STUDIO.
          </p>
          <ul className="mt-10 divide-y divide-negro/10 border-y border-negro/10">
            {CREDITS.map((c) => (
              <li key={c.url} className="flex flex-col gap-1 py-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-display text-xl uppercase">{c.title}</p>
                  <p className="text-sm text-gris">
                    Foto de <span className="font-semibold text-negro">{c.photographer}</span> en Pexels · {c.usage}
                  </p>
                </div>
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-sm font-bold text-vino underline underline-offset-4"
                >
                  Ver en Pexels<span className="sr-only">: {c.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <footer className="bg-negro text-blanco">
        <div className="mx-auto flex max-w-4xl flex-col gap-2 px-5 py-6 text-sm text-blanco/70 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            Diseñado por{" "}
            <a href="https://bitanalitica.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-blanco underline decoration-vino underline-offset-4">
              Bitanalitica.com
            </a>
          </p>
          <p>Sitio de demostración</p>
        </div>
      </footer>
    </>
  );
}
