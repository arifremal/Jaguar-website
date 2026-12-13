import { Link } from "react-router-dom"
import { useLanguage } from "../context/LanguageContext"
import { useContent } from "../context/ContentContext"

export function Footer() {
  const { t } = useLanguage()
  const { content } = useContent()
  const c = content.contact
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#071426] text-white">
      <div className="mx-auto grid max-w-[1140px] gap-10 px-5 py-14 md:grid-cols-12 md:px-6">
        <div className="md:col-span-4">
          <h3 className="text-lg font-bold">About Company</h3>
          <span className="section-rule" />
          <p className="mt-5 text-sm leading-7 text-white/70">
            Jaguar Development is the international platform of the Jaguar Group. From a Perth office we connect Western Australia with the UAE, Saudi Arabia, Indonesia and further markets.
          </p>
          <Link to="/portfolio" className="mt-4 inline-block text-sm font-bold tracking-wide text-[#c6a15b] uppercase">
            {t("nav.portfolio")}
          </Link>
        </div>
        <div className="md:col-span-2">
          <h3 className="text-lg font-bold">Company</h3>
          <span className="section-rule" />
          <ul className="mt-5 space-y-2 text-sm text-white/75">
            <li><Link className="hover:text-[#c6a15b]" to="/">{t("nav.home")}</Link></li>
            <li><Link className="hover:text-[#c6a15b]" to="/about">{t("nav.company")}</Link></li>
            <li><Link className="hover:text-[#c6a15b]" to="/opportunities/australia">{t("nav.australia")}</Link></li>
            <li><Link className="hover:text-[#c6a15b]" to="/markets">{t("nav.markets")}</Link></li>
            <li><Link className="hover:text-[#c6a15b]" to="/partnerships">{t("nav.partnerships")}</Link></li>
            <li><Link className="hover:text-[#c6a15b]" to="/portfolio">{t("nav.portfolio")}</Link></li>
            <li><Link className="hover:text-[#c6a15b]" to="/contact">{t("nav.contact")}</Link></li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <h3 className="text-lg font-bold">Jaguar Office</h3>
          <span className="section-rule" />
          <address className="mt-5 text-sm leading-7 text-white/75 not-italic">
            <p>{c.address}</p>
            <p>{c.locality}</p>
            <p className="mt-3">
              Office <a className="hover:text-[#c6a15b]" href={`tel:${c.phoneHref}`}>{c.phone}</a>
            </p>
            <p>
              WhatsApp <a className="hover:text-[#c6a15b]" href={`tel:${c.mobileHref}`}>{c.mobile}</a>
            </p>
            {c.directorEmail ? (
              <p>
                <a className="hover:text-[#c6a15b]" href={`mailto:${c.directorEmail}`}>{c.directorEmail}</a>
              </p>
            ) : null}
            <p>
              <a className="hover:text-[#c6a15b]" href={`mailto:${c.email}`}>{c.email}</a>
            </p>
          </address>
        </div>
        <div className="md:col-span-3">
          <h3 className="text-lg font-bold">Business Hours</h3>
          <span className="section-rule" />
          <p className="mt-5 text-sm leading-7 text-white/70">
            Call or write and a person will reply.
          </p>
          <ul className="mt-3 space-y-1 text-sm text-white/80">
            <li>Monday–Friday: 9am to 5pm</li>
            <li>Saturday: Closed</li>
            <li>Sunday: Closed</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1140px] flex-col gap-2 px-5 py-5 text-xs text-white/50 md:flex-row md:items-center md:justify-between md:px-6">
          <p>© {year} Jaguar Group. All rights reserved.</p>
          <div className="flex gap-4">
            <Link className="hover:text-[#c6a15b]" to="/capabilities">{t("nav.capabilities")}</Link>
            <Link className="hover:text-[#c6a15b]" to="/portfolio">{t("nav.portfolio")}</Link>
            <Link className="hover:text-[#c6a15b]" to="/contact">{t("nav.contact")}</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
