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
];