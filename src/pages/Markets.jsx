import { Link } from "react-router-dom"
import { Seo } from "../components/Seo"
import { PageHero, Wrap } from "../components/ui"
import { useLanguage } from "../context/LanguageContext"
import { useContent } from "../context/ContentContext"
import { tx } from "../lib/text"

const stageLabel = {
  established: { en: "Established", ar: "قائم", id: "Berdiri" },
  current: { en: "Current opportunities", ar: "فرص حالية", id: "Peluang berjalan" },
  developing: { en: "Under development", ar: "قيد التطوير", id: "Sedang dikembangkan" },
}

export function Markets() {
  const { lang } = useLanguage()
  const { content } = useContent()

  return (
    <>
      <Seo
        title="Global markets"
        description="Australia, the UAE, Saudi Arabia and Indonesia are Jaguar Development’s first markets. Further countries are added from the Perth office."
        path="/markets"
      />
      <PageHero
        kicker="Global markets"
        title="First markets, not a closed list."
        intro="Each market is labelled as established, a current opportunity, or still under development. New countries are published by the Perth team without rebuilding the site."
      />
      <Wrap className="grid gap-6 py-16">
        {content.markets.map((market) => (
          <article key={market.id} className="grid gap-6 border border-[#eee] bg-white md:grid-cols-12">
            <img src={market.image} alt="" className="h-56 w-full object-cover md:col-span-4 md:h-full" />
            <div className="p-6 md:col-span-8">
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#c6a15b] uppercase">
                {tx(stageLabel[market.stage] || stageLabel.developing, lang)} · {tx(market.city, lang)}
              </p>
              <h2 className="mt-2 text-3xl font-bold text-[#0b1d36]">{tx(market.name, lang)}</h2>
              <p className="mt-1 text-sm font-semibold text-[#1c2838]">{tx(market.role, lang)}</p>
              <p className="mt-4 text-sm leading-7 text-[#5c6774]">{tx(market.summary, lang)}</p>
              <Link
                to={market.region === "australia" ? "/opportunities/australia" : "/opportunities/international"}
                className="mt-4 inline-block text-[13px] font-semibold tracking-wide text-[#8c7340] uppercase"
              >
                View opportunities
              </Link>
            </div>
          </article>
        ))}
        <p className="max-w-3xl text-sm leading-7 text-[#5c6774]">
          International trade and procurement will be published only when there is a specific opportunity. They are not offered as an open marketplace.
        </p>
      </Wrap>
    </>
  )
}
