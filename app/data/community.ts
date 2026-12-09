// Datos de la página Comunidad (/comunidad y /en/community).
//
// PRÓXIMOS EVENTOS: agrega un objeto por evento. Si la lista está vacía,
// la página muestra un mensaje de "pronto anunciaré nuevas fechas".
// Ejemplo:
// {
//   type: "salida",                // "salida" | "clinica" | "charla"
//   title: "Salida social a Farellones",
//   titleEn: "Social ride to Farellones",   // opcional; si falta usa title
//   date: "2027-02-14",            // AAAA-MM-DD
//   time: "08:00",                 // opcional
//   place: "Plaza San Enrique, Lo Barnechea",
//   spots: 30,                     // cupos; opcional
//   text: "Rodada tranquila de 60 km, todos los niveles.",
//   textEn: "Easy 60 km ride, all levels welcome.",
//   full: false,                   // true = muestra "Cupos agotados"
// },

export type EventType = "salida" | "clinica" | "charla";

export type UpcomingEvent = {
  type: EventType;
  title: string;
  titleEn?: string;
  date: string;
  time?: string;
  place: string;
  spots?: number;
  text?: string;
  textEn?: string;
  full?: boolean;
};

export const upcomingEvents: UpcomingEvent[] = [];

// EVENTOS PASADOS: galería agrupada por evento. Las fotos van en
// public/images/comunidad/ (en .webp, máx. 1600 px de ancho).
// pos: encuadre opcional cuando la foto se recorta (ej. "object-top").
export type Photo = { src: string; alt: string; altEn: string; w: number; h: number; pos?: string };

export type PastEvent = {
  id: string;
  title: string;
  titleEn: string;
  text: string;
  textEn: string;
  photos: Photo[];
};

const img = (name: string, alt: string, altEn: string, w = 1600, h = 1066): Photo => ({
  src: `/images/comunidad/${name}.webp`,
  alt,
  altEn,
  w,
  h,
});

export const pastEvents: PastEvent[] = [
  {
    id: "clasica-moya",
    title: "Clásica Moya",
    titleEn: "Clásica Moya",
    text: "Nuestra carrera de ciclismo: un pelotón de todas las edades, auto guía de Subaru y premiación bajo el arco.",
    textEn: "Our own cycling race: riders of all ages, a Subaru lead car and an awards ceremony under the arch.",
    photos: [
      img("clasica-moya-3", "Pelotón de la Clásica Moya detrás del auto guía", "Clásica Moya peloton behind the lead car"),
      img("clasica-moya-podio", "Podio de la Clásica Moya bajo el arco Subaru", "Clásica Moya podium under the Subaru arch"),
      img("clasica-moya-1", "Ciclistas en plena carrera", "Riders racing"),
      img("clasica-moya-2", "Largada de la categoría juvenil", "Youth category start line"),
      img("clasica-moya-4", "Pelotón saliendo detrás del auto guía", "Peloton rolling out behind the lead car"),
      img("clasica-moya-5", "Ciclistas en la línea de partida", "Riders lined up at the start"),
    ],
  },
  {
    id: "salidas",
    title: "Salidas sociales",
    titleEn: "Social rides",
    text: "Salidas en bici y a trotar para compartir kilómetros.",
    textEn: "Group rides and runs to share the miles together.",
    photos: [
      { ...img("salida-montana", "Grupo de ciclistas subiendo a la montaña", "Group of cyclists riding up the mountain", 1067, 1600), pos: "object-[50%_70%]" },
      { ...img("social-run-selfie", "Selfie con el grupo del social run", "Selfie with the social run group", 900, 1200), pos: "object-[50%_45%]" },
    ],
  },
  {
    id: "charla-uc",
    title: "Charla Triatlón UC",
    titleEn: "Talk with Triatlón UC",
    text: "Conversando con los niños y jóvenes del Triatlón UC en Pucón.",
    textEn: "Talking with the young athletes of Triatlón UC in Pucón.",
    photos: [
      img("charla-uc", "Dando una charla a jóvenes del Triatlón UC", "Giving a talk to young Triatlón UC athletes"),
      img("charla-uc-grupo", "Foto grupal con el Triatlón UC", "Group photo with Triatlón UC", 1400, 933),
    ],
  },
  {
    id: "podcast",
    title: "Podcast",
    titleEn: "Podcast",
    text: "Conversaciones sobre deporte y alto rendimiento.",
    textEn: "Conversations about sport and high performance (in Spanish).",
    photos: [
      img("podcast-3", "Grabando el podcast en un café", "Recording the podcast at a café", 1600, 1067),
    ],
  },
];

// Foto de apoyo en la introducción de la página.
export const introPhoto: Photo = {
  ...img("carrera-saludo", "Alentando a un deportista en plena carrera", "Cheering on an athlete during a race", 683, 1024),
  pos: "object-[50%_20%]",
};

// Fotos para el bloque "Charlas y empresas".
export const talkPhotos: Photo[] = [
  img("charla-uc", "Dando una charla", "Giving a talk"),
  img("podcast-3", "Conversación en el podcast", "Podcast conversation", 1600, 1067),
];
