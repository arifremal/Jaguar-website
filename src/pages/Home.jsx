import { Link } from "react-router-dom"
import { Seo } from "../components/Seo"
import { useLanguage } from "../context/LanguageContext"
import { useContent } from "../context/ContentContext"
import { tx } from "../lib/text"
import { photos } from "../data/site"

const stageLabel = {
  established: { en: "Established", ar: "قائم", id: "Berdiri" },
  current: { en: "Current opportunities", ar: "فرص حالية", id: "Peluang berjalan" },
  developing: { en: "Under development", ar: "قيد التطوير", id: "Sedang dikembangkan" },
}

const paths = [
  {
    to: "/opportunities/australia",
    title: { en: "Into Australia", ar: "إلى أستراليا", id: "Ke Australia" },
    body: {
      en: "Attract international investors, developers, business owners and strategic partners.",
      ar: "استقطاب المستثمرين والمطورين وأصحاب الأعمال والشركاء الاستراتيجيين من الخارج.",
      id: "Menarik investor, pengembang, pemilik bisnis, dan mitra strategis internasional.",
    },
  },
  {
    to: "/opportunities/international",
    title: { en: "From Australia", ar: "من أستراليا", id: "Dari Australia" },
    body: {
      en: "Selected property and business partnerships in the UAE, Saudi Arabia and Indonesia.",
      ar: "عقار وشراكات أعمال مختارة في الإمارات والسعودية وإندونيسيا.",
      id: "Properti dan kemitraan bisnis terpilih di UEA, Arab Saudi, dan Indonesia.",
    },
  },
  {
    to: "/capabilities",
    title: { en: "Develop & deliver", ar: "التنمية والتنفيذ", id: "Kembangkan & kerjakan" },
    body: {
      en: "Pursue our own projects, joint developments and construction opportunities.",
      ar: "متابعة مشاريعنا وتطويرات مشتركة وفرص البناء.",
      id: "Menjalankan proyek sendiri, pengembangan bersama, dan peluang konstruksi.",
    },
  },
  {
    to: "/partnerships",
    title: { en: "Connect & partner", ar: "التواصل والشراكة", id: "Hubungkan & bermitra" },
    body: {
      en: "Bring together landowners, developers, investors, suppliers and operating businesses.",
      ar: "الجمع بين ملاك الأراضي والمطورين والمستثمرين والموردين والشركات العاملة.",
      id: "Mempertemukan pemilik lahan, pengembang, investor, pemasok, dan bisnis yang beroperasi.",
    },
  },
]

const reasons = [
  ["Established Australian experience", "Supported by construction, development, project management and business operations."],
  ["Dedicated Perth office", "Face-to-face consultations, personal service and an Australian point of contact."],
  ["International connections", "One Perth office introducing parties in Australia, the Gulf and Indonesia."],
  ["Competitive opportunities", "Selected developer offers and, where it fits, group purchasing. Nothing is promised until it is confirmed."],
  ["From concept to delivery", "Australian development, design coordination, planning and construction sit inside the Group."],
  ["Long-term relationships", "Partnerships and repeat work, not a single transaction."],
]

export function Home() {
  const { lang } = useLanguage()
  const { content } = useContent()
  const director = content.team.find((person) => person.id === "john") || content.team[0]
  const c = content.contact

  return (
    <>
      <Seo
        title="Building Connections Beyond Borders"
        description="Jaguar Development brings people, property and business together across Australia and selected overseas markets."
        path="/"
      />

      <section className="relative min-h-[88vh] overflow-hidden bg-[#0b1d36] text-white">
        <img src={photos.tower} alt="" className="hero-photo is-active absolute inset-0 h-full w-full object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071426] via-[#0b1d36]/80 to-[#0b1d36]/35" />
        <div className="relative mx-auto flex min-h-[88vh] max-w-[1140px] items-center px-5 pt-40 pb-20 md:px-6 md:pt-48">
          <div className="hero-copy max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.28em] text-[#c6a15b] uppercase">Australian expertise. Global vision.</p>
            <h1 className="mt-4 font-display text-4xl leading-tight font-bold md:text-6xl">Building Connections Beyond Borders</h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 md:text-lg">{tx(content.copy.heroIntro, lang)}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/opportunities/australia" className="bg-[#c6a15b] px-5 py-3 text-[13px] font-semibold text-[#0b1d36] transition hover:-translate-y-0.5 hover:bg-white">
                Invest & develop in Australia
              </Link>
              <Link to="/opportunities/international" className="border border-white px-5 py-3 text-[13px] font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white hover:text-[#0b1d36]">
                Explore international opportunities
              </Link>
              <Link to="/partnerships" className="border border-[#c6a15b] px-5 py-3 text-[13px] font-semibold text-[#e6d3a3] transition hover:-translate-y-0.5 hover:bg-[#c6a15b] hover:text-[#0b1d36]">
                Become a business partner
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1140px] px-5 py-16 md:px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {paths.map((item, index) => (
              <Link key={item.title.en} to={item.to} data-reveal={index + 1} className="lift border border-[#eee] p-6 hover:border-[#c6a15b]">
                <h2 className="text-xl font-bold text-[#0b1d36]">{tx(item.title, lang)}</h2>
                <p className="mt-3 text-sm leading-7 text-[#5c6774]">{tx(item.body, lang)}</p>
              </Link>
            ))}
          </div>
          <p data-reveal className="mt-8 text-center text-sm tracking-wide text-[#5c6774]">
            Supported by Jaguar Homes, Jaguar Construction and Jaguar Services.
          </p>
        </div>
      </section>

      <section className="bg-[#f7f5f0]">
        <div className="mx-auto max-w-[1140px] px-5 py-16 md:px-6">
          <h2 data-reveal className="font-display text-[26px] font-bold text-[#0b1d36]">Connecting global markets</h2>
          <span className="section-rule" />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {content.markets.map((market) => (
              <Link key={market.id} to={market.region === "australia" ? "/opportunities/australia" : "/markets"} data-reveal className="lift flex gap-4 bg-white p-5">
                <img src={market.image} alt="" className="h-24 w-28 shrink-0 object-cover" />
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.14em] text-[#c6a15b] uppercase">
                    {tx(stageLabel[market.stage] || stageLabel.developing, lang)}
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-[#0b1d36]">{tx(market.name, lang)}</h3>
                  <p className="text-sm text-[#5c6774]">{tx(market.role, lang)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0b1d36] py-14 text-center text-white">
        <div data-reveal className="mx-auto max-w-3xl px-5">
          <h2 className="font-display text-3xl font-bold">More than property. A long-term business connection.</h2>
          <p className="mt-4 text-sm tracking-wide text-white/75">
            Development · Construction · Project management · Business partnerships · International trade, when a specific opportunity is ready
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-[1140px] px-5 py-16 md:px-6">
          <h2 data-reveal className="font-display text-[26px] font-bold text-[#0b1d36]">Why partner with Jaguar Development?</h2>
          <span className="section-rule" />
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {reasons.map(([title, body]) => (
              <article key={title} data-reveal className="lift border border-[#eee] p-6">
                <h3 className="text-lg font-bold text-[#0b1d36]">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-[#5c6774]">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f7f5f0]">
        <div className="mx-auto grid max-w-[1140px] gap-10 px-5 py-16 md:grid-cols-2 md:px-6">
          <div data-reveal>
            <h2 className="font-display text-[26px] font-bold text-[#0b1d36]">Established in Australia. Connected internationally.</h2>
            <span className="section-rule" />
            <p className="mt-4 text-sm leading-7 text-[#5c6774]">
              Sit down with the team in Clarkson, or book a private video meeting if you are overseas.
            </p>
            <blockquote className="mt-6 border-s-2 border-[#c6a15b] ps-4 text-sm leading-7 text-[#1c2838]">
              “{tx(content.copy.directorQuote, lang)}”
              <footer className="mt-3 font-semibold">{director?.name}, {director ? tx(director.role, lang) : "Managing Director"}</footer>
            </blockquote>
            <Link to="/leadership" className="mt-4 inline-block text-[13px] font-semibold tracking-wide text-[#8c7340] uppercase">Read the profile</Link>
          </div>
          <div data-reveal className="bg-[#0b1d36] p-8 text-white">
            <h2 className="text-2xl font-bold">Connect with our Perth office</h2>
            <address className="mt-5 text-sm leading-7 not-italic text-white/85">
              <p>{c.address}</p>
              <p>{c.locality}</p>
              <p className="mt-4">Office <a className="text-[#e6d3a3]" href={`tel:${c.phoneHref}`}>{c.phone}</a></p>
              <p>Mobile / WhatsApp <a className="text-[#e6d3a3]" href={`tel:${c.mobileHref}`}>{c.mobile}</a></p>
              <p className="mt-3"><a className="text-[#e6d3a3]" href={`mailto:${c.directorEmail}`}>{c.directorEmail}</a></p>
              <p>Administration <a className="text-[#e6d3a3]" href={`mailto:${c.email}`}>{c.email}</a></p>
            </address>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/book" className="bg-[#c6a15b] px-4 py-2.5 text-sm font-semibold text-[#0b1d36]">Book a time</Link>
              <Link to="/investors" className="border border-white px-4 py-2.5 text-sm font-semibold">Register interest</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
