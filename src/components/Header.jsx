import { useEffect, useState } from "react"
import { Link, NavLink, useLocation } from "react-router-dom"
import { Logo } from "./Logo"
import { useLanguage } from "../context/LanguageContext"
import { useContent } from "../context/ContentContext"

const navItem =
  "relative py-2 text-[12px] font-semibold tracking-[0.14em] text-white/80 uppercase transition hover:text-white after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:bg-[#c6a15b] after:transition hover:after:scale-x-100"
const navActive = "text-white after:scale-x-100"

export function Header() {
  const { t, lang, setLang } = useLanguage()
  const { content } = useContent()
  const [open, setOpen] = useState(false)
  const [services, setServices] = useState(false)
  const location = useLocation()
  const phone = content.contact.phone
  const phoneHref = content.contact.phoneHref
  const email = content.contact.email

  useEffect(() => {
    setOpen(false)
    setServices(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  const languages = [
    ["en", "EN"],
    ["ar", "عر"],
    ["id", "ID"],
  ]

  const serviceLinks = [
    [t("nav.australia"), "/opportunities/australia"],
    [t("nav.international"), "/opportunities/international"],
    [t("nav.capabilities"), "/capabilities"],
    [t("nav.partnerships"), "/partnerships"],
    [t("nav.markets"), "/markets"],
    [t("nav.portfolio"), "/portfolio"],
  ]

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 text-white">
        <div className="hidden border-b border-white/10 bg-[#071426] lg:block">
          <div className="mx-auto flex h-9 max-w-[1180px] items-center justify-between px-6 text-[12px] text-white/65">
            <p className="tracking-wide">Perth office · Monday – Friday, 9:00am – 5:00pm</p>
            <div className="flex items-center gap-5">
              <a href={`tel:${phoneHref}`} className="inline-flex items-center gap-2 transition hover:text-[#c6a15b]">
                <PhoneIcon />
                <span>{phone}</span>
              </a>
              <a href={`mailto:${email}`} className="inline-flex items-center gap-2 transition hover:text-[#c6a15b]">
                <MailIcon />
                <span>{email}</span>
              </a>
              <span className="h-3.5 w-px bg-white/20" aria-hidden="true" />
              <div className="flex items-center gap-1" role="group" aria-label={t("lang.label")}>
                {languages.map(([code, label]) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    aria-pressed={lang === code}
                    className={`px-1.5 text-[11px] font-semibold tracking-wider ${lang === code ? "text-[#c6a15b]" : "text-white/55 hover:text-white"}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="border-b border-[#c6a15b] bg-[#0b1d36]">
          <div className="mx-auto flex h-[84px] max-w-[1180px] items-center justify-between gap-6 px-5 md:h-[104px] md:px-6">
            <Link to="/" aria-label={t("a11y.logo")} className="shrink-0">
              <Logo />
            </Link>

            <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
              <NavLink to="/" end className={({ isActive }) => (isActive ? `${navItem} ${navActive}` : navItem)}>
                {t("nav.home")}
              </NavLink>
              <NavLink to="/about" className={({ isActive }) => (isActive ? `${navItem} ${navActive}` : navItem)}>
                {t("nav.company")}
              </NavLink>
              <div
                className="relative"
                onMouseEnter={() => setServices(true)}
                onMouseLeave={() => setServices(false)}
              >
                <NavLink to="/opportunities/australia" className={({ isActive }) => (isActive ? `${navItem} ${navActive}` : navItem)}>
                  <span className="inline-flex items-center gap-1.5">
                    {t("nav.opportunities")}
                    <Chevron />
                  </span>
                </NavLink>
                {services ? (
                  <div className="absolute start-0 top-full z-20 pt-4">
                    <div className="min-w-64 border-t-2 border-[#c6a15b] bg-white py-2 shadow-xl">
                      {serviceLinks.map(([label, to]) => (
                        <Link
                          key={label}
                          to={to}
                          className="block px-5 py-2.5 text-[13px] text-[#333] transition hover:bg-[#faf6ea] hover:text-black"
                        >
                          {label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
              <NavLink to="/portfolio" className={({ isActive }) => (isActive ? `${navItem} ${navActive}` : navItem)}>
                {t("nav.portfolio")}
              </NavLink>
              <NavLink to="/markets" className={({ isActive }) => (isActive ? `${navItem} ${navActive}` : navItem)}>
                {t("nav.markets")}
              </NavLink>
              <NavLink to="/contact" className={({ isActive }) => (isActive ? `${navItem} ${navActive}` : navItem)}>
                {t("nav.contact")}
              </NavLink>
            </nav>

            <div className="flex items-center gap-3">
              <Link
                to="/investors"
                className="hidden bg-[#c6a15b] px-5 py-2.5 text-[12px] font-semibold tracking-[0.08em] whitespace-nowrap text-[#0b1d36] uppercase transition hover:bg-white md:inline-flex"
              >
                {t("nav.register")}
              </Link>
              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center border border-white/20 text-white lg:hidden"
                aria-expanded={open}
                aria-label={open ? t("nav.close") : t("nav.open")}
                onClick={() => setOpen((v) => !v)}
              >
                {open ? <CloseIcon /> : <MenuIcon />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {open ? (
        <div className="fixed inset-0 z-40 overflow-y-auto bg-[#101010] px-6 pt-32 text-white lg:hidden">
          <div className="mx-auto grid max-w-md gap-1">
            {[
              ["/", t("nav.home")],
              ["/about", t("nav.company")],
              ["/opportunities/australia", t("nav.australia")],
              ["/opportunities/international", t("nav.international")],
              ["/capabilities", t("nav.capabilities")],
              ["/partnerships", t("nav.partnerships")],
              ["/markets", t("nav.markets")],
              ["/portfolio", t("nav.portfolio")],
              ["/leadership", t("nav.leadership")],
              ["/contact", t("nav.contact")],
            ].map(([to, label]) => (
              <Link key={to} to={to} className="border-b border-white/10 py-3.5 text-lg font-semibold tracking-wide">
                {label}
              </Link>
            ))}
            <Link to="/investors" className="mt-6 inline-flex w-fit bg-[#c6a15b] px-5 py-3 text-sm font-semibold tracking-[0.08em] text-[#0b1d36] uppercase">
              {t("nav.register")}
            </Link>
            <a href={`tel:${phoneHref}`} className="mt-6 text-sm text-[#c6a15b]">{phone}</a>
            <div className="mt-4 flex gap-3" role="group" aria-label={t("lang.label")}>
              {languages.map(([code, label]) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  aria-pressed={lang === code}
                  className={`px-2 py-1 text-xs font-semibold tracking-wider ${lang === code ? "text-[#c6a15b]" : "text-white/60"}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}

function PhoneIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3A2 2 0 0 1 18.5 19 15 15 0 0 1 5 5.5a2 2 0 0 1 1.5-2Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3.5" y="5.5" width="17" height="13" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  )
}

function Chevron() {
  return (
    <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M2.5 4.5 6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

function MenuIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M2 4.5h14M2 9h14M2 13.5h14" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 3l10 10M13 3 3 13" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}
