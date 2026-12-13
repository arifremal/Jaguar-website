import { createContext, useContext, useEffect, useState } from "react"
import { useLocation, useSearchParams } from "react-router-dom"
import { lookup } from "../i18n/dictionary"

const LanguageContext = createContext(null)
const LANGS = ["en", "ar", "id"]

function initialLang() {
  const fromUrl = new URLSearchParams(window.location.search).get("lang")
  if (LANGS.includes(fromUrl)) return fromUrl
  const stored = localStorage.getItem("jaguar-lang")
  return LANGS.includes(stored) ? stored : "en"
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(initialLang)
  const [params, setParams] = useSearchParams()
  const location = useLocation()

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr"
    localStorage.setItem("jaguar-lang", lang)
  }, [lang])

  useEffect(() => {
    const current = params.get("lang")
    const want = lang === "en" ? null : lang
    if ((current || null) === want) return
    const next = new URLSearchParams(params)
    if (want) next.set("lang", want)
    else next.delete("lang")
    setParams(next, { replace: true })
  }, [location.pathname, lang, params, setParams])

  const setLang = (next) => {
    if (LANGS.includes(next)) setLangState(next)
  }

  const t = (path) => lookup(lang, path)

  return (
    <LanguageContext.Provider value={{ lang, dir: lang === "ar" ? "rtl" : "ltr", setLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error("useLanguage outside provider")
  return ctx
}
