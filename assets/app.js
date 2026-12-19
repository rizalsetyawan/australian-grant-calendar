/*
 * Australian Grant Calendar — logika tampilan.
 *
 * Dua mode dalam satu berkas:
 * - Beranda (index.html): satu baris ringkas per grant, tautan ke detail.html?id=…
 * - Detail (detail.html?id=…): informasi lengkap satu grant + daftar grant lain.
 *
 * Data dibaca dari window.AUSTRALIAN_GRANTS (data/grants.js).
 * Status, hitung mundur, dan sortir selalu dihitung dari tanggal di data.
 */
(function () {
  "use strict";

  var STORAGE_KEY = "australian-grant-calendar-saved";
  var LANG_KEY = "australian-grant-calendar-language";
  var grants = Array.isArray(window.AUSTRALIAN_GRANTS) ? window.AUSTRALIAN_GRANTS : [];
  var savedIds = loadSaved();

  /* ---------- Bahasa antarmuka (Indonesia / English) ---------- */
  var I18N = {
    id: {
      docTitleHome: "Australian Grant Calendar",
      docTitleDetail: "Detail Grant — Australian Grant Calendar",
      metaDescHome: "Daftar grant dan peluang pendanaan Australia beserta tanggal, penyedia, manfaat, persyaratan, dan tautan resmi.",
      metaDescDetail: "Detail lengkap grant: tanggal, penyedia, manfaat, persyaratan, catatan penting, dan tautan resmi.",
      skipHome: "Lewati ke daftar grant",
      skipDetail: "Lewati ke isi detail",
      transitionLoading: "Memuat…",
      brandAria: "Australian Grant Calendar — beranda",
      countryNavAria: "Negara tujuan grant",
      langGroupAria: "Pilih bahasa",
      heroPillText: "Direktori pendanaan resmi",
      heroTitleA: "Semua peluang grant Australia,",
      heroTitleB: "dalam satu tempat.",
      heroDescPre: "Tanggal, persyaratan, manfaat, dan tautan resmi dari penyedia — ",
      heroDescStrong: "diperiksa langsung dari situs resminya",
      heroDescPost: ", lalu dihitung status dan hitung mundurnya untuk Anda.",
      heroBtnList: "Lihat daftar grant",
      heroBtnHow: "Cara membaca status",
      statsAria: "Ringkasan direktori",
      statTotal: "grant terdaftar",
      statOpenLabel: "peluang berjalan",
      statChecked: "terakhir diperiksa",
      statCheckedDate: "16 Des 2026",
      filterAria: "Pencarian dan filter grant",
      searchLabel: "Pencarian",
      searchPlaceholder: "Cari nama grant, penyedia, atau bidang…",
      categoryLabel: "Jenis program",
      catAll: "Semua jenis",
      statusLabel: "Status",
      statusAll: "Semua status",
      status_open: "Sedang dibuka",
      status_notyet: "Belum dibuka",
      status_soon: "Tutup ≤30 hari",
      status_closed: "Sudah ditutup",
      status_unknown: "Tanggal belum diumumkan",
      status_rolling: "Peluang berjalan",
      "status_per-course": "Tanggal per kursus",
      sortLabel: "Urutan",
      sortDeadline: "Deadline terdekat",
      sortName: "A–Z",
      savedToggleText: "Koleksi saya",
      emptyTitle: "Tidak ada grant yang cocok",
      emptyText: "Tidak ada beasiswa yang cocok dengan filter. Ubah kata kunci atau longgarkan filter.",
      emptyReset: "Atur ulang filter",
      noscriptHomePre: "Daftar grant membutuhkan JavaScript untuk menghitung status dan hitung mundur dari tanggal. Data grant tersedia pada berkas ",
      noscriptHomePost: ".",
      testiAria: "Cerita dan hasil penerima grant",
      testiEyebrow: "Cerita penerima",
      testiTitle: "Apa yang dihasilkan para penerima",
      testiIntro: "Contoh nyata dari halaman resmi para penyelenggara — diparafrasekan dari sumbernya, dengan tautan langsung ke halaman asal.",
      bandEyebrow: "Cara membaca halaman ini",
      bandTitle: "Status dihitung dari tanggal resmi penyedia",
      band1Title: "Sedang dibuka",
      band1Text: "Tanggal buka sudah lewat dan deadline belum lewat — atau peluang berjalan tanpa satu tenggat tunggal, seperti portal direktori.",
      band2Title: "Belum dibuka",
      band2Text: "Tanggal pendaftaran sudah diumumkan penyedia, tetapi masa pengajuan belum dimulai. Hitung mundur tetap ditampilkan menuju deadline.",
      band3Title: "Belum diumumkan",
      band3Text: "Penyedia belum mengumumkan tanggal panggilan terbaru. Tautan resminya tetap kami cantumkan untuk Anda pantau langsung.",
      bandBtnText: "Buka direktori GrantConnect",
      footerTextHome: "Tanggal, cakupan manfaat, dan persyaratan final ditetapkan oleh masing-masing penyedia beasiswa. Data pada halaman ini bersumber dari halaman resmi masing-masing penyedia, terakhir diperiksa 16 Desember 2026 — verifikasi langsung pada tautan resmi penyedia sebelum mengajukan aplikasi. Bagian yang belum diumumkan oleh penyedia ditandai “Belum diumumkan”, bukan diisi perkiraan.",
      footerTextDetail: "Tanggal, cakupan manfaat, dan persyaratan final ditetapkan oleh masing-masing penyedia beasiswa. Verifikasi langsung pada tautan resmi penyedia sebelum mengajukan aplikasi.",
      backLinkText: "Kembali ke semua grant",
      detailLoading: "Memuat detail grant…",
      relatedAria: "Grant lainnya di Australia",
      relatedTitle: "Grant lainnya",
      noscriptDetailPre: "Detail grant membutuhkan JavaScript. Data grant tersedia pada berkas ",
      noscriptDetailPost: ".",
      dl_rolling_main: "Tenggat mengikuti peluang",
      dl_percourse_main: "Tanggal mengikuti kursus",
      dl_percourse_sub: "Kursus 2027–2028",
      closed_long: "Pendaftaran ditutup",
      closed_next: "Pantau putaran berikutnya",
      deadline_unknown: "Deadline belum diumumkan",
      today: "Hari ini",
      notyet_suffix: " · belum dibuka",
      close_prefix: "Tutup ",
      meta_provider: "Penyedia",
      meta_destination: "Tujuan",
      meta_category: "Jenis program",
      meta_field: "Bidang studi",
      meta_opens: "Dibuka",
      meta_deadline: "Deadline",
      meta_announcement: "Pengumuman hasil",
      meta_studystart: "Mulai studi",
      not_announced: "Belum diumumkan",
      save: "Simpan",
      saved: "Tersimpan",
      detail_btn: "Detail lengkap",
      testi_link: "Lihat grant ini",
      notfound_title: "Grant tidak ditemukan",
      notfound_text: "Tautan detail ini tidak cocok dengan grant mana pun. Kembali ke daftar grant untuk memilih yang lain.",
      notfound_btn: "Kembali ke semua grant",
      notfound_doc: "Grant tidak ditemukan — Australian Grant Calendar",
      official_btn: "Kunjungi situs resmi",
      official_missing: "Tautan resmi belum tersedia",
      calendar_btn: "Tambah ke kalender (.ics)",
      calendar_disabled_title: "Tanggal pendaftaran belum tersedia",
      sec_benefits: "Manfaat",
      sec_notes: "Catatan penting",
      sec_requirements: "Persyaratan lengkap",
      req_general: "Umum",
      req_academic: "Akademik & bahasa",
      req_documents: "Dokumen wajib",
      sec_testimonials: "Cerita & hasil penerima",
      sec_courses: "Daftar kursus 2027–2028",
      course_col_title: "Judul kursus",
      course_col_year: "Tahun delivery (TBC)",
      source_official: "Sumber resmi",
      timeline_title: "Linimasa pendaftaran",
      tl_opens: "Pendaftaran dibuka",
      tl_deadline: "Deadline aplikasi",
      tl_announcement: "Pengumuman hasil",
      tl_studystart: "Mulai studi",
      links_title: "Tautan resmi",
      link_site: "Situs resmi",
      link_application: "Halaman aplikasi",
      link_guideline: "Unduh panduan",
      link_googlecal: "Tambah ke Google Calendar",
      redirecting: "Mengalihkan ke situs resmi…",
    },
    en: {
      docTitleHome: "Australian Grant Calendar",
      docTitleDetail: "Grant Details — Australian Grant Calendar",
      metaDescHome: "Lists of Australian grants and funding opportunities with dates, providers, benefits, requirements, and official links.",
      metaDescDetail: "Full grant details: dates, provider, benefits, requirements, important notes, and official links.",
      skipHome: "Skip to grant list",
      skipDetail: "Skip to detail content",
      transitionLoading: "Loading…",
      brandAria: "Australian Grant Calendar — home",
      countryNavAria: "Grant destination country",
      langGroupAria: "Choose language",
      heroPillText: "Official funding directory",
      heroTitleA: "Every Australian grant opportunity,",
      heroTitleB: "in one place.",
      heroDescPre: "Dates, requirements, benefits, and official links from providers — ",
      heroDescStrong: "checked directly on their official sites",
      heroDescPost: ", then the status and countdown are calculated for you.",
      heroBtnList: "View grant list",
      heroBtnHow: "How to read statuses",
      statsAria: "Directory summary",
      statTotal: "grants listed",
      statOpenLabel: "open opportunities",
      statChecked: "last checked",
      statCheckedDate: "16 Dec 2026",
      filterAria: "Grant search and filters",
      searchLabel: "Search",
      searchPlaceholder: "Search by grant name, provider, or field…",
      categoryLabel: "Program type",
      catAll: "All types",
      statusLabel: "Status",
      statusAll: "All statuses",
      status_open: "Open now",
      status_notyet: "Not open yet",
      status_soon: "Closes ≤30 days",
      status_closed: "Closed",
      status_unknown: "Date not announced",
      status_rolling: "Open opportunity",
      "status_per-course": "Dates vary by course",
      sortLabel: "Sort",
      sortDeadline: "Nearest deadline",
      sortName: "A–Z",
      savedToggleText: "My collection",
      emptyTitle: "No matching grants",
      emptyText: "No scholarships match the filter. Change the keywords or loosen the filter.",
      emptyReset: "Reset filters",
      noscriptHomePre: "The grant list needs JavaScript to calculate statuses and countdowns from dates. Grant data is available in the file ",
      noscriptHomePost: ".",
      testiAria: "Recipient stories and outcomes",
      testiEyebrow: "Recipient stories",
      testiTitle: "What recipients achieved",
      testiIntro: "Real examples from the organisers' official pages — paraphrased from their sources, with direct links to the originals.",
      bandEyebrow: "How to read this page",
      bandTitle: "Status is calculated from official provider dates",
      band1Title: "Open now",
      band1Text: "The opening date has passed and the deadline has not — or it is a rolling opportunity without a single deadline, such as a directory portal.",
      band2Title: "Not open yet",
      band2Text: "The provider has announced the application dates, but applications have not started yet. The countdown is still shown towards the deadline.",
      band3Title: "Not announced yet",
      band3Text: "The provider has not announced the latest call dates. We still list their official link so you can monitor it directly.",
      bandBtnText: "Open the GrantConnect directory",
      footerTextHome: "Dates, benefit coverage, and final requirements are set by each scholarship provider. Data on this page comes from official provider pages, last checked 16 December 2026 — verify directly via the official provider links before applying. Parts not yet announced by the provider are marked “Not announced yet”, not estimated.",
      footerTextDetail: "Dates, benefit coverage, and final requirements are set by each scholarship provider. Verify directly via the official provider links before applying.",
      backLinkText: "Back to all grants",
      detailLoading: "Loading grant details…",
      relatedAria: "More grants in Australia",
      relatedTitle: "Other grants",
      noscriptDetailPre: "Grant details need JavaScript. Grant data is available in the file ",
      noscriptDetailPost: ".",
      dl_rolling_main: "Deadline depends on the opportunity",
      dl_percourse_main: "Dates depend on the course",
      dl_percourse_sub: "2027–2028 courses",
      closed_long: "Applications closed",
      closed_next: "Watch for the next round",
      deadline_unknown: "Deadline not announced yet",
      today: "Today",
      notyet_suffix: " · not open yet",
      close_prefix: "Closes ",
      meta_provider: "Provider",
      meta_destination: "Destination",
      meta_category: "Program type",
      meta_field: "Field of study",
      meta_opens: "Opens",
      meta_deadline: "Deadline",
      meta_announcement: "Result announcement",
      meta_studystart: "Study starts",
      not_announced: "Not announced yet",
      save: "Save",
      saved: "Saved",
      detail_btn: "Full details",
      testi_link: "View this grant",
      notfound_title: "Grant not found",
      notfound_text: "This detail link does not match any grant. Go back to the grant list to pick another one.",
      notfound_btn: "Back to all grants",
      notfound_doc: "Grant not found — Australian Grant Calendar",
      official_btn: "Visit official site",
      official_missing: "Official link not yet available",
      calendar_btn: "Add to calendar (.ics)",
      calendar_disabled_title: "Application dates not yet available",
      sec_benefits: "Benefits",
      sec_notes: "Important notes",
      sec_requirements: "Full requirements",
      req_general: "General",
      req_academic: "Academic & language",
      req_documents: "Required documents",
      sec_testimonials: "Stories & recipient outcomes",
      sec_courses: "Course list 2027–2028",
      course_col_title: "Course title",
      course_col_year: "Delivery year (TBC)",
      source_official: "Official source",
      timeline_title: "Application timeline",
      tl_opens: "Applications open",
      tl_deadline: "Application deadline",
      tl_announcement: "Results announced",
      tl_studystart: "Studies begin",
      links_title: "Official links",
      link_site: "Official site",
      link_application: "Application page",
      link_guideline: "Download guideline",
      link_googlecal: "Add to Google Calendar",
      redirecting: "Redirecting to the official site…",
    },
  };

  var lang = "id";
  try {
    var storedLang = localStorage.getItem(LANG_KEY);
    if (storedLang === "en" || storedLang === "id") lang = storedLang;
  } catch (e) { /* bahasa default dipakai */ }
  document.documentElement.lang = lang;

  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || I18N.id[key] || key;
  }
  function daysAgoText(n) {
    if (lang === "en") return n === 1 ? "Closed 1 day ago" : "Closed " + n + " days ago";
    return "Sudah ditutup " + n + " hari lalu";
  }
  function daysLeftText(n) {
    if (lang === "en") return n === 1 ? "1 day left" : n + " days left";
    return n + " hari lagi";
  }

  var rerenderers = [];

  function applyStaticLanguage() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });
    document.querySelectorAll("[data-i18n-desc]").forEach(function (el) {
      el.setAttribute("content", t(el.getAttribute("data-i18n-desc")));
    });
    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      var active = btn.getAttribute("data-set-lang") === lang;
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function setLanguage(newLang) {
    if ((newLang !== "id" && newLang !== "en") || newLang === lang) return;
    lang = newLang;
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* abaikan */ }
    document.documentElement.lang = lang;
    STATUS_LABEL = buildStatusLabels();
    fmt = buildFmt();
    applyStaticLanguage();
    rerenderers.forEach(function (fn) { fn(); });
    if (document.getElementById("grant-detail")) initDetail();
  }

  function bindLanguageToggle() {
    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setLanguage(btn.getAttribute("data-set-lang"));
      });
    });
  }

  /* ---------- util tanggal ---------- */
  function parseISODate(iso) {
    if (!iso) return null;
    var p = iso.split("-").map(Number);
    if (p.length !== 3 || p.some(isNaN)) return null;
    return new Date(p[0], p[1] - 1, p[2]);
  }

  function startOfDay(d) {
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }

  function daysBetween(from, to) {
    return Math.round((startOfDay(to) - startOfDay(from)) / 86400000);
  }

  function buildFmt() {
    return new Intl.DateTimeFormat(lang === "en" ? "en-AU" : "id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }
  var fmt = buildFmt();

  function formatDate(iso) {
    var d = parseISODate(iso);
    return d ? fmt.format(d) : null;
  }

  /* ---------- status & hitung mundur ---------- */
  function buildStatusLabels() {
    return {
      open: t("status_open"),
      notyet: t("status_notyet"),
      soon: t("status_soon"),
      closed: t("status_closed"),
      unknown: t("status_unknown"),
      rolling: t("status_rolling"),
      "per-course": t("status_per-course"),
    };
  }
  var STATUS_LABEL = buildStatusLabels();

  function computeStatus(grant, today) {
    var deadline = parseISODate(grant.dates && grant.dates.deadline);
    var opens = parseISODate(grant.dates && grant.dates.opensAt);
    var call = grant.callStatus || "unknown";

    if (call === "closed") {
      return { key: "closed", label: STATUS_LABEL.closed, urgency: "closed", days: null };
    }
    if (deadline) {
      var diff = daysBetween(today, deadline);
      if (diff < 0) {
        return { key: "closed", label: STATUS_LABEL.closed, urgency: "closed", days: diff };
      }
      if (opens && daysBetween(today, opens) > 0) {
        return { key: "notyet", label: STATUS_LABEL.notyet, urgency: "normal", days: diff };
      }
      if (diff <= 7) {
        return { key: "soon", label: STATUS_LABEL.soon, urgency: "urgent", days: diff };
      }
      if (diff <= 30) {
        return { key: "soon", label: STATUS_LABEL.soon, urgency: "soon", days: diff };
      }
      return { key: "open", label: STATUS_LABEL.open, urgency: "normal", days: diff };
    }
    if (call === "rolling" || call === "per-course") {
      return { key: call, label: STATUS_LABEL[call], urgency: "unknown", days: null };
    }
    return { key: "unknown", label: STATUS_LABEL.unknown, urgency: "unknown", days: null };
  }

  function matchesStatusFilter(computed, value) {
    if (!value) return true;
    if (value === "open") {
      return computed.key === "open" || computed.key === "rolling" || computed.key === "per-course";
    }
    return computed.key === value;
  }

  /* ---------- penyimpanan lokal ---------- */
  function loadSaved() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(arr) ? arr : []);
    } catch (e) {
      return new Set();
    }
  }

  function persistSaved() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(savedIds)));
    } catch (e) {
      /* penyimpanan tidak tersedia — koleksi hanya berlaku selama sesi */
    }
  }

  function toggleSaved(id) {
    if (savedIds.has(id)) savedIds.delete(id);
    else savedIds.add(id);
    persistSaved();
    return savedIds.has(id);
  }

  /* ---------- escaping ---------- */
  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ---------- kalender (.ics & Google) ---------- */
  function icsDate(date) {
    function pad(n) { return String(n).padStart(2, "0"); }
    return date.getFullYear() + pad(date.getMonth() + 1) + pad(date.getDate());
  }

  function downloadICS(grant) {
    var deadline = parseISODate(grant.dates.deadline);
    if (!deadline) return;
    var end = new Date(deadline);
    end.setDate(end.getDate() + 1);
    var lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Australian Grant Calendar//ID",
      "BEGIN:VEVENT",
      "UID:" + grant.id + "@australian-grant-calendar",
      "DTSTAMP:" + icsDate(new Date()) + "T000000",
      "DTSTART;VALUE=DATE:" + icsDate(deadline),
      "DTEND;VALUE=DATE:" + icsDate(end),
      "SUMMARY:Deadline " + grant.name,
      "DESCRIPTION:" + grant.name + " — " + grant.provider + ". " + (grant.officialUrl || ""),
      "URL:" + (grant.officialUrl || ""),
      "END:VEVENT",
      "END:VCALENDAR",
    ];
    var blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "deadline-" + grant.id + ".ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function googleCalendarUrl(grant) {
    var deadline = parseISODate(grant.dates.deadline);
    if (!deadline) return null;
    var end = new Date(deadline);
    end.setDate(end.getDate() + 1);
    var params = new URLSearchParams({
      action: "TEMPLATE",
      text: "Deadline " + grant.name,
      dates: icsDate(deadline) + "/" + icsDate(end),
      details: grant.name + " — " + grant.provider + "\n" + (grant.officialUrl || ""),
    });
    return "https://calendar.google.com/calendar/render?" + params.toString();
  }

  /* ---------- potongan render bersama ---------- */
  function deadlineBlockHTML(grant, computed) {
    var deadline = parseISODate(grant.dates && grant.dates.deadline);
    var cls = "deadline-block";
    if (computed.urgency === "urgent") cls += " is-urgent";
    else if (computed.urgency === "soon") cls += " is-soon";
    else if (computed.key === "closed") cls += " is-closed";
    else if (!deadline) cls += " is-unknown";

    var main, sub;
    if (computed.key === "rolling") {
      main = t("dl_rolling_main");
      sub = t("status_rolling");
    } else if (computed.key === "per-course") {
      main = t("dl_percourse_main");
      sub = t("dl_percourse_sub");
    } else if (!deadline && computed.key === "closed") {
      main = t("closed_long");
      sub = t("closed_next");
    } else if (!deadline) {
      main = t("deadline_unknown");
      sub = computed.label;
    } else if (computed.key === "closed") {
      main = t("close_prefix") + formatDate(grant.dates.deadline);
      sub =
        computed.days != null && computed.days < 0
          ? daysAgoText(Math.abs(computed.days))
          : t("closed_long");
    } else {
      main = t("close_prefix") + formatDate(grant.dates.deadline);
      sub = computed.days === 0 ? t("today") : daysLeftText(computed.days);
      if (computed.key === "notyet") sub += t("notyet_suffix");
    }
    return (
      '<div class="' + cls + '" aria-label="' + esc(main + ". " + sub) + '">' +
      '<div class="deadline-main">' + esc(main) + "</div>" +
      '<div class="deadline-sub">' + esc(sub) + "</div>" +
      "</div>"
    );
  }

  function metaItems(grant, computed) {
    var items = [];
    function add(label, value, emptyText) {
      items.push({ label: label, value: value, emptyText: emptyText || null });
    }
    add(t("meta_provider"), grant.provider);
    add(t("meta_destination"), grant.destination);
    add(t("meta_category"), grant.category);
    if (grant.fieldOfStudy && grant.fieldOfStudy.length) {
      add(t("meta_field"), grant.fieldOfStudy.join(" · "));
    }
    (grant.meta || []).forEach(function (pair) {
      if (pair && pair[1]) add(pair[0], pair[1]);
    });
    add(t("meta_opens"), formatDate(grant.dates && grant.dates.opensAt), t("not_announced"));
    var deadline = formatDate(grant.dates && grant.dates.deadline);
    var deadlineEmpty =
      computed && computed.key === "closed" && !deadline ? t("closed_long") : t("not_announced");
    add(t("meta_deadline"), deadline, deadlineEmpty);
    var announcement = formatDate(grant.dates && grant.dates.announcement);
    if (announcement) add(t("meta_announcement"), announcement);
    var studyStart = formatDate(grant.dates && grant.dates.studyStart);
    if (studyStart) add(t("meta_studystart"), studyStart);
    return items;
  }

  function listHTML(items) {
    if (!items || !items.length) return "";
    return (
      "<ul>" +
      items.map(function (item) { return "<li>" + esc(item) + "</li>"; }).join("") +
      "</ul>"
    );
  }

  function detailUrl(grant) {
    return "detail.html?id=" + encodeURIComponent(grant.id);
  }

  /* Versi grant sesuai bahasa aktif: field di objek `en` menimpa field utama.
     Testimoni & extraLinks digabung per indeks (cukup role/text/label). */
  function localizeGrant(grant) {
    if (!grant || lang !== "en" || !grant.en) return grant;
    var copy = Object.assign({}, grant, grant.en);
    delete copy.en;
    if (grant.en.testimonials && grant.testimonials) {
      copy.testimonials = grant.testimonials.map(function (tm, i) {
        return Object.assign({}, tm, grant.en.testimonials[i] || {});
      });
    }
    if (grant.en.extraLinks && grant.extraLinks) {
      copy.extraLinks = grant.extraLinks.map(function (lk, i) {
        return Object.assign({}, lk, grant.en.extraLinks[i] || {});
      });
    }
    return copy;
  }

  /* ---------- Animasi muncul saat digulir ---------- */
  var revealObserver = null;
  function observeReveals(root) {
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var scope = root && root.querySelectorAll ? root : document;
    if (!scope.querySelectorAll) return;
    document.body.classList.add("has-reveal");
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              var el = entry.target;
              el.classList.add("inview");
              revealObserver.unobserve(el);
              setTimeout(function () { el.style.transitionDelay = "0ms"; }, 800);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
      );
    }
    var nodes = scope.querySelectorAll(
      ".grant-row, .testimoni-card, .navy-band, .related-row, .detail-section, .grant-meta, .grant-full .grant-head, .detail-actions, .grant-summary"
    );
    Array.prototype.forEach.call(nodes, function (el, i) {
      if (el.dataset.revealed) return;
      el.dataset.revealed = "1";
      el.classList.add("reveal");
      el.style.transitionDelay = Math.min(i % 4, 3) * 70 + "ms";
      revealObserver.observe(el);
    });
  }

  /* ---------- Tilt 3D kartu (desktop dengan mouse saja) ---------- */
  function initTilt(scope) {
    if (!window.matchMedia) return;
    if (!window.matchMedia("(min-width: 900px) and (hover: hover) and (pointer: fine)").matches) return;
    if (typeof prefersReduced !== "undefined" && prefersReduced) return;
    var root = scope && scope.querySelectorAll ? scope : document;
    if (!root.querySelectorAll) return;
    Array.prototype.forEach.call(
      root.querySelectorAll(".grant-row, .testimoni-card, .grant-meta"),
      function (el) {
        if (el.dataset.tilt) return;
        el.dataset.tilt = "1";
        el.addEventListener("mousemove", function (event) {
          var rect = el.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          var px = (event.clientX - rect.left) / rect.width;
          var py = (event.clientY - rect.top) / rect.height;
          var rotateX = (0.5 - py) * 6;
          var rotateY = (px - 0.5) * 7;
          el.style.transform =
            "perspective(950px) rotateX(" + rotateX.toFixed(2) + "deg) rotateY(" +
            rotateY.toFixed(2) + "deg) translateY(-2px)";
          el.style.setProperty("--mx", Math.round(px * 100) + "%");
          el.style.setProperty("--my", Math.round(py * 100) + "%");
        });
        el.addEventListener("mouseleave", function () {
          el.style.transform = "";
        });
      }
    );
  }

  /* ================= MODE BERANDA (ringkas) ================= */
  function homeRowHTML(grant, computed) {
    var saved = savedIds.has(grant.id);
    var infobar = [grant.category, grant.destination];
    if (grant.fundingNote) infobar.push(grant.fundingNote);

    return (
      '<article class="grant-row" data-grant-id="' + esc(grant.id) + '">' +
      '<div class="grant-row-main">' +
      '<span class="grant-provider">' + esc(grant.providerType || grant.provider) + "</span>" +
      '<h2 class="grant-name"><a class="grant-title-link" href="' + esc(detailUrl(grant)) + '">' +
      esc(grant.name) +
      "</a></h2>" +
      '<p class="grant-infobar">' +
      infobar.map(esc).join('<span class="dot" aria-hidden="true">·</span>') +
      "</p>" +
      "</div>" +
      deadlineBlockHTML(grant, computed) +
      '<div class="grant-row-actions">' +
      '<a class="detail-link" href="' + esc(detailUrl(grant)) + '">' + esc(t("detail_btn")) + ' <span class="btn-arr" aria-hidden="true">→</span></a>' +
      '<button type="button" class="text-button save-button" data-action="save" data-grant="' + esc(grant.id) +
      '" aria-pressed="' + (saved ? "true" : "false") + '">' + (saved ? t("saved") : t("save")) + "</button>" +
      "</div>" +
      "</article>"
    );
  }

  function initHome() {
    var els = {
      list: document.getElementById("grant-list"),
      empty: document.getElementById("empty-state"),
      count: document.getElementById("result-count"),
      search: document.getElementById("filter-search"),
      category: document.getElementById("filter-category"),
      status: document.getElementById("filter-status"),
      sort: document.getElementById("filter-sort"),
      savedToggle: document.getElementById("toggle-saved"),
      savedCount: document.getElementById("saved-count"),
      statTotal: document.getElementById("stat-total"),
      statOpen: document.getElementById("stat-open"),
      reset: document.getElementById("reset-filters"),
    };
    if (!els.list) return;

    function searchableText(grant) {
      var parts = [
        grant.name,
        grant.provider,
        grant.providerType,
        grant.category,
        grant.destination,
        grant.fundingNote,
        grant.summary,
        (grant.fieldOfStudy || []).join(" "),
        (grant.meta || []).map(function (p) { return p[0] + " " + p[1]; }).join(" "),
        (grant.benefits || []).join(" "),
        grant.requirements
          ? (grant.requirements.general || []).join(" ") +
            " " + (grant.requirements.academic || []).join(" ") +
            " " + (grant.requirements.documents || []).join(" ")
          : "",
        (grant.notes || []).join(" "),
      ];
      return parts.join(" ").toLowerCase();
    }

    function render(focusSelector) {
      var today = new Date();
      var q = (els.search.value || "").trim().toLowerCase();
      var category = els.category.value;
      var status = els.status.value;
      var savedOnly = els.savedToggle.getAttribute("aria-pressed") === "true";

      var rows = grants
        .map(function (grant) {
          var lg = localizeGrant(grant);
          return { grant: lg, computed: computeStatus(lg, today) };
        })
        .filter(function (row) {
          if (category && row.grant.category !== category) return false;
          if (!matchesStatusFilter(row.computed, status)) return false;
          if (savedOnly && !savedIds.has(row.grant.id)) return false;
          if (q && searchableText(row.grant).indexOf(q) === -1) return false;
          return true;
        });

      if (els.sort.value === "name") {
        rows.sort(function (a, b) { return a.grant.name.localeCompare(b.grant.name, lang === "en" ? "en-AU" : "id-ID"); });
      } else {
        rows.sort(function (a, b) {
          var da = a.grant.dates && a.grant.dates.deadline ? a.grant.dates.deadline : null;
          var db = b.grant.dates && b.grant.dates.deadline ? b.grant.dates.deadline : null;
          if (da && db) return da < db ? -1 : da > db ? 1 : a.grant.name.localeCompare(b.grant.name, lang === "en" ? "en-AU" : "id-ID");
          if (da) return -1;
          if (db) return 1;
          return a.grant.name.localeCompare(b.grant.name, lang === "en" ? "en-AU" : "id-ID");
        });
      }

      els.list.innerHTML = rows
        .map(function (row) { return homeRowHTML(row.grant, row.computed); })
        .join("");
      els.empty.hidden = rows.length > 0;
      els.count.textContent =
        lang === "en"
          ? "Showing " + rows.length + " of " + grants.length + " grants."
          : "Menampilkan " + rows.length + " dari " + grants.length + " grant.";
      updateSavedUI();
      observeReveals(els.list);
      initTilt(els.list);
      if (focusSelector) {
        var el = document.querySelector(focusSelector);
        if (el && !el.disabled) el.focus({ preventScroll: true });
      }
    }

    function updateSavedUI() {
      els.savedCount.hidden = savedIds.size === 0;
      els.savedCount.textContent = savedIds.size ? String(savedIds.size) : "";
    }

    /* opsi kategori dibangun dari data (mengikuti bahasa aktif) */
    function buildCategoryOptions() {
      var current = els.category.value;
      var seen = [];
      grants.forEach(function (g) {
        var c = localizeGrant(g).category;
        if (c && seen.indexOf(c) === -1) seen.push(c);
      });
      els.category.innerHTML = "";
      var allOpt = document.createElement("option");
      allOpt.value = "";
      allOpt.textContent = t("catAll");
      els.category.appendChild(allOpt);
      seen.forEach(function (category) {
        var opt = document.createElement("option");
        opt.value = category;
        opt.textContent = category;
        els.category.appendChild(opt);
      });
      /* pilihan sebelumnya diterjemahkan padanannya di bahasa baru */
      if (current) {
        var match = grants.find(function (g) {
          return g.category === current || (g.en && g.en.category === current);
        });
        els.category.value = match ? localizeGrant(match).category : "";
      }
    }
    buildCategoryOptions();

    els.search.addEventListener("input", function () { render(); });
    els.category.addEventListener("change", function () { render(); });
    els.status.addEventListener("change", function () { render(); });
    els.sort.addEventListener("change", function () { render(); });

    els.savedToggle.addEventListener("click", function () {
      var pressed = els.savedToggle.getAttribute("aria-pressed") === "true";
      els.savedToggle.setAttribute("aria-pressed", String(!pressed));
      render("#toggle-saved");
    });

    els.reset.addEventListener("click", function () {
      els.search.value = "";
      els.category.value = "";
      els.status.value = "";
      els.sort.value = "deadline";
      els.savedToggle.setAttribute("aria-pressed", "false");
      render("#filter-search");
    });

    els.list.addEventListener("click", function (event) {
      var target = event.target.closest("[data-action]");
      if (!target || target.disabled) return;
      var id = target.getAttribute("data-grant");
      if (target.getAttribute("data-action") !== "save" || !id) return;
      var pressed = toggleSaved(id);
      var savedOnly = els.savedToggle.getAttribute("aria-pressed") === "true";
      if (savedOnly) {
        render('[data-action="save"][data-grant="' + id + '"]');
        if (!savedIds.has(id)) {
          var toggleBtn = document.querySelector("#toggle-saved");
          if (toggleBtn) toggleBtn.focus({ preventScroll: true });
        }
      } else {
        target.setAttribute("aria-pressed", String(pressed));
        target.textContent = pressed ? t("saved") : t("save");
        updateSavedUI();
      }
    });

    /* sorotan cerita penerima (yang ditandai featured di data) */
    var testimoniEl = document.getElementById("testimoni-list");
    function renderTestimoni() {
    if (testimoniEl) {
      var featured = [];
      grants.forEach(function (g) {
        var lg = localizeGrant(g);
        (lg.testimonials || []).forEach(function (tm) {
          if (tm.featured) featured.push({ grant: lg, testi: tm });
        });
      });
      testimoniEl.innerHTML = featured
        .map(function (f) {
          return (
            '<article class="testimoni-card">' +
            '<p class="testimoni-text">' + esc(f.testi.text) + "</p>" +
            '<div class="testimoni-meta">' +
            '<p class="testimoni-name">' + esc(f.testi.name) + "</p>" +
            (f.testi.role ? '<p class="testimoni-role">' + esc(f.testi.role) + "</p>" : "") +
            '<a class="testimoni-grant" href="' + esc(detailUrl(f.grant)) + '">' + esc(t("testi_link")) + ' <span aria-hidden="true">→</span></a>' +
            "</div></article>"
          );
        })
        .join("");
      observeReveals(testimoniEl);
      initTilt(testimoniEl);
      if (!featured.length) {
        var sec = testimoniEl.closest(".testimoni");
        if (sec) sec.hidden = true;
      }
    }
    }
    renderTestimoni();
    rerenderers.push(function () { buildCategoryOptions(); render(); renderTestimoni(); });

    /* statistik pembuka: dihitung dari data, bukan ditulis tangan */
    var todayForStats = new Date();
    if (els.statTotal) els.statTotal.textContent = String(grants.length);
    if (els.statOpen) {
      var openish = grants.filter(function (g) {
        var c = computeStatus(g, todayForStats);
        return c.key === "open" || c.key === "rolling" || c.key === "per-course";
      }).length;
      els.statOpen.textContent = String(openish);
    }

    render();
    observeReveals(document);
  }

  /* ================= MODE DETAIL (halaman penuh) ================= */
  function testimonialsHTML(grant) {
    if (!grant.testimonials || !grant.testimonials.length) return "";
    var items = grant.testimonials
      .map(function (item) {
        return (
          '<div class="t-item">' +
          '<p class="t-name">' + esc(item.name) + "</p>" +
          (item.role ? '<p class="t-role">' + esc(item.role) + "</p>" : "") +
          '<p class="t-text">' + esc(item.text) + "</p>" +
          (item.sourceUrl
            ? '<a class="t-source" href="' + esc(item.sourceUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(t("source_official")) + "</a>"
            : "") +
          "</div>"
        );
      })
      .join("");
    return (
      '<section class="detail-section"><h3>' + esc(t("sec_testimonials")) + "</h3>" + items + "</section>"
    );
  }

  function courseListHTML(grant) {
    if (!grant.courseList || !grant.courseList.length) return "";
    var rows = grant.courseList
      .map(function (c) {
        return "<tr><td>" + esc(c.title) + "</td><td>" + esc(c.year) + "</td></tr>";
      })
      .join("");
    return (
      '<section class="detail-section"><h3>' + esc(t("sec_courses")) + "</h3>" +
      '<div class="course-table-wrap"><table class="course-table"><thead><tr><th>' +
      esc(t("course_col_title")) + "</th><th>" + esc(t("course_col_year")) +
      "</th></tr></thead><tbody>" + rows + "</tbody></table></div></section>"
    );
  }

  function timelineHTML(grant) {
    var rows = [];
    function row(iso, label) {
      var formatted = formatDate(iso);
      if (formatted) {
        rows.push('<li><span class="t-date">' + esc(formatted) + "</span> — " + esc(label) + "</li>");
      } else {
        rows.push('<li><span class="t-empty">' + esc(t("not_announced")) + "</span> — " + esc(label) + "</li>");
      }
    }
    row(grant.dates && grant.dates.opensAt, t("tl_opens"));
    row(grant.dates && grant.dates.deadline, t("tl_deadline"));
    row(grant.dates && grant.dates.announcement, t("tl_announcement"));
    row(grant.dates && grant.dates.studyStart, t("tl_studystart"));
    var hasAny =
      grant.dates &&
      (grant.dates.opensAt || grant.dates.deadline || grant.dates.announcement || grant.dates.studyStart);
    if (!hasAny) return "";
    return '<section class="detail-section timeline"><h3>' + esc(t("timeline_title")) + "</h3><ul>" + rows.join("") + "</ul></section>";
  }

  function linksListHTML(grant) {
    var links = [];
    if (grant.officialUrl) links.push({ label: t("link_site"), url: grant.officialUrl });
    if (grant.applicationUrl) links.push({ label: t("link_application"), url: grant.applicationUrl });
    if (grant.guidelineUrl) links.push({ label: t("link_guideline"), url: grant.guidelineUrl });
    (grant.extraLinks || []).forEach(function (l) {
      if (l && l.url && !links.some(function (x) { return x.url === l.url; })) links.push(l);
    });
    var gcal = googleCalendarUrl(grant);
    if (gcal) links.push({ label: t("link_googlecal"), url: gcal });
    if (!links.length) return "";
    return (
      '<section class="detail-section"><h3>' + esc(t("links_title")) + '</h3><div class="link-row">' +
      links
        .map(function (l) {
          return (
            '<a class="text-link" href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' +
            esc(l.label) +
            "</a>"
          );
        })
        .join("") +
      "</div></section>"
    );
  }

  function relatedRowHTML(grant, today) {
    var computed = computeStatus(grant, today);
    var deadline = grant.dates && grant.dates.deadline;
    var right = deadline
      ? t("close_prefix") + formatDate(deadline)
      : computed.key === "closed"
        ? t("closed_long")
        : computed.key === "rolling"
          ? t("status_rolling")
          : computed.key === "per-course"
            ? t("status_per-course")
            : t("not_announced");
    return (
      '<a class="related-row" href="' + esc(detailUrl(grant)) + '">' +
      "<span class=\"related-name\">" + esc(grant.name) + "</span>" +
      '<span class="related-meta">' + esc(grant.category) + " · " + esc(right) + "</span>" +
      "</a>"
    );
  }

  function initDetail() {
    var container = document.getElementById("grant-detail");
    var relatedList = document.getElementById("related-list");
    if (!container) return;

    var id = new URLSearchParams(location.search).get("id");
    var grant = localizeGrant(grants.find(function (g) { return g.id === id; }));

    if (!grant) {
      container.innerHTML =
        '<div class="empty-state"><h2>' + esc(t("notfound_title")) + "</h2>" +
        "<p>" + esc(t("notfound_text")) + "</p>" +
        '<a class="text-link" href="index.html">' + esc(t("notfound_btn")) + "</a></div>";
      document.title = t("notfound_doc");
      if (relatedList) {
        var nowDate = new Date();
        relatedList.innerHTML = grants
          .map(function (g) { return relatedRowHTML(localizeGrant(g), nowDate); })
          .join("");
      }
      observeReveals(document);
      return;
    }

    var today = new Date();
    var computed = computeStatus(grant, today);
    document.title = grant.name + " — Australian Grant Calendar";
    var saved = savedIds.has(grant.id);
    var canCalendar = Boolean(grant.dates && grant.dates.deadline);
    var req = grant.requirements || {};

    var meta = metaItems(grant, computed)
      .map(function (item) {
        var value = item.value || item.emptyText;
        var emptyClass = item.value ? "" : ' class="is-empty"';
        return "<div><dt>" + esc(item.label) + "</dt><dd" + emptyClass + ">" + esc(value) + "</dd></div>";
      })
      .join("");

    var infobar = [grant.category, grant.destination];
    if (grant.fundingNote) infobar.push(grant.fundingNote);
    infobar.push(computed.label);

    var reqBlocks = "";
    if ((req.general || []).length) {
      reqBlocks += '<div class="detail-group"><h4>' + esc(t("req_general")) + "</h4>" + listHTML(req.general) + "</div>";
    }
    if ((req.academic || []).length) {
      reqBlocks += '<div class="detail-group"><h4>' + esc(t("req_academic")) + "</h4>" + listHTML(req.academic) + "</div>";
    }
    if ((req.documents || []).length) {
      reqBlocks += '<div class="detail-group"><h4>' + esc(t("req_documents")) + "</h4>" + listHTML(req.documents) + "</div>";
    }

    container.innerHTML =
      '<article class="grant-full">' +
      '<div class="grant-head">' +
      "<div>" +
      '<span class="grant-provider">' + esc(grant.providerType || grant.provider) + "</span>" +
      '<h1 class="detail-name">' + esc(grant.name) + "</h1>" +
      "</div>" +
      deadlineBlockHTML(grant, computed) +
      "</div>" +
      '<p class="grant-infobar">' +
      infobar.map(esc).join('<span class="dot" aria-hidden="true">·</span>') +
      "</p>" +
      '<div class="detail-actions">' +
      (grant.officialUrl
        ? '<a class="button-primary" href="' + esc(grant.officialUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(t("official_btn")) + ' <span class="btn-arr" aria-hidden="true">→</span></a>'
        : '<span class="text-link" aria-disabled="true">' + esc(t("official_missing")) + "</span>") +
      '<button type="button" class="text-button" data-action="save" data-grant="' + esc(grant.id) +
      '" aria-pressed="' + (saved ? "true" : "false") + '">' + (saved ? t("saved") : t("save")) + "</button>" +
      '<button type="button" class="text-button" data-action="calendar" data-grant="' + esc(grant.id) + '"' +
      (canCalendar ? "" : ' disabled title="' + esc(t("calendar_disabled_title")) + '"') +
      ">" + esc(t("calendar_btn")) + "</button>" +
      "</div>" +
      '<p class="grant-summary">' + esc(grant.summary || "") + "</p>" +
      '<dl class="grant-meta">' + meta + "</dl>" +
      courseListHTML(grant) +
      '<div class="detail-columns">' +
      "<div>" +
      ((grant.benefits && grant.benefits.length)
        ? '<section class="detail-section"><h3>' + esc(t("sec_benefits")) + "</h3>" + listHTML(grant.benefits) + "</section>"
        : "") +
      ((grant.notes && grant.notes.length)
        ? '<section class="detail-section"><h3>' + esc(t("sec_notes")) + "</h3>" + listHTML(grant.notes) + "</section>"
        : "") +
      "</div>" +
      "<div>" +
      (reqBlocks
        ? '<section class="detail-section"><h3>' + esc(t("sec_requirements")) + "</h3>" + reqBlocks + "</section>"
        : "") +
      "</div>" +
      "</div>" +
      testimonialsHTML(grant) +
      timelineHTML(grant) +
      linksListHTML(grant) +
      '<p class="grant-checked">' + esc(lang === "en" ? "Last checked " : "Terakhir diperiksa ") +
      esc(formatDate(grant.sourceCheckedAt) || grant.sourceCheckedAt || "—") +
      esc(lang === "en" ? " · source: " : " · sumber: ") + esc(grant.providerType || grant.provider) + "</p>" +
      "</article>";

    if (!container.dataset.listenerBound) {
    container.dataset.listenerBound = "1";
    container.addEventListener("click", function (event) {
      var target = event.target.closest("[data-action]");
      if (!target || target.disabled) return;
      var action = target.getAttribute("data-action");
      if (action === "save") {
        var pressed = toggleSaved(grant.id);
        target.setAttribute("aria-pressed", String(pressed));
        target.textContent = pressed ? t("saved") : t("save");
      } else if (action === "calendar") {
        var currentGrant =
          localizeGrant(grants.find(function (g) { return g.id === grant.id; })) || grant;
        downloadICS(currentGrant);
      }
    });
    }

    if (relatedList) {
      relatedList.innerHTML = grants
        .filter(function (g) { return g.id !== grant.id; })
        .map(function (g) { return relatedRowHTML(localizeGrant(g), today); })
        .join("");
    }
    observeReveals(document);
    initTilt(document);
  }

  /* ---------- Transisi halaman (loader) ---------- */
  var overlayEl = document.getElementById("transition-overlay");
  var overlayLabelEl = document.getElementById("transition-label");
  var prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var transitionBusy = false;

  function showOverlay(label) {
    if (!overlayEl) return;
    if (overlayLabelEl) overlayLabelEl.textContent = label;
    overlayEl.classList.add("is-active");
  }

  function hideOverlay() {
    if (!overlayEl) return;
    overlayEl.classList.remove("is-active");
  }

  /* Loader awal (baru masuk situs) atau tiba dari navigasi internal:
     tampilkan sampai font siap, minimum sebentar, lalu pudar. */
  var docEl = document.documentElement;
  if (
    docEl &&
    docEl.classList &&
    (docEl.classList.contains("page-transitioning") || docEl.classList.contains("page-loading"))
  ) {
    var minWait = new Promise(function (resolve) {
      setTimeout(resolve, prefersReduced ? 0 : 650);
    });
    var fontsReady =
      document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    Promise.all([fontsReady, minWait])
      .then(function () {
        docEl.classList.remove("page-transitioning");
        docEl.classList.remove("page-loading");
        try { sessionStorage.removeItem("agc-transition"); } catch (e) { /* abaikan */ }
      })
      .catch(function () {
        docEl.classList.remove("page-transitioning");
        docEl.classList.remove("page-loading");
      });
  }

  if (document.addEventListener) {
    document.addEventListener("click", function (event) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button > 0) return;
      var link = event.target && event.target.closest ? event.target.closest("a[href]") : null;
      if (!link) return;
      var href = link.getAttribute("href") || "";
      if (!href || href.charAt(0) === "#") return;

      var isExternal = /^https?:\/\//i.test(href) &&
        href.indexOf("127.0.0.1") === -1 && href.indexOf("localhost") === -1;
      var isInternalPage = /(^|\/)detail\.html/.test(href) || /(^|\/)index\.html/.test(href) || href === "index.html";

      if (isExternal) {
        event.preventDefault();
        showOverlay(t("redirecting"));
        window.open(link.href, "_blank", "noopener");
        setTimeout(hideOverlay, prefersReduced ? 0 : 900);
        return;
      }
      if (isInternalPage && !prefersReduced && !transitionBusy) {
        event.preventDefault();
        transitionBusy = true;
        try { sessionStorage.setItem("agc-transition", "1"); } catch (e) { /* abaikan */ }
        var card = link.closest ? link.closest(".grant-row") : null;
        if (card && !card.classList.contains("is-flipping")) {
          /* Kartu berputar 180° (belakang putih polos), lalu zoom memenuhi layar,
             baru pindah ke halaman detail */
          var rect = card.getBoundingClientRect();
          var cardW = card.offsetWidth || rect.width;
          var cardH = card.offsetHeight || rect.height;
          if (cardW && cardH && rect.width) {
            /* Skala wajib menutupi SELURUH layar dari titik tengah kartu,
               di mana pun posisi kartu di layar (atas, tengah, atau bawah).
               Jarak terjauh dari tengah kartu ke tepi layar menentukan skala. */
            var cx = rect.left + rect.width / 2;
            var cy = rect.top + rect.height / 2;
            var vw = window.innerWidth;
            var vh = window.innerHeight;
            var zoomX = (2 * Math.max(cx, vw - cx)) / cardW;
            var zoomY = (2 * Math.max(cy, vh - cy)) / cardH;
            var zoom = Math.max(zoomX, zoomY) * 1.06;
            card.style.setProperty("--flip-zoom", zoom.toFixed(2));
          }
          document.documentElement.classList.add("is-card-flipping");
          card.classList.add("is-flipping");
          setTimeout(function () { window.location.href = link.href; }, 1280);
        } else {
          showOverlay(t("transitionLoading"));
          setTimeout(function () { window.location.href = link.href; }, 420);
        }
      }
    });
  }

  /* Animasi pop singkat saat tombol ditekan */
  if (document.addEventListener && !prefersReduced) {
    document.addEventListener("click", function (event) {
      var el =
        event.target && event.target.closest
          ? event.target.closest(
              ".button-primary, .detail-link, .text-button, .text-link, .btn-ghost, .btn-ghost-light, .saved-toggle, .back-link"
            )
          : null;
      if (!el) return;
      el.classList.remove("btn-pop");
      void el.offsetWidth;
      el.classList.add("btn-pop");
    });
  }

  /* bayangan header menebal setelah halaman digulir */
  var headerEl = document.querySelector(".site-header");
  if (headerEl && window.addEventListener) {
    var onScroll = function () {
      headerEl.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- mulai sesuai halaman ---------- */
  applyStaticLanguage();
  bindLanguageToggle();
  if (document.getElementById("grant-detail")) {
    initDetail();
  } else {
    initHome();
  }
})();
