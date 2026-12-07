export interface Project {
  id: number;
  title: {
    es: string;
    en: string;
  };
  description: {
    es: string;
    en: string;
  };
  technologies: string[];
  category: {
    es: string;
    en: string;
  };
  image?: string;
  github?: string;
  demo?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: {
      es: "Finance Tracker",
      en: "Finance Tracker",
    },
    description: {
      es: "Aplicación full stack de gestión de finanzas personales con dashboard interactivo, administración de ingresos y gastos, categorías personalizadas, autenticación JWT, búsqueda, filtros y paginación. Incluye pruebas automatizadas y despliegue en la nube.",
      en: "Full-stack personal finance management application featuring an interactive dashboard, income and expense management, custom categories, JWT authentication, search, filters, and pagination. Includes automated testing and cloud deployment.",
    },
    technologies: [
      "React",
      "TypeScript",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic",
      "JWT",
      "Pytest",
    ],
    category: {
      es: "Desarrollo Full Stack",
      en: "Full Stack Development",
    },
    image: "/projects/finance-tracker/dashboard-dark.png",
    github: "https://github.com/Roger-cacere/finance-tracker",
    demo: "https://finance-tracker-sigma-khaki.vercel.app",
  },
  {
     id: 2,
    title: {
      es: "Barbería Distrito",
      en: "Barbería Distrito",
    },
    description: {
      es: "Aplicación full stack de reservas para una barbería. Los clientes eligen un barbero y una fecha desde un calendario interactivo y pueden reservar o cancelar turnos. Cada barbero configura su disponibilidad por fecha y consulta su propia agenda. PostgreSQL impide que se confirme dos veces el mismo turno.",
      en: "Full-stack booking application for a barbershop. Customers choose a barber and a date from an interactive calendar and can book or cancel appointments. Each barber sets availability by date and views their own schedule. PostgreSQL prevents duplicate bookings for the same time slot.",
    },
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Psycopg",
      "JWT",
    ],
    category: {
      es: "Desarrollo Full Stack",
      en: "Full Stack Development",
    },
    image: "/projects/turnos-barberia/portada.png",
    github: "https://github.com/Roger-cacere/turnos-barberia",
    demo: "https://turnos-barberia-theta.vercel.app/",
  },
];