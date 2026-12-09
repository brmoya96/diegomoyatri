// Próxima carrera de Diego (se muestra en la portada).
// Para cambiarla, edita los textos de abajo.
// Si no hay una carrera confirmada, deja `nextRace = null` y la portada
// mostrará "Calendario 2027 próximamente".
export const nextRace: {
  name: string; // ej: "Ironman 70.3 Pucón"
  date: string; // ej: "11 de enero de 2027"
  dateEn?: string; // fecha en inglés para /en, ej: "January 11, 2027"
  place: string; // ej: "Pucón, Chile"
  link?: string; // opcional: link a la página oficial de la carrera
} | null = {
  name: "IRONMAN 70.3 Pucón",
  date: "10 de enero de 2027",
  dateEn: "January 10, 2027",
  place: "Pucón, Chile",
};
