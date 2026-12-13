export function tx(value, lang) {
  if (value == null) return ""
  if (typeof value === "string") return value
  return value[lang] || value.en || ""
}

export function safeSrc(src) {
  if (!src || typeof src !== "string") return ""
  if (src.startsWith("data:image/")) return src
  if (src.startsWith("/") || src.startsWith("https://") || src.startsWith("http://")) return src
  return ""
}

export function uid(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`
}

export function emptyTri(text = "") {
  return { en: text, ar: text, id: text }
}
