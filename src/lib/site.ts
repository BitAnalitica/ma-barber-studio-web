export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://ma-barber-studio-web.vercel.app").replace(/\/$/, "");

export const BUSINESS = {
  name: "M.A BARBER STUDIO",
  address: "Av. Republica del Peru 895, Comas 15311, Lima, Perú",
  street: "Av. Republica del Peru 895",
  district: "Comas",
  postalCode: "15311",
  phoneDisplay: "+51 927 905 865",
  phoneE164: "+51927905865",
  lat: -11.9523336,
  lng: -77.0525822,
  mapsUrl:
    "https://www.google.com/maps/place/M.A+BARBER+STUDIO/data=!4m7!3m6!1s0x9105cfbbcf3ce359:0x14be0a00fb87dca4!8m2!3d-11.9523336!4d-77.0525822!16s%2Fg%2F11p2k911_n!19sChIJWeM8z7vPBZERpNyH-wAKvhQ?hl=es-419",
} as const;

export function waLink(message: string) {
  return `https://wa.me/51927905865?text=${encodeURIComponent(message)}`;
}

export const WA = {
  general: waLink("Hola, M.A BARBER STUDIO. Quisiera más información sobre sus servicios."),
  cita: waLink("Hola, M.A BARBER STUDIO. Quisiera reservar una cita."),
  horario: waLink("Hola, M.A BARBER STUDIO. Quisiera consultar su horario de atención."),
  corte: waLink("Hola, M.A BARBER STUDIO. Quisiera consultar por un corte de cabello."),
  degradado: waLink("Hola, M.A BARBER STUDIO. Quisiera consultar por un degradado."),
  barba: waLink("Hola, M.A BARBER STUDIO. Quisiera consultar por arreglo de barba."),
  corteBarba: waLink("Hola, M.A BARBER STUDIO. Quisiera consultar por corte y barba."),
} as const;

export const MAP_EMBED = `https://www.google.com/maps?q=${BUSINESS.lat},${BUSINESS.lng}&z=16&hl=es&output=embed`;
