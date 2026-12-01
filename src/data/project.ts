export interface Project {
  id: number
  title: {
    es: string
    en: string
  }
  description: {
    es: string
    en: string
  }
  technologies: string[]
  category: {
    es: string
    en: string
  }
  image?: string
  github?: string
  demo?: string
}

export const projects: Project[] = []