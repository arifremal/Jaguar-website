import { Wrap } from "./ui"
import { useLanguage } from "../context/LanguageContext"

const LEADERS = [
  {
    id: "john",
    name: "John Walizada",
    roleKey: "roleMd",
    src: "/asset/about-us-page/about-team/john-walizada.webp",
    fallback: "/asset/about-us-page/about-team/John%20Managing%20director.png",
  },
  {
    id: "damien",
    name: "Damien Hill",
    roleKey: "roleCeo",
    src: "/asset/about-us-page/about-team/damien-hill.webp",
    fallback: "/asset/about-us-page/about-team/Damien%20CEO.png",
  },
  {
    id: "sundas",
    name: "Sundas Shuja",
    roleKey: "roleGm",
    src: "/asset/about-us-page/about-team/sundas-shuja.webp",
    fallback: "/asset/about-us-page/about-team/sundas.png",
  },
  {
    id: "ali",
    name: "Ali Shahroz",
    roleKey: "roleOps",
    src: "/asset/about-us-page/about-team/ali-shahroz.webp",
    fallback: "/asset/about-us-page/about-team/ali.png",
  },
  {
    id: "jarrod",
    name: "Jarrod Freer",
    roleKey: "roleRo",
    src: "/asset/about-us-page/about-team/jarrod-freer.webp",
    fallback: "/asset/about-us-page/about-team/Jarrod%20Relationship%20Officer.png",
  },
  {
    id: "ashley",
    name: "Ashley Hassell",
    roleKey: "roleFinance",
    src: "/asset/about-us-page/about-team/ashley-hassell.webp",
    fallback: "/asset/about-us-page/about-team/Ashley%20Hassell%20Finance%20Manager.png",
  },
]

function LeaderPhoto({ leader, alt }) {
  return (
    <img
      src={leader.src}
      alt={alt}
      width={720}
      height={720}
      loading="lazy"
      decoding="async"
      className="h-full w-full object-cover object-[center_18%] transition duration-500 ease-out group-hover:scale-[1.03]"
      onError={(event) => {
        if (leader.fallback && event.currentTarget.src !== leader.fallback) {
          event.currentTarget.src = leader.fallback
        }
      }}
    />
  )
}

export function LeadershipTeam() {
  const { t } = useLanguage()

  return (
    <section className="border-b border-mist bg-white" aria-label={t("about.leadershipHeading")}>
      <Wrap className="py-16 md:py-20">
        <div className="mx-auto max-w-3xl text-center" data-reveal>
          <p className="text-[11px] font-medium tracking-[0.28em] text-gold uppercase">
            {t("about.leadershipLabel")}
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-navy md:text-5xl">
            {t("about.leadershipHeading")}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-stone md:text-lg">
            {t("about.leadershipBody")}
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7 md:mt-14">
          {LEADERS.map((leader, index) => {
            const role = t(`about.${leader.roleKey}`)
            const alt = `${leader.name}, ${role}`
            const reveal = String((index % 3) + 1)
            return (
              <li key={leader.id} data-reveal={reveal}>
                <article className="lift group flex h-full flex-col overflow-hidden border border-[#eee] bg-white hover:border-gold">
                  <div className="leader-photo relative overflow-hidden bg-[#c6a15b]">
                    <LeaderPhoto leader={leader} alt={alt} />
                  </div>
                  <div className="flex flex-1 flex-col px-5 py-5 text-center">
                    <h3 className="font-display text-lg font-bold text-navy md:text-xl">{leader.name}</h3>
                    <p className="mt-1.5 text-[12px] tracking-[0.14em] text-stone uppercase">{role}</p>
                  </div>
                </article>
              </li>
            )
          })}
        </ul>
      </Wrap>
    </section>
  )
}
