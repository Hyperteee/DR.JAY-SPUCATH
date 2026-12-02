const THEME_KEY = 'dr-jay-spucath-theme'

export function initThemeToggle() {
  const button = document.querySelector('.theme-toggle')
  if (!button) return

  const icon = button.querySelector('.theme-toggle-icon')
  let savedTheme = 'light'
  try {
    savedTheme = localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light'
  } catch { /* Keep the default theme when storage is unavailable. */ }

  const applyTheme = (theme) => {
    document.documentElement.dataset.theme = theme
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    button.setAttribute('aria-label', `Switch to ${nextTheme} mode`)
    button.title = `Switch to ${nextTheme} mode`
    icon.textContent = theme === 'dark' ? '☀' : '☾'
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#171f1b' : '#f8f8f3')
  }

  applyTheme(savedTheme)
  button.addEventListener('click', () => {
    const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
    applyTheme(nextTheme)
    try { localStorage.setItem(THEME_KEY, nextTheme) } catch { /* The toggle remains usable for this page. */ }
  })
}
