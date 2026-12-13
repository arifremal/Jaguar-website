import { Seo } from "../components/Seo"
import { PageHero, Photo, Wrap } from "../components/ui"
import { useLanguage } from "../context/LanguageContext"
import { useContent } from "../context/ContentContext"
import { tx } from "../lib/text"
import { Link } from "react-router-dom"

export function Capabilities() {
  const { t, lang } = useLanguage()
  const { content } = useContent()
  return (
    <>
      <Seo title={t("nav.capabilities")} description={tx(content.copy.capabilitiesIntro, "en")} path="/capabilities" />
      <PageHero kicker={t("kicker.capabilities")} title={t("home.capTitle")} intro={tx(content.copy.capabilitiesIntro, lang)} />
      <Wrap className="grid gap-8 py-16 md:grid-cols-2">
        {content.capabilities.map((item) => (
          <article key={item.id} className="border border-[#eee] bg-white p-7">
            <h2 className="text-2xl font-bold text-[#222]">{tx(item.title, lang)}</h2>
            <span className="section-rule" />
            <p className="mt-4 text-sm leading-7 text-[#777]">{tx(item.body, lang)}</p>
          </article>
        ))}
      </Wrap>
    </>
  )
}

export function Partnerships() {
  const { t, lang } = useLanguage()
  const { content } = useContent()
  return (
    <>
      <Seo title={t("nav.partnerships")} description={tx(content.copy.partnershipsIntro, "en")} path="/partnerships" />
      <PageHero kicker={t("kicker.partnerships")} title={t("nav.partnerships")} intro={tx(content.copy.partnershipsIntro, lang)} />
      <Wrap className="py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {content.partnerships.map((item) => (
            <article key={item.id} className="border border-mist bg-card p-8">
              <h2 className="font-display text-4xl text-navy">{tx(item.title, lang)}</h2>
              <p className="mt-4 leading-relaxed text-stone">{tx(item.body, lang)}</p>
            </article>
          ))}
        </div>
        <div className="mt-10">
          <Link to="/investors" className="bg-navy px-5 py-3 text-sm text-paper">{t("cta.register")}</Link>
        </div>
      </Wrap>
    </>
  )
}

export function Portfolio() {
  const { t, lang } = useLanguage()
  const { content } = useContent()
  return (
    <>
      <Seo title={t("nav.portfolio")} description={tx(content.copy.portfolioIntro, "en")} path="/portfolio" />
      <PageHero kicker={t("kicker.portfolio")} title={t("nav.portfolio")} intro={tx(content.copy.portfolioIntro, lang)} />
      <div className="grid gap-px bg-[#eee] md:grid-cols-2">
        {content.portfolio.map((item) => (
          <article key={item.id} className="group relative min-h-72 overflow-hidden bg-black">
            <Photo src={item.image} alt="" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-black/45" />
            <div className="relative flex min-h-72 flex-col justify-end p-6 text-white">
              <p className="text-[11px] font-bold tracking-[0.16em] text-[#c6a15b] uppercase">
                {item.year} · {t(`status.${item.status}`)}
              </p>
              <h2 className="mt-2 text-2xl font-bold">{tx(item.title, lang)}</h2>
              <p className="mt-2 max-w-lg text-sm leading-6 text-white/80">{tx(item.summary, lang)}</p>
            </div>
          </article>
        ))}
      </div>
    </>
  )
}

export function Businesses() {
  const { t, lang } = useLanguage()
  const { content } = useContent()
  return (
    <>
      <Seo title={t("nav.businesses")} description={tx(content.copy.businessesIntro, "en")} path="/businesses" />
      <PageHero kicker={t("kicker.businesses")} title={t("home.groupTitle")} intro={tx(content.copy.businessesIntro, lang)} />
      <Wrap className="grid gap-6 py-16 md:grid-cols-3">
        {content.businesses.map((biz) => (
          <article key={biz.id} className="flex flex-col border border-mist bg-card">
            <div className={`flex h-40 items-center justify-center p-6 ${biz.logoDark ? "bg-black" : "bg-paper"}`}>
              {biz.logo ? (
                <img src={biz.logo} alt="" className="max-h-28 w-auto object-contain" />
              ) : (
                <span className="font-display text-3xl text-navy">{biz.name}</span>
              )}
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h2 className="font-display text-3xl text-navy">{biz.name}</h2>
              <p className="mt-3 text-sm leading-relaxed text-stone">{tx(biz.summary, lang)}</p>
              <p className="mt-3 text-sm text-ink">{tx(biz.focus, lang)}</p>
              <a href={biz.url} target="_blank" rel="noreferrer" className="mt-6 text-sm underline decoration-gold underline-offset-4">
                {t("cta.groupSite")}
              </a>
            </div>
          </article>
        ))}
      </Wrap>
    </>
  )
}
