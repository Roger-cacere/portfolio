import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { translations } from '../data/translations'
import type { Language } from '../data/translations'
import { LanguageContext } from '../hooks/useLanguage'

interface LanguageProviderProps {
  children: ReactNode
}

function LanguageProvider({
  children
}: LanguageProviderProps) {
  const [language, setLanguage] = useState<Language>(() => {
    const savedLanguage = localStorage.getItem('language')

    return savedLanguage === 'en' ? 'en' : 'es'
  })

  useEffect(() => {
    localStorage.setItem('language', language)
    document.documentElement.lang = language
  }, [language])

  function toggleLanguage() {
    setLanguage(current =>
      current === 'es' ? 'en' : 'es'
    )
  }

  return (
    <LanguageContext.Provider
      value={{
        language,
        toggleLanguage,
        t: translations[language]
      }}
    >
      {children}
    </LanguageContext.Provider>
  )
}

export default LanguageProvider