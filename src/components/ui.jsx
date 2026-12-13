import { Link } from "react-router-dom"
import { useState } from "react"
import { safeSrc, tx } from "../lib/text"
import { useLanguage } from "../context/LanguageContext"
import { useContent } from "../context/ContentContext"

export function Wrap({ className = "", children, as: Tag = "div" }) {
  return <Tag className={`mx-auto w-full max-w-6xl px-5 md:px-8 ${className}`}>{children}</Tag>
}

export function Photo({ src, alt, className = "" }) {
  const [ok, setOk] = useState(true)
  const source = safeSrc(src)
  if (!ok || !source) {
    return <div className={`bg-navy ${className}`} role="img" aria-label={alt} />
  }
  return <img src={source} alt={alt} className={className} onError={() => setOk(false)} />
}

export function Kicker({ children }) {
  return <p className="text-[11px] font-medium tracking-[0.28em] text-gold uppercase">{children}</p>
}

export function PageHero({ kicker, title, intro }) {
  return (
    <section className="relative overflow-hidden bg-[#1a1a1a] text-white">
      <img
        src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1800&q=80"
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/65 to-black/40" />
      <Wrap className="hero-copy relative pt-40 pb-14 md:pt-48 md:pb-16">
        {kicker ? <p className="text-xs font-bold tracking-[0.22em] text-[#c6a15b] uppercase">{kicker}</p> : null}
        <h1 className="mt-3 max-w-4xl font-display text-4xl leading-tight font-bold md:text-5xl">{title}</h1>
        <span className="section-rule" />
        {intro ? <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80">{intro}</p> : null}
      </Wrap>
    </section>
  )
}

export function GoldButton({ to, href, children, onClick, type = "button" }) {
  const className =
    "inline-flex items-center justify-center bg-[#c6a15b] px-5 py-3 text-[13px] font-bold tracking-wide text-black uppercase transition hover:bg-[#e6d3a3]"
  if (to) return <Link to={to} className={className}>{children}</Link>
  if (href) return <a href={href} className={className}>{children}</a>
  return <button type={type} onClick={onClick} className={className}>{children}</button>
}

export function LineButton({ to, href, children, onClick, type = "button", dark = false }) {
  const className = `inline-flex items-center justify-center border px-5 py-3 text-[13px] font-bold tracking-wide uppercase transition ${
    dark
      ? "border-black/30 text-black hover:border-[#c6a15b] hover:text-black"
      : "border-white text-white hover:bg-[#c6a15b] hover:text-black"
  }`
  if (to) return <Link to={to} className={className}>{children}</Link>
  if (href) return <a href={href} className={className} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">{children}</a>
  return <button type={type} onClick={onClick} className={className}>{children}</button>
}

export function StatusPill({ status }) {
  const { t } = useLanguage()
  return (
    <span className="inline-block bg-navy/85 px-2.5 py-1 text-[10px] font-medium tracking-[0.16em] text-gold uppercase">
      {t(`status.${status}`)}
    </span>
  )
}

export function OpportunityCard({ item }) {
  const { lang, t } = useLanguage()
  return (
    <Link to={`/opportunity/${item.id}`} data-reveal className="lift group flex flex-col bg-card">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Photo
          src={item.image}
          alt=""
          className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute start-3 top-3">
          <StatusPill status={item.status} />
        </div>
      </div>
      <div className="flex flex-1 flex-col border border-t-0 border-mist p-5">
        <p className="text-[11px] tracking-[0.18em] text-stone uppercase">{t(`sector.${item.sector}`)}</p>
        <h3 className="mt-2 text-xl leading-snug font-bold text-[#222]">{tx(item.title, lang)}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-stone">{tx(item.summary, lang)}</p>
        <span className="mt-5 text-sm text-navy underline decoration-gold decoration-1 underline-offset-4">
          {t("cta.details")}
        </span>
      </div>
    </Link>
  )
}

export function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[11px] tracking-[0.16em] text-stone uppercase">{label}</span>
      {children}
    </label>
  )
}

export const inputClass =
  "w-full border border-navy/15 bg-white px-3 py-3 text-sm text-ink outline-none focus:border-gold"

export function EnquiryForm({ kind = "enquiry", preset = "", interest = "" }) {
  const { t, lang } = useLanguage()
  const { content, addEnquiry } = useContent()
  const [error, setError] = useState("")
  const [done, setDone] = useState(null)
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    organisation: "",
    investorType: "investor",
    interest: interest || "wa",
    message: preset,
    date: "",
    time: "09:30",
    consent: false,
  })

  const set = (key) => (event) => {
    const value = event.target.type === "checkbox" ? event.target.checked : event.target.value
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const submit = (event) => {
    event.preventDefault()
    if (!form.name || !form.email || !form.consent || (kind === "booking" && !form.date)) {
      setError(t("form.error"))
      return
    }
    const entry = { ...form, kind, lang }
    addEnquiry(entry)
    const subject = {
      enquiry: "Enquiry — Jaguar Development",
      investor: "Investor registration — Jaguar Development",
      booking: "Appointment request — Jaguar Development",
    }[kind]
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Country: ${form.country}`,
      `Organisation: ${form.organisation}`,
      `Type: ${form.investorType}`,
      `Interest: ${form.interest}`,
      form.date ? `Date: ${form.date} ${form.time} AWST` : "",
      "",
      form.message,
    ]
      .filter(Boolean)
      .join("\n")
    const mailto = `mailto:${content.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setDone(mailto)
    setError("")
  }

  if (done) {
    return (
      <div className="border border-gold/50 bg-card p-6 md:p-8">
        <h3 className="font-display text-4xl text-navy">{t("form.successTitle")}</h3>
        <p className="mt-3 max-w-xl text-stone">{t("form.successBody")}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <GoldButton href={done}>{t("form.emailCta")}</GoldButton>
          <LineButton href={`https://wa.me/${content.contact.whatsapp}`} dark>
            {t("cta.whatsapp")}
          </LineButton>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="grid gap-4 border border-mist bg-card p-6 md:p-8" noValidate>
      <div className="grid gap-4 md:grid-cols-2">
        <Field label={t("form.name")}>
          <input className={inputClass} value={form.name} onChange={set("name")} required autoComplete="name" />
        </Field>
        <Field label={t("form.email")}>
          <input className={inputClass} type="email" value={form.email} onChange={set("email")} required autoComplete="email" />
        </Field>
        <Field label={t("form.phone")}>
          <input className={inputClass} value={form.phone} onChange={set("phone")} autoComplete="tel" />
        </Field>
        <Field label={t("form.country")}>
          <input className={inputClass} value={form.country} onChange={set("country")} autoComplete="country-name" />
        </Field>
        {kind === "investor" ? (
          <Field label={t("form.organisation")}>
            <input className={inputClass} value={form.organisation} onChange={set("organisation")} />
          </Field>
        ) : null}
        {kind !== "booking" ? (
          <Field label={t("form.type")}>
            <select className={inputClass} value={form.investorType} onChange={set("investorType")}>
              <option value="investor">{t("form.typeInvestor")}</option>
              <option value="developer">{t("form.typeDeveloper")}</option>
              <option value="business">{t("form.typeBusiness")}</option>
              <option value="buyer">{t("form.typeBuyer")}</option>
              <option value="partner">{t("form.typePartner")}</option>
            </select>
          </Field>
        ) : null}
        <Field label={t("form.interest")}>
          <select className={inputClass} value={form.interest} onChange={set("interest")}>
            <option value="wa">{t("form.interestWa")}</option>
            <option value="uae">{t("form.interestUae")}</option>
            <option value="ksa">{t("form.interestKsa")}</option>
            <option value="id">{t("form.interestId")}</option>
            <option value="partner">{t("form.interestPartner")}</option>
            <option value="delivery">{t("form.interestDelivery")}</option>
          </select>
        </Field>
        {kind === "booking" ? (
          <>
            <Field label={t("form.date")}>
              <input className={inputClass} type="date" value={form.date} onChange={set("date")} required />
            </Field>
            <Field label={t("form.time")}>
              <select className={inputClass} value={form.time} onChange={set("time")}>
                {["09:30", "10:30", "11:30", "13:00", "14:00", "15:00", "16:00"].map((slot) => (
                  <option key={slot} value={slot}>{slot} AWST</option>
                ))}
              </select>
            </Field>
          </>
        ) : null}
      </div>
      <Field label={t("form.message")}>
        <textarea className={`${inputClass} min-h-32`} value={form.message} onChange={set("message")} />
      </Field>
      <label className="flex items-start gap-3 text-sm leading-relaxed text-stone">
        <input type="checkbox" className="mt-1" checked={form.consent} onChange={set("consent")} />
        <span>{t("form.consent")}</span>
      </label>
      {error ? <p className="text-sm text-navy">{error}</p> : null}
      <div>
        <GoldButton type="submit">
          {kind === "investor" ? t("form.submitInvestor") : kind === "booking" ? t("form.submitBooking") : t("form.submitEnquiry")}
        </GoldButton>
      </div>
    </form>
  )
}
