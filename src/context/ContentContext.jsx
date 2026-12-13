import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react"
import { seed } from "../data/site"

const CONTENT_KEY = "jaguar-development-content-v4"
const ENQUIRY_KEY = "jaguar-development-enquiries-v1"
const PASS_KEY = "jaguar-development-admin-pass"
const SESSION_KEY = "jaguar-development-admin-session"
export const DEFAULT_PASSWORD = "jaguar-perth"

const ContentContext = createContext(null)

function loadContent() {
  try {
    const raw = localStorage.getItem(CONTENT_KEY)
    if (!raw) return structuredClone(seed)
    const saved = JSON.parse(raw)
    return {
      ...structuredClone(seed),
      ...saved,
      contact: { ...seed.contact, ...saved.contact },
      promotion: { ...seed.promotion, ...saved.promotion },
      copy: { ...seed.copy, ...saved.copy },
      markets: saved.markets ?? seed.markets,
      opportunities: saved.opportunities ?? seed.opportunities,
      portfolio: saved.portfolio ?? seed.portfolio,
      capabilities: saved.capabilities ?? seed.capabilities,
      partnerships: saved.partnerships ?? seed.partnerships,
      businesses: saved.businesses ?? seed.businesses,
      team: saved.team ?? seed.team,
    }
  } catch {
    return structuredClone(seed)
  }
}

function loadEnquiries() {
  try {
    return JSON.parse(localStorage.getItem(ENQUIRY_KEY) || "[]")
  } catch {
    return []
  }
}

async function digest(text) {
  const data = new TextEncoder().encode(text)
  const buf = await crypto.subtle.digest("SHA-256", data)
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("")
}

export function ContentProvider({ children }) {
  const [content, setContent] = useState(loadContent)
  const [enquiries, setEnquiries] = useState(loadEnquiries)
  const [authed, setAuthed] = useState(() => sessionStorage.getItem(SESSION_KEY) === "ok")

  const skipContent = useRef(true)
  const skipEnquiries = useRef(true)

  useEffect(() => {
    if (skipContent.current) {
      skipContent.current = false
      return
    }
    localStorage.setItem(CONTENT_KEY, JSON.stringify(content))
  }, [content])

  useEffect(() => {
    if (skipEnquiries.current) {
      skipEnquiries.current = false
      return
    }
    localStorage.setItem(ENQUIRY_KEY, JSON.stringify(enquiries))
  }, [enquiries])

  const api = useMemo(() => {
    const upsert = (key, item) => {
      setContent((prev) => {
        const list = prev[key]
        const exists = list.some((row) => row.id === item.id)
        return {
          ...prev,
          [key]: exists ? list.map((row) => (row.id === item.id ? item : row)) : [item, ...list],
        }
      })
    }
    const remove = (key, id) => {
      setContent((prev) => ({ ...prev, [key]: prev[key].filter((row) => row.id !== id) }))
    }
    return {
      content,
      enquiries,
      authed,
      updateContact: (contact) => setContent((prev) => ({ ...prev, contact: { ...prev.contact, ...contact } })),
      updateCopy: (copy) => setContent((prev) => ({ ...prev, copy: { ...prev.copy, ...copy } })),
      updatePromotion: (promotion) =>
        setContent((prev) => ({ ...prev, promotion: { ...prev.promotion, ...promotion } })),
      saveOpportunity: (item) => upsert("opportunities", item),
      deleteOpportunity: (id) => remove("opportunities", id),
      saveProject: (item) => upsert("portfolio", item),
      deleteProject: (id) => remove("portfolio", id),
      saveMarket: (item) => upsert("markets", item),
      deleteMarket: (id) => remove("markets", id),
      saveCapability: (item) => upsert("capabilities", item),
      deleteCapability: (id) => remove("capabilities", id),
      savePartnership: (item) => upsert("partnerships", item),
      deletePartnership: (id) => remove("partnerships", id),
      saveBusiness: (item) => upsert("businesses", item),
      deleteBusiness: (id) => remove("businesses", id),
      saveTeamMember: (item) => upsert("team", item),
      deleteTeamMember: (id) => remove("team", id),
      resetContent: () => setContent(structuredClone(seed)),
      addEnquiry: (entry) =>
        setEnquiries((prev) => [{ ...entry, id: `enq-${Date.now()}`, createdAt: new Date().toISOString() }, ...prev]),
      deleteEnquiry: (id) => setEnquiries((prev) => prev.filter((row) => row.id !== id)),
      clearEnquiries: () => setEnquiries([]),
      login: async (password) => {
        const stored = localStorage.getItem(PASS_KEY)
        const hash = await digest(password)
        const ok = stored ? hash === stored : password === DEFAULT_PASSWORD
        if (ok) {
          sessionStorage.setItem(SESSION_KEY, "ok")
          setAuthed(true)
        }
        return ok
      },
      logout: () => {
        sessionStorage.removeItem(SESSION_KEY)
        setAuthed(false)
      },
      changePassword: async (next) => {
        localStorage.setItem(PASS_KEY, await digest(next))
      },
    }
  }, [content, enquiries, authed])

  return <ContentContext.Provider value={api}>{children}</ContentContext.Provider>
}

export function useContent() {
  const ctx = useContext(ContentContext)
  if (!ctx) throw new Error("useContent outside provider")
  return ctx
}
