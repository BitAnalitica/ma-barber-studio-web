import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/header";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { Parallax, Reveal } from "@/components/motion";
import { ArrowIcon, ClockIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/icons";
import { BUSINESS, MAP_EMBED, SITE_URL, WA } from "@/lib/site";

const SERVICES = [
  {
    id: "cortes",
    n: "01",
    title: "Cortes",
    text: "Cortes de cabello para hombre, adaptados a tu estilo. Cuéntanos qué look buscas y coordinamos tu cita por WhatsApp.",
    image: "/images/corte-detalle.webp",
    alt: "Barbero en blanco y negro dando los últimos detalles a un corte de cabello",
    wa: WA.corte,
    cta: "Consultar por cortes",
  },
  {
    id: "degradados",
    n: "02",
    title: "Degradados",
    text: "Degradados prolijos con transiciones limpias. Escríbenos por WhatsApp para consultar disponibilidad.",
    image: "/images/corte-tijera.webp",
    alt: "Barbero cortando con tijera y peine el cabello de un cliente, en blanco y negro",
    wa: WA.degradado,
    cta: "Consultar por degradados",
  },
  {
    id: "barba",
    n: "03",
    title: "Barba",
    text: "Arreglo y perfilado de barba para un acabado cuidado. Pregúntanos por WhatsApp y te orientamos.",
    image: "/images/barba-detalle.webp",
    alt: "Detalle en blanco y negro de una barba cuidada de perfil",
    wa: WA.barba,
    cta: "Consultar por barba",
  },
  {
    id: "corte-barba",
    n: "04",
    title: "Corte + barba",
    text: "Combina tu corte con el arreglo de barba en una sola visita. Coordina tu cita directamente por WhatsApp.",
    image: "/images/navaja-barba.webp",
    alt: "Primer plano en blanco y negro de una navaja perfilando la barba",
    wa: WA.corteBarba,
    cta: "Consultar por corte y barba",
  },
];

const GALLERY = [
  { src: "/images/herramientas.webp", alt: "Tijeras de barbero y pinzas ordenadas sobre una toalla, en blanco y negro", label: "Herramientas", span: "col-span-2 aspect-[3/2] md:col-span-7 md:row-span-2 md:aspect-auto" },
  { src: "/images/afeitado.webp", alt: "Barbero afeitando a un cliente recostado en el sillón, en escala de grises", label: "En acción", span: "col-span-1 aspect-[3/4] md:col-span-5 md:aspect-[4/5]" },
  { src: "/images/retrato-perfil.webp", alt: "Retrato en blanco y negro de un hombre de perfil con corte al ras", label: "Retrato", span: "col-span-1 aspect-[3/4] md:col-span-5 md:aspect-[4/5]" },
  { src: "/images/barberia-escena.webp", alt: "Escena de barbería en blanco y negro con barberos atendiendo a sus clientes", label: "Estudio", span: "col-span-2 aspect-[3/2] md:col-span-6 md:aspect-[3/2]" },
  { src: "/images/barba-detalle.webp", alt: "Detalle en blanco y negro de una barba de perfil", label: "Barba", span: "col-span-2 aspect-[4/3] md:col-span-6 md:aspect-[3/2]" },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  name: BUSINESS.name,
  url: SITE_URL,
  telephone: BUSINESS.phoneE164,
  image: `${SITE_URL}/images/retrato-perfil.webp`,
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.street,
    addressLocality: BUSINESS.district,
    addressRegion: "Lima",
    postalCode: BUSINESS.postalCode,
    addressCountry: "PE",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: BUSINESS.lat,
    longitude: BUSINESS.lng,
  },
  hasMap: BUSINESS.mapsUrl,
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main id="contenido" className="flex-1">
        {/* HERO */}
        <section id="inicio" aria-labelledby="hero-title" className="rule-grid relative isolate overflow-hidden bg-negro text-blanco">
          <div className="relative mx-auto grid max-w-7xl gap-10 px-5 pb-14 pt-28 sm:px-8 md:grid-cols-[1.1fr_0.9fr] md:items-end md:gap-10 md:pb-20 md:pt-36 lg:gap-16">
            <div className="relative z-10">
              <p className="flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.34em] text-arena">
                <span className="h-2 w-2 bg-vino" aria-hidden="true" />
                Barbería · Comas, Lima
              </p>
              <h1 id="hero-title" className="mt-6 font-display uppercase leading-[0.86] tracking-[-0.03em]">
                <span className="block text-[3.6rem] sm:text-8xl lg:text-[7.5rem]">M.A</span>
                <span className="outline-text block text-[3.1rem] sm:text-7xl lg:text-[6.6rem]">Barber</span>
                <span className="block text-[3.1rem] sm:text-7xl lg:text-[6.6rem]">
                  Studio<span className="text-vino">.</span>
                </span>
              </h1>
              <p className="mt-7 max-w-md border-l-2 border-vino pl-4 text-base leading-relaxed text-blanco/80 sm:text-lg">
                Cortes, degradados y barba en <strong className="font-semibold text-blanco">Av. Republica del Peru 895, Comas</strong>.
                Escríbenos por WhatsApp y reserva tu cita.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={WA.cita}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-13 items-center justify-center gap-2.5 bg-vino px-7 text-base font-bold uppercase tracking-[0.06em] text-blanco transition-colors hover:bg-blanco hover:text-negro"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Reservar por WhatsApp
                </a>
                <a
                  href="#servicios"
                  className="inline-flex min-h-13 items-center justify-center gap-2 border border-blanco/30 px-7 text-base font-semibold uppercase tracking-[0.06em] text-blanco transition-colors hover:border-arena hover:text-arena"
                >
                  Ver servicios
                  <ArrowIcon />
                </a>
              </div>
              <div className="mt-10 grid gap-4 border-t border-blanco/15 pt-6 text-sm sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-arena" />
                  <div>
                    <p className="sr-only">Dirección</p>
                    <p className="text-blanco/80">{BUSINESS.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-arena" />
                  <div>
                    <p className="sr-only">Horario</p>
                    <p className="text-blanco/80">
                      Horario:{" "}
                      <a href={WA.horario} target="_blank" rel="noopener noreferrer" className="underline decoration-arena/70 underline-offset-4 hover:text-arena">
                        consúltanos por WhatsApp
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Layered hero imagery */}
            <div className="relative mx-auto w-full max-w-[22rem] md:max-w-none">
              <div aria-hidden="true" className="absolute -right-3 -top-3 h-full w-full border border-vino md:-right-5 md:-top-5" />
              <Reveal variant="mask">
                <div className="relative aspect-[4/5] overflow-hidden bg-negro-2">
                  <Parallax className="absolute inset-0" distance={24}>
                    <div className="absolute -inset-y-8 inset-x-0">
                      <Image
                        src="/images/retrato-perfil.webp"
                        alt="Retrato en blanco y negro de un hombre de perfil con corte al ras y barba corta"
                        fill
                        priority
                        fetchPriority="high"
                        sizes="(max-width: 767px) 88vw, (max-width: 1200px) 40vw, 480px"
                        className="object-cover object-[50%_35%]"
                      />
                    </div>
                  </Parallax>
                  <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-negro/70 to-transparent" />
                  <p className="absolute right-4 top-4 bg-negro/80 px-3 py-2 font-display text-[0.65rem] uppercase tracking-[0.3em] text-blanco" aria-hidden="true">
                    Cortes · Degradados · Barba
                  </p>
                </div>
              </Reveal>
              <div className="absolute -bottom-6 -left-4 hidden w-36 border-4 border-negro shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)] sm:block md:-left-12 md:w-44">
                <div className="relative aspect-square">
                  <Image
                    src="/images/herramientas.webp"
                    alt=""
                    fill
                    sizes="180px"
                    className="object-cover"
                  />
                </div>
              </div>
              <span aria-hidden="true" className="absolute -right-2 top-6 hidden origin-top-right translate-x-full rotate-90 text-[0.65rem] font-semibold uppercase tracking-[0.4em] text-arena lg:block">
                Comas — Lima
              </span>
            </div>
          </div>

          {/* Marquee-like strip */}
          <div aria-hidden="true" className="relative border-y border-blanco/10 bg-negro-2">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 overflow-hidden px-5 py-4 font-display text-sm uppercase tracking-[0.2em] text-blanco/70 sm:px-8 sm:text-base">
              <span>Cortes</span>
              <span className="h-1.5 w-1.5 shrink-0 bg-vino" />
              <span>Degradados</span>
              <span className="h-1.5 w-1.5 shrink-0 bg-vino" />
              <span>Barba</span>
              <span className="hidden h-1.5 w-1.5 shrink-0 bg-vino sm:block" />
              <span className="hidden sm:inline">Comas, Lima</span>
            </div>
          </div>
        </section>

        {/* SERVICIOS */}
        <section id="servicios" aria-labelledby="servicios-title" className="bg-blanco py-20 text-negro md:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="flex flex-col gap-6 border-b border-negro/15 pb-8 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.34em] text-vino">01 — Servicios</p>
                <h2 id="servicios-title" className="mt-3 font-display text-[2.15rem] uppercase leading-[0.95] min-[400px]:text-[2.6rem] sm:text-6xl">
                  El detalle <span className="outline-text [-webkit-text-stroke-color:#7A1F2B]">hace</span>
                  <br />
                  la diferencia
                </h2>
              </div>
              <p className="max-w-sm text-base leading-relaxed text-gris">
                Servicios de barbería para cuidar tu estilo. Consulta cada servicio por WhatsApp y coordinamos tu visita.
              </p>
            </Reveal>

            <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {SERVICES.map((s, i) => (
                <li key={s.id} className={i % 2 === 1 ? "lg:mt-12" : ""}>
                  <Reveal delay={i * 0.06} variant="mask" className="h-full">
                    <article className="group flex h-full flex-col">
                      <div className="relative aspect-[3/4] overflow-hidden bg-negro-2">
                        <Image
                          src={s.image}
                          alt={s.alt}
                          fill
                          sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 300px"
                          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                        <span className="absolute left-0 top-0 bg-vino px-3 py-2 font-display text-sm text-blanco">{s.n}</span>
                      </div>
                      <div className="flex flex-1 flex-col border-t-2 border-negro pt-4">
                        <h3 className="font-display text-[1.7rem] uppercase leading-tight">{s.title}</h3>
                        <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-gris">{s.text}</p>
                        <a
                          href={s.wa}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-5 inline-flex min-h-12 items-center justify-between gap-3 border border-negro px-4 text-sm font-bold uppercase tracking-[0.04em] text-negro transition-colors hover:bg-vino hover:border-vino hover:text-blanco"
                        >
                          <span className="inline-flex items-center gap-2">
                            <WhatsAppIcon className="h-5 w-5" />
                            {s.cta}
                          </span>
                          <ArrowIcon />
                          <span className="sr-only"> por WhatsApp</span>
                        </a>
                      </div>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* GALERÍA */}
        <section id="galeria" aria-labelledby="galeria-title" className="relative overflow-hidden bg-negro py-20 text-blanco md:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.34em] text-arena">02 — Galería</p>
                <h2 id="galeria-title" className="mt-3 font-display text-[2.15rem] uppercase leading-[0.95] min-[400px]:text-[2.6rem] sm:text-6xl">
                  Blanco, negro
                  <br />
                  <span className="text-vino">y precisión</span>
                </h2>
              </div>
              <p className="max-w-sm text-base leading-relaxed text-blanco/70">
                Una mirada al oficio: herramientas, manos en acción y detalles de barba. Imágenes referenciales.
              </p>
            </Reveal>

            <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-12">
              {GALLERY.map((g, i) => (
                <li key={g.src + i} className={`relative ${g.span}`}>
                  <Reveal variant="mask" delay={(i % 3) * 0.08} className="h-full">
                    <figure className="group relative h-full w-full overflow-hidden bg-negro-2">
                      <Image
                        src={g.src}
                        alt={g.alt}
                        fill
                        sizes="(max-width: 767px) 92vw, 50vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                      <figcaption className="absolute bottom-0 left-0 flex items-center gap-2 bg-negro/85 px-3 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-blanco backdrop-blur-sm">
                        <span className="h-1.5 w-1.5 bg-vino" aria-hidden="true" />
                        {g.label}
                      </figcaption>
                    </figure>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* UBICACIÓN */}
        <section id="ubicacion" aria-labelledby="ubicacion-title" className="bg-blanco py-20 text-negro md:py-28">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-stretch">
            <Reveal className="min-w-0">
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.34em] text-vino">03 — Ubicación</p>
              <h2 id="ubicacion-title" className="mt-3 font-display text-[2.15rem] uppercase leading-[0.95] min-[400px]:text-[2.6rem] sm:text-6xl">
                Encuéntranos
                <br />
                en Comas
              </h2>
              <ul className="mt-8 divide-y divide-negro/10 border-y border-negro/10">
                <li className="flex items-start gap-4 py-5">
                  <PinIcon className="mt-0.5 h-6 w-6 shrink-0 text-vino" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gris">Dirección</p>
                    <p className="mt-1 text-lg font-medium">{BUSINESS.address}</p>
                  </div>
                </li>
                <li className="flex items-start gap-4 py-5">
                  <PhoneIcon className="mt-0.5 h-6 w-6 shrink-0 text-vino" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gris">Teléfono / WhatsApp</p>
                    <a href={`tel:${BUSINESS.phoneE164}`} className="mt-1 inline-flex min-h-11 items-center text-lg font-medium underline-offset-4 hover:underline">
                      {BUSINESS.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4 py-5">
                  <ClockIcon className="mt-0.5 h-6 w-6 shrink-0 text-vino" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gris">Horario</p>
                    <p className="mt-1 text-lg font-medium">Horario: consúltanos por WhatsApp</p>
                  </div>
                </li>
              </ul>
              <a
                href={BUSINESS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex min-h-13 max-w-full items-center gap-2 bg-negro px-5 sm:px-7 font-bold uppercase tracking-[0.06em] text-blanco transition-colors hover:bg-vino"
              >
                Cómo llegar en Google Maps
                <ArrowIcon />
              </a>
            </Reveal>
            <Reveal variant="mask" className="min-h-[20rem] min-w-0">
              <div className="relative h-full min-h-[20rem] overflow-hidden border border-negro/15 bg-negro-2 lg:min-h-[30rem]">
                <iframe
                  src={MAP_EMBED}
                  title="Mapa de ubicación de M.A BARBER STUDIO en Comas, Lima"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full grayscale"
                  allowFullScreen
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* CONTACTO */}
        <section id="contacto" aria-labelledby="contacto-title" className="relative isolate overflow-hidden bg-vino py-20 text-blanco md:py-28">
          <div className="absolute inset-0 -z-10 opacity-25 mix-blend-luminosity">
            <Image src="/images/barberia-escena.webp" alt="" fill sizes="100vw" className="object-cover" />
          </div>
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-vino/70" />
          <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
            <Reveal>
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.34em] text-blanco/85">04 — Contacto</p>
              <h2 id="contacto-title" className="mt-4 font-display text-[2.8rem] uppercase leading-[0.92] sm:text-7xl">
                ¿Listo para tu
                <br />
                próximo corte?
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-blanco/90 sm:text-lg">
                Escríbenos por WhatsApp al {BUSINESS.phoneDisplay} y reserva tu cita en M.A BARBER STUDIO.
              </p>
              <a
                href={WA.general}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-9 inline-flex min-h-14 items-center gap-3 bg-blanco px-8 text-base font-bold uppercase tracking-[0.06em] text-negro transition-colors hover:bg-negro hover:text-blanco"
              >
                <WhatsAppIcon className="h-6 w-6" />
                Escribir por WhatsApp
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-blanco/10 bg-negro text-blanco">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-3">
          <div>
            <p className="font-display text-2xl uppercase">M.A Barber Studio</p>
            <p className="mt-2 text-sm text-blanco/70">Barbería en Comas, Lima</p>
          </div>
          <div className="text-sm text-blanco/75">
            <p>{BUSINESS.address}</p>
            <a href={`tel:${BUSINESS.phoneE164}`} className="mt-1 inline-flex min-h-11 items-center hover:text-arena">
              {BUSINESS.phoneDisplay}
            </a>
          </div>
          <div className="text-sm text-blanco/75 md:text-right">
            <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-arena">
              Ver en Google Maps
            </a>
            <br />
            <Link href="/creditos" className="inline-flex min-h-11 items-center hover:text-arena">
              Créditos de fotos
            </Link>
          </div>
        </div>
        <div className="border-t border-blanco/10">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-sm text-blanco/70 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p>
              Diseñado por{" "}
              <a href="https://bitanalitica.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-blanco underline decoration-vino underline-offset-4">
                Bitanalitica.com
              </a>
            </p>
            <p>Sitio de demostración</p>
          </div>
        </div>
      </footer>
      <FloatingWhatsApp />
    </>
  );
}
