export const SITE_URL = "https://www.jaguardevelopment.com.au"

const photo = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1800&q=80`

export const photos = {
  dubai: photo("photo-1512453979798-5ea266f8880c"),
  marina: photo("photo-1518684079-3c830dcef090"),
  house: photo("photo-1613490493576-7fde63acd811"),
  homes: photo("photo-1600585154340-be6161a56a0c"),
  interior: photo("photo-1600210492486-724fe5c67fb0"),
  tower: photo("photo-1486406146926-c627a92ad1ab"),
  build: photo("photo-1503387762-592deb58ef4e"),
  site: photo("photo-1541888946425-d81bb19240f5"),
  kingdom: photo("photo-1586724237569-f3d0c1dee8c6"),
  jakarta: photo("photo-1555899434-94d1368aa7af"),
  tropical: photo("photo-1537996194471-e657df975ab4"),
  meeting: photo("photo-1600880292203-757bb62b4baf"),
  apartment: photo("photo-1545324418-cc1a3fa10c00"),
  street: photo("photo-1449844908441-8829872d2607"),
}

const tri = (en, ar, id) => ({ en, ar, id })

export const seed = {
  contact: {
    phone: "08 6201 2992",
    phoneHref: "+61862012992",
    mobile: "0433 202 198",
    mobileHref: "+61433202198",
    whatsapp: "61433202198",
    email: "admin@jaguarservices.com.au",
    directorEmail: "john@jaguarservices.com.au",
    homesEmail: "contact@jaguarhomes.com.au",
    address: "Unit 3, 37 Boranup Avenue, Clarkson WA 6030",
    locality: "Perth, Western Australia",
    hours: "Monday – Friday, 9:00am – 5:00pm AWST",
    map: "https://maps.google.com/?q=3/37+Boranup+Avenue,+Clarkson+WA+6030",
  },
  promotion: {
    active: true,
    href: "/investors",
    text: tri(
      "Private introductions are open for Western Australia, the UAE, Saudi Arabia and Indonesia.",
      "التعارف الخاص مفتوح لأستراليا الغربية والإمارات والسعودية وإندونيسيا.",
      "Perkenalan pribadi dibuka untuk Australia Barat, UEA, Arab Saudi, dan Indonesia.",
    ),
  },
  copy: {
    heroTitle: tri(
      "Building Connections Beyond Borders",
      "نبني روابط تتجاوز الحدود",
      "Membangun Hubungan Melampaui Batas",
    ),
    heroIntro: tri(
      "Jaguar Development brings people, property and business together across Australia and selected overseas markets.",
      "تجمع جاكوار ديفلوبمنت الناس والعقار والأعمال عبر أستراليا وأسواق خارجية مختارة.",
      "Jaguar Development mempertemukan orang, properti, dan bisnis di Australia dan pasar luar negeri terpilih.",
    ),
    aboutLead: tri(
      "A Perth operating base, with an international brief.",
      "قاعدة عمل في بيرث، ومهمة دولية.",
      "Basis operasi di Perth, dengan mandat internasional.",
    ),
    aboutBody: tri(
      "Jaguar Construction, Jaguar Homes and Jaguar Services are the Australian companies in the Group. Their work covers construction, custom homes, project management and day-to-day business operations.",
      "جاكوار كونستراكشن وجاكوار هومز وجاكوار سيرفيسز هي الشركات الأسترالية في المجموعة. يغطي عملها البناء والمنازل المخصصة وإدارة المشاريع وإدارة الأعمال اليومية.",
      "Jaguar Construction, Jaguar Homes, dan Jaguar Services adalah perusahaan Australia di dalam grup. Pekerjaannya meliputi konstruksi, rumah khusus, manajemen proyek, dan pengelolaan bisnis sehari-hari.",
    ),
    aboutBody2: tri(
      "Jaguar Development carries that record into a two-way platform. One direction brings international investors, developers and operating businesses toward Western Australia. The other introduces Australian clients to selected opportunities in the United Arab Emirates, Saudi Arabia, Indonesia and markets added later. New countries are published from the administration desk. The site does not need to be redesigned to grow.",
      "تنقل جاكوار ديفلوبمنت هذا السجل إلى منصة ذات اتجاهين. اتجاه يجلب المستثمرين والمطورين والشركات الدولية إلى أستراليا الغربية. والاتجاه الآخر يعرّف العملاء الأستراليين على فرص مختارة في الإمارات والسعودية وإندونيسيا والأسواق التي تُضاف لاحقًا. تُنشر الدول الجديدة من مكتب الإدارة دون إعادة تصميم الموقع.",
      "Jaguar Development membawa rekam jejak itu ke platform dua arah. Satu arah membawa investor, pengembang, dan bisnis internasional ke Australia Barat. Arah lain memperkenalkan klien Australia pada peluang terpilih di UEA, Arab Saudi, Indonesia, dan pasar yang ditambahkan kemudian. Negara baru diterbitkan dari meja administrasi. Situs tidak perlu dirancang ulang untuk berkembang.",
    ),
    directorQuote: tri(
      "Western Australia is home, and the businesses we have built here are what we take into every conversation abroad.",
      "أستراليا الغربية هي موطننا، والأعمال التي بنيناها هنا هي ما نحمله إلى كل حوار في الخارج.",
      "Australia Barat adalah rumah kami, dan bisnis yang kami bangun di sini kami bawa ke setiap percakapan di luar negeri.",
    ),
    directorBio: tri(
      "A registered builder, leading the Perth businesses across custom homes, residential and commercial construction, project management, insurance repair, occupied buildings and facility services.",
      "بنّاء مسجّل يقود شركات بيرث عبر المنازل المخصصة والبناء السكني والتجاري وإدارة المشاريع وإصلاحات التأمين والمباني المشغولة وخدمات المرافق.",
      "Builder terdaftar yang memimpin bisnis Perth: rumah khusus, konstruksi residensial dan komersial, manajemen proyek, perbaikan asuransi, bangunan yang sedang dipakai, dan layanan fasilitas.",
    ),
    directorBio2: tri(
      "Published work covers homes, retail and commercial fit-out, community and education buildings, industrial space and specialist trades.",
      "يشمل العمل المنشور المنازل وتجهيز المحال والمباني التجارية ومباني المجتمع والتعليم والمساحات الصناعية والأعمال التخصصية.",
      "Pekerjaan yang dipublikasikan meliputi rumah, fit-out ritel dan komersial, bangunan komunitas dan pendidikan, ruang industri, dan pekerjaan spesialis.",
    ),
    australiaIntro: tri(
      "Western Australia is the home market. Listings below are live briefs held by the Perth office. Availability, commercial terms and suitability are confirmed in conversation — nothing on this page is an offer of a financial product.",
      "أستراليا الغربية هي السوق المحلي. البيانات أدناه مذكرات حية لدى مكتب بيرث. يُؤكد التوفر والشروط التجارية والملاءمة في الحوار — ولا شيء في هذه الصفحة عرض لمنتج مالي.",
      "Australia Barat adalah pasar utama. Paparan di bawah ini adalah ringkasan aktif di kantor Perth. Ketersediaan, ketentuan komersial, dan kesesuaian dikonfirmasi dalam percakapan — tidak ada di halaman ini yang merupakan penawaran produk keuangan.",
    ),
    internationalIntro: tri(
      "These briefs introduce Australian and regional clients to selected property and business opportunities in the UAE, Saudi Arabia, Indonesia and further markets. Each introduction is handled from Perth and confirmed before any commitment.",
      "تعرّف هذه المذكرات العملاء من أستراليا والمنطقة على فرص عقارية وتجارية مختارة في الإمارات والسعودية وإندونيسيا وأسواق أخرى. يُدار كل تعارف من بيرث ويُؤكد قبل أي التزام.",
      "Ringkasan ini memperkenalkan klien Australia dan kawasan pada peluang properti dan bisnis terpilih di UEA, Arab Saudi, Indonesia, dan pasar lain. Setiap perkenalan ditangani dari Perth dan dikonfirmasi sebelum ada komitmen.",
    ),
    capabilitiesIntro: tri(
      "International introductions are handled by people who already build and run projects in Australia.",
      "يتولى التعارف الدولي أشخاص يبنون ويديرون المشاريع في أستراليا فعلًا.",
      "Perkenalan internasional ditangani orang-orang yang sudah membangun dan menjalankan proyek di Australia.",
    ),
    partnershipsIntro: tri(
      "We work with capital partners, landowners, developers, operating businesses and professional advisers. A partnership begins with a private briefing, not a public campaign.",
      "نعمل مع شركاء رأس المال وملاك الأراضي والمطورين والشركات العاملة والمستشارين المهنيين. تبدأ الشراكة بإحاطة خاصة لا بحملة عامة.",
      "Kami bekerja dengan mitra modal, pemilik lahan, pengembang, bisnis yang beroperasi, dan penasihat profesional. Kemitraan dimulai dengan pemaparan pribadi, bukan kampanye publik.",
    ),
    portfolioIntro: tri(
      "This portfolio is for work delivered by the Australian businesses. Photographs of a specific project are labelled as delivered. Illustrative images are not presented as completed Jaguar projects.",
      "يسجّل ملف الأعمال نوع العمل الذي نفذته المجموعة في أستراليا والمكاتب الدولية التي تُفتح الآن. يحدّث الفريق صور المشاريع. الصور المعروضة حتى ذلك الحين إرشادية.",
      "Portofolio mencatat jenis pekerjaan yang telah dikerjakan grup di Australia, dan meja internasional yang sedang dibuka. Foto proyek diperbarui oleh tim. Gambar yang tampil sebelumnya bersifat indikatif.",
    ),
    businessesIntro: tri(
      "Jaguar Homes focuses on new and custom homes. Jaguar Construction covers residential, commercial and specialist delivery. Jaguar Services covers facility and business support. Wider associated experience, including painting, security and tyre supply, supports credibility and is not offered here as a public marketplace.",
      "جاكوار ديفلوبمنت هي الواجهة الدولية لمجموعة أسترالية قائمة. تحتفظ الشركات أدناه بأسمائها ومواقعها وعملها مع العملاء.",
      "Jaguar Development adalah wajah internasional dari grup Australia yang sudah berjalan. Bisnis di bawah ini mempertahankan nama, situs, dan pekerjaan klien mereka sendiri.",
    ),
    investorsIntro: tri(
      "Register if you are an investor, a developer, a landowner or a business exploring Western Australia or a selected international opportunity. The Perth office reviews every registration and replies directly.",
      "سجّل إذا كنت مستثمرًا أو مطورًا أو مالك أرض أو شركة تستكشف أستراليا الغربية أو فرصة دولية مختارة. يراجع مكتب بيرث كل تسجيل ويرد مباشرة.",
      "Daftar jika Anda investor, pengembang, pemilik lahan, atau bisnis yang menjajaki Australia Barat atau peluang internasional terpilih. Kantor Perth meninjau setiap pendaftaran dan membalas langsung.",
    ),
    contactIntro: tri(
      "Write, call or message the Perth office. For a set time, use appointment booking. For a quick conversation, WhatsApp is monitored on the mobile number.",
      "اكتب أو اتصل أو راسل مكتب بيرث. لموعد محدد استخدم حجز المواعيد. لمحادثة سريعة، واتساب متاح على رقم الجوّال.",
      "Tulis, telepon, atau kirim pesan ke kantor Perth. Untuk waktu yang dijadwalkan, gunakan pemesanan janji. Untuk percakapan cepat, WhatsApp dipantau di nomor ponsel.",
    ),
  },
  markets: [
    {
      id: "wa",
      region: "australia",
      name: tri("Western Australia", "أستراليا الغربية", "Australia Barat"),
      city: tri("Perth", "بيرث", "Perth"),
      stage: "established",
      role: tri("Our home and foundation", "موطننا وأساسنا", "Rumah dan fondasi kami"),
      summary: tri(
        "New housing, land development, commercial construction, business partnerships and a base for overseas investors looking at Australia.",
        "إسكان جديد وتطوير أراضٍ وبناء تجاري وشراكات أعمال وقاعدة للمستثمرين من الخارج المهتمين بأستراليا.",
        "Hunian baru, pengembangan lahan, konstruksi komersial, kemitraan bisnis, dan basis bagi investor luar negeri yang melihat Australia.",
      ),
      image: photos.homes,
    },
    {
      id: "uae",
      region: "international",
      name: tri("United Arab Emirates", "الإمارات العربية المتحدة", "Uni Emirat Arab"),
      city: tri("Dubai", "دبي", "Dubai"),
      stage: "current",
      role: tri("Property and business connections", "صلات عقارية وتجارية", "Koneksi properti dan bisnis"),
      summary: tri(
        "Selected property opportunities, developer partnerships and a route for UAE investors looking at Australia. Current introductions are confirmed before they are published.",
        "فرص عقارية مختارة وشراكات مع المطورين ومسار لمستثمري الإمارات المهتمين بأستراليا. يُؤكد التعارف الحالي قبل نشره.",
        "Peluang properti terpilih, kemitraan pengembang, dan jalur bagi investor UEA yang melihat Australia. Perkenalan yang berjalan dikonfirmasi sebelum diterbitkan.",
      ),
      image: photos.dubai,
    },
    {
      id: "ksa",
      region: "international",
      name: tri("Saudi Arabia", "المملكة العربية السعودية", "Arab Saudi"),
      city: tri("Riyadh", "الرياض", "Riyadh"),
      stage: "developing",
      role: tri("Developing strategic connections", "تطوير صلات استراتيجية", "Mengembangkan koneksi strategis"),
      summary: tri(
        "A market under development: construction and development partnerships, business connections, and a path for Saudi investors looking at Western Australia. These are emerging relationships, not a finished catalogue.",
        "سوق قيد التطوير: شراكات بناء وتنمية وصلات أعمال ومسار للمستثمرين السعوديين المهتمين بأستراليا الغربية. هذه علاقات ناشئة وليست فهرسًا مكتملًا.",
        "Pasar yang sedang dikembangkan: kemitraan konstruksi dan pengembangan, koneksi bisnis, serta jalur bagi investor Saudi yang melihat Australia Barat. Ini hubungan yang sedang tumbuh, bukan katalog yang sudah selesai.",
      ),
      image: photos.kingdom,
    },
    {
      id: "idn",
      region: "international",
      name: tri("Indonesia", "إندونيسيا", "Indonesia"),
      city: tri("Jakarta", "جاكرتا", "Jakarta"),
      stage: "developing",
      role: tri("Developing regional opportunities", "تطوير فرص إقليمية", "Mengembangkan peluang kawasan"),
      summary: tri(
        "A market under development: property, construction partnerships, and a path for Indonesian investors looking at Australia. The conversation can be held in Bahasa Indonesia.",
        "سوق قيد التطوير: العقار وشراكات البناء ومسار للمستثمرين الإندونيسيين المهتمين بأستراليا. يمكن أن يجري الحوار بالإندونيسية.",
        "Pasar yang sedang dikembangkan: properti, kemitraan konstruksi, dan jalur bagi investor Indonesia yang melihat Australia. Percakapan dapat berlangsung dalam Bahasa Indonesia.",
      ),
      image: photos.jakarta,
    },
  ],
  opportunities: [
    {
      id: "wa-residential",
      marketId: "wa",
      status: "open",
      sector: "residential",
      featured: true,
      image: photos.house,
      title: tri(
        "Northern Perth residential",
        "سكن شمال بيرث",
        "Residensial Perth utara",
      ),
      summary: tri(
        "Custom homes, small residential projects and house-and-land conversations in Perth’s northern corridor, delivered with Jaguar Homes and Jaguar Construction.",
        "منازل مخصصة ومشاريع سكنية صغيرة وحوارات الأرض والبناء في الممر الشمالي لبيرث، بالتنفيذ مع جاكوار هومز وجاكوار كونستراكشن.",
        "Rumah khusus, proyek residensial kecil, dan pembicaraan rumah-dan-lahan di koridor utara Perth, dikerjakan bersama Jaguar Homes dan Jaguar Construction.",
      ),
      body: tri(
        "The Perth office is speaking with landowners, local buyers and international families who want a residential position in Western Australia. The Group can design and build, or introduce a site and leave delivery to be agreed. Terms are discussed privately. Register to receive the current brief.",
        "يتحدث مكتب بيرث مع ملاك الأراضي والمشترين المحليين والعائلات الدولية التي تريد موقعًا سكنيًا في أستراليا الغربية. تستطيع المجموعة التصميم والبناء، أو التعريف بموقع ويُتفق على التنفيذ لاحقًا. تُناقش الشروط بشكل خاص. سجّل لتصلك المذكرة الحالية.",
        "Kantor Perth sedang berdialog dengan pemilik lahan, pembeli lokal, dan keluarga internasional yang menginginkan posisi residensial di Australia Barat. Grup dapat merancang dan membangun, atau memperkenalkan lahan dan menyepakati pengerjaan kemudian. Ketentuan dibahas secara pribadi. Daftar untuk menerima ringkasan terkini.",
      ),
    },
    {
      id: "wa-commercial",
      marketId: "wa",
      status: "introduction",
      sector: "commercial",
      featured: true,
      image: photos.tower,
      title: tri(
        "Commercial and community facilities",
        "مرافق تجارية ومجتمعية",
        "Fasilitas komersial dan komunitas",
      ),
      summary: tri(
        "Office, retail, industrial and community projects where a Western Australian builder with in-house coordination is required.",
        "مشاريع مكاتب وتجزئة وصناعة ومجتمع حيث يُطلب بنّاء من أستراليا الغربية مع تنسيق داخلي.",
        "Proyek kantor, ritel, industri, dan komunitas yang membutuhkan builder Australia Barat dengan koordinasi internal.",
      ),
      body: tri(
        "Jaguar Construction’s published work includes shop and office fit-out, new commercial builds, warehousing, education and community buildings, and medical facilities. Jaguar Development introduces partners who want that capability attached to a new asset in Western Australia.",
        "يشمل العمل المنشور لجاكوار كونستراكشن تجهيز المحال والمكاتب والمباني التجارية الجديدة والمستودعات ومباني التعليم والمجتمع والمرافق الطبية. تعرّف جاكوار ديفلوبمنت شركاء يريدون هذه القدرة مرتبطة بأصل جديد في أستراليا الغربية.",
        "Pekerjaan yang dipublikasikan Jaguar Construction meliputi fit-out toko dan kantor, bangunan komersial baru, pergudangan, bangunan pendidikan dan komunitas, serta fasilitas medis. Jaguar Development memperkenalkan mitra yang ingin kemampuan itu melekat pada aset baru di Australia Barat.",
      ),
    },
    {
      id: "wa-land",
      marketId: "wa",
      status: "upcoming",
      sector: "land",
      featured: false,
      image: photos.street,
      title: tri(
        "Land and joint-venture briefs",
        "مذكرات الأراضي والشراكة",
        "Ringkasan lahan dan usaha patungan",
      ),
      summary: tri(
        "A standing invitation for Western Australian landowners and for capital partners who want to study a site with the Group.",
        "دعوة قائمة لملاك الأراضي في أستراليا الغربية ولشركاء رأس المال الذين يريدون دراسة موقع مع المجموعة.",
        "Undangan terbuka bagi pemilik lahan di Australia Barat dan mitra modal yang ingin mengkaji lahan bersama grup.",
      ),
      body: tri(
        "There is no public land schedule on this page. If you hold a site, or you are prepared to fund a study, the Perth office will arrange a briefing and confirm whether the Group is the right partner.",
        "لا توجد جدول أراضٍ عام في هذه الصفحة. إذا كنت تملك موقعًا، أو كنت مستعدًا لتمويل دراسة، يرتب مكتب بيرث إحاطة ويؤكد ما إذا كانت المجموعة الشريك المناسب.",
        "Tidak ada jadwal lahan publik di halaman ini. Jika Anda memegang lahan, atau siap mendanai kajian, kantor Perth akan mengatur pemaparan dan memastikan apakah grup adalah mitra yang tepat.",
      ),
    },
    {
      id: "uae-residential",
      marketId: "uae",
      status: "introduction",
      sector: "residential",
      featured: true,
      image: photos.marina,
      title: tri(
        "Dubai residential introductions",
        "تعارف سكني في دبي",
        "Perkenalan residensial Dubai",
      ),
      summary: tri(
        "Selected apartment and branded-residence conversations for Australian clients, introduced individually rather than advertised as a public price list.",
        "حوارات مختارة عن الشقق والمساكن ذات العلامات للعملاء الأستراليين، تُقدَّم بشكل فردي لا كقائمة أسعار عامة.",
        "Percakapan apartemen dan residensi bermerek terpilih bagi klien Australia, diperkenalkan satu per satu, bukan sebagai daftar harga publik.",
      ),
      body: tri(
        "Jaguar Development does not publish a live Dubai price list. Availability moves quickly and is confirmed with the selling party before a client is introduced. Register the brief you want — budget, use, and whether the home is for occupation or a longer hold — and the Perth office will say whether a current introduction fits.",
        "لا تنشر جاكوار ديفلوبمنت قائمة أسعار حية لدبي. التوفر يتحرك بسرعة ويُؤكد مع جهة البيع قبل تعريف العميل. سجّل المذكرة التي تريدها — الميزانية والاستخدام وما إذا كان المنزل للسكن أو للاحتفاظ — وسيوضح مكتب بيرث ما إذا كان هناك تعارف حالي مناسب.",
        "Jaguar Development tidak menerbitkan daftar harga Dubai yang hidup. Ketersediaan bergerak cepat dan dikonfirmasi dengan pihak penjual sebelum klien diperkenalkan. Daftarkan ringkasan yang Anda inginkan — anggaran, penggunaan, dan apakah rumah untuk dihuni atau disimpan lebih lama — dan kantor Perth akan menyampaikan apakah ada perkenalan yang sesuai.",
      ),
    },
    {
      id: "uae-commercial",
      marketId: "uae",
      status: "upcoming",
      sector: "hospitality",
      featured: false,
      image: photos.dubai,
      title: tri(
        "UAE commercial and hospitality",
        "تجاري وضيافة في الإمارات",
        "Komersial dan perhotelan UEA",
      ),
      summary: tri(
        "A desk for Australian operators and for UAE developers who want a counterpart with construction and management experience.",
        "مكتب للمشغّلين الأستراليين ولمطوري الإمارات الذين يريدون طرفًا لديه خبرة في البناء والإدارة.",
        "Meja bagi operator Australia dan pengembang UEA yang menginginkan mitra dengan pengalaman konstruksi dan manajemen.",
      ),
      body: tri(
        "Hospitality, retail and commercial conversations are taken by introduction. Tell the office the asset type and the role you want — capital, operating partner, or delivery — and a meeting will be proposed only where there is a fit.",
        "تُؤخذ حوارات الضيافة والتجزئة والأعمال التجارية عبر التعارف. أخبر المكتب بنوع الأصل والدور الذي تريده — رأس مال أو شريك تشغيل أو تنفيذ — ويُقترح اجتماع فقط حيث يوجد توافق.",
        "Percakapan perhotelan, ritel, dan komersial diterima melalui perkenalan. Sampaikan jenis aset dan peran yang Anda inginkan — modal, mitra operasi, atau pengerjaan — dan rapat diusulkan hanya jika ada kecocokan.",
      ),
    },
    {
      id: "ksa-partnership",
      marketId: "ksa",
      status: "open",
      sector: "business",
      featured: true,
      image: photos.kingdom,
      title: tri(
        "Saudi development partnerships",
        "شراكات تنمية في السعودية",
        "Kemitraan pengembangan Saudi",
      ),
      summary: tri(
        "Introductions for parties in the Kingdom and in Australia who are exploring development, construction collaboration or a business presence.",
        "تعارف للأطراف في المملكة وفي أستراليا الذين يستكشفون التنمية أو التعاون في البناء أو حضورًا تجاريًا.",
        "Perkenalan bagi pihak di Kerajaan dan di Australia yang menjajaki pengembangan, kolaborasi konstruksi, atau kehadiran bisnis.",
      ),
      body: tri(
        "This desk is for partnership conversations, not a catalogue of finished units. The Perth office will ask about your mandate, timing and whether you need an Australian operating partner, a Gulf introduction, or both.",
        "هذا المكتب لحوارات الشراكة لا لفهرس وحدات جاهزة. سيسأل مكتب بيرث عن تفويضك وتوقيتك وما إذا كنت تحتاج شريك تشغيل أستراليًا أو تعارفًا خليجيًا أو كليهما.",
        "Meja ini untuk percakapan kemitraan, bukan katalog unit jadi. Kantor Perth akan menanyakan mandat, waktu, dan apakah Anda membutuhkan mitra operasi Australia, perkenalan Teluk, atau keduanya.",
      ),
    },
    {
      id: "idn-connections",
      marketId: "idn",
      status: "introduction",
      sector: "mixed",
      featured: false,
      image: photos.tropical,
      title: tri(
        "Indonesia property and business",
        "عقار وأعمال في إندونيسيا",
        "Properti dan bisnis Indonesia",
      ),
      summary: tri(
        "Connections for Australian clients looking at Indonesia, and for Indonesian businesses looking at Western Australia.",
        "صلات للعملاء الأستراليين المهتمين بإندونيسيا، وللشركات الإندونيسية المهتمة بأستراليا الغربية.",
        "Koneksi bagi klien Australia yang melihat Indonesia, dan bagi bisnis Indonesia yang melihat Australia Barat.",
      ),
      body: tri(
        "Register in English or Bahasa Indonesia. Tell us the city, the use — home, income property, operating business — and whether you are buying, partnering or inviting Australian participation into your own project.",
        "سجّل بالإنجليزية أو الإندونيسية. أخبرنا بالمدينة والاستخدام — منزل أو عقار دخل أو عمل تشغيلي — وما إذا كنت تشتري أو تشارك أو تدعو مشاركة أسترالية في مشروعك.",
        "Daftar dalam bahasa Inggris atau Bahasa Indonesia. Sampaikan kota dan penggunaannya — rumah, properti pendapatan, atau bisnis operasi — dan apakah Anda membeli, bermitra, atau mengundang partisipasi Australia ke proyek Anda sendiri.",
      ),
    },
  ],
  portfolio: [
    {
      id: "homes-wa",
      region: "australia",
      status: "completed",
      sector: "residential",
      year: "1999 —",
      image: photos.homes,
      title: tri(
        "Residential builds, Western Australia",
        "أعمال سكنية، أستراليا الغربية",
        "Bangunan residensial, Australia Barat",
      ),
      summary: tri(
        "Custom homes, renovations, extensions and additions delivered through Jaguar Homes and Jaguar Construction, including kitchens, bathrooms and secondary dwellings.",
        "منازل مخصصة وتجديدات وتوسعات عبر جاكوار هومز وجاكوار كونستراكشن، بما في ذلك المطابخ والحمامات والمساكن الثانوية.",
        "Rumah khusus, renovasi, ekstensi, dan tambahan melalui Jaguar Homes dan Jaguar Construction, termasuk dapur, kamar mandi, dan hunian sekunder.",
      ),
    },
    {
      id: "commercial-wa",
      region: "australia",
      status: "completed",
      sector: "commercial",
      year: "1999 —",
      image: photos.build,
      title: tri(
        "Commercial fit-out and new builds",
        "تجهيز تجاري ومبانٍ جديدة",
        "Fit-out komersial dan bangunan baru",
      ),
      summary: tri(
        "Shop and office fit-out, retail, warehousing and commercial buildings across the Group’s Australian work, managed from briefing through completion.",
        "تجهيز المحال والمكاتب والتجزئة والمستودعات والمباني التجارية ضمن عمل المجموعة في أستراليا، من الإحاطة حتى التسليم.",
        "Fit-out toko dan kantor, ritel, pergudangan, dan bangunan komersial dalam pekerjaan grup di Australia, dikelola dari pemaparan hingga selesai.",
      ),
    },
    {
      id: "community-wa",
      region: "australia",
      status: "completed",
      sector: "community",
      year: "1999 —",
      image: photos.site,
      title: tri(
        "Community, education and specialist facilities",
        "مرافق المجتمع والتعليم والتخصص",
        "Fasilitas komunitas, pendidikan, dan spesialis",
      ),
      summary: tri(
        "Education, community, medical and government-style facilities, plus the specialist trades the construction business publishes — from structure through finishing and asbestos removal where required.",
        "مرافق تعليم ومجتمع وطب ومبانٍ عامة، إلى جانب الأعمال التخصصية التي تنشرها شركة البناء — من الهيكل حتى التشطيب وإزالة الأسبستوس عند الحاجة.",
        "Fasilitas pendidikan, komunitas, medis, dan bergaya pemerintahan, plus pekerjaan spesialis yang dipublikasikan bisnis konstruksi — dari struktur hingga finishing dan pemindahan asbes bila diperlukan.",
      ),
    },
    {
      id: "insurance",
      region: "australia",
      status: "completed",
      sector: "mixed",
      year: "Ongoing",
      image: photos.interior,
      title: tri(
        "Insurance repair and occupied buildings",
        "إصلاح التأمين والمباني المشغولة",
        "Perbaikan asuransi dan bangunan terpakai",
      ),
      summary: tri(
        "Repair and restoration work across Western Australia and Queensland, including occupied sites where the building has to keep running.",
        "أعمال الإصلاح والترميم في أستراليا الغربية وكوينزلاند، بما في ذلك المواقع المشغولة حيث يجب أن يواصل المبنى عمله.",
        "Pekerjaan perbaikan dan restorasi di Australia Barat dan Queensland, termasuk lokasi yang sedang dipakai di mana bangunan harus tetap berjalan.",
      ),
    },
    {
      id: "gulf-desk",
      region: "international",
      status: "upcoming",
      sector: "business",
      year: "Now",
      image: photos.dubai,
      title: tri(
        "Gulf and Indonesia introduction desk",
        "مكتب التعارف للخليج وإندونيسيا",
        "Meja perkenalan Teluk dan Indonesia",
      ),
      summary: tri(
        "The international portfolio opens here. Briefs for the UAE, Saudi Arabia and Indonesia are added as the Perth office confirms them.",
        "يُفتح الملف الدولي من هنا. تُضاف مذكرات الإمارات والسعودية وإندونيسيا عندما يؤكدها مكتب بيرث.",
        "Portofolio internasional dibuka di sini. Ringkasan UEA, Arab Saudi, dan Indonesia ditambahkan saat kantor Perth mengonfirmasinya.",
      ),
    },
  ],
  capabilities: [
    {
      id: "development",
      title: tri("Property development", "التطوير العقاري", "Pengembangan properti"),
      body: tri(
        "Site conversations, feasibility with the client’s own advisers, and a path from brief to delivery for residential and commercial projects.",
        "حوارات المواقع، ودراسة الجدوى مع مستشاري العميل، ومسار من المذكرة إلى التنفيذ للمشاريع السكنية والتجارية.",
        "Percakapan lahan, kelayakan bersama penasihat klien sendiri, dan jalur dari ringkasan hingga pengerjaan untuk proyek residensial dan komersial.",
      ),
    },
    {
      id: "management",
      title: tri("Project management", "إدارة المشاريع", "Manajemen proyek"),
      body: tri(
        "A single coordinating desk across design, trades, programme and client reporting — the discipline the Group already uses on Australian projects.",
        "مكتب تنسيق واحد عبر التصميم والأعمال والبرنامج وتقارير العميل — الانضباط الذي تستخدمه المجموعة أصلًا في المشاريع الأسترالية.",
        "Satu meja koordinasi untuk desain, tukang, jadwal, dan laporan klien — disiplin yang sudah dipakai grup pada proyek Australia.",
      ),
    },
    {
      id: "residential",
      title: tri("Residential construction", "البناء السكني", "Konstruksi residensial"),
      body: tri(
        "Custom homes, alterations, additions and energy-aware housing through Jaguar Homes and Jaguar Construction.",
        "منازل مخصصة وتعديلات وإضافات ومساكن تراعي الطاقة عبر جاكوار هومز وجاكوار كونستراكشن.",
        "Rumah khusus, perubahan, tambahan, dan hunian yang memperhatikan energi melalui Jaguar Homes dan Jaguar Construction.",
      ),
    },
    {
      id: "commercial",
      title: tri("Commercial construction", "البناء التجاري", "Konstruksi komersial"),
      body: tri(
        "Fit-out, new commercial builds, industrial and warehouse space, hospitality, medical and education buildings.",
        "التجهيز والمباني التجارية الجديدة والمساحات الصناعية والمستودعات والضيافة والمباني الطبية والتعليمية.",
        "Fit-out, bangunan komersial baru, ruang industri dan gudang, perhotelan, serta bangunan medis dan pendidikan.",
      ),
    },
    {
      id: "design",
      title: tri("Design coordination", "تنسيق التصميم", "Koordinasi desain"),
      body: tri(
        "Architectural drafting, structural and services coordination, and energy-efficiency review arranged around the project — not a substitute for the client’s statutory consultants.",
        "الرسم المعماري وتنسيق الإنشاء والخدمات ومراجعة كفاءة الطاقة حول المشروع — لا بديلاً عن الاستشاريين النظاميين للعميل.",
        "Gambar arsitektur, koordinasi struktur dan layanan, serta tinjauan efisiensi energi di seputar proyek — bukan pengganti konsultan wajib klien.",
      ),
    },
    {
      id: "facilities",
      title: tri("Facilities and maintenance", "المرافق والصيانة", "Fasilitas dan pemeliharaan"),
      body: tri(
        "Property maintenance and facility services through Jaguar Services, for clients who want the builder still present after handover.",
        "صيانة العقارات وخدمات المرافق عبر جاكوار سيرفيسز، للعملاء الذين يريدون بقاء البنّاء بعد التسليم.",
        "Pemeliharaan properti dan layanan fasilitas melalui Jaguar Services, bagi klien yang ingin builder tetap hadir setelah serah terima.",
      ),
    },
    {
      id: "introductions",
      title: tri("International introductions", "التعارف الدولي", "Perkenalan internasional"),
      body: tri(
        "A discreet desk matching Western Australian opportunities with overseas capital, and Australian clients with selected opportunities in the UAE, Saudi Arabia and Indonesia.",
        "مكتب هادئ يوافق بين فرص أستراليا الغربية ورأس المال الخارجي، وبين العملاء الأستراليين وفرص مختارة في الإمارات والسعودية وإندونيسيا.",
        "Meja yang tertutup, mempertemukan peluang Australia Barat dengan modal luar negeri, dan klien Australia dengan peluang terpilih di UEA, Arab Saudi, dan Indonesia.",
      ),
    },
    {
      id: "business",
      title: tri("Business partnerships", "الشراكات التجارية", "Kemitraan bisnis"),
      body: tri(
        "Introductions for operating companies that want a presence in Perth or a counterpart in the Gulf or Indonesia. Structure and advice stay with each party’s own counsel.",
        "تعارف للشركات العاملة التي تريد حضورًا في بيرث أو طرفًا في الخليج أو إندونيسيا. يبقى الهيكل والمشورة لدى مستشار كل طرف.",
        "Perkenalan bagi perusahaan yang ingin hadir di Perth atau memiliki mitra di Teluk atau Indonesia. Struktur dan nasihat tetap pada penasihat masing-masing pihak.",
      ),
    },
  ],
  partnerships: [
    {
      id: "capital",
      title: tri("Capital partners", "شركاء رأس المال", "Mitra modal"),
      body: tri(
        "Family offices, private investors and groups looking at Western Australia, or offering an overseas asset to Australian clients.",
        "مكاتب عائلية ومستثمرون خاصون ومجموعات تنظر إلى أستراليا الغربية، أو تعرض أصلًا خارجيًا على عملاء أستراليين.",
        "Family office, investor swasta, dan grup yang melihat Australia Barat, atau menawarkan aset luar negeri kepada klien Australia.",
      ),
    },
    {
      id: "land",
      title: tri("Landowners and developers", "ملاك الأراضي والمطورون", "Pemilik lahan dan pengembang"),
      body: tri(
        "Parties with a site or a pipeline who want a Perth builder-developer in the conversation.",
        "أطراف لديها موقع أو سلسلة مشاريع وتريد بنّاءً-مطورًا من بيرث في الحوار.",
        "Pihak dengan lahan atau rangkaian proyek yang ingin builder-pengembang Perth dalam percakapan.",
      ),
    },
    {
      id: "operators",
      title: tri("Operating businesses", "الشركات العاملة", "Bisnis yang beroperasi"),
      body: tri(
        "Companies seeking a base in Western Australia, or Australian operators assessing a Gulf or Indonesian venture.",
        "شركات تبحث عن قاعدة في أستراليا الغربية، أو مشغّلون أستراليون يقيّمون مشروعًا في الخليج أو إندونيسيا.",
        "Perusahaan yang mencari basis di Australia Barat, atau operator Australia yang menilai usaha di Teluk atau Indonesia.",
      ),
    },
    {
      id: "advisers",
      title: tri("Professional advisers", "المستشارون المهنيون", "Penasihat profesional"),
      body: tri(
        "Lawyers, accountants and migration or finance advisers who need a delivery partner to sit beside their own client. Jaguar does not provide financial product advice.",
        "محامون ومحاسبون ومستشارو هجرة أو تمويل يحتاجون شريك تنفيذ إلى جانب عميلهم. لا تقدم جاكوار مشورة منتجات مالية.",
        "Pengacara, akuntan, serta penasihat migrasi atau keuangan yang membutuhkan mitra pengerjaan di samping klien mereka. Jaguar tidak memberikan nasihat produk keuangan.",
      ),
    },
  ],
  businesses: [
    {
      id: "services",
      name: "Jaguar Services",
      url: "https://www.jaguarservices.com.au",
      logo: "/jaguar-logo.png",
      logoDark: true,
      summary: tri(
        "Construction and facility services for residential, commercial and public clients.",
        "البناء وخدمات المرافق للعملاء السكنيين والتجاريين والعامّين.",
        "Konstruksi dan layanan fasilitas bagi klien residensial, komersial, dan publik.",
      ),
      focus: tri(
        "Facility management, maintenance and the wider Group services desk.",
        "إدارة المرافق والصيانة ومكتب خدمات المجموعة الأوسع.",
        "Manajemen fasilitas, pemeliharaan, dan meja layanan grup yang lebih luas.",
      ),
    },
    {
      id: "homes",
      name: "Jaguar Homes",
      url: "https://www.jaguarhomes.com.au",
      logo: "/jaguar-homes-logo.webp",
      logoDark: false,
      summary: tri(
        "Custom homes shaped around the way a family actually lives, built in Western Australia since 1999.",
        "منازل مخصصة تُصاغ حول طريقة عيش العائلة، وتُبنى في أستراليا الغربية منذ 1999.",
        "Rumah khusus yang dibentuk menurut cara sebuah keluarga benar-benar tinggal, dibangun di Australia Barat sejak 1999.",
      ),
      focus: tri(
        "Design, construction and a maintenance period after handover.",
        "التصميم والبناء وفترة صيانة بعد التسليم.",
        "Desain, konstruksi, dan periode pemeliharaan setelah serah terima.",
      ),
    },
    {
      id: "construction",
      name: "Jaguar Construction",
      url: "https://www.jaguarconstruction.com.au",
      logo: "",
      logoDark: false,
      summary: tri(
        "Residential and commercial construction across Western Australia and Queensland.",
        "البناء السكني والتجاري في أستراليا الغربية وكوينزلاند.",
        "Konstruksi residensial dan komersial di Australia Barat dan Queensland.",
      ),
      focus: tri(
        "New builds, fit-out, renovations, insurance repair and specialist trades.",
        "مبانٍ جديدة وتجهيز وتجديد وإصلاح تأمين وأعمال تخصصية.",
        "Bangunan baru, fit-out, renovasi, perbaikan asuransi, dan pekerjaan spesialis.",
      ),
    },
  ],
  team: [
    {
      id: "john",
      name: "John Walizada",
      role: tri("Founder and Managing Director", "المؤسس والمدير العام", "Pendiri dan Direktur Utama"),
      bio: tri(
        "Founder of the Jaguar Group and a registered builder. He leads the Perth businesses and the international platform.",
        "مؤسس مجموعة جاكوار وبنّاء مسجّل. يقود شركات بيرث والمنصة الدولية.",
        "Pendiri Jaguar Group dan builder terdaftar. Ia memimpin bisnis Perth dan platform internasional.",
      ),
    },
    {
      id: "ali",
      name: "Ali Shahroz",
      role: tri("Marketing", "التسويق", "Pemasaran"),
      bio: tri(
        "Marketing consultant to the Group.",
        "مستشار تسويق للمجموعة.",
        "Konsultan pemasaran bagi grup.",
      ),
    },
    {
      id: "jessa",
      name: "Jessa Mariano",
      role: tri("Architecture", "العمارة", "Arsitektur"),
      bio: tri(
        "Architect with the Group.",
        "مهندسة معمارية في المجموعة.",
        "Arsitek di grup.",
      ),
    },
    {
      id: "jarrod",
      name: "Jarrod Freer",
      role: tri("Sales", "المبيعات", "Penjualan"),
      bio: tri(
        "Sales with the Group.",
        "المبيعات في المجموعة.",
        "Penjualan di grup.",
      ),
    },
    {
      id: "nivi",
      name: "Nivi",
      role: tri("Engineering", "الهندسة", "Teknik"),
      bio: tri(
        "Engineering with the Group.",
        "الهندسة في المجموعة.",
        "Teknik di grup.",
      ),
    },
    {
      id: "ashley",
      name: "Ashley Hassell",
      role: tri("Business improvement", "تطوير الأعمال", "Pengembangan bisnis"),
      bio: tri(
        "Business improvement with the Group.",
        "تطوير الأعمال في المجموعة.",
        "Pengembangan bisnis di grup.",
      ),
    },
  ],
}

export function tx(value, lang) {
  if (value == null) return ""
  if (typeof value === "string") return value
  return value[lang] || value.en || ""
}

export function whatsappHref(lang) {
  const text = {
    en: "Hello Jaguar Development. I would like to speak with the Perth office.",
    ar: "السلام عليكم. أود التحدث مع مكتب بيرث في Jaguar Development.",
    id: "Halo Jaguar Development. Saya ingin berbicara dengan kantor Perth.",
  }[lang] || "Hello Jaguar Development."
  return `https://wa.me/${seed.contact.whatsapp}?text=${encodeURIComponent(text)}`
}
