import { useState } from "react"
import { Link } from "react-router-dom"
import { DEFAULT_PASSWORD, useContent } from "../context/ContentContext"
import { emptyTri, tx, uid } from "../lib/text"
import { inputClass } from "../components/ui"

const tabs = ["Inbox", "Properties", "Portfolio", "Markets", "Content", "Access"]

function Tri({ label, value, onChange, rows = 3 }) {
  const [lang, setLang] = useState("en")
  const current = value || emptyTri()
  return (
    <label className="block">
      <span className="mb-1 flex items-center justify-between text-[11px] tracking-[0.14em] text-stone uppercase">
        {label}
        <span className="flex gap-1 normal-case">
          {["en", "ar", "id"].map((code) => (
            <button
              key={code}
              type="button"
              className={`px-1.5 ${lang === code ? "text-navy" : "text-stone"}`}
              onClick={(event) => {
                event.preventDefault()
                setLang(code)
              }}
            >
              {code}
            </button>
          ))}
        </span>
      </span>
      <textarea
        rows={rows}
        className={inputClass}
        dir={lang === "ar" ? "rtl" : "ltr"}
        value={current[lang] || ""}
        onChange={(event) => onChange({ ...current, [lang]: event.target.value })}
      />
    </label>
  )
}

function ImageField({ value, onChange }) {
  const upload = (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const img = new Image()
      img.onload = () => {
        const max = 1400
        const scale = Math.min(1, max / Math.max(img.width, img.height))
        const canvas = document.createElement("canvas")
        canvas.width = Math.round(img.width * scale)
        canvas.height = Math.round(img.height * scale)
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height)
        onChange(canvas.toDataURL("image/jpeg", 0.82))
      }
      img.src = reader.result
    }
    reader.readAsDataURL(file)
  }
  return (
    <div className="grid gap-2">
      <input className={inputClass} placeholder="Image URL" value={value?.startsWith("data:") ? "" : value || ""} onChange={(event) => onChange(event.target.value)} />
      <input type="file" accept="image/*" onChange={upload} className="text-sm" />
      {value ? <img src={value} alt="" className="h-28 w-full object-cover" /> : null}
    </div>
  )
}

function download(filename, data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" })
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

export function Admin() {
  const api = useContent()
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [tab, setTab] = useState("Inbox")
  const [draft, setDraft] = useState(null)
  const [nextPassword, setNextPassword] = useState("")
  const [notice, setNotice] = useState("")

  if (!api.authed) {
    return (
      <div dir="ltr" className="grid min-h-screen place-items-center bg-navy px-5 text-paper">
        <form
          className="w-full max-w-md border border-gold/30 bg-navy-deep p-8"
          onSubmit={async (event) => {
            event.preventDefault()
            const ok = await api.login(password)
            setError(ok ? "" : "That password is not recognised.")
          }}
        >
          <p className="text-[11px] tracking-[0.24em] text-gold uppercase">Jaguar Development</p>
          <h1 className="mt-3 font-display text-5xl">Team desk</h1>
          <p className="mt-3 text-sm leading-relaxed text-paper/70">
            The first password is <span className="text-gold">{DEFAULT_PASSWORD}</span>. Change it after you sign in.
            This lock lives in the browser. Put the live site behind hosting access as well.
          </p>
          <input
            type="password"
            className="mt-6 w-full border border-white/20 bg-transparent px-3 py-3"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
          />
          {error ? <p className="mt-3 text-sm text-gold">{error}</p> : null}
          <button className="mt-5 bg-gold px-5 py-3 text-sm font-medium text-navy" type="submit">Enter</button>
          <p className="mt-6 text-sm"><Link className="text-gold" to="/">Return to the site</Link></p>
        </form>
      </div>
    )
  }

  const { content, enquiries } = api

  const saveDraft = () => {
    if (!draft) return
    if (draft._kind === "opportunity") api.saveOpportunity(strip(draft))
    if (draft._kind === "project") api.saveProject(strip(draft))
    if (draft._kind === "market") api.saveMarket(strip(draft))
    if (draft._kind === "capability") api.saveCapability(strip(draft))
    if (draft._kind === "partnership") api.savePartnership(strip(draft))
    if (draft._kind === "business") api.saveBusiness(strip(draft))
    if (draft._kind === "team") api.saveTeamMember(strip(draft))
    setDraft(null)
    setNotice("Saved in this browser.")
  }

  return (
    <div dir="ltr" className="min-h-screen bg-paper text-ink">
      <header className="flex items-center justify-between bg-navy px-5 py-4 text-paper md:px-8">
        <div>
          <p className="text-[11px] tracking-[0.22em] text-gold uppercase">Administration</p>
          <p className="font-display text-3xl">Jaguar Development</p>
        </div>
        <div className="flex gap-4 text-sm">
          <Link to="/" className="text-gold">View site</Link>
          <button type="button" onClick={api.logout}>Sign out</button>
        </div>
      </header>
      <div className="flex gap-2 overflow-x-auto border-b border-mist bg-white px-5 py-3 md:px-8">
        {tabs.map((name) => (
          <button key={name} type="button" onClick={() => { setTab(name); setDraft(null) }} className={`px-3 py-1.5 text-sm ${tab === name ? "bg-navy text-paper" : "text-stone"}`}>
            {name}
          </button>
        ))}
      </div>
      <div className="mx-auto max-w-5xl px-5 py-8 md:px-8">
        {notice ? <p className="mb-4 text-sm text-navy">{notice}</p> : null}
        {tab === "Inbox" ? <Inbox enquiries={enquiries} api={api} /> : null}
        {tab === "Properties" ? (
          <Collection
            rows={content.opportunities}
            titleOf={(row) => tx(row.title, "en")}
            onEdit={(row) => setDraft({ ...row, _kind: "opportunity" })}
            onDelete={api.deleteOpportunity}
            onAdd={() => setDraft({
              _kind: "opportunity",
              id: uid("op"),
              marketId: content.markets[0]?.id || "wa",
              status: "open",
              sector: "residential",
              featured: false,
              image: "",
              title: emptyTri("New opportunity"),
              summary: emptyTri(""),
              body: emptyTri(""),
            })}
          />
        ) : null}
        {tab === "Portfolio" ? (
          <Collection
            rows={content.portfolio}
            titleOf={(row) => tx(row.title, "en")}
            onEdit={(row) => setDraft({ ...row, _kind: "project" })}
            onDelete={api.deleteProject}
            onAdd={() => setDraft({
              _kind: "project",
              id: uid("port"),
              region: "australia",
              status: "upcoming",
              sector: "residential",
              year: "Now",
              image: "",
              title: emptyTri("New project"),
              summary: emptyTri(""),
            })}
          />
        ) : null}
        {tab === "Markets" ? (
          <Collection
            rows={content.markets}
            titleOf={(row) => tx(row.name, "en")}
            onEdit={(row) => setDraft({ ...row, _kind: "market" })}
            onDelete={api.deleteMarket}
            onAdd={() => setDraft({
              _kind: "market",
              id: uid("market"),
              region: "international",
              name: emptyTri("New market"),
              city: emptyTri(""),
              role: emptyTri("International desk"),
              summary: emptyTri(""),
              image: "",
            })}
          />
        ) : null}
        {tab === "Content" ? (
          <div className="grid gap-8">
            <section className="border border-mist bg-card p-5">
              <h2 className="font-display text-3xl">Promotion</h2>
              <label className="mt-3 flex items-center gap-2 text-sm">
                <input type="checkbox" checked={content.promotion.active} onChange={(event) => api.updatePromotion({ active: event.target.checked })} />
                Show the announcement bar
              </label>
              <div className="mt-3">
                <Tri label="Announcement" value={content.promotion.text} onChange={(text) => api.updatePromotion({ text })} />
              </div>
              <label className="mt-3 block text-sm">
                Link
                <input className={`${inputClass} mt-1`} value={content.promotion.href} onChange={(event) => api.updatePromotion({ href: event.target.value })} />
              </label>
            </section>
            <section className="grid gap-4 border border-mist bg-card p-5">
              <h2 className="font-display text-3xl">Page writing</h2>
              {Object.entries(content.copy).map(([key, value]) => (
                <Tri key={key} label={key} value={value} rows={key.includes("Body") || key.includes("Intro") || key.includes("Bio") ? 5 : 2} onChange={(next) => api.updateCopy({ [key]: next })} />
              ))}
            </section>
            <MiniList
              title="Capabilities"
              rows={content.capabilities}
              onEdit={(row) => setDraft({ ...row, _kind: "capability" })}
              onDelete={api.deleteCapability}
              onAdd={() => setDraft({ _kind: "capability", id: uid("cap"), title: emptyTri("New capability"), body: emptyTri("") })}
            />
            <MiniList
              title="Partnerships"
              rows={content.partnerships}
              onEdit={(row) => setDraft({ ...row, _kind: "partnership" })}
              onDelete={api.deletePartnership}
              onAdd={() => setDraft({ _kind: "partnership", id: uid("part"), title: emptyTri("New partnership"), body: emptyTri("") })}
            />
            <MiniList
              title="Businesses"
              rows={content.businesses}
              label={(row) => row.name}
              onEdit={(row) => setDraft({ ...row, _kind: "business" })}
              onDelete={api.deleteBusiness}
              onAdd={() => setDraft({ _kind: "business", id: uid("biz"), name: "New business", url: "https://", logo: "", logoDark: false, summary: emptyTri(""), focus: emptyTri("") })}
            />
            <MiniList
              title="Team"
              rows={content.team}
              label={(row) => row.name}
              onEdit={(row) => setDraft({ ...row, _kind: "team" })}
              onDelete={api.deleteTeamMember}
              onAdd={() => setDraft({ _kind: "team", id: uid("team"), name: "New person", role: emptyTri(""), bio: emptyTri("") })}
            />
          </div>
        ) : null}
        {tab === "Access" ? (
          <div className="grid max-w-xl gap-6">
            <section className="border border-mist bg-card p-5">
              <h2 className="font-display text-3xl">Office details</h2>
              <div className="mt-4 grid gap-3">
                {["phone", "phoneHref", "mobile", "mobileHref", "whatsapp", "email", "homesEmail", "address", "locality", "hours", "map"].map((key) => (
                  <label key={key} className="text-sm">
                    {key}
                    <input className={`${inputClass} mt-1`} value={content.contact[key] || ""} onChange={(event) => api.updateContact({ [key]: event.target.value })} />
                  </label>
                ))}
              </div>
            </section>
            <section className="border border-mist bg-card p-5">
              <h2 className="font-display text-3xl">Password</h2>
              <input type="password" className={`${inputClass} mt-3`} value={nextPassword} onChange={(event) => setNextPassword(event.target.value)} placeholder="New password" />
              <button
                type="button"
                className="mt-3 bg-navy px-4 py-2 text-sm text-paper"
                onClick={async () => {
                  if (nextPassword.length < 8) {
                    setNotice("Use at least 8 characters.")
                    return
                  }
                  await api.changePassword(nextPassword)
                  setNextPassword("")
                  setNotice("Password updated on this browser.")
                }}
              >
                Update password
              </button>
            </section>
            <section className="border border-mist bg-card p-5 text-sm leading-relaxed">
              <h2 className="font-display text-3xl">Ownership</h2>
              <p className="mt-3 text-stone">
                Content, photographs you upload, and enquiries are stored in this browser and can be exported.
                The source of the website is the project folder. Connect a domain and hosting account in the company name when you go live, and replace the address in <span className="text-navy">src/data/site.js</span>.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <button type="button" className="border border-navy px-3 py-2" onClick={() => download("jaguar-content.json", content)}>Export content</button>
                <button type="button" className="border border-navy px-3 py-2" onClick={() => download("jaguar-enquiries.json", enquiries)}>Export enquiries</button>
                <label className="border border-navy px-3 py-2">
                  Import content
                  <input
                    type="file"
                    accept="application/json"
                    className="sr-only"
                    onChange={async (event) => {
                      const file = event.target.files?.[0]
                      if (!file) return
                      const text = await file.text()
                      const data = JSON.parse(text)
                      localStorage.setItem("jaguar-development-content-v2", JSON.stringify(data))
                      window.location.reload()
                    }}
                  />
                </label>
                <button
                  type="button"
                  className="border border-navy/30 px-3 py-2 text-stone"
                  onClick={() => {
                    if (window.confirm("Restore the original writing and listings on this browser?")) {
                      api.resetContent()
                      setNotice("Original content restored.")
                    }
                  }}
                >
                  Restore original content
                </button>
              </div>
            </section>
          </div>
        ) : null}
        {draft ? (
          <Editor
            draft={draft}
            setDraft={setDraft}
            markets={content.markets}
            onSave={saveDraft}
            onClose={() => setDraft(null)}
          />
        ) : null}
      </div>
    </div>
  )
}

function strip(draft) {
  const next = { ...draft }
  delete next._kind
  return next
}

function Collection({ rows, titleOf, onEdit, onDelete, onAdd }) {
  return (
    <div>
      <div className="mb-4 flex justify-between">
        <p className="text-sm text-stone">{rows.length} records</p>
        <button type="button" className="bg-navy px-3 py-2 text-sm text-paper" onClick={onAdd}>Add</button>
      </div>
      <ul className="divide-y divide-mist border border-mist bg-card">
        {rows.map((row) => (
          <li key={row.id} className="flex items-center justify-between gap-3 px-4 py-3">
            <span>{titleOf(row)}</span>
            <span className="flex gap-3 text-sm">
              <button type="button" onClick={() => onEdit(row)}>Edit</button>
              <button type="button" className="text-stone" onClick={() => onDelete(row.id)}>Remove</button>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function MiniList({ title, rows, onEdit, onDelete, onAdd, label }) {
  return (
    <section className="border border-mist bg-card p-5">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-3xl">{title}</h2>
        <button type="button" className="text-sm underline decoration-gold" onClick={onAdd}>Add</button>
      </div>
      <ul className="mt-3 divide-y divide-mist">
        {rows.map((row) => (
          <li key={row.id} className="flex items-center justify-between py-2 text-sm">
            <span>{label ? label(row) : tx(row.title, "en")}</span>
            <span className="flex gap-3">
              <button type="button" onClick={() => onEdit(row)}>Edit</button>
              <button type="button" className="text-stone" onClick={() => onDelete(row.id)}>Remove</button>
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Inbox({ enquiries, api }) {
  if (!enquiries.length) return <p className="text-stone">No registrations or enquiries in this browser yet.</p>
  return (
    <div className="grid gap-4">
      <div className="flex justify-end">
        <button type="button" className="text-sm text-stone" onClick={api.clearEnquiries}>Clear inbox</button>
      </div>
      {enquiries.map((item) => (
        <article key={item.id} className="border border-mist bg-card p-4 text-sm">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-medium">{item.name} · {item.kind}</p>
            <p className="text-stone">{new Date(item.createdAt).toLocaleString()}</p>
          </div>
          <p className="mt-1 text-stone">{item.email} · {item.phone} · {item.country}</p>
          <p className="mt-1">Interest: {item.interest} · Type: {item.investorType}{item.date ? ` · ${item.date} ${item.time}` : ""}</p>
          {item.organisation ? <p>Organisation: {item.organisation}</p> : null}
          <p className="mt-2 whitespace-pre-wrap">{item.message}</p>
          <button type="button" className="mt-2 text-stone" onClick={() => api.deleteEnquiry(item.id)}>Remove</button>
        </article>
      ))}
    </div>
  )
}

function Editor({ draft, setDraft, markets, onSave, onClose }) {
  const set = (key, value) => setDraft({ ...draft, [key]: value })
  const kind = draft._kind
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-navy/50 p-4">
      <form
        className="mx-auto mt-6 grid max-w-2xl gap-4 bg-paper p-6"
        onSubmit={(event) => {
          event.preventDefault()
          onSave()
        }}
      >
        <div className="flex items-center justify-between">
          <h2 className="font-display text-4xl">Edit</h2>
          <button type="button" onClick={onClose}>Close</button>
        </div>
        {kind === "team" || kind === "business" ? (
          <label className="text-sm">Name
            <input className={`${inputClass} mt-1`} value={draft.name || ""} onChange={(event) => set("name", event.target.value)} />
          </label>
        ) : null}
        {kind === "business" ? (
          <>
            <label className="text-sm">Website
              <input className={`${inputClass} mt-1`} value={draft.url || ""} onChange={(event) => set("url", event.target.value)} />
            </label>
            <ImageField value={draft.logo} onChange={(logo) => set("logo", logo)} />
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={!!draft.logoDark} onChange={(event) => set("logoDark", event.target.checked)} />
              Dark logo plate
            </label>
          </>
        ) : null}
        {kind === "market" ? (
          <>
            <label className="text-sm">Region
              <select className={`${inputClass} mt-1`} value={draft.region} onChange={(event) => set("region", event.target.value)}>
                <option value="australia">Australia</option>
                <option value="international">International</option>
              </select>
            </label>
            <Tri label="Name" value={draft.name} onChange={(name) => set("name", name)} rows={2} />
            <Tri label="City" value={draft.city} onChange={(city) => set("city", city)} rows={2} />
            <Tri label="Role" value={draft.role} onChange={(role) => set("role", role)} rows={2} />
            <Tri label="Summary" value={draft.summary} onChange={(summary) => set("summary", summary)} />
            <ImageField value={draft.image} onChange={(image) => set("image", image)} />
          </>
        ) : null}
        {kind === "opportunity" || kind === "project" || kind === "capability" || kind === "partnership" || kind === "team" ? (
          <>
            {kind !== "team" ? <Tri label="Title" value={draft.title} onChange={(title) => set("title", title)} rows={2} /> : (
              <Tri label="Role" value={draft.role} onChange={(role) => set("role", role)} rows={2} />
            )}
            {kind === "team" ? <Tri label="Bio" value={draft.bio} onChange={(bio) => set("bio", bio)} /> : null}
            {kind === "business" ? null : null}
          </>
        ) : null}
        {kind === "business" ? (
          <>
            <Tri label="Summary" value={draft.summary} onChange={(summary) => set("summary", summary)} />
            <Tri label="Focus" value={draft.focus} onChange={(focus) => set("focus", focus)} />
          </>
        ) : null}
        {kind === "opportunity" || kind === "capability" || kind === "partnership" ? (
          <Tri label={kind === "opportunity" ? "Summary" : "Body"} value={kind === "opportunity" ? draft.summary : draft.body} onChange={(value) => set(kind === "opportunity" ? "summary" : "body", value)} />
        ) : null}
        {kind === "opportunity" ? <Tri label="Full note" value={draft.body} onChange={(body) => set("body", body)} rows={6} /> : null}
        {kind === "project" ? <Tri label="Summary" value={draft.summary} onChange={(summary) => set("summary", summary)} /> : null}
        {kind === "opportunity" ? (
          <>
            <label className="text-sm">Market
              <select className={`${inputClass} mt-1`} value={draft.marketId} onChange={(event) => set("marketId", event.target.value)}>
                {markets.map((market) => <option key={market.id} value={market.id}>{tx(market.name, "en")}</option>)}
              </select>
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={!!draft.featured} onChange={(event) => set("featured", event.target.checked)} />
              Featured on the home page
            </label>
          </>
        ) : null}
        {kind === "opportunity" || kind === "project" ? (
          <>
            <label className="text-sm">Status
              <select className={`${inputClass} mt-1`} value={draft.status} onChange={(event) => set("status", event.target.value)}>
                <option value="open">Open for discussion</option>
                <option value="introduction">By introduction</option>
                <option value="upcoming">Upcoming</option>
                <option value="completed">Delivered</option>
              </select>
            </label>
            <label className="text-sm">Sector
              <select className={`${inputClass} mt-1`} value={draft.sector} onChange={(event) => set("sector", event.target.value)}>
                {["residential", "commercial", "land", "hospitality", "business", "mixed", "community"].map((sector) => (
                  <option key={sector} value={sector}>{sector}</option>
                ))}
              </select>
            </label>
            {kind === "project" ? (
              <>
                <label className="text-sm">Year label
                  <input className={`${inputClass} mt-1`} value={draft.year || ""} onChange={(event) => set("year", event.target.value)} />
                </label>
                <label className="text-sm">Region
                  <select className={`${inputClass} mt-1`} value={draft.region} onChange={(event) => set("region", event.target.value)}>
                    <option value="australia">Australia</option>
                    <option value="international">International</option>
                  </select>
                </label>
              </>
            ) : null}
            <ImageField value={draft.image} onChange={(image) => set("image", image)} />
          </>
        ) : null}
        <button className="bg-gold px-4 py-3 text-sm font-medium text-navy" type="submit">Save</button>
      </form>
    </div>
  )
}
