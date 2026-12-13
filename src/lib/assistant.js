import { tx } from "./text"

function includesAny(q, words) {
  return words.some((word) => q.includes(word))
}

export function answerQuestion(question, lang, content) {
  const q = question.toLowerCase()
  const c = content.contact
  const phoneLine = {
    en: `Call ${c.phone} or ${c.mobile}. Email ${c.email}. The office is at ${c.address}, ${c.hours}.`,
    ar: `اتصل على ${c.phone} أو ${c.mobile}. البريد ${c.email}. المكتب في ${c.address}، ${c.hours}.`,
    id: `Telepon ${c.phone} atau ${c.mobile}. Email ${c.email}. Kantor di ${c.address}, ${c.hours}.`,
  }[lang]

  if (includesAny(q, ["hello", "hi ", "hey", "salam", "salaam", "مرحبا", "السلام", "أهلا", "halo", "hai", "selamat"])) {
    return { text: null, greeting: true }
  }

  if (includesAny(q, ["whatsapp", "واتساب", "واتس", "wa "])) {
    return {
      text: {
        en: `WhatsApp the Perth office on ${c.mobile}. The button on this page opens a prepared message.`,
        ar: `راسل مكتب بيرث على واتساب ${c.mobile}. الزر في الصفحة يفتح رسالة جاهزة.`,
        id: `WhatsApp kantor Perth di ${c.mobile}. Tombol di halaman ini membuka pesan yang sudah disiapkan.`,
      }[lang],
      href: "/contact",
    }
  }

  if (includesAny(q, ["book", "appointment", "meeting", "موعد", "حجز", "janji", "temu"])) {
    return {
      text: {
        en: "Appointment requests are made on the booking page. Choose a weekday and a time in AWST. The office confirms by phone or email.",
        ar: "تُطلب المواعيد من صفحة الحجز. اختر يوم عمل ووقتًا بتوقيت أستراليا الغربية. يؤكد المكتب بالهاتف أو البريد.",
        id: "Permintaan janji dibuat di halaman pemesanan. Pilih hari kerja dan waktu dalam AWST. Kantor mengonfirmasi lewat telepon atau email.",
      }[lang],
      href: "/book",
    }
  }

  if (includesAny(q, ["register", "invest", "investor", "تسجيل", "مستثمر", "daftar", "investasi"])) {
    return {
      text: {
        en: "Use Investor registration and say whether you are looking at Western Australia or an international brief. Registration is a request for a conversation. It is not an allocation or a financial offer. The Perth office replies directly.",
        ar: "استخدم تسجيل المستثمرين وحدد إن كنت تنظر إلى أستراليا الغربية أو مذكرة دولية. التسجيل طلب لحوار. ليس تخصيصًا ولا عرضًا ماليًا. يرد مكتب بيرث مباشرة.",
        id: "Gunakan pendaftaran investor dan sebutkan apakah Anda melihat Australia Barat atau ringkasan internasional. Pendaftaran adalah permintaan percakapan. Bukan alokasi atau penawaran keuangan. Kantor Perth membalas langsung.",
      }[lang],
      href: "/investors",
    }
  }

  if (includesAny(q, ["john", "walizada", "director", "مدير", "جون", "direktur"])) {
    return {
      text: tx(content.copy.directorBio, lang),
      href: "/leadership",
    }
  }

  if (includesAny(q, ["dubai", "uae", "emirates", "إمارات", "دبي", "saudi", "riyadh", "سعود", "رياض", "indonesia", "jakarta", "إندونيس", "جاكرتا"])) {
    return {
      text: tx(content.copy.internationalIntro, lang),
      href: "/opportunities/international",
    }
  }

  if (includesAny(q, ["perth", "australia", "western", "أسترال", "بيرث", "clarkson"])) {
    return {
      text: tx(content.copy.australiaIntro, lang),
      href: "/opportunities/australia",
    }
  }

  if (includesAny(q, ["build", "construct", "capabilit", "بناء", "تنفيذ", "konstruksi", "bangun", "project"])) {
    return {
      text: tx(content.copy.capabilitiesIntro, lang),
      href: "/capabilities",
    }
  }

  if (includesAny(q, ["partner", "شراك", "mitra", "kemitraan"])) {
    return {
      text: tx(content.copy.partnershipsIntro, lang),
      href: "/partnerships",
    }
  }

  if (includesAny(q, ["portfolio", "project", "أعمال", "portofolio", "proyek"])) {
    return {
      text: tx(content.copy.portfolioIntro, lang),
      href: "/portfolio",
    }
  }

  if (includesAny(q, ["homes", "services", "group", "مجموعة", "grup", "bisnis"])) {
    return {
      text: tx(content.copy.businessesIntro, lang),
      href: "/businesses",
    }
  }

  if (includesAny(q, ["contact", "phone", "email", "office", "address", "اتصال", "مكتب", "kantor", "telepon", "alamat"])) {
    return { text: phoneLine, href: "/contact" }
  }

  if (includesAny(q, ["language", "arabic", "عربي", "bahasa", "indonesia", "english"])) {
    return {
      text: {
        en: "The public site is available in English, Arabic and Bahasa Indonesia. Use the language control in the header. The Perth team edits all three.",
        ar: "الموقع العام متاح بالإنجليزية والعربية والإندونيسية. استخدم اختيار اللغة في الرأس. يحرر فريق بيرث اللغات الثلاث.",
        id: "Situs publik tersedia dalam bahasa Inggris, Arab, dan Indonesia. Gunakan pilihan bahasa di kepala halaman. Tim Perth menyunting ketiganya.",
      }[lang],
    }
  }

  if (includesAny(q, ["two", "both", "direction", "beyond", "border", "اتجاه", "حدود", "dua arah", "platform", "منصة"])) {
    return {
      text: tx(content.copy.heroIntro, lang),
      href: "/about",
    }
  }

  if (includesAny(q, ["price", "cost", "roi", "return", "عائد", "سعر", "harga", "imbal"])) {
    return {
      text: {
        en: "Jaguar Development does not publish returns or a public price list. Each brief is confirmed with the Perth office before any commitment, and you should take your own financial advice.",
        ar: "لا تنشر جاكوار ديفلوبمنت عوائد ولا قائمة أسعار عامة. تُؤكد كل مذكرة مع مكتب بيرث قبل أي التزام، وينبغي أن تأخذ مشورتك المالية.",
        id: "Jaguar Development tidak menerbitkan imbal hasil atau daftar harga publik. Setiap ringkasan dikonfirmasi dengan kantor Perth sebelum ada komitmen, dan Anda sebaiknya meminta nasihat keuangan sendiri.",
      }[lang],
      href: "/investors",
    }
  }

  const hit = content.opportunities.find((item) => {
    const title = tx(item.title, "en").toLowerCase() + " " + tx(item.title, lang).toLowerCase()
    return q.split(/\s+/).filter((w) => w.length > 4).some((w) => title.includes(w))
  })
  if (hit) {
    return { text: tx(hit.summary, lang), href: `/opportunity/${hit.id}` }
  }

  return { text: null, fallback: true }
}
