import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import { useLanguage } from "../context/LanguageContext"
import { useContent } from "../context/ContentContext"
import { answerQuestion } from "../lib/assistant"

export function Assistant() {
  const { t, lang } = useLanguage()
  const { content, addEnquiry } = useContent()
  const [open, setOpen] = useState(false)
  const [text, setText] = useState("")
  const [messages, setMessages] = useState([])
  const [brief, setBrief] = useState({ name: "", email: "", base: "Saudi Arabia", interest: "International", budget: "To be discussed", consent: false })
  const [classified, setClassified] = useState(null)
  const end = useRef(null)

  useEffect(() => {
    setMessages([{ from: "jaguar", text: t("assistant.greeting") }])
  }, [lang, t])

  useEffect(() => {
    end.current?.scrollIntoView({ block: "end" })
  }, [messages, open])

  const classify = (event) => {
    event.preventDefault()
    if (!brief.name || !brief.email || !brief.consent) return
    const entry = {
      name: brief.name,
      email: brief.email,
      phone: "",
      country: brief.base,
      organisation: "",
      investorType: "investor",
      interest: brief.interest,
      budget: brief.budget,
      message: `Classified enquiry. Based in ${brief.base}. Interest: ${brief.interest}. Indicative budget (AUD): ${brief.budget}. Route to the Perth team. Do not share with an external partner without further consent.`,
      kind: "enquiry",
      lang,
      consent: true,
    }
    addEnquiry(entry)
    setClassified(entry)
  }

  const ask = (value) => {
    const question = (value ?? text).trim()
    if (!question) return
    const result = answerQuestion(question, lang, content)
    const reply = result.greeting ? t("assistant.greeting") : result.fallback ? t("assistant.fallback") : result.text
    setMessages((prev) => [
      ...prev,
      { from: "you", text: question },
      { from: "jaguar", text: reply, href: result.href, escalate: result.fallback, question },
    ])
    setText("")
  }

  const suggestions = [
    t("assistant.suggest1"),
    t("assistant.suggest2"),
    t("assistant.suggest3"),
    t("assistant.suggest4"),
  ]

  return (
    <>
      <button
        type="button"
        className="fixed end-5 bottom-5 z-30 bg-gold px-4 py-3 text-sm font-medium text-navy shadow-lg"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
      >
        {t("assistant.open")}
      </button>
      {open ? (
        <div className="fixed end-4 bottom-4 z-50 flex h-[min(36rem,calc(100vh-2rem))] w-[min(24rem,calc(100vw-2rem))] flex-col border border-gold/40 bg-paper text-ink shadow-2xl" role="dialog" aria-label={t("assistant.title")}>
          <div className="flex items-start justify-between gap-3 bg-navy px-4 py-4 text-paper">
            <div>
              <p className="font-display text-2xl leading-none">{t("assistant.title")}</p>
              <p className="mt-1 text-xs text-paper/70">{t("assistant.subtitle")}</p>
            </div>
            <button type="button" className="text-xs tracking-wider text-gold uppercase" onClick={() => setOpen(false)}>
              {t("nav.close")}
            </button>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {classified ? (
              <div className="border border-gold/50 bg-[#f7f5f0] p-3 text-sm leading-6">
                <p className="text-[11px] font-semibold tracking-[0.14em] text-[#8c7340] uppercase">Enquiry classification</p>
                <p className="mt-2">Interest: {classified.interest}</p>
                <p>Customer location: {classified.country}</p>
                <p>Budget: {classified.budget}</p>
                <p className="mt-2">Registered for the Perth team to review. Your details stay with Jaguar and are not passed to an outside partner unless you later agree.</p>
              </div>
            ) : (
              <form onSubmit={classify} className="grid gap-2 border border-mist bg-[#f7f5f0] p-3 text-sm">
                <p className="text-[11px] font-semibold tracking-[0.14em] text-[#8c7340] uppercase">Start an enquiry</p>
                <input className="border border-navy/15 bg-white px-2 py-2" placeholder="Name" value={brief.name} onChange={(event) => setBrief((prev) => ({ ...prev, name: event.target.value }))} required />
                <input className="border border-navy/15 bg-white px-2 py-2" type="email" placeholder="Email" value={brief.email} onChange={(event) => setBrief((prev) => ({ ...prev, email: event.target.value }))} required />
                <label className="text-[11px] text-stone">Where are you currently based?
                  <select className="mt-1 w-full border border-navy/15 bg-white px-2 py-2 text-sm" value={brief.base} onChange={(event) => setBrief((prev) => ({ ...prev, base: event.target.value }))}>
                    {["Australia", "United Arab Emirates", "Saudi Arabia", "Indonesia", "Other"].map((place) => (
                      <option key={place}>{place}</option>
                    ))}
                  </select>
                </label>
                <label className="text-[11px] text-stone">Interest
                  <select className="mt-1 w-full border border-navy/15 bg-white px-2 py-2 text-sm" value={brief.interest} onChange={(event) => setBrief((prev) => ({ ...prev, interest: event.target.value }))}>
                    {["Invest in Australia", "International", "Development & construction", "Partnership"].map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </label>
                <label className="text-[11px] text-stone">Indicative budget (AUD)
                  <select className="mt-1 w-full border border-navy/15 bg-white px-2 py-2 text-sm" value={brief.budget} onChange={(event) => setBrief((prev) => ({ ...prev, budget: event.target.value }))}>
                    {["To be discussed", "Under 500,000", "500,000 – 2 million", "Over 2 million"].map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </label>
                <label className="flex items-start gap-2 text-xs leading-5 text-stone">
                  <input type="checkbox" className="mt-1" checked={brief.consent} onChange={(event) => setBrief((prev) => ({ ...prev, consent: event.target.checked }))} />
                  <span>The Perth office may contact me about this enquiry. I understand this is not an offer, and my details stay with Jaguar.</span>
                </label>
                <button type="submit" className="bg-navy px-3 py-2 text-sm text-paper">Register this enquiry</button>
              </form>
            )}
            {messages.map((message, index) => (
              <div key={index} className={message.from === "you" ? "ms-8 border border-mist bg-white p-3 text-sm" : "me-6 text-sm leading-relaxed"}>
                <p className="text-[10px] tracking-[0.16em] text-gold uppercase">
                  {message.from === "you" ? t("form.name") : "Jaguar"}
                </p>
                <p className="mt-1">{message.text}</p>
                {message.href ? (
                  <Link to={message.href} className="mt-2 inline-block text-navy underline decoration-gold underline-offset-4" onClick={() => setOpen(false)}>
                    {t("cta.details")}
                  </Link>
                ) : null}
                {message.escalate ? (
                  <Link
                    to={`/contact?q=${encodeURIComponent(message.question)}`}
                    className="mt-2 inline-block text-navy underline decoration-gold underline-offset-4"
                    onClick={() => setOpen(false)}
                  >
                    {t("assistant.escalate")}
                  </Link>
                ) : null}
              </div>
            ))}
            <div ref={end} />
          </div>
          <div className="flex gap-2 overflow-x-auto border-t border-mist px-3 py-2">
            {suggestions.map((item) => (
              <button key={item} type="button" className="shrink-0 border border-navy/15 px-2 py-1 text-[11px] text-stone" onClick={() => ask(item)}>
                {item}
              </button>
            ))}
          </div>
          <form
            className="flex gap-2 border-t border-mist p-3"
            onSubmit={(event) => {
              event.preventDefault()
              ask()
            }}
          >
            <input
              className="min-w-0 flex-1 border border-navy/15 bg-white px-3 py-2 text-sm outline-none focus:border-gold"
              value={text}
              onChange={(event) => setText(event.target.value)}
              placeholder={t("assistant.placeholder")}
              aria-label={t("assistant.placeholder")}
            />
            <button type="submit" className="bg-navy px-3 text-sm text-paper">{t("assistant.send")}</button>
          </form>
        </div>
      ) : null}
    </>
  )
}

export function WhatsAppButton() {
  const { t, lang } = useLanguage()
  const { content } = useContent()
  const text = {
    en: "Hello Jaguar Development. I would like to speak with the Perth office.",
    ar: "السلام عليكم. أود التحدث مع مكتب بيرث في Jaguar Development.",
    id: "Halo Jaguar Development. Saya ingin berbicara dengan kantor Perth.",
  }[lang]
  const href = `https://wa.me/${content.contact.whatsapp}?text=${encodeURIComponent(text)}`
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={t("a11y.whatsapp")}
      className="fixed start-5 bottom-5 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-[#128C7E] text-white"
    >
      <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true" fill="currentColor">
        <path d="M20.5 3.5A11 11 0 0 0 2.1 17.2L1 23l6-1.6A11 11 0 0 0 20.5 3.5zM12 20.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3.5.9.9-3.4-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.8c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-2-1.2 7.4 7.4 0 0 1-1.4-1.7c-.1-.2 0-.4.1-.5l.5-.6.2-.4c0-.1 0-.3-.1-.4l-.8-1.9c-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2.9 2.3c.1.2 1.6 2.5 3.9 3.5 1.4.6 2 .7 2.7.6.4-.1 1.4-.6 1.6-1.1.2-.5.2-1 .1-1.1 0-.1-.2-.1-.4-.2z" />
      </svg>
    </a>
  )
}
