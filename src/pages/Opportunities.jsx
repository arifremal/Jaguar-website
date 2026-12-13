import { useMemo, useState } from "react"
import { Seo } from "../components/Seo"
import { OpportunityCard, PageHero, Wrap } from "../components/ui"
import { useLanguage } from "../context/LanguageContext"
import { useContent } from "../context/ContentContext"
import { tx } from "../lib/text"

export function Opportunities({ scope = "australia" }) {
  const international = scope === "international"
  const { t, lang } = useLanguage()
  const { content } = useContent()
  const [query, setQuery] = useState("")
  const [sector, setSector] = useState("all")

  const items = useMemo(() => {
    return content.opportunities.filter((item) => {
      const market = content.markets.find((row) => row.id === item.marketId)
      const region = market?.region || "international"
      if (international && region !== "international") return false
      if (!international && region !== "australia") return false
      if (sector !== "all" && item.sector !== sector) return false
      if (!query.trim()) return true
      const hay = `${tx(item.title, lang)} ${tx(item.summary, lang)}`.toLowerCase()
      return hay.includes(query.trim().toLowerCase())
    })
  }, [content, international, query, sector, lang])

  const sectors = ["all", ...new Set(content.opportunities.map((item) => item.sector))]

  return (
    <>
      <Seo
        title={international ? t("nav.international") : t("nav.australia")}
        description={international ? tx(content.copy.internationalIntro, "en") : tx(content.copy.australiaIntro, "en")}
        path={international ? "/opportunities/international" : "/opportunities/australia"}
      />
      <PageHero
        kicker={international ? t("kicker.international") : t("kicker.australia")}
        title={international ? t("nav.international") : t("nav.australia")}
        intro={tx(international ? content.copy.internationalIntro : content.copy.australiaIntro, lang)}
      />
      <Wrap className="py-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <input
            className="w-full border border-navy/15 bg-white px-3 py-3 text-sm md:max-w-sm"
            placeholder={t("common.search")}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label={t("common.search")}
          />
          <div className="flex flex-wrap gap-2">
            {sectors.map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setSector(key)}
                className={`border px-3 py-1.5 text-xs tracking-wide ${sector === key ? "border-navy bg-navy text-paper" : "border-mist text-stone"}`}
              >
                {key === "all" ? t("common.filterAll") : t(`sector.${key}`)}
              </button>
            ))}
          </div>
        </div>
        {items.length === 0 ? (
          <p className="mt-12 max-w-lg text-stone">{t("common.none")}</p>
        ) : (
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {items.map((item) => (
              <OpportunityCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </Wrap>
    </>
  )
}
