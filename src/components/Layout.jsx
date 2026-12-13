import { useEffect } from "react"
import { Outlet, useLocation } from "react-router-dom"
import { Header } from "./Header"
import { Footer } from "./Footer"
import { Assistant, WhatsAppButton } from "./Assistant"
import { useLanguage } from "../context/LanguageContext"
import { useContent } from "../context/ContentContext"
import { SITE_URL } from "../data/site"

export function Layout() {
  const { pathname } = useLocation()
  const { t } = useLanguage()
  const { content } = useContent()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  useEffect(() => {
    const nodes = document.querySelectorAll("[data-reveal]")
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) {
      nodes.forEach((node) => node.classList.add("is-in"))
      return undefined
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add("is-in")
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.16, rootMargin: "0px 0px -40px 0px" },
    )
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [pathname])

  useEffect(() => {
    const c = content.contact
    const data = {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Jaguar Development",
      slogan: "Building Connections Beyond Borders",
      url: SITE_URL,
      email: c.email,
      telephone: c.phoneHref,
      address: {
        "@type": "PostalAddress",
        streetAddress: c.address,
        addressLocality: "Clarkson",
        addressRegion: "WA",
        postalCode: "6030",
        addressCountry: "AU",
      },
      parentOrganization: { "@type": "Organization", name: "Jaguar Group" },
    }
    let script = document.getElementById("jaguar-ld")
    if (!script) {
      script = document.createElement("script")
      script.id = "jaguar-ld"
      script.type = "application/ld+json"
      document.head.appendChild(script)
    }
    script.textContent = JSON.stringify(data)
  }, [content.contact])

  return (
    <div className="min-h-screen bg-paper">
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-[60] focus:bg-gold focus:px-3 focus:py-2 focus:text-navy">
        {t("a11y.skip")}
      </a>
      <Header />
      <main id="content">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
      <Assistant />
    </div>
  )
}
