import { useSearchParams } from "react-router-dom"
import { Seo } from "../components/Seo"
import { EnquiryForm, PageHero, Wrap } from "../components/ui"
import { useLanguage } from "../context/LanguageContext"
import { useContent } from "../context/ContentContext"
import { tx } from "../lib/text"

export function Contact() {
  const { t, lang } = useLanguage()
  const { content } = useContent()
  const [params] = useSearchParams()
  const preset = params.get("q") || ""
  const c = content.contact
  return (
    <>
      <Seo title={t("nav.contact")} description={tx(content.copy.contactIntro, "en")} path="/contact" />
      <PageHero kicker={t("kicker.contact")} title={t("nav.contact")} intro={tx(content.copy.contactIntro, lang)} />
      <Wrap className="grid gap-10 py-14 md:grid-cols-12">
        <aside className="md:col-span-4">
          <p className="text-[11px] tracking-[0.2em] text-gold uppercase">{t("contact.direct")}</p>
          <p className="mt-3 text-lg" dir="ltr">
            <a href={`tel:${c.phoneHref}`}>{c.phone}</a>
          </p>
          <p className="text-lg" dir="ltr">
            <a href={`tel:${c.mobileHref}`}>{c.mobile}</a>
          </p>
          <p className="mt-3" dir="ltr">
            <a className="underline decoration-gold underline-offset-4" href={`mailto:${c.email}`}>{c.email}</a>
          </p>
          <p className="mt-8 text-[11px] tracking-[0.2em] text-gold uppercase">{t("contact.visit")}</p>
          <p className="mt-3 leading-relaxed" dir="ltr">{c.address}</p>
          <p className="text-stone">{c.locality}</p>
          <p className="mt-2 text-sm text-stone" dir="ltr">{c.hours}</p>
          <a className="mt-4 inline-block text-sm underline decoration-gold underline-offset-4" href={c.map} target="_blank" rel="noreferrer">
            {t("contact.visit")}
          </a>
        </aside>
        <div className="md:col-span-8">
          <EnquiryForm key={preset} kind="enquiry" preset={preset} />
        </div>
      </Wrap>
    </>
  )
}

export function Investors() {
  const { t, lang } = useLanguage()
  const { content } = useContent()
  const [params] = useSearchParams()
  const interest = params.get("interest") || ""
  const steps = ["s1", "s2", "s3", "s4"]
  return (
    <>
      <Seo title={t("nav.investors")} description={tx(content.copy.investorsIntro, "en")} path="/investors" />
      <PageHero kicker={t("kicker.investors")} title={t("nav.investors")} intro={tx(content.copy.investorsIntro, lang)} />
      <Wrap className="grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="text-sm leading-relaxed text-stone">{t("investors.note")}</p>
          <h2 className="mt-8 font-display text-3xl text-navy">{t("investors.pointsTitle")}</h2>
          <ol className="mt-4 space-y-4">
            {steps.map((key, index) => (
              <li key={key} className="flex gap-3 text-sm leading-relaxed">
                <span className="font-display text-2xl text-gold">{index + 1}</span>
                <span>{t(`investors.${key}`)}</span>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-xs leading-relaxed text-stone">{t("common.disclaimer")}</p>
        </div>
        <div className="md:col-span-8">
          <EnquiryForm key={interest} kind="investor" interest={interest} />
        </div>
      </Wrap>
    </>
  )
}

export function Book() {
  const { t } = useLanguage()
  return (
    <>
      <Seo title={t("cta.book")} description={t("book.intro")} path="/book" />
      <PageHero kicker={t("kicker.book")} title={t("cta.book")} intro={t("book.intro")} />
      <Wrap className="max-w-3xl py-14">
        <EnquiryForm kind="booking" />
      </Wrap>
    </>
  )
}

export function NotFound() {
  const { t } = useLanguage()
  return (
    <>
      <Seo title="Not found" description={t("notFound.body")} path="/404" />
      <PageHero kicker={t("notFound.kicker")} title={t("notFound.title")} intro={t("notFound.body")} />
    </>
  )
}
