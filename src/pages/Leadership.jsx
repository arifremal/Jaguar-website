import { Seo } from "../components/Seo"
import { PageHero, Wrap } from "../components/ui"
import { useLanguage } from "../context/LanguageContext"
import { useContent } from "../context/ContentContext"
import { tx } from "../lib/text"

export function Leadership() {
  const { t, lang } = useLanguage()
  const { content } = useContent()
  const director = content.team.find((person) => person.id === "john") || content.team[0]
  return (
    <>
      <Seo
        title={director?.name || t("nav.leadership")}
        description="John Walizada, founder of the Jaguar Group and Managing Director of Jaguar Development."
        path="/leadership"
      />
      <PageHero kicker={t("kicker.leadership")} title={director?.name || ""} intro={director ? tx(director.role, lang) : ""} />
      <section className="bg-paper">
        <Wrap className="grid gap-10 py-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="aspect-[4/5] overflow-hidden border border-gold/40 bg-navy">
              <img
                src="/john-walizada.jpg"
                alt="John Walizada, Managing Director of the Jaguar Group"
                className="h-full w-full object-cover object-[62%_28%]"
              />
            </div>
            <p className="mt-4 text-sm text-stone">{content.contact.locality}</p>
            {content.contact.directorEmail ? (
              <p className="mt-1 text-sm" dir="ltr">
                <a className="underline decoration-gold underline-offset-4" href={`mailto:${content.contact.directorEmail}`}>
                  {content.contact.directorEmail}
                </a>
              </p>
            ) : null}
          </div>
          <div className="md:col-span-8">
            <p className="text-[11px] tracking-[0.2em] text-gold uppercase">{t("leadership.quoteLabel")}</p>
            <blockquote className="mt-3 font-display text-4xl leading-tight italic text-navy">
              “{tx(content.copy.directorQuote, lang)}”
            </blockquote>
            <div className="mt-8 space-y-5 text-lg leading-relaxed">
              <p>{tx(content.copy.directorBio, lang)}</p>
              <p>{tx(content.copy.directorBio2, lang)}</p>
            </div>
          </div>
        </Wrap>
      </section>
      <section className="border-t border-mist">
        <Wrap className="py-16">
          <h2 className="font-display text-4xl text-navy">{t("common.team")}</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {content.team.filter((person) => person.id !== director?.id).map((person) => (
              <article key={person.id} className="border border-mist bg-card p-5">
                <h3 className="font-display text-3xl text-navy">{person.name}</h3>
                <p className="mt-1 text-[11px] tracking-[0.16em] text-gold uppercase">{tx(person.role, lang)}</p>
                <p className="mt-3 text-sm leading-relaxed text-stone">{tx(person.bio, lang)}</p>
              </article>
            ))}
          </div>
        </Wrap>
      </section>
    </>
  )
}
