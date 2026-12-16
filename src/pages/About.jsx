import { Seo } from "../components/Seo"
import { LeadershipTeam } from "../components/LeadershipTeam"
import { SaudiTeamGallery } from "../components/SaudiTeamGallery"
import { PageHero, Wrap } from "../components/ui"
import { useLanguage } from "../context/LanguageContext"
import { useContent } from "../context/ContentContext"
import { tx } from "../lib/text"
import { Link } from "react-router-dom"

const facts = [
  ["f1", "calendar"],
  ["f2", "badge"],
  ["f3", "pin"],
  ["f4", "map"],
  ["f5", "languages"],
  ["f6", "pen"],
]

function Icon({ name }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    className: "h-6 w-6",
  }
  if (name === "services") {
    return (
      <svg {...common}>
        <rect x="3.5" y="7" width="17" height="12" rx="1.5" />
        <path d="M8 7V5.5h8V7" />
        <path d="M3.5 12h17" />
      </svg>
    )
  }
  if (name === "homes") {
    return (
      <svg {...common}>
        <path d="M4 11.5 12 4l8 7.5" />
        <path d="M6 10.5V20h12v-9.5" />
        <path d="M10 20v-5h4v5" />
      </svg>
    )
  }
  if (name === "construction") {
    return (
      <svg {...common}>
        <path d="M4 20h16" />
        <path d="M6 20V9l6-3 6 3v11" />
        <path d="M9 20v-4h6v4" />
        <path d="M9 12h.01M12 12h.01M15 12h.01" />
      </svg>
    )
  }
  if (name === "calendar") {
    return (
      <svg {...common}>
        <rect x="4" y="5" width="16" height="15" rx="1.5" />
        <path d="M8 3.5V7M16 3.5V7M4 10h16" />
      </svg>
    )
  }
  if (name === "badge") {
    return (
      <svg {...common}>
        <circle cx="12" cy="9" r="4.5" />
        <path d="M8.5 12.5 7 20l5-2.2L17 20l-1.5-7.5" />
      </svg>
    )
  }
  if (name === "pin") {
    return (
      <svg {...common}>
        <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z" />
        <circle cx="12" cy="11" r="2" />
      </svg>
    )
  }
  if (name === "map") {
    return (
      <svg {...common}>
        <path d="M9 5 4 7v12l5-2 6 2 5-2V5l-5 2-6-2z" />
        <path d="M9 5v12M15 7v12" />
      </svg>
    )
  }
  if (name === "languages") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="8" />
        <path d="M4 12h16M12 4c2.2 2.4 3.3 5.1 3.3 8S14.2 17.6 12 20c-2.2-2.4-3.3-5.1-3.3-8S9.8 6.4 12 4z" />
      </svg>
    )
  }
  if (name === "pen") {
    return (
      <svg {...common}>
        <path d="M4 20h4l10-10-4-4L4 16z" />
        <path d="M13 7l4 4" />
      </svg>
    )
  }
  if (name === "person") {
    return (
      <svg {...common}>
        <circle cx="12" cy="8" r="3.2" />
        <path d="M5.5 19.5c1.2-3 3.4-4.5 6.5-4.5s5.3 1.5 6.5 4.5" />
      </svg>
    )
  }
  if (name === "buildings") {
    return (
      <svg {...common}>
        <path d="M4 20V8l5-2v14" />
        <path d="M9 20V5l11 3v12" />
        <path d="M13 10h2M13 13h2M13 16h2" />
      </svg>
    )
  }
  if (name === "blueprint") {
    return (
      <svg {...common}>
        <path d="M8 4h11v14H8z" />
        <path d="M8 8H5v12h11v-2" />
        <path d="M11 12h5M11 15h3" />
      </svg>
    )
  }
  return (
    <svg {...common}>
      <rect x="4" y="4" width="16" height="16" rx="1" />
      <path d="M8 15h8M8 11h5" />
    </svg>
  )
}

export function About() {
  const { t, lang } = useLanguage()
  const { content } = useContent()
  const director = content.team.find((person) => person.id === "john") || content.team[0]
  const businesses = content.businesses.filter((item) => ["services", "homes", "construction"].includes(item.id))
  const routes = [
    ["/leadership", t("nav.leadership"), "person"],
    ["/businesses", t("nav.businesses"), "buildings"],
    ["/capabilities", t("nav.capabilities"), "blueprint"],
  ]
  return (
    <>
      <Seo
        title={t("nav.company")}
        description="John Walizada is the founder of the Jaguar Group. Jaguar Development is the group’s international platform, based in Perth, Western Australia."
        path="/about"
      />
      <PageHero kicker={t("kicker.company")} title={tx(content.copy.aboutLead, lang)} intro={tx(content.copy.aboutBody, lang)} />
      <section className="border-b border-mist bg-white">
        <Wrap className="grid items-start gap-10 py-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <img
              src="/john-walizada-founder.webp"
              alt="John Walizada, founder of the Jaguar Group"
              className="w-full border border-gold/40 bg-[#f4f1ea]"
            />
          </div>
          <div className="md:col-span-7">
            <p className="text-[11px] tracking-[0.2em] text-gold uppercase">{t("about.founder")}</p>
            <h2 className="mt-2 font-display text-4xl text-navy md:text-5xl">{director?.name}</h2>
            <p className="mt-2 text-sm tracking-wide text-stone uppercase">{t("about.role")}</p>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink">
              <p>{tx(content.copy.directorBio, lang)}</p>
              <p>{tx(content.copy.directorBio2, lang)}</p>
            </div>
          </div>
        </Wrap>
      </section>
      <section className="border-y border-mist bg-[#f7f5f0]">
        <Wrap className="py-14">
          <p className="text-[11px] tracking-[0.2em] text-gold uppercase">{t("about.businesses")}</p>
          <span className="section-rule" />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {businesses.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="lift group flex flex-col border border-[#eee] bg-white p-6 hover:border-gold"
              >
                <span className="grid h-12 w-12 place-items-center border border-gold/50 bg-[#f7f5f0] text-navy">
                  <Icon name={item.id} />
                </span>
                <h3 className="mt-5 text-xl font-bold text-navy">{item.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-7 text-stone">{tx(item.focus, lang)}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-[12px] font-semibold tracking-wide text-[#8c7340] uppercase">
                  {t("cta.groupSite")}
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 rtl:-scale-x-100" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </a>
            ))}
          </div>
        </Wrap>
      </section>
      <Wrap className="grid items-stretch gap-8 py-16 md:grid-cols-12">
        <div className="md:col-span-6">
          <p className="text-lg leading-relaxed text-ink">{tx(content.copy.aboutBody2, lang)}</p>
          <div className="mt-8 grid gap-3">
            {routes.map(([to, label, icon]) => (
              <Link
                key={to}
                to={to}
                className="lift flex items-center gap-4 border border-[#eee] bg-white px-4 py-4 hover:border-gold"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center border border-gold/50 bg-[#f7f5f0] text-navy">
                  <Icon name={icon} />
                </span>
                <span className="text-sm font-semibold text-navy">{label}</span>
                <svg viewBox="0 0 24 24" className="ms-auto h-4 w-4 text-gold rtl:-scale-x-100" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            ))}
          </div>
        </div>
        <aside className="h-full bg-navy p-7 text-white md:col-span-6">
          <p className="text-[11px] tracking-[0.2em] text-gold uppercase">{t("about.factsTitle")}</p>
          <span className="section-rule" />
          <ul className="mt-6 grid gap-5 sm:grid-cols-2">
            {facts.map(([key, icon]) => (
              <li key={key} className="flex gap-3">
                <span className="mt-0.5 text-gold">
                  <Icon name={icon} />
                </span>
                <span className="text-sm leading-6 text-white/85">{t(`about.${key}`)}</span>
              </li>
            ))}
          </ul>
        </aside>
      </Wrap>
      <LeadershipTeam />
      <SaudiTeamGallery />
    </>
  )
}
