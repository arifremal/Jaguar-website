import { useEffect } from "react"
import { SITE_URL } from "../data/site"

function setMeta(name, content, attr = "name") {
  if (!content) return
  let el = document.head.querySelector(`meta[${attr}="${name}"]`)
  if (!el) {
    el = document.createElement("meta")
    el.setAttribute(attr, name)
    document.head.appendChild(el)
  }
  el.setAttribute("content", content)
}

export function Seo({ title, description, path = "/" }) {
  const full = title ? `${title} · Jaguar Development` : "Jaguar Development · Building Connections Beyond Borders"
  useEffect(() => {
    document.title = full
    setMeta("description", description)
    setMeta("og:title", full, "property")
    setMeta("og:description", description, "property")
    setMeta("og:url", `${SITE_URL}${path}`, "property")
    let link = document.head.querySelector('link[rel="canonical"]')
    if (!link) {
      link = document.createElement("link")
      link.rel = "canonical"
      document.head.appendChild(link)
    }
    link.href = `${SITE_URL}${path}`
  }, [full, description, path])
  return null
}
