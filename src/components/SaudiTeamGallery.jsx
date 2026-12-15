import { useCallback, useEffect, useRef, useState } from "react"
import { Wrap } from "./ui"
import { useLanguage } from "../context/LanguageContext"

const TEAM_PHOTOS = [
  {
    src: "/asset/about-us-page/Global%20AI%20Partnership%20Banner.png",
    alt: "Jaguar Development partners with the Global AI Group banner for Australia and Saudi Arabia",
  },
  {
    src: "/asset/about-us-page/IMG-20260805-WA0115-800.webp",
    alt: "Jaguar Development Saudi Arabia team at a partnership event",
  },
  {
    src: "/asset/about-us-page/IMG-20260805-WA0012-800.webp",
    alt: "Saudi Arabia team gathering at a business dinner",
  },
  {
    src: "/asset/about-us-page/IMG-20260805-WA0077-800.webp",
    fallback: "/asset/about-us-page/IMG-20260805-WA0077.jpg",
    alt: "Jaguar Development colleagues with Saudi partners",
  },
  {
    src: "/asset/about-us-page/IMG-20260805-WA0036-400.webp",
    alt: "Saudi Arabia team members together at dinner",
  },
  {
    src: "/asset/about-us-page/IMG-20260805-WA0071-400.webp",
    alt: "Jaguar Development team with Saudi partners at an event",
  },
  {
    src: "/asset/about-us-page/IMG-20260805-WA0119-400.webp",
    alt: "Saudi Arabia team portrait at a business gathering",
  },
]

const AUTOPLAY_MS = 4000
const SWIPE_THRESHOLD = 48

function mod(n, m) {
  return ((n % m) + m) % m
}

function GalleryImage({ photo, className = "", loading = "lazy" }) {
  return (
    <img
      src={photo.src}
      alt={photo.alt}
      loading={loading}
      decoding="async"
      className={className}
      onError={(event) => {
        if (photo.fallback && !event.currentTarget.dataset.fallback) {
          event.currentTarget.dataset.fallback = "1"
          event.currentTarget.src = photo.fallback
        }
      }}
    />
  )
}

export function SaudiTeamGallery() {
  const { t } = useLanguage()
  const count = TEAM_PHOTOS.length
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [lightbox, setLightbox] = useState(null)
  const [motion, setMotion] = useState({ dir: 0, tick: 0 })
  const touchStart = useRef(null)
  const reduceMotion = useRef(false)

  useEffect(() => {
    reduceMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  }, [])

  const go = useCallback(
    (direction) => {
      setIndex((current) => mod(current + direction, count))
      if (!reduceMotion.current) {
        setMotion((prev) => ({ dir: direction, tick: prev.tick + 1 }))
      }
    },
    [count],
  )

  useEffect(() => {
    if (paused || lightbox !== null || reduceMotion.current) return undefined
    const timer = window.setInterval(() => go(1), AUTOPLAY_MS)
    return () => window.clearInterval(timer)
  }, [paused, lightbox, go])

  useEffect(() => {
    if (lightbox === null) return undefined
    const onKey = (event) => {
      if (event.key === "Escape") setLightbox(null)
      if (event.key === "ArrowRight") setLightbox((current) => mod(current + 1, count))
      if (event.key === "ArrowLeft") setLightbox((current) => mod(current - 1, count))
    }
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener("keydown", onKey)
    }
  }, [lightbox, count])

  const onTouchStart = (event) => {
    const touch = event.changedTouches[0]
    touchStart.current = { x: touch.clientX, y: touch.clientY }
  }

  const onTouchEnd = (event) => {
    if (!touchStart.current) return
    const touch = event.changedTouches[0]
    const dx = touch.clientX - touchStart.current.x
    const dy = touch.clientY - touchStart.current.y
    touchStart.current = null
    if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) < Math.abs(dy)) return
    go(dx < 0 ? 1 : -1)
  }

  const slots = [
    { offset: -1, role: "prev" },
    { offset: 0, role: "active" },
    { offset: 1, role: "next" },
  ]

  return (
    <section
      className="border-b border-mist bg-[#f7f5f0]"
      aria-roledescription="carousel"
      aria-label={t("about.teamHeading")}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <Wrap className="py-16 md:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-medium tracking-[0.28em] text-gold uppercase">
            {t("about.peopleLabel")}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-navy md:text-5xl">
            {t("about.teamHeading")}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-stone md:text-lg">
            {t("about.teamBody")}
          </p>
        </div>

        <div
          className="relative mt-12 select-none md:mt-14"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div
            key={motion.tick}
            className={`flex items-center justify-center gap-3 sm:gap-4 md:gap-6 lg:gap-8 ${
              motion.dir === 1 ? "team-gallery-slide-next" : motion.dir === -1 ? "team-gallery-slide-prev" : ""
            }`}
          >
            {slots.map(({ offset, role }) => {
              const photoIndex = mod(index + offset, count)
              const photo = TEAM_PHOTOS[photoIndex]
              const isActive = role === "active"
              return (
                <button
                  key={role}
                  type="button"
                  aria-label={
                    isActive
                      ? t("about.teamViewFull")
                      : role === "prev"
                        ? t("about.teamPrev")
                        : t("about.teamNext")
                  }
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => {
                    if (isActive) {
                      setLightbox(photoIndex)
                      return
                    }
                    go(offset)
                  }}
                  className={`group relative shrink-0 overflow-hidden rounded-2xl bg-[#ebe6dc] outline-none transition-[transform,opacity,box-shadow] duration-500 ease-out focus-visible:ring-2 focus-visible:ring-gold ${
                    isActive
                      ? "z-20 h-[280px] w-[210px] shadow-[0_22px_48px_rgba(11,29,54,0.14)] sm:h-[340px] sm:w-[250px] md:h-[420px] md:w-[310px] lg:h-[460px] lg:w-[340px]"
                      : "z-10 hidden h-[220px] w-[155px] scale-[0.92] opacity-80 shadow-[0_14px_32px_rgba(11,29,54,0.08)] sm:block sm:h-[270px] sm:w-[190px] md:h-[330px] md:w-[235px] lg:h-[360px] lg:w-[255px] hover:scale-95 hover:opacity-100"
                  }`}
                >
                  <GalleryImage
                    photo={photo}
                    loading={Math.abs(offset) <= 1 ? "eager" : "lazy"}
                    className={`h-full w-full object-cover object-[center_30%] transition duration-700 ease-out ${
                      isActive ? "group-hover:scale-[1.03]" : "group-hover:scale-[1.04]"
                    }`}
                  />
                  <span
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/20 via-transparent to-transparent transition duration-500 ${
                      isActive ? "opacity-60 group-hover:opacity-80" : "opacity-35"
                    }`}
                  />
                  {isActive ? (
                    <span className="pointer-events-none absolute end-3 bottom-3 grid h-9 w-9 place-items-center rounded-full bg-black/35 text-white backdrop-blur-sm transition group-hover:bg-black/50">
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                        <path d="M8 4H4v4M16 4h4v4M8 20H4v-4M16 20h4v-4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  ) : null}
                </button>
              )
            })}
          </div>

          <div className="mt-10 flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={t("about.teamPrev")}
              className="grid h-10 w-10 place-items-center text-gold transition hover:text-navy"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 rtl:rotate-180" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M15 6 9 12l6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label={t("about.teamHeading")}>
              {TEAM_PHOTOS.map((photo, i) => {
                const active = i === index
                return (
                  <button
                    key={photo.src}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`${t("about.teamHeading")} ${i + 1}`}
                    onClick={() => {
                      if (i === index) return
                      const forward = mod(i - index, count)
                      const backward = mod(index - i, count)
                      const direction = forward <= backward ? 1 : -1
                      setIndex(i)
                      if (!reduceMotion.current) {
                        setMotion((prev) => ({ dir: direction, tick: prev.tick + 1 }))
                      }
                    }}
                    className={`h-2 rounded-full transition-all duration-500 ${
                      active ? "w-8 bg-gold" : "w-2 bg-[#d4d0c8] hover:bg-gold/60"
                    }`}
                  />
                )
              })}
            </div>

            <button
              type="button"
              onClick={() => go(1)}
              aria-label={t("about.teamNext")}
              className="grid h-10 w-10 place-items-center text-gold transition hover:text-navy"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 rtl:rotate-180" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </Wrap>

      {lightbox !== null ? (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-navy/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={TEAM_PHOTOS[lightbox].alt}
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            aria-label={t("about.teamClose")}
            className="absolute end-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            onClick={() => setLightbox(null)}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
            </svg>
          </button>
          <button
            type="button"
            aria-label={t("about.teamPrev")}
            className="absolute start-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-gold transition hover:bg-white/20 md:start-6"
            onClick={(event) => {
              event.stopPropagation()
              setLightbox((current) => mod(current - 1, count))
            }}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 rtl:rotate-180" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M15 6 9 12l6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <figure className="relative max-h-[88vh] max-w-5xl" onClick={(event) => event.stopPropagation()}>
            <GalleryImage
              photo={TEAM_PHOTOS[lightbox]}
              loading="eager"
              className="max-h-[88vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
            />
            <figcaption className="mt-3 text-center text-sm text-white/70">{TEAM_PHOTOS[lightbox].alt}</figcaption>
          </figure>
          <button
            type="button"
            aria-label={t("about.teamNext")}
            className="absolute end-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-gold transition hover:bg-white/20 md:end-6"
            onClick={(event) => {
              event.stopPropagation()
              setLightbox((current) => mod(current + 1, count))
            }}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 rtl:rotate-180" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      ) : null}
    </section>
  )
}
