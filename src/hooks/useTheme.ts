import { useEffect, useState } from 'react'

type Theme = 'dark' | 'light'

function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem('theme')

    return savedTheme === 'light' ? 'light' : 'dark'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  function toggleTheme() {
    setTheme(currentTheme =>
      currentTheme === 'dark' ? 'light' : 'dark'
    )
  }

  return { theme, toggleTheme }
}

export default useTheme