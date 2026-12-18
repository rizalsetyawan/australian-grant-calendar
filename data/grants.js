/*
 * Data grant Australian Grant Calendar.
 *
 * Cara memperbarui oleh admin (tidak perlu menyentuh kode lain):
 * - Tambah/ubah entri di array AUSTRALIAN_GRANTS di bawah ini, lalu simpan file.
 * - Versi English tiap grant ada di objek `en` pada entri yang sama; field yang
 *   ada di `en` menimpa field utama saat bahasa English dipilih (testimoni dan
 *   extraLinks di `en` cukup berisi field yang berubah, digabung per indeks).
 * - Tanggal memakai format ISO "YYYY-MM-DD" atau null bila belum diumumkan.
 *   Field null disembunyikan dari tampilan, kecuali Dibuka/Deadline yang
 *   menampilkan "Belum diumumkan".
 * - callStatus: "open" | "closed" | "rolling" | "per-course" | "unknown"
 * - sourceCheckedAt: tanggal terakhir data diverifikasi ke situs resmi.
 * - Sumber awal: daftar pada "AUSTRALIA GRANT CALENDAR.docx" (nama + tautan
 *   resmi), dilengkapi dari halaman resmi masing-masing penyedia dan
 *   diperiksa 16 Desember 2026.
 */
window.AUSTRALIAN_GRANTS = [
  {
    id: "aii-grants",
    name: "Australia-Indonesia Institute (AII) Grants",
    provider: "Australia-Indonesia Institute (DFAT)",
    providerType: "Pemerintah Australia — DFAT",
    country: "AU",
    category: "Riset & kolaborasi",
    destination: "Australia–Indonesia",
    fundingNote: null,
    summary:
      "Program grant Australia-Indonesia Institute (AII) di bawah DFAT untuk kegiatan yang memperkuat kerja sama dan pemahaman timbal balik antara Australia dan Indonesia. Putaran 2026–27 telah ditutup pada 1 Oktober 2026; halaman resmi menyatakan hasil aplikasi diperkirakan diberitahukan pada Desember 2026.",
    fieldOfStudy: [],
    meta: [
      ["Jenis program", "Grant kolaborasi Australia–Indonesia"],
      ["Penyelenggara", "Australia-Indonesia Institute, DFAT"],
      ["Putaran", "2026–27 (ditutup 1 Okt 2026)"],
      ["Notifikasi hasil", "Diperkirakan Desember 2026"],
    ],
    benefits: ["Nilai grant bervariasi per proyek; rinciannya tercantum pada daftar penerima resmi AII"],
    requirements: {
      general: [
        "Mengikuti kriteria kelayakan dan panduan resmi Australia-Indonesia Institute Grants Program 2026–27 (tautan panduan di bawah)",
        "Periksa panggilan berikutnya beserta batas waktunya pada halaman DFAT sebelum mengajukan",
      ],
      academic: [],
      documents: [],
    },
    notes: [
      "Terverifikasi dari halaman DFAT yang diakses melalui browser (16 Des 2026): putaran 2026–27 ditutup 1 Oktober 2026 dan pemberitahuan hasil diperkirakan pada Desember 2026.",
    ],
    dates: { opensAt: null, deadline: "2026-10-01", announcement: null, studyStart: null },
    callStatus: "computed",
    officialUrl:
      "https://www.dfat.gov.au/people-to-people/foundations-councils-institutes/australia-indonesia-institute/australia-indonesia-institute-grants",
    applicationUrl: null,
    guidelineUrl:
      "https://www.dfat.gov.au/sites/default/files/australia-indonesia-institute-grants-program-2026-27-grant-round-guidelines.pdf",
    extraLinks: [
      {
        label: "Penerima grant AII 2025–26",
        url: "https://www.dfat.gov.au/people-to-people/foundations-councils-institutes/australia-indonesia-institute/australia-indonesia-institute-grant-recipients-2025-26",
      },
    ],
    testimonials: [
      {
        name: "Sahul & Sunda Arts (NT)",
        role: "Penerima AII 2025–26 — Immersion/Pencelupan",
        text: "Perayaan bilingual seni tekstil Rifaiyah oleh perempuan di Batang, Indonesia, yang dipentaskan di Darwin Festival 2026 — bagian dari rangkaian proyek penerima AII 2025–26 di bidang bahasa, budaya, dan seni.",
        sourceUrl:
          "https://www.dfat.gov.au/people-to-people/foundations-councils-institutes/australia-indonesia-institute/australia-indonesia-institute-grant-recipients-2025-26",
        featured: true,
      },
      {
        name: "Australian Institute of Marine Science (QLD)",
        role: "Penerima AII 2025–26 — perikanan pesisir tangguh iklim",
        text: "Membuka akses pengetahuan dan perangkat untuk perikanan pesisir Indonesia yang tangguh iklim, salah satu proyek pada daftar penerima AII 2025–26 bidang ketahanan iklim.",
        sourceUrl:
          "https://www.dfat.gov.au/people-to-people/foundations-councils-institutes/australia-indonesia-institute/australia-indonesia-institute-grant-recipients-2025-26",
      },
    ],
    sourceCheckedAt: "2026-12-16",
    en: {
      providerType: "Australian Government — DFAT",
      category: "Research & collaboration",
      summary:
        "The Australia-Indonesia Institute (AII) grants program under DFAT for activities that strengthen cooperation and mutual understanding between Australia and Indonesia. The 2026–27 round closed on 1 October 2026; the official page states application results are expected to be notified in December 2026.",
      meta: [
        ["Program type", "Australia–Indonesia collaboration grants"],
        ["Organiser", "Australia-Indonesia Institute, DFAT"],
        ["Round", "2026–27 (closed 1 Oct 2026)"],
        ["Result notification", "Expected December 2026"],
      ],
      benefits: ["Grant values vary by project; details are listed on the official AII recipients list"],
      requirements: {
        general: [
          "Follow the eligibility criteria and official guidelines of the Australia-Indonesia Institute Grants Program 2026–27 (guide link below)",
          "Check the next call and its deadlines on the DFAT page before applying",
        ],
        academic: [],
        documents: [],
      },
      notes: [
        "Verified from the DFAT page accessed via browser (16 Dec 2026): the 2026–27 round closed on 1 October 2026 and result notifications are expected in December 2026.",
      ],
      extraLinks: [{ label: "AII grant recipients 2025–26" }],
      testimonials: [
        {
          role: "AII recipient 2025–26 — Immersion",
          text: "A bilingual celebration of Rifaiyah textile art by women in Batang, Indonesia, staged at Darwin Festival 2026 — part of the 2025–26 AII recipients' project series in language, culture, and the arts.",
        },
        {
          role: "AII recipient 2025–26 — climate-resilient coastal fisheries",
          text: "Opening access to knowledge and tools for climate-resilient Indonesian coastal fisheries, one of the projects on the AII 2025–26 recipients list in the climate resilience field.",
        },
      ],
    },
  },
  {
    id: "aag",
    name: "Australian Alumni Grants (AAG)",
    provider: "Australia Awards in Indonesia (AAI)",
    providerType: "Pemerintah Australia — DFAT",
    country: "AU",
    category: "Alumni",
    destination: "Indonesia",
    fundingNote: "Preferensi AUD 3.000–10.000 per proposal",
    summary:
      "Australian Alumni Grants (AAG) memelihara komunitas alumni Australia yang aktif di Indonesia dan mendukung pengembangan profesional alumni Australia melalui kegiatan terpisah yang memperkuat koneksi dengan Australia, penerapan pengetahuan dan keterampilan baru, serta kolaborasi antaralumni.",
    fieldOfStudy: [],
    meta: [
      ["Tujuan kegiatan", "Indonesia"],
      ["Metode pendanaan", "Reimbursement dan pembayaran langsung ke penyedia jasa (disukai); uang muka dipertimbangkan tetapi kurang disukai"],
      ["Batas waktu kegiatan", "Selesai dalam 3 bulan sejak grant diberikan"],
    ],
    benefits: [
      "Preferensi proposal pada rentang AUD 3.000–10.000",
      "Reimbursement biaya kegiatan dan pembayaran langsung kepada penyedia jasa",
    ],
    requirements: {
      general: [
        "Warga negara Indonesia lulusan institusi tersier Australia yang diakui — termasuk penerima beasiswa Pemerintah Australia atau Pemerintah Indonesia di Australia, mahasiswa swasta berbayar, peserta short course/fellowship Australia Awards atau program ELICOS, dan peserta program pemerintah Australia (mis. AIYEP, Bridge Project, AIYEP/ELTA, visiting journalist)",
        "Kegiatan berbentuk aktivitas terpisah dengan milestone penyelesaian yang jelas",
        "Kegiatan dapat berupa pertukaran pengetahuan, lokakarya/konferensi, mentoring, riset, kampanye kesadaran publik, penguatan organisasi, atau pengembangan masyarakat",
      ],
      academic: [
        "Bidang tidak dibatasi pada satu disiplin; proposal dinilai dari kesesuaian dengan tujuan AAG dan kelengkapan aplikasi",
      ],
      documents: [
        "Formulir aplikasi lengkap yang menjawab pertanyaan kunci aplikasi",
        "Pelajari Australian Alumni Grants Guidelines 2026 sebelum mengajukan (tautan panduan di bawah)",
      ],
    },
    notes: [
      "Menurut halaman resmi, pendaftaran AAG saat ini ditutup; periksa situs secara berkala untuk putaran aplikasi berikutnya.",
      "Menurut Australian Alumni Grants Guidelines 2026, AAI membuka dua jendela aplikasi per tahun (sesuai ketersediaan anggaran); setiap jendela dibuka dua minggu dan diumumkan melalui newsletter, situs, dan media sosial AAI, dengan tenggat pukul 24.00 WIB pada tanggal yang diiklankan.",
      "Di bawah Guidelines 2026 yang sama, skema ini juga menargetkan mahasiswa master dan PhD AAI yang sedang berjalan — halaman ini khusus untuk jalur alumni.",
      "Pemohon dengan disabilitas dapat meminta pendampingan AAI untuk mengisi aplikasi daring.",
      "Kontak: Grants@australiaawardsindonesia.org dengan subjek “Queries – AAG 2026”.",
    ],
    dates: { opensAt: null, deadline: null, announcement: null, studyStart: null },
    callStatus: "closed",
    officialUrl:
      "https://www.australiaawardsindonesia.org/content/1000256/15/australian-alumni-grants?sub=true",
    applicationUrl: null,
    guidelineUrl:
      "https://australiaawardsindonesia.org/files/Australian%20Alumni%20Grants%20Guidelines%202026.pdf",
    extraLinks: [
      {
        label: "Grants FAQ",
        url: "https://australiaawardsindonesia.org/content/1000258/1000255/grants-faq?sub=true",
      },
    ],
    testimonials: [
      {
        name: "Cindy Priadi",
        role: "Penerima Australian Alumni Grants",
        text: "Meluncurkan Indonesian Scholars in WASH (INSWASH) yang mempertemukan peneliti, profesional, dan pembuat kebijakan untuk pertukaran pengetahuan dan kemitraan di sektor air, sanitasi, dan higienitas (WASH) di Indonesia.",
        sourceUrl:
          "https://www.australiaawardsindonesia.org/content/1000256/15/australian-alumni-grants?sub=true",
      },
      {
        name: "Komunitas Alumni Australia Awards",
        role: "Kisah sukses alumni AAI",
        text: "Halaman Alumni Success Stories AAI menampilkan kisah alumni seperti Dr Ivan Rizal Sini di bidang kesehatan, Miftahur Rizqi Akbar dengan riset berdampak bagi petani Indonesia, dan Febryani Sabatira dari aksi akar rumput menuju kebijakan maritim global.",
        sourceUrl:
          "https://www.australiaawardsindonesia.org/content/72/15/alumni-success-stories?sub=true",
      },
    ],
    sourceCheckedAt: "2026-12-16",
    en: {
      providerType: "Australian Government — DFAT",
      category: "Alumni",
      fundingNote: "Preference for AUD 3,000–10,000 per proposal",
      summary:
        "Australian Alumni Grants (AAG) nurtures the active community of Australian alumni in Indonesia and supports the professional development of Australian alumni through standalone activities that strengthen connections with Australia, the application of new knowledge and skills, and collaboration among alumni.",
      meta: [
        ["Activity destination", "Indonesia"],
        ["Funding method", "Reimbursement and direct payment to service providers (preferred); advances are considered but less preferred"],
        ["Activity deadline", "Completed within 3 months of the grant being awarded"],
      ],
      benefits: [
        "Preference for proposals in the AUD 3,000–10,000 range",
        "Reimbursement of activity costs and direct payment to service providers",
      ],
      requirements: {
        general: [
          "Indonesian citizens who graduated from a recognised Australian tertiary institution — including recipients of Australian Government or Indonesian Government scholarships in Australia, full fee-paying students, Australia Awards short course/fellowship or ELICOS participants, and participants in Australian Government programs (e.g. AIYEP, Bridge Project, AIYEP/ELTA, visiting journalist)",
          "Activities in the form of standalone activities with clear completion milestones",
          "Activities may take the form of knowledge exchange, workshops/conferences, mentoring, research, public awareness campaigns, organisational strengthening, or community development",
        ],
        academic: [
          "The field is not limited to a single discipline; proposals are assessed on fit with AAG objectives and application completeness",
        ],
        documents: [
          "Complete application form answering the key application questions",
          "Read the Australian Alumni Grants Guidelines 2026 before applying (guide link below)",
        ],
      },
      notes: [
        "According to the official page, AAG applications are currently closed; check the website regularly for the next application round.",
        "According to the Australian Alumni Grants Guidelines 2026, AAI opens two application windows per year (subject to budget availability); each window opens for two weeks and is announced through the AAI newsletter, website, and social media, with a deadline of 24:00 WIB on the advertised date.",
        "Under the same 2026 Guidelines, the scheme also targets current AAI master's and PhD students — this page covers only the alumni pathway.",
        "Applicants with disability may request AAI assistance to complete the online application.",
        "Contact: Grants@australiaawardsindonesia.org with the subject “Queries – AAG 2026”.",
      ],
      testimonials: [
        {
          role: "Australian Alumni Grants recipient",
          text: "Launched Indonesian Scholars in WASH (INSWASH), which brings together researchers, professionals, and policymakers for knowledge exchange and partnerships in the water, sanitation, and hygiene (WASH) sector in Indonesia.",
        },
        {
          role: "AAI alumni success story",
          text: "AAI's Alumni Success Stories page features alumni stories such as Dr Ivan Rizal Sini in health, Miftahur Rizqi Akbar with research impacting Indonesian farmers, and Febryani Sabatira from grassroots action to global maritime policy.",
        },
      ],
    },
  },
  {
    id: "dap-surabaya",
    name: "Direct Aid Program (DAP) Community Grants — Surabaya",
    provider: "Konsulat Jenderal Australia di Surabaya",
    providerType: "Pemerintah Australia — DFAT",
    country: "AU",
    category: "Komunitas",
    destination: "Jawa Timur & Jawa Tengah",
    fundingNote: "Hingga Rp150.000.000 per proyek",
    summary:
      "Program hibah kecil fleksibel yang didanai Pemerintah Australia dan dikelola Konsulat Jenderal Australia di Surabaya untuk mendukung proyek pembangunan berkelanjutan berskala kecil di Jawa Timur dan Jawa Tengah, termasuk pelatihan, layanan, pengembangan masyarakat, dan infrastruktur kecil.",
    fieldOfStudy: [
      "Pendidikan",
      "Ekonomi & mata pencaharian",
      "Pertanian & pembangunan pedesaan",
      "GEDSI",
      "Iklim & pengurangan risiko bencana",
      "Lingkungan hidup",
      "Kesehatan, air, sanitasi & higienitas",
    ],
    meta: [
      ["Wilayah eligible", "Jawa Timur dan Jawa Tengah"],
      ["Batas anggaran", "Hingga IDR 150.000.000 per proyek"],
      ["Durasi proyek", "Maksimal 24 bulan sejak dana dicairkan"],
      ["Tenggat aplikasi", "9 Nov 2026 pukul 23:00 WIB"],
    ],
    benefits: ["Pendanaan hingga IDR 150.000.000 per proyek untuk kegiatan pembangunan skala kecil yang terukur dampaknya"],
    requirements: {
      general: [
        "Lembaga pendidikan, asosiasi/komunitas, yayasan, organisasi, atau entitas lain yang bergerak dalam kegiatan pembangunan di Jawa Timur/Jawa Tengah",
        "Proyek berdampak pembangunan yang jelas, spesifik, dapat dicapai, terukur, dan berkelanjutan",
        "Tidak tersedia untuk badan PBB/multilateral, pemerintah/lembaga pemerintah, NGO Australia, atau bisnis swasta",
        "Berbadan hukum Indonesia lebih disukai (mis. Akta Pendirian/Surat Keputusan Kemenkumham) tetapi tidak wajib",
      ],
      academic: [],
      documents: [
        "Aplikasi diajukan hanya melalui SmartyGrants (formulir Bahasa Indonesia atau Inggris — pilih satu, jangan keduanya)",
        "Anggaran proyek terperinci dan berbiaya penuh",
        "Dua referee dari luar organisasi pelamar",
        "Kebijakan perlindungan anak organisasi, atau surat pernyataan kepatuhan pada Child Protection Policy DFAT bila belum memiliki kebijakan",
      ],
    },
    notes: [
      "Sesi informasi daring DAP 2026–27 dilaksanakan 9 dan 22 Oktober 2026.",
      "Aplikasi melalui email/surat fisik tidak akan dinilai. Pendanaan tidak boleh digunakan untuk kegiatan komersial, gaji/biaya operasional rutin, kendaraan, perjalanan internasional, atau keputusan komersial/politik Australia.",
      "Penerima wajib menandatangani kontrak, menyimpan catatan keuangan lengkap, melaporkan penyelesaian proyek melalui SmartyGrants, dan mematuhi Child Protection Policy DFAT.",
    ],
    dates: { opensAt: null, deadline: "2026-11-09", announcement: null, studyStart: null },
    callStatus: "computed",
    officialUrl: "https://surabaya.consulate.gov.au/sbya/Direct_Aid_Program.html",
    applicationUrl: "https://dfatcommunity.smartygrants.com.au/surabaya2026-27-idn",
    guidelineUrl: null,
    extraLinks: [
      {
        label: "Formulir aplikasi (Bahasa Indonesia)",
        url: "https://dfatcommunity.smartygrants.com.au/surabaya2026-27-idn",
      },
      {
        label: "Formulir aplikasi (English)",
        url: "https://dfatcommunity.smartygrants.com.au/surabaya2026-27-eng",
      },
    ],
    sourceCheckedAt: "2026-12-16",
    en: {
      provider: "Australian Consulate-General in Surabaya",
      providerType: "Australian Government — DFAT",
      category: "Community",
      destination: "East Java & Central Java",
      fundingNote: "Up to IDR 150,000,000 per project",
      summary:
        "A flexible small grants program funded by the Australian Government and managed by the Australian Consulate-General in Surabaya to support small-scale sustainable development projects in East Java and Central Java, including training, services, community development, and small infrastructure.",
      fieldOfStudy: [
        "Education",
        "Economy & livelihoods",
        "Agriculture & rural development",
        "GEDSI",
        "Climate & disaster risk reduction",
        "Environment",
        "Health, water, sanitation & hygiene",
      ],
      meta: [
        ["Eligible regions", "East Java and Central Java"],
        ["Budget limit", "Up to IDR 150,000,000 per project"],
        ["Project duration", "Maximum 24 months from disbursement of funds"],
        ["Application deadline", "9 Nov 2026 at 23:00 WIB"],
      ],
      benefits: ["Funding of up to IDR 150,000,000 per project for measurable small-scale development activities"],
      requirements: {
        general: [
          "Educational institutions, associations/communities, foundations, organisations, or other entities engaged in development activities in East Java/Central Java",
          "Projects with clear, specific, achievable, measurable, and sustainable development impact",
          "Not available to UN/multilateral bodies, governments/government agencies, Australian NGOs, or private businesses",
          "Indonesian legal incorporation is preferred (e.g. deed of establishment/Ministry of Law and Human Rights decree) but not required",
        ],
        academic: [],
        documents: [
          "Applications are submitted only via SmartyGrants (form in Indonesian or English — choose one, not both)",
          "Detailed full-cost project budget",
          "Two referees from outside the applicant organisation",
          "The organisation's child protection policy, or a statement of commitment to DFAT's Child Protection Policy if none exists yet",
        ],
      },
      notes: [
        "DAP 2026–27 online information sessions were held on 9 and 22 October 2026.",
        "Applications by email/physical letters will not be assessed. Funding must not be used for commercial activities, routine salaries/operational costs, vehicles, international travel, or Australian commercial/political decisions.",
        "Recipients must sign a contract, keep complete financial records, report project completion through SmartyGrants, and comply with DFAT's Child Protection Policy.",
      ],
      extraLinks: [
        { label: "Application form (Indonesian)" },
        { label: "Application form (English)" },
      ],
    },
  },
  {
    id: "asean-australia-grants",
    name: "ASEAN Australia Grants",
    provider: "ASEAN Australia Centre (AAC)",
    providerType: "ASEAN Australia Centre",
    country: "AU",
    category: "Riset & kolaborasi",
    destination: "ASEAN–Australia",
    fundingNote: null,
    summary:
      "Program grants ASEAN Australia Centre untuk inisiatif yang memperkuat keterlibatan Australia dengan Asia Tenggara dan ASEAN. Putaran 2026–27 mendanai proyek dalam tiga aliran: keterlibatan ekonomi, industri kreatif dan koneksi budaya, serta pengembangan kapabilitas Asia, selaras dengan empat pilar AAC (bisnis, pendidikan, budaya, dan komunitas).",
    fieldOfStudy: [],
    meta: [
      ["Putaran", "2026–27 (3 aliran)"],
      ["Aliran 1", "Keterlibatan ekonomi (economic engagement)"],
      ["Aliran 2", "Industri kreatif & koneksi budaya"],
      ["Aliran 3", "Kapabilitas Asia (Asia capability)"],
    ],
    benefits: [],
    requirements: {
      general: [
        "Aliran 1 — keterlibatan ekonomi: fokus pada sektor prioritas Invested: Australia's Southeast Asia Economic Strategy to 2040 dengan pendekatan inklusif yang dipimpin sektor swasta",
        "Aliran 2 — industri kreatif dan budaya: pertukaran, residensi, pengembangan kapasitas, dan jalur ekspor/market development bagi pekerja dan organisasi kreatif",
        "Aliran 3 — kapabilitas Asia: memanfaatkan mahasiswa Asia Tenggara di Australia untuk literasi Asia Tenggara, atau membangun alat benchmark bagi profesional Australia",
        "Mengikuti kriteria dan panduan pada halaman resmi ASEAN Australia Centre",
      ],
      academic: [],
      documents: [],
    },
    notes: [
      "Halaman resmi AAC diakses melalui browser (16 Des 2026): tenggat pengajuan dan nilai pendanaan per aliran tidak tercantum pada halaman program — periksa pengumumannya pada tautan resmi.",
    ],
    dates: { opensAt: null, deadline: null, announcement: null, studyStart: null },
    callStatus: "unknown",
    officialUrl: "https://www.aseanaustraliacentre.org.au/programs/grants",
    applicationUrl: null,
    guidelineUrl: null,
    extraLinks: [
      {
        label: "Penerima grants 2024–2025 AAC",
        url: "https://www.aseanaustraliacentre.org.au/2024-2025-grants",
      },
    ],
    testimonials: [
      {
        name: "BANG-ON Collective",
        role: "Penerima ASEAN Australia Grants",
        text: "Program “We are weaving oceans” menciptakan jejaring pertukaran resiprokal antara seniman Australia dan Filipina bersama komunitas akar rumput, masyarakat adat, inisiatif seniman, dan festival di Asia Tenggara.",
        sourceUrl: "https://www.aseanaustraliacentre.org.au/programs/grants",
      },
      {
        name: "Swinburne University of Technology",
        role: "Penerima ASEAN Australia Grants — riset",
        text: "Riset agenda transformasi digital yang dipimpin bisnis untuk keterlibatan Australia–ASEAN di Indonesia dan Vietnam, yang temuannya dipresentasikan pada Australian Engagement Forums di Sydney dan Melbourne.",
        sourceUrl: "https://www.aseanaustraliacentre.org.au/programs/grants",
      },
    ],
    sourceCheckedAt: "2026-12-16",
    en: {
      category: "Research & collaboration",
      summary:
        "The ASEAN Australia Centre grants program for initiatives that strengthen Australia's engagement with Southeast Asia and ASEAN. The 2026–27 round funds projects across three streams: economic engagement, creative industries and cultural connections, and Asia capability development, aligned with the AAC's four pillars (business, education, culture, and community).",
      meta: [
        ["Round", "2026–27 (3 streams)"],
        ["Stream 1", "Economic engagement"],
        ["Stream 2", "Creative industries & cultural connections"],
        ["Stream 3", "Asia capability"],
      ],
      requirements: {
        general: [
          "Stream 1 — economic engagement: focus on the priority sectors of Invested: Australia's Southeast Asia Economic Strategy to 2040 with an inclusive, private-sector-led approach",
          "Stream 2 — creative industries and culture: exchanges, residencies, capacity development, and export/market development pathways for creative workers and organisations",
          "Stream 3 — Asia capability: leverage Southeast Asian students in Australia for Southeast Asia literacy, or build benchmarking tools for Australian professionals",
          "Follow the criteria and guidelines on the official ASEAN Australia Centre page",
        ],
        academic: [],
        documents: [],
      },
      notes: [
        "Official AAC page accessed via browser (16 Dec 2026): application deadlines and funding values per stream are not listed on the program page — check the announcements at the official link.",
      ],
      extraLinks: [{ label: "AAC grants recipients 2024–2025" }],
      testimonials: [
        {
          role: "ASEAN Australia Grants recipient",
          text: "The “We are weaving oceans” program created a reciprocal exchange network between Australian and Filipino artists together with grassroots communities, Indigenous communities, artist initiatives, and festivals across Southeast Asia.",
        },
        {
          role: "ASEAN Australia Grants recipient — research",
          text: "Research on a business-led digital transformation agenda for Australia–ASEAN engagement in Indonesia and Vietnam, whose findings were presented at Australian Engagement Forums in Sydney and Melbourne.",
        },
      ],
    },
  },
  {
    id: "australia-awards-short-courses",
    name: "Australia Awards Short Courses",
    provider: "Australia Awards in Indonesia (AAI)",
    providerType: "Pemerintah Australia — DFAT",
    country: "AU",
    category: "Pelatihan jangka pendek",
    destination: "Australia",
    fundingNote: "Biaya penuh umumnya ditanggung sesuai ketentuan kursus",
    summary:
      "Australia Awards Short Courses adalah kursus singkat 2–3 minggu di Australia bagi pemimpin baru (*decision-makers* dan *influencers*) untuk mengembangkan keterampilan melalui pendidikan provider Australia bereputasi, dengan workshop pra- dan pasca-kursus tiga hari di Indonesia serta proyek pengembangan (*Award Project*) di organisasi asal. Hingga 12 kursus untuk sekitar 300 peserta ditawarkan setiap tahun.",
    fieldOfStudy: [],
    meta: [
      ["Durasi", "Umumnya 2–3 minggu di Australia + workshop pra/pasca 3 hari di Indonesia"],
      ["Penyelenggaraan terdaftar", "Kursus 2027–2028 (per kursus, tanggal dapat berubah)"],
      ["Peserta per tahun", "Hingga ±12 kursus untuk ±300 peserta"],
    ],
    benefits: [
      "Biaya kuliah/penyelenggaraan kursus ditanggung penuh",
      "Tiket pesawat internasional pulang-pergi ke lokasi kursus di Australia",
      "Workshop pra- dan pasca-kursus di Indonesia termasuk tiket domestik ke lokasi workshop",
      "Akomodasi dan stipend selama di Indonesia dan Australia",
      "Visa Australia dan asuransi kesehatan selama kursus",
    ],
    requirements: {
      general: [
        "Ditujukan bagi decision-makers dan influencers yang ingin mengembangkan keterampilan dan jaringan melalui kursus khusus di provider pendidikan Australia",
        "Peserta melaksanakan Award Project individu/kelompok untuk menerapkan pembelajaran di organisasi asal dan masyarakat",
        "Persyaratan spesifik mengikuti panggilan resmi kursus terkait pada laman Australia Awards in Indonesia",
      ],
      academic: [],
      documents: ["Dokumen aplikasi mengikuti panggilan resmi kursus terkait (lihat tautan resmi)"],
    },
    notes: [
      "Daftar Short Courses 2027–2028 bersifat TBC; AAI/DFAT dapat mengubah judul atau membatalkan kursus tanpa pemberitahuan.",
      "Tender (RFT) untuk penyedia kursus tambahan dapat diumumkan tanpa pemberitahuan sebelumnya, sesuai persetujuan DFAT.",
    ],
    dates: { opensAt: null, deadline: null, announcement: null, studyStart: null },
    callStatus: "per-course",
    officialUrl:
      "https://www.australiaawardsindonesia.org/content/56/13/about-short-courses?sub=true",
    applicationUrl: null,
    guidelineUrl:
      "https://www.australiaawardsindonesia.org/content/180/13/short-courses-brochure?sub=true",
    extraLinks: [
      {
        label: "Short Courses 2027–2028",
        url: "https://www.australiaawardsindonesia.org/content/1000392/13/short-courses-2027-2028?sub=true",
      },
    ],
    testimonials: [
      {
        name: "Said Mirza Pahlevi",
        role: "Alumni Short Course Social Protection Policy — Kepala Pusat Litbang Aplikasi Informatika dan IKP, Kementerian Komunikasi dan Informatika RI",
        text: "Setelah mempelajari kebijakan perlindungan sosial Australia dan berdiskusi dengan para ahli, Award Project-nya menghasilkan dashboard interaktif yang telah digunakan untuk membuat policy brief di lima kabupaten.",
        sourceUrl:
          "https://www.australiaawardsindonesia.org/content/180/13/short-courses-brochure?sub=true",
        featured: true,
      },
    ],
    sourceCheckedAt: "2026-12-16",
    en: {
      providerType: "Australian Government — DFAT",
      category: "Short-term training",
      fundingNote: "Full costs are generally covered in line with course conditions",
      summary:
        "Australia Awards Short Courses are short courses of 2–3 weeks in Australia for emerging leaders (*decision-makers* and *influencers*) to develop skills through education from reputable Australian providers, with three-day pre- and post-course workshops in Indonesia and a development project (*Award Project*) in their home organisation. Up to 12 courses for around 300 participants are offered each year.",
      meta: [
        ["Duration", "Generally 2–3 weeks in Australia + 3-day pre/post workshops in Indonesia"],
        ["Courses listed", "Courses 2027–2028 (per course, dates may change)"],
        ["Participants per year", "Up to ±12 courses for ±300 participants"],
      ],
      benefits: [
        "Course tuition/delivery costs fully covered",
        "Return international airfare to the course location in Australia",
        "Pre- and post-course workshops in Indonesia including domestic tickets to the workshop location",
        "Accommodation and stipend while in Indonesia and Australia",
        "Australian visa and health insurance during the course",
      ],
      requirements: {
        general: [
          "Intended for decision-makers and influencers who want to develop skills and networks through specialist courses at Australian education providers",
          "Participants complete an individual/group Award Project to apply their learning in their home organisation and community",
          "Specific requirements follow the official call for the relevant course on the Australia Awards in Indonesia page",
        ],
        academic: [],
        documents: ["Application documents follow the official call for the relevant course (see official link)"],
      },
      notes: [
        "The Short Courses 2027–2028 list is TBC; AAI/DFAT may change course titles or cancel courses without notice.",
        "A tender (RFT) for additional course providers may be announced without prior notice, subject to DFAT approval.",
      ],
      testimonials: [
        {
          role: "Social Protection Policy Short Course alumnus — Head of the Research and Development Centre for Informatics Applications and IKP (Public Information and Communication), Ministry of Communication and Informatics of the Republic of Indonesia",
          text: "After studying Australian social protection policy and discussing with experts, his Award Project produced an interactive dashboard that has been used to prepare policy briefs in five regencies.",
        },
      ],
    },
  },
  {
    id: "koneksi-research-grants",
    name: "KONEKSI Research Grants",
    provider: "KONEKSI (Cowater International)",
    providerType: "Didukung Pemerintah Australia, dilaksanakan Cowater International",
    country: "AU",
    category: "Riset & kolaborasi",
    destination: "Indonesia–Australia",
    fundingNote: null,
    summary:
      "KONEKSI memfasilitasi peluang grant kolaboratif riset antara Indonesia dan Australia melalui halaman Collaborative Grant Opportunities resminya. Mitra institusi yang ditampilkan KONEKSI meliputi Bappenas, BRIN, Kemdiktisaintek, dan DFAT. Panggilan aktif, tema, dan tenggat diumumkan pada halaman peluang resmi KONEKSI.",
    fieldOfStudy: [],
    meta: [
      ["Jenis program", "Grant kolaborasi riset Indonesia–Australia"],
      ["Pelaksana", "Cowater International (didukung Pemerintah Australia)"],
      ["Mitra institusi", "Bappenas · BRIN · Kemdiktisaintek · DFAT"],
    ],
    benefits: [],
    requirements: {
      general: [
        "Mengikuti tema, kriteria, dan tenggat pada panggilan aktif di halaman Collaborative Grant Opportunities KONEKSI",
        "Periksa tautan resmi untuk peluang yang sedang dibuka sebelum mengajukan",
      ],
      academic: [],
      documents: [],
    },
    notes: [
      "Daftar peluang KONEKSI dimuat dinamis (JavaScript) sehingga tenggat per panggilan tidak terbaca saat pemeriksaan data (16 Des 2026); verifikasi langsung pada tautan resmi.",
    ],
    dates: { opensAt: null, deadline: null, announcement: null, studyStart: null },
    callStatus: "unknown",
    officialUrl: "https://koneksi-kpp.id/en/opportunities",
    applicationUrl: null,
    guidelineUrl: null,
    extraLinks: [],
    testimonials: [
      {
        name: "Dr Miftadi Sudjai — Telkom University",
        role: "Tim Flood-Eye (Telkom University × University of Wollongong × BPBD Semarang)",
        text: "Sistem Flood-Eye memantau kondisi sungai dengan sensor radar, kamera, dan AI untuk peringatan banjir lebih dini di Semarang; kolaborasi ini membangun jalur menuju pemanfaatan oleh pemerintah kota. Limpasan dari dataran tinggi dapat mencapai sungai dalam 45 menit — setiap menit berarti bagi kesiapsiagaan warga.",
        sourceUrl:
          "https://koneksi-kpp.id/a-step-forward-for-research-driven-resilience-in-semarang",
        featured: true,
      },
    ],
    sourceCheckedAt: "2026-12-16",
    en: {
      providerType: "Supported by the Australian Government, delivered by Cowater International",
      category: "Research & collaboration",
      summary:
        "KONEKSI facilitates collaborative research grant opportunities between Indonesia and Australia through its official Collaborative Grant Opportunities page. Institutional partners featured by KONEKSI include Bappenas, BRIN, Kemdiktisaintek, and DFAT. Active calls, themes, and deadlines are announced on KONEKSI's official opportunities page.",
      meta: [
        ["Program type", "Indonesia–Australia collaborative research grants"],
        ["Deliverer", "Cowater International (supported by the Australian Government)"],
        ["Institutional partners", "Bappenas · BRIN · Kemdiktisaintek · DFAT"],
      ],
      requirements: {
        general: [
          "Follow the themes, criteria, and deadlines on the active calls on KONEKSI's Collaborative Grant Opportunities page",
          "Check the official link for currently open opportunities before applying",
        ],
        academic: [],
        documents: [],
      },
      notes: [
        "The KONEKSI opportunities list loads dynamically (JavaScript) so per-call deadlines could not be read when the data was checked (16 Dec 2026); verify directly via the official link.",
      ],
      testimonials: [
        {
          role: "Flood-Eye team (Telkom University × University of Wollongong × BPBD Semarang)",
          text: "The Flood-Eye system monitors river conditions with radar sensors, cameras, and AI for earlier flood warnings in Semarang; this collaboration is building a pathway towards use by the city government. Runoff from the highlands can reach the river within 45 minutes — every minute matters for community preparedness.",
        },
      ],
    },
  },
  {
    id: "anu-smeru-crg",
    name: "ANU Indonesia Project — SMERU Collaborative Research Grants",
    provider: "ANU Indonesia Project & SMERU Research Institute",
    providerType: "ANU Indonesia Project dan SMERU Research Institute",
    country: "AU",
    category: "Riset & kolaborasi",
    destination: "Indonesia–Australia",
    fundingNote: "Hingga AUD 10.000 per proyek (putaran 2024–2025)",
    summary:
      "Inisiatif bersama ANU Indonesia Project dan SMERU Research Institute untuk mengidentifikasi serta mengembangkan peneliti Indonesia yang sedang muncul, menstimulasi hubungan antara institusi Indonesia dan Australia, dan mendukung proyek riset berkualitas yang dipimpin peneliti Indonesia emerging/early career. Penerima terbaru yang tercantum pada halaman resmi adalah kohort 2024–2025.",
    fieldOfStudy: [
      "Trade and industry",
      "Politics and governance",
      "Agriculture, resources and the environment",
      "Climate change",
      "Poverty and inequality",
      "Gender equality, disability and social inclusion",
    ],
    meta: [
      ["Jenis program", "Grant riset kolaboratif Indonesia–Australia"],
      ["Batas pendanaan", "Hingga AUD 10.000 per proyek"],
      ["Durasi proyek", "Maksimal 12 bulan"],
    ],
    benefits: [
      "Pendanaan hingga AUD 10.000 per proyek (putaran 2024–2025)",
      "Pembayaran dua tahap: 50% di awal proyek, dan 50% setelah laporan riset, laporan keuangan, dan bukti pengeluaran disampaikan",
      "Pengalaman riset kolaboratif Indonesia–Australia bagi peneliti Indonesia awal karier",
    ],
    requirements: {
      general: [
        "Lead applicant adalah peneliti Indonesia emerging/early career yang berbasis di institusi Indonesia; co-applicant dapat berupa peneliti established dari institusi Indonesia atau Australia",
        "Tim riset tidak wajib menyertakan akademisi/institusi Australia, tetapi usulan dengan kolaborasi Australia mendapatkan prioritas",
        "Usulan selaras dengan tema utama riset Indonesia Project dan memuat lensa gender serta inklusi (GEDSI); perempuan, peneliti disabilitas, dan peneliti dari latar beragam didorong untuk melamar",
      ],
      academic: [
        "Emerging researcher adalah peneliti dengan pengalaman kerja akademik/riset maksimal 7 tahun setelah menyelesaikan pelatihan riset pascasarjana",
      ],
      documents: ["Mengikuti ANU Indonesia Project–SMERU Grant Conditions pada tautan panduan resmi"],
    },
    notes: [
      "Tidak ada tenggat panggilan aktif yang tercantum pada halaman resmi saat data diperiksa (16 Des 2026); pantau halaman resmi untuk putaran berikutnya.",
      "Nilai pendanaan, durasi, dan syarat di atas mengikuti Conditions of Award Mei 2024 untuk putaran 2024–2025; periksa ketentuan putaran terbaru pada halaman resmi. Pada putaran 2024–2025, staf akademik ANU Indonesia Project tidak eligible untuk dimasukkan dalam proposal.",
      "Kontak ANU Indonesia Project: Indonesia.Project@anu.edu.au.",
    ],
    dates: { opensAt: null, deadline: null, announcement: null, studyStart: null },
    callStatus: "unknown",
    officialUrl: "https://www.indonesiaproject.net/collaborative-research-grants",
    applicationUrl: null,
    guidelineUrl: "https://www.indonesiaproject.net/s/CRG-Terms-and-Conditions.pdf",
    extraLinks: [],
    testimonials: [
      {
        name: "Prananda Luffiansyah Malasan (ITB) & Jeffrey Neilson (University of Sydney)",
        role: "Penerima ANU–SMERU Collaborative Research Grants 2024–2025",
        text: "Meneliti dampak budaya konsumsi kopi terhadap rantai nilai kopi di Australia dan Indonesia (“Have a cup of culture?”) sebagai riset kolaboratif Indonesia–Australia.",
        sourceUrl: "https://www.indonesiaproject.net/collaborative-research-grants",
      },
      {
        name: "Riswandi (Universitas Syiah Kuala) & Kate Sollis (University of Tasmania)",
        role: "Penerima ANU–SMERU Collaborative Research Grants 2024–2025",
        text: "Meneliti dampak jangka panjang guncangan iklim terhadap kesejahteraan penyandang disabilitas di Indonesia — bukti dari konteks Indonesia untuk kebijakan yang lebih inklusif.",
        sourceUrl: "https://www.indonesiaproject.net/collaborative-research-grants",
      },
    ],
    sourceCheckedAt: "2026-12-16",
    en: {
      providerType: "ANU Indonesia Project and SMERU Research Institute",
      category: "Research & collaboration",
      fundingNote: "Up to AUD 10,000 per project (2024–2025 round)",
      summary:
        "A joint initiative of the ANU Indonesia Project and SMERU Research Institute to identify and develop emerging Indonesian researchers, stimulate relationships between Indonesian and Australian institutions, and support quality research projects led by emerging/early-career Indonesian researchers. The most recent recipients listed on the official page are the 2024–2025 cohort.",
      meta: [
        ["Program type", "Indonesia–Australia collaborative research grants"],
        ["Funding limit", "Up to AUD 10,000 per project"],
        ["Project duration", "Maximum 12 months"],
      ],
      benefits: [
        "Funding of up to AUD 10,000 per project (2024–2025 round)",
        "Two-stage payment: 50% at the start of the project, and 50% after the research report, financial report, and proof of expenditure are submitted",
        "Indonesia–Australia collaborative research experience for early-career Indonesian researchers",
      ],
      requirements: {
        general: [
          "The lead applicant is an emerging/early-career Indonesian researcher based at an Indonesian institution; co-applicants may be established researchers from Indonesian or Australian institutions",
          "The research team is not required to include an Australian academic/institution, but proposals with Australian collaboration are prioritised",
          "Proposals align with the Indonesia Project's main research themes and include a gender and inclusion (GEDSI) lens; women, researchers with disability, and researchers from diverse backgrounds are encouraged to apply",
        ],
        academic: [
          "An emerging researcher is a researcher with a maximum of 7 years of academic/research work experience after completing postgraduate research training",
        ],
        documents: ["Follow the ANU Indonesia Project–SMERU Grant Conditions at the official guideline link"],
      },
      notes: [
        "No active call deadline was listed on the official page when the data was checked (16 Dec 2026); monitor the official page for the next round.",
        "The funding values, duration, and conditions above follow the May 2024 Conditions of Award for the 2024–2025 round; check the terms of the latest round on the official page. In the 2024–2025 round, ANU Indonesia Project academic staff were not eligible to be included in proposals.",
        "Contact for the ANU Indonesia Project: Indonesia.Project@anu.edu.au.",
      ],
      testimonials: [
        {
          role: "ANU–SMERU Collaborative Research Grants recipient 2024–2025",
          text: "Researching the cultural impact of coffee consumption on coffee value chains in Australia and Indonesia (“Have a cup of culture?”) as collaborative Indonesia–Australia research.",
        },
        {
          role: "ANU–SMERU Collaborative Research Grants recipient 2024–2025",
          text: "Researching the long-term impact of climate shocks on the wellbeing of people with disability in Indonesia — evidence from the Indonesian context for more inclusive policy.",
        },
      ],
    },
  },
  {
    id: "grantconnect",
    name: "Current Grant Opportunity — Australia (GrantConnect)",
    provider: "Pemerintah Australia — GrantConnect",
    providerType: "Department of Finance (GrantConnect)",
    country: "AU",
    category: "Direktori peluang",
    destination: "Australia",
    fundingNote: "Mengikuti masing-masing peluang",
    summary:
      "GrantConnect adalah sistem informasi grant Pemerintah Australia yang mempublikasikan peluang grant terkini dan mendatang (forecast & current) serta hibah yang diberikan secara terpusat. Setiap peluang memiliki penyedia, persyaratan, dan tenggat masing-masing, sehingga portal ini berfungsi sebagai direktori — bukan satu skema dengan satu deadline tunggal.",
    fieldOfStudy: [],
    meta: [
      ["Jenis layanan", "Direktori peluang grant Pemerintah Australia"],
      ["Cakupan", "Forecast opportunities, current opportunities, dan grant awards"],
    ],
    benefits: [],
    requirements: {
      general: [
        "Ikuti syarat dan tenggat pada halaman detail masing-masing peluang di GrantConnect",
        "Gunakan pencarian/filter peluang pada tautan resmi untuk menemukan grant yang sesuai",
      ],
      academic: [],
      documents: [],
    },
    notes: ["Tenggat berbeda-beda per peluang; tidak ada satu tanggal deadline untuk seluruh portal."],
    dates: { opensAt: null, deadline: null, announcement: null, studyStart: null },
    callStatus: "rolling",
    officialUrl: "https://www.grants.gov.au",
    applicationUrl: "https://www.grants.gov.au/Go/List",
    guidelineUrl: null,
    extraLinks: [
      { label: "Current opportunities", url: "https://www.grants.gov.au/Go/List" },
      { label: "Forecast opportunities", url: "https://www.grants.gov.au/Fo/List" },
    ],
    sourceCheckedAt: "2026-12-16",
    en: {
      provider: "Australian Government — GrantConnect",
      category: "Opportunity directory",
      fundingNote: "Varies by opportunity",
      summary:
        "GrantConnect is the Australian Government's grants information system that publishes upcoming and current grant opportunities (forecast & current) and awarded grants centrally. Each opportunity has its own provider, requirements, and deadlines, so this portal functions as a directory — not a single scheme with one deadline.",
      meta: [
        ["Service type", "Australian Government grant opportunities directory"],
        ["Coverage", "Forecast opportunities, current opportunities, and grant awards"],
      ],
      requirements: {
        general: [
          "Follow the requirements and deadlines on the detail page of each opportunity on GrantConnect",
          "Use the opportunity search/filter at the official link to find matching grants",
        ],
        academic: [],
        documents: [],
      },
      notes: ["Deadlines differ by opportunity; there is no single deadline date for the whole portal."],
    },
  },
];
