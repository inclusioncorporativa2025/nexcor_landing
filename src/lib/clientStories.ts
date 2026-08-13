export type ClientStory = {
  id: string;
  quote: string;
  name: string;
  role: string;
  initials: string;
};

export const clientStories: ClientStory[] = [
  {
    id: "innova",
    quote:
      "Nexcor entendió nuestra operativa desde el primer día. En seis meses digitalizamos procesos que llevaban años atascados y el equipo por fin trabaja con datos en tiempo real.",
    name: "María Vela",
    role: "Directora de Operaciones, Grupo Innova",
    initials: "MV",
  },
  {
    id: "technova",
    quote:
      "La automatización con IA nos devolvió horas cada semana. No fue un proyecto bonito: fue una palanca real de negocio con resultados medibles desde el primer trimestre.",
    name: "Carlos Ibáñez",
    role: "CEO, TechNova",
    initials: "CI",
  },
  {
    id: "logistica",
    quote:
      "Pasamos de hojas de cálculo y llamadas a un sistema a medida que conecta almacén, reparto y facturación. El soporte de Nexcor se nota en cada iteración.",
    name: "Laura Mendez",
    role: "Responsable de Sistemas, Logística Sur",
    initials: "LM",
  },
];
