import { Link, useParams } from "react-router-dom"
import { Seo } from "../components/Seo"
import { GoldButton, LineButton, Photo, StatusPill, Wrap } from "../components/ui"
import { useLanguage } from "../context/LanguageContext"
import { useContent } from "../context/ContentContext"
import { tx } from "../lib/text"

export function OpportunityDetail() {
  const { id } = useParams()
  const { t, lang } = useLanguage()
  const { content } = useContent()
  const item = content.opportunities.find((row) => row.id === id)

  if (!item) {
    return (
      <Wrap className="py-40">
        <h1 className="font-display text-5xl text-navy">{t("notFound.title")}</h1>
        <Link to="/opportunities/australia" className="mt-6 inline-block underline decoration-gold">{t("cta.backHome")}</Link>
      </Wrap>
    )
  }

  const market = content.markets.find((row) => row.id === item.marketId)
  const related = content.opportunities.filter((row) => row.id !== item.id && row.marketId === item.marketId).slice(0, 2)

  return (
    <>
      <Seo title={tx(item.title, "en")} description={tx(item.summary, "en")} path={`/opportunity/${item.id}`} />
      <article className="bg-navy text-paper">
        <Wrap className="grid items-end gap-8 pt-40 pb-12 md:grid-cols-2 md:pt-48">
          <div>
            <p className="text-[11px] tracking-[0.24em] text-gold uppercase">
              {t("kicker.opportunity")} · {market ? tx(market.name, lang) : ""}
            </p>
            <h1 className="mt-4 font-display text-5xl leading-[0.95] md:text-6xl">{tx(item.title, lang)}</h1>
            <div className="mt-5 flex flex-wrap gap-3 text-sm">
              <StatusPill status={item.status} />
              <span className="text-paper/70">{t(`sector.${item.sector}`)}</span>
            </div>
          </div>
          <p className="text-lg leading-relaxed text-paper/75">{tx(item.summary, lang)}</p>
        </Wrap>
      </article>
      <Wrap className="grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-7">
          <Photo src={item.image} alt="" className="aspect-[16/10] w-full object-cover" />
          <p className="mt-2 text-[11px] tracking-[0.16em] text-stone uppercase">{t("common.indicative")}</p>
          <div className="mt-8 space-y-4 text-lg leading-relaxed">
            <p>{tx(item.body, lang)}</p>
          </div>
        </div>
        <aside className="h-fit border border-mist bg-card p-6 md:col-span-5">
          <p className="font-display text-3xl text-navy">{t("cta.register")}</p>
          <p className="mt-3 text-sm leading-relaxed text-stone">{t("investors.note")}</p>
          <div className="mt-6 flex flex-col gap-3">
            <GoldButton to={`/investors?interest=${{ wa: "wa", uae: "uae", ksa: "ksa", idn: "id" }[item.marketId] || "wa"}`}>{t("cta.register")}</GoldButton>
            <LineButton to={`/contact?q=${encodeURIComponent(tx(item.title, lang))}`} dark>{t("cta.enquire")}</LineButton>
            <LineButton to="/book" dark>{t("cta.book")}</LineButton>
          </div>
        </aside>
      </Wrap>
      {related.length ? (
        <Wrap className="pb-16">
          <h2 className="font-display text-3xl text-navy">{t("common.related")}</h2>
          <ul className="mt-4 divide-y divide-mist border-y border-mist">
            {related.map((row) => (
              <li key={row.id}>
                <Link to={`/opportunity/${row.id}`} className="flex items-center justify-between py-4 hover:text-gold">
                  <span className="font-display text-2xl">{tx(row.title, lang)}</span>
                  <span className="text-xs tracking-wider uppercase">{t(`status.${row.status}`)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Wrap>
      ) : null}
    </>
  )
}
