export type ClientStory = {
  id: string;
  quote: string;
  name: string;
  role: string;
  // initials: string;
};

export const clientStories: ClientStory[] = [
  {
    id: "Distribuciones Couto S.L",
    quote:
      "Con miles de referencias y pedidos cada día, lo manual nos frenaba. Nexcor automatizó la captura de pedidos, los avisos de stock y el seguimiento interno: menos tareas repetitivas y respuestas más rápidas al cliente.",
    name: "Oscar",
    role: "Equipo operativo de Districouto S.L",
  },
  {
    id: "Búrbaro Pelcosmed S.L ",
    quote:
      "Nexcor entendió nuestra operativa desde el primer día. En seis meses digitalizamos procesos que llevaban años atascados y el equipo por fin trabaja con datos en tiempo real.",
    name: "Javier Araujo",
    role: "Director de Búrbaro Pelcosmed S.L",
  },
  {
    id: "Parrillada Casco Vello",
    quote:
      "La automatización con IA y su programa 360° nos devolvió horas cada semana. No fue un proyecto bonito: fue una palanca real de negocio con resultados medibles desde el primer trimestre.",
    name: "Luis",
    role: "CEO, Parrillada Casco Vello",
    // initials: "CI",
  },
  {
    id: "Fotos DMD ",
    quote:
      "Pasamos de hojas de cálculo y agenda manual a un sistema automatico a medida que conecta Whatsapp, Agenda y facturación. El soporte de Nexcor se nota en cada respuesta.",
    name: "David Muñoz",
    role: "Propietario, Fotos DMD",
    // initials: "LM",
  },
  
];
