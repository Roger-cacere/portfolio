import { createContext, useContext } from 'react'
import type { Language } from '../data/translations'
import { translations } from '../data/translations'

interface LanguageContextType {
  language: Language
  toggleLanguage: () => void
  t: (typeof translations)[Language]
}

export const LanguageContext =
  createContext<LanguageContextType | null>(null)

function useLanguage() {
  const context = useContext(LanguageContext)

  if (!context) {
    throw new Error(
      'useLanguage must be used within LanguageProvider'
    )
  }

  return context
}

export default useLanguage