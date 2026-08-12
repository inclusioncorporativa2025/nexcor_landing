export type ServiceGroup = {
  id: string;
  index: string;
  title: string;
  description: string;
  items: string[];
  icon: "code" | "ai" | "management" | "security" | "growth" | "support";
};

export const serviceGroups: ServiceGroup[] = [
  {
    id: "desarrollo",
    index: "01",
    title: "Desarrollo digital",
    description:
      "Creamos experiencias web y software a medida que impulsan la operativa de tu empresa.",
    items: [
      "Diseño y desarrollo de páginas web",
      "Desarrollo de software empresarial",
      "Productos tecnológicos propios: control horario, CRM, gestión documental y más",
    ],
    icon: "code",
  },
  {
    id: "transformacion-ia",
    index: "02",
    title: "Transformación e IA",
    description:
      "Modernizamos procesos y aplicamos inteligencia artificial con impacto real en el negocio.",
    items: [
      "Transformación digital de empresas",
      "Automatización de procesos",
      "Inteligencia artificial para empresas",
    ],
    icon: "ai",
  },
  {
    id: "gestion",
    index: "03",
    title: "Gestión empresarial",
    description:
      "Centralizamos datos clave para vender más, gestionar equipos y decidir con claridad.",
    items: [
      "CRM y gestión comercial",
      "Recursos humanos y gestión de plantilla",
      "Análisis de datos y cuadros de mando",
    ],
    icon: "management",
  },
  {
    id: "cumplimiento",
    index: "04",
    title: "Cumplimiento y seguridad",
    description:
      "Protegemos tu organización y te ayudamos a cumplir normativa con soluciones tecnológicas.",
    items: [
      "Soluciones tecnológicas de cumplimiento normativo",
      "Ciberseguridad y protección tecnológica",
    ],
    icon: "security",
  },
  {
    id: "crecimiento",
    index: "05",
    title: "Crecimiento y formación",
    description:
      "Atraemos clientes y digitalizamos el aprendizaje para escalar con solidez.",
    items: [
      "Marketing digital y captación empresarial",
      "Digitalización de la formación",
    ],
    icon: "growth",
  },
  {
    id: "soporte",
    index: "06",
    title: "Soporte y continuidad",
    description:
      "Acompañamos tu evolución tecnológica con soporte experto y servicios recurrentes.",
    items: [
      "Servicios informáticos y soporte técnico",
      "Mantenimiento, actualización, asistencia y mejora continua",
    ],
    icon: "support",
  },
];

export const servicesIntro = {
  title: "Nosotros te",
  titleMuted: "ayudamos",
  description:
    "Soluciones tecnológicas integrales para empresas que quieren crecer, automatizar y liderar con inteligencia artificial.",
};
