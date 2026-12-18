/**
 * =========================================================================
 * PORTAL MONITORING PAI — SMKN 8 (FRONTEND SPA — V3 SIAP HOSTING)
 * =========================================================================
 */
(function () {
  "use strict";

  const CONFIG = Object.assign(
    {
      SCHOOL_NAME: "SMKN 8",
      APP_TITLE: "Portal Monitoring PAI",
      API_URL: "",
      TEMPLATE_URL: "./assets/Template_Import_Siswa_SMKN8.xlsx",
    },
    window.PORTAL_CONFIG || {}
  );

  const SESSION_KEY = "PAI_SMKN8_SESSION_V3";
  const LOCAL_DB_KEY = "PAI_SMKN8_LOCAL_DB_V3";
  const BANNER_CACHE_KEY = "PAI_SMKN8_BANNER_CACHE_V3";
  const IS_CLOUD = Boolean(CONFIG.API_URL && String(CONFIG.API_URL).trim() !== "");

  const SVG_ICONS = {
    chart: '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    folder: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    edit: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
    scale: '<line x1="12" y1="3" x2="12" y2="21"/><path d="M5 7h14"/><path d="M5 7l-2 6h4l-2-6z"/><path d="M19 7l-2 6h4l-2-6z"/><line x1="8" y1="21" x2="16" y2="21"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    clipboard: '<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>',
    qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v3h-1M14 20h6"/>',
    cloud: '<path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff: '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>',
    chevron: '<polyline points="9 18 15 12 9 6"/>',
    print: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>',
    graduation: '<path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>',
    external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>'
  };

  function ico(name, size = 16) {
    const path = SVG_ICONS[name] || SVG_ICONS.folder;
    return `<svg class="ui-ico" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
  }

  const state = {
    session: null,
    loginRole: "siswa",
    adminLoginMode: false,
    activePage: "",
    data: {},
    guruMenuOpen: true,
    adminOpenRombelId: null, // null = grid folder, "__UNASSIGNED__" = tanpa folder, else rombelId
    selectedRombelId: "",
    selectedSemester: 1,
    dirtyNilai: {},   // key: `${siswaId}|${penilaianId}` -> { siswaId, jenis, penilaianId, judul, skor }
    dirtyAbsensi: {}, // key: `${siswaId}|${pertemuanId}` -> { siswaId, pertemuanId, tanggal, status }
    charts: {},
    qrScanner: null,
    secretClicks: 0,
    secretTimer: null,
  };

  /* ===================== UTILITAS DASAR ===================== */
  const qs = (sel, root = document) => root.querySelector(sel);
  const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function esc(str) {
    return String(str === null || str === undefined ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDateTime(iso) {
    if (!iso) return "Belum pernah login";
    try {
      const d = new Date(iso);
      if (isNaN(d.getTime())) return String(iso);
      return d.toLocaleString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch (_) {
      return String(iso);
    }
  }

  function formatDateShort(dateStr) {
    if (!dateStr) return "-";
    try {
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return String(dateStr);
      return d.toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" });
    } catch (_) {
      return String(dateStr);
    }
  }

  function todayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function showToast(msg, type = "info") {
    const box = qs("#toast-container");
    if (!box) return;
    const el = document.createElement("div");
    el.className = `toast ${type}`;
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(-6px)";
      el.style.transition = "all 0.2s";
      setTimeout(() => el.remove(), 220);
    }, 3400);
  }

  function setLoading(show, text = "Memuat data...") {
    const ov = qs("#loading-overlay");
    const tx = qs("#loading-text");
    if (tx) tx.textContent = text;
    if (ov) ov.classList.toggle("hidden", !show);
  }

  function extractDriveId(input) {
    if (!input) return "";
    const str = String(input).trim();
    const patterns = [
      /\/d\/([a-zA-Z0-9_-]{15,})/,
      /id=([a-zA-Z0-9_-]{15,})/,
      /\/folders\/([a-zA-Z0-9_-]{15,})/,
      /^([a-zA-Z0-9_-]{20,})$/,
    ];
    for (const p of patterns) {
      const m = str.match(p);
      if (m) return m[1];
    }
    return "";
  }

  function getDrivePreviewUrl(fileId) {
    return fileId ? `https://drive.google.com/file/d/${encodeURIComponent(fileId)}/preview` : "";
  }

  function getDriveViewUrl(input, fileId) {
    if (fileId) return `https://drive.google.com/file/d/${encodeURIComponent(fileId)}/view`;
    if (input && /^https?:\/\//i.test(input)) return input;
    return "";
  }

  function simpleHash(str) {
    // Hash deterministik untuk penyimpanan lokal browser
    let h1 = 0xdeadbeef ^ str.length;
    let h2 = 0x41c6ce57 ^ str.length;
    for (let i = 0; i < str.length; i++) {
      const ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16).padStart(16, "0");
  }

  function makeLocalQr(role, id, pwHash) {
    const sig = simpleHash(`${role}|${id}|${pwHash}|PAI_SMKN8_SALT`).slice(0, 18);
    return `PAI8|${role}|${id}|${sig}`;
  }

  function pwInputHtml(id, name, placeholder, value = "", required = false) {
    return `
      <div class="password-wrap">
        <input type="password" id="${esc(id)}" name="${esc(name)}" value="${esc(value)}" placeholder="${esc(placeholder)}" ${required ? "required" : ""} />
        <button type="button" class="pw-toggle-btn js-pw-toggle" data-target="${esc(id)}" aria-label="Lihat atau sembunyikan password" title="Lihat / Sembunyikan Password">
          <svg class="icon-eye" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
            <circle cx="12" cy="12" r="3"></circle>
          </svg>
          <svg class="icon-eye-off hidden" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
            <line x1="1" y1="1" x2="23" y2="23"></line>
          </svg>
        </button>
      </div>
    `;
  }

  function bindPwToggles(container = document) {
    qsa(".js-pw-toggle", container).forEach((btn) => {
      if (btn.dataset.bound) return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", () => {
        const input = qs("#" + btn.dataset.target) || btn.parentElement.querySelector("input");
        if (!input) return;
        const showing = input.type === "text";
        input.type = showing ? "password" : "text";
        const eye = qs(".icon-eye", btn);
        const eyeOff = qs(".icon-eye-off", btn);
        if (eye) eye.classList.toggle("hidden", !showing);
        if (eyeOff) eyeOff.classList.toggle("hidden", showing);
      });
    });
  }

  function pwRevealCell(pwPlain) {
    const val = pwPlain ? String(pwPlain) : "";
    if (!val) return `<span class="muted small">(terenkripsi)</span>`;
    return `
      <span class="pw-inline" data-pw="${esc(val)}" data-shown="0">
        <span class="js-pw-text">••••••</span>
        <button type="button" class="pw-inline-btn js-pw-reveal" title="Lihat / Sembunyikan Password">${ico("eye", 14)}</button>
      </span>
    `;
  }

  function bindInlinePwReveals(container = document) {
    qsa(".js-pw-reveal", container).forEach((btn) => {
      if (btn.dataset.bound) return;
      btn.dataset.bound = "1";
      btn.addEventListener("click", () => {
        const wrap = btn.closest(".pw-inline");
        const txt = qs(".js-pw-text", wrap);
        const shown = wrap.dataset.shown === "1";
        wrap.dataset.shown = shown ? "0" : "1";
        txt.textContent = shown ? "••••••" : wrap.dataset.pw;
        btn.innerHTML = shown ? ico("eye", 14) : ico("eyeOff", 14);
      });
    });
  }

  function openModal(title, html, large = false) {
    const ov = qs("#modal-overlay");
    const dlg = qs("#modal-dialog");
    qs("#modal-title").textContent = title;
    const body = qs("#modal-body");
    body.innerHTML = html;
    dlg.classList.toggle("modal-lg", Boolean(large));
    ov.classList.remove("hidden");
    bindPwToggles(body);
    bindInlinePwReveals(body);
  }

  function closeModal() {
    qs("#modal-overlay").classList.add("hidden");
    qs("#modal-body").innerHTML = "";
  }

  function destroyCharts() {
    Object.values(state.charts).forEach((c) => {
      try { c.destroy(); } catch (_) {}
    });
    state.charts = {};
  }

  /* ===================== ENGINE RUMUS RAPOT ADIL (5 BOBOT) ===================== */
  function getBobot(settings) {
    const s = settings || {};
    return {
      tugas: Number(s.bobotTugas !== undefined ? s.bobotTugas : 30),
      pts: Number(s.bobotPTS !== undefined ? s.bobotPTS : 20),
      uas: Number(s.bobotUAS !== undefined ? s.bobotUAS : (s.bobotPAS !== undefined ? s.bobotPAS : 20)),
      sikap: Number(s.bobotSikap !== undefined ? s.bobotSikap : 20),
      absensi: Number(s.bobotAbsensi !== undefined ? s.bobotAbsensi : 10),
    };
  }

  function getPredikat(nilai) {
    if (nilai === null || nilai === undefined || isNaN(nilai)) return "-";
    if (nilai >= 90) return "A";
    if (nilai >= 80) return "B";
    if (nilai >= 70) return "C";
    return "D";
  }

  function predikatBadge(pred) {
    if (pred === "A") return `<span class="badge badge-green">A (Sangat Baik)</span>`;
    if (pred === "B") return `<span class="badge badge-teal">B (Baik)</span>`;
    if (pred === "C") return `<span class="badge badge-amber">C (Cukup)</span>`;
    if (pred === "D") return `<span class="badge badge-red">D (Perlu Bimbingan)</span>`;
    return `<span class="badge badge-slate">-</span>`;
  }

  /**
   * Menghitung nilai akhir & rincian komponen secara ADIL dan DINAMIS:
   * Hanya komponen yang sudah aktif/pernah dinilai di kelas pada semester tersebut
   * yang masuk ke penyebut bobot. Komponen yang belum dilaksanakan tidak menjatuhkan nilai siswa.
   */
  function calcRaportSummary({ siswaId, rombelId, semester, penilaianList, nilaiList, pertemuanList, absensiList, settings, classActivity }) {
    const sem = Number(semester);
    const bobot = getBobot(settings);

    const allNilaiSem = (nilaiList || []).filter((n) => Number(n.semester) === sem);
    const classNilaiSem = allNilaiSem.filter((n) => !rombelId || String(n.rombelId) === String(rombelId));
    const myNilaiSem = allNilaiSem.filter((n) => String(n.siswaId) === String(siswaId));

    const tugasCols = (penilaianList || [])
      .filter((p) => (!rombelId || String(p.rombelId) === String(rombelId)) && Number(p.semester) === sem)
      .sort((a, b) => Number(a.urutan || 0) - Number(b.urutan || 0));

    const myTugasScores = [];
    if (tugasCols.length > 0) {
      tugasCols.forEach((col) => {
        const hit = myNilaiSem.find((n) => String(n.penilaianId) === String(col.id));
        if (hit && hit.skor !== "" && hit.skor !== null && hit.skor !== undefined && !isNaN(Number(hit.skor))) {
          myTugasScores.push(Number(hit.skor));
        }
      });
    } else {
      myNilaiSem
        .filter((n) => String(n.jenis).toUpperCase() === "TUGAS")
        .forEach((n) => {
          if (n.skor !== "" && !isNaN(Number(n.skor))) myTugasScores.push(Number(n.skor));
        });
    }

    const findFixed = (jenisArr) => {
      const hit = myNilaiSem.find((n) => jenisArr.includes(String(n.jenis).toUpperCase()) || jenisArr.includes(String(n.penilaianId).toUpperCase()));
      return hit && hit.skor !== "" && hit.skor !== null && !isNaN(Number(hit.skor)) ? Number(hit.skor) : null;
    };

    const skorPTS = findFixed(["PTS"]);
    const skorUAS = findFixed(["UAS", "PAS"]);
    const skorSikap = findFixed(["SIKAP"]);

    const hasTugas = classActivity
      ? Boolean(classActivity.hasTugas)
      : classNilaiSem.some((n) => String(n.jenis).toUpperCase() === "TUGAS");
    const hasPTS = classActivity
      ? Boolean(classActivity.hasPTS)
      : classNilaiSem.some((n) => String(n.jenis).toUpperCase() === "PTS");
    const hasUAS = classActivity
      ? Boolean(classActivity.hasUAS)
      : classNilaiSem.some((n) => ["UAS", "PAS"].includes(String(n.jenis).toUpperCase()));
    const hasSikap = classActivity
      ? Boolean(classActivity.hasSikap)
      : classNilaiSem.some((n) => String(n.jenis).toUpperCase() === "SIKAP");

    const rataTugas = myTugasScores.length > 0
      ? myTugasScores.reduce((a, b) => a + b, 0) / myTugasScores.length
      : (hasTugas ? 0 : null);

    // Absensi
    const semPertemuan = (pertemuanList || []).filter((p) => (!rombelId || String(p.rombelId) === String(rombelId)) && Number(p.semester) === sem);
    const allAbsSem = (absensiList || []).filter((a) => Number(a.semester) === sem);
    const activePertemuanIds = classActivity
      ? (classActivity.activePertemuanIds || [])
      : Array.from(new Set(allAbsSem.filter((a) => !rombelId || String(a.rombelId) === String(rombelId)).map((a) => String(a.pertemuanId)).filter(Boolean)));

    const myAbsSem = allAbsSem.filter((a) => String(a.siswaId) === String(siswaId));
    const absCounts = { Hadir: 0, Sakit: 0, Izin: 0, Alpa: 0 };
    myAbsSem.forEach((a) => {
      if (absCounts[a.status] !== undefined) absCounts[a.status]++;
    });
    const totalPertemuanAktif = activePertemuanIds.length > 0 ? activePertemuanIds.length : myAbsSem.length;
    const hasAbsensi = totalPertemuanAktif > 0;
    const skorAbsensi = hasAbsensi ? (absCounts.Hadir / totalPertemuanAktif) * 100 : null;

    // Penjumlahan bobot aktif
    let weightedSum = 0;
    let activeWeight = 0;
    const activeComponents = [];

    if (hasTugas && bobot.tugas > 0) {
      const v = rataTugas !== null ? rataTugas : 0;
      weightedSum += v * bobot.tugas;
      activeWeight += bobot.tugas;
      activeComponents.push({ key: "Tugas", bobot: bobot.tugas, nilai: v });
    }
    if (hasPTS && bobot.pts > 0) {
      const v = skorPTS !== null ? skorPTS : 0;
      weightedSum += v * bobot.pts;
      activeWeight += bobot.pts;
      activeComponents.push({ key: "PTS", bobot: bobot.pts, nilai: v });
    }
    if (hasUAS && bobot.uas > 0) {
      const v = skorUAS !== null ? skorUAS : 0;
      weightedSum += v * bobot.uas;
      activeWeight += bobot.uas;
      activeComponents.push({ key: "UAS", bobot: bobot.uas, nilai: v });
    }
    if (hasSikap && bobot.sikap > 0) {
      const v = skorSikap !== null ? skorSikap : 0;
      weightedSum += v * bobot.sikap;
      activeWeight += bobot.sikap;
      activeComponents.push({ key: "Sikap", bobot: bobot.sikap, nilai: v });
    }
    if (hasAbsensi && bobot.absensi > 0) {
      const v = skorAbsensi !== null ? skorAbsensi : 0;
      weightedSum += v * bobot.absensi;
      activeWeight += bobot.absensi;
      activeComponents.push({ key: "Absensi", bobot: bobot.absensi, nilai: v });
    }

    const nilaiAkhir = activeWeight > 0 ? Math.round((weightedSum / activeWeight) * 10) / 10 : null;

    return {
      rataTugas: rataTugas !== null ? Math.round(rataTugas * 10) / 10 : null,
      skorPTS,
      skorUAS,
      skorSikap,
      skorAbsensi: skorAbsensi !== null ? Math.round(skorAbsensi * 10) / 10 : null,
      absCounts,
      totalPertemuan: semPertemuan.length,
      totalPertemuanAktif,
      hasTugas,
      hasPTS,
      hasUAS,
      hasSikap,
      hasAbsensi,
      activeWeight,
      activeComponents,
      nilaiAkhir,
      predikat: getPredikat(nilaiAkhir),
    };
  }

  /* ===================== DATABASE LOKAL AWAL (KOSONG) ===================== */
  function createDefaultLocalDB() {
    const now = new Date().toISOString();
    const admHash = simpleHash("adminpai8");
    return {
      admin: { id: "admin_smkn8", passwordHash: admHash, updatedAt: now },
      guru: [],
      rombel: [],
      siswa: [],
      penilaian: [],
      nilai: [],
      pertemuan: [],
      absensi: [],
      materi: [],
      ujian: [],
      settings: {
        bobotTugas: "30",
        bobotPTS: "20",
        bobotUAS: "20",
        bobotSikap: "20",
        bobotAbsensi: "10",
        driveFolderId: "",
        loginBannerFileId: "",
        loginBannerUrl: "",
        loginBannerDataUrl: "",
        loginBannerUpdatedAt: "",
      },
    };
  }

  function loadLocalDB() {
    try {
      const raw = localStorage.getItem(LOCAL_DB_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    const db = createDefaultLocalDB();
    saveLocalDB(db);
    return db;
  }

  function saveLocalDB(db) {
    localStorage.setItem(LOCAL_DB_KEY, JSON.stringify(db));
  }

  async function localApiCall(action, p = {}, session = null) {
    const db = loadLocalDB();
    const now = new Date().toISOString();
    const toBool = (v) => v === true || String(v).toLowerCase() === "true" || String(v) === "1" || String(v).toLowerCase() === "ya";
    const clean = (obj) => { const c = Object.assign({}, obj); delete c.passwordHash; return c; };

    switch (action) {
      case "getPublicConfig": {
        const s = db.settings || {};
        return {
          ok: true,
          unchanged: false,
          loginBannerFileId: s.loginBannerFileId || "",
          loginBannerUrl: s.loginBannerUrl || "",
          loginBannerDataUrl: s.loginBannerDataUrl || "",
          loginBannerUpdatedAt: s.loginBannerUpdatedAt || "",
        };
      }

      case "login": {
        if (p.qrToken) {
          const tok = String(p.qrToken).trim();
          const parts = tok.split("|");
          if (parts.length !== 4 || parts[0] !== "PAI8") return { ok: false, message: "Format QR Code tidak valid." };
          if (parts[1] === "guru") {
            const g = db.guru.find((x) => x.qrToken === tok);
            if (!g) return { ok: false, message: "QR Guru tidak valid atau password telah berubah." };
            g.lastLoginAt = now; saveLocalDB(db);
            return { ok: true, user: Object.assign({ role: "guru" }, clean(g)) };
          }
          if (parts[1] === "siswa") {
            const s = db.siswa.find((x) => x.qrToken === tok);
            if (!s) return { ok: false, message: "QR Siswa tidak valid atau password telah berubah." };
            s.lastLoginAt = now; saveLocalDB(db);
            return { ok: true, user: Object.assign({ role: "siswa" }, clean(s)) };
          }
          return { ok: false, message: "QR tidak didukung untuk peran ini." };
        }
        const id = String(p.id || "").trim();
        const pwHash = simpleHash(String(p.password || ""));
        if (p.role === "admin") {
          if (db.admin.id !== id || db.admin.passwordHash !== pwHash) return { ok: false, message: "ID atau Password Admin salah." };
          return { ok: true, user: { role: "admin", id: db.admin.id, nama: "Administrator PAI SMKN 8", qrToken: makeLocalQr("admin", db.admin.id, db.admin.passwordHash) } };
        }
        if (p.role === "guru") {
          const g = db.guru.find((x) => x.id.toLowerCase() === id.toLowerCase());
          if (!g || g.passwordHash !== pwHash) return { ok: false, message: "ID atau Password Guru tidak sesuai." };
          g.lastLoginAt = now; saveLocalDB(db);
          return { ok: true, user: Object.assign({ role: "guru" }, clean(g)) };
        }
        if (p.role === "siswa") {
          const s = db.siswa.find((x) => x.id.toLowerCase() === id.toLowerCase());
          if (!s || s.passwordHash !== pwHash) return { ok: false, message: "NIS atau Password Siswa tidak sesuai." };
          s.lastLoginAt = now; saveLocalDB(db);
          return { ok: true, user: Object.assign({ role: "siswa" }, clean(s)) };
        }
        return { ok: false, message: "Peran tidak valid." };
      }

      case "adminGetData":
        return { ok: true, adminId: db.admin.id, guru: db.guru.map(clean), rombel: db.rombel, siswa: db.siswa.map(clean), settings: db.settings };

      case "adminSaveGuru": {
        const id = String(p.id || "").trim(), nama = String(p.nama || "").trim();
        if (!id || !nama) return { ok: false, message: "ID dan Nama Guru wajib diisi." };
        const ex = db.guru.find((g) => g.id.toLowerCase() === id.toLowerCase());
        if (p.isEdit && ex) {
          ex.nama = nama; ex.nip = p.nip || ""; ex.email = p.email || "";
          if (p.password && String(p.password).trim()) {
            const pw = String(p.password).trim();
            ex.passwordPlain = pw; ex.passwordHash = simpleHash(pw); ex.qrToken = makeLocalQr("guru", ex.id, ex.passwordHash);
          }
          saveLocalDB(db);
          return { ok: true, message: "Data guru diperbarui." };
        }
        if (ex) return { ok: false, message: "ID Guru sudah digunakan." };
        const pw = String(p.password || id).trim();
        const pwHash = simpleHash(pw);
        db.guru.push({ id, nama, nip: p.nip || "", email: p.email || "", passwordHash: pwHash, passwordPlain: pw, qrToken: makeLocalQr("guru", id, pwHash), lastLoginAt: "", createdAt: now });
        saveLocalDB(db);
        return { ok: true, message: "Akun guru berhasil dibuat." };
      }

      case "adminDeleteGuru":
        db.guru = db.guru.filter((g) => g.id !== p.id);
        db.rombel.forEach((r) => { if (r.guruId === p.id) r.guruId = ""; });
        saveLocalDB(db);
        return { ok: true, message: "Akun guru dihapus." };

      case "adminSaveRombel": {
        const kelas = String(p.kelas || "").trim(), jurusan = String(p.jurusan || "").trim();
        const semester = Number(p.semester || 1), guruId = String(p.guruId || "").trim();
        const namaFolder = String(p.namaFolder || `${kelas} ${jurusan}`).trim();
        if (!kelas || !jurusan) return { ok: false, message: "Kelas dan Jurusan wajib diisi." };
        if (p.id) {
          const ex = db.rombel.find((r) => r.id === p.id);
          if (!ex) return { ok: false, message: "Folder kelas tidak ditemukan." };
          Object.assign(ex, { namaFolder, kelas, jurusan, semester, guruId });
          if (p.syncSiswa !== false) {
            db.siswa.forEach((s) => {
              if (s.rombelId === p.id) {
                s.jurusan = jurusan;
                if (!s.tinggalKelas) { s.kelas = kelas; s.semester = semester; }
              }
            });
          }
          saveLocalDB(db);
          return { ok: true, message: "Folder kelas diperbarui.", id: ex.id };
        }
        const id = "RMB-" + Date.now() + "-" + Math.floor(Math.random() * 1000);
        db.rombel.push({ id, namaFolder, kelas, jurusan, semester, guruId, createdAt: now });
        saveLocalDB(db);
        return { ok: true, message: "Folder kelas ditambahkan.", id };
      }

      case "adminDeleteRombel": {
        const rid = String(p.id || "");
        db.rombel = db.rombel.filter((r) => r.id !== rid);
        if (p.mode === "delete_siswa") {
          const delIds = db.siswa.filter((s) => s.rombelId === rid).map((s) => s.id);
          db.siswa = db.siswa.filter((s) => s.rombelId !== rid);
          db.nilai = db.nilai.filter((n) => !delIds.includes(n.siswaId));
          db.absensi = db.absensi.filter((a) => !delIds.includes(a.siswaId));
          db.penilaian = db.penilaian.filter((x) => x.rombelId !== rid);
          db.pertemuan = db.pertemuan.filter((x) => x.rombelId !== rid);
        } else {
          db.siswa.forEach((s) => { if (s.rombelId === rid) s.rombelId = ""; });
        }
        saveLocalDB(db);
        return { ok: true, message: "Folder kelas berhasil dihapus." };
      }

      case "adminPromoteRombel": {
        const rm = db.rombel.find((r) => r.id === p.rombelId);
        if (!rm) return { ok: false, message: "Folder kelas tidak ditemukan." };
        rm.kelas = String(p.newKelas || rm.kelas).trim();
        rm.semester = Number(p.newSemester || rm.semester);
        rm.namaFolder = String(p.newNamaFolder || rm.namaFolder).trim();
        const excl = p.excludeTinggalKelas !== false;
        let up = 0, sk = 0;
        db.siswa.forEach((s) => {
          if (s.rombelId === rm.id) {
            if (excl && s.tinggalKelas) sk++;
            else { s.kelas = rm.kelas; s.semester = rm.semester; up++; }
          }
        });
        saveLocalDB(db);
        return { ok: true, message: `Naik kelas selesai: ${up} siswa diperbarui${sk ? `, ${sk} siswa tinggal kelas dikecualikan` : ""}.` };
      }

      case "adminSaveSiswa": {
        const id = String(p.id || "").trim(), nama = String(p.nama || "").trim();
        if (!id || !nama) return { ok: false, message: "NIS dan Nama wajib diisi." };
        const gRaw = String(p.gender || "L").toUpperCase();
        const gender = gRaw.startsWith("P") ? "P" : "L";
        const isPDBK = toBool(p.isPDBK) || gRaw.includes("*");
        const tinggalKelas = toBool(p.tinggalKelas);
        let rombelId = String(p.rombelId || "").trim();
        let kelas = String(p.kelas || "").trim(), jurusan = String(p.jurusan || "").trim(), semester = Number(p.semester || 1);
        const rm = db.rombel.find((r) => r.id === rombelId);
        if (rm) { if (!kelas) kelas = rm.kelas; if (!jurusan) jurusan = rm.jurusan; if (!p.semester) semester = Number(rm.semester); }
        const ex = db.siswa.find((s) => s.id.toLowerCase() === id.toLowerCase());
        if (p.isEdit && ex) {
          Object.assign(ex, { nama, gender, isPDBK, tinggalKelas, rombelId, kelas, jurusan, semester });
          if (p.password && String(p.password).trim()) {
            const pw = String(p.password).trim();
            ex.passwordPlain = pw; ex.passwordHash = simpleHash(pw); ex.qrToken = makeLocalQr("siswa", ex.id, ex.passwordHash);
          }
          saveLocalDB(db);
          return { ok: true, message: "Data siswa diperbarui." };
        }
        if (ex) return { ok: false, message: "NIS / ID Siswa sudah terdaftar." };
        const pw = String(p.password || id).trim();
        const pwHash = simpleHash(pw);
        db.siswa.push({ id, nama, gender, isPDBK, tinggalKelas, rombelId, kelas, jurusan, semester, passwordHash: pwHash, passwordPlain: pw, qrToken: makeLocalQr("siswa", id, pwHash), lastLoginAt: "", createdAt: now });
        saveLocalDB(db);
        return { ok: true, message: "Siswa berhasil ditambahkan." };
      }

      case "adminMoveSiswa": {
        const s = db.siswa.find((x) => x.id === p.siswaId);
        if (!s) return { ok: false, message: "Siswa tidak ditemukan." };
        if (!p.targetRombelId) { s.rombelId = ""; saveLocalDB(db); return { ok: true, message: "Siswa dipindah ke Tanpa Folder." }; }
        const rm = db.rombel.find((r) => r.id === p.targetRombelId);
        if (!rm) return { ok: false, message: "Folder tujuan tidak ditemukan." };
        s.rombelId = rm.id; s.kelas = rm.kelas; s.jurusan = rm.jurusan;
        if (!p.keepSemester) s.semester = Number(rm.semester);
        saveLocalDB(db);
        return { ok: true, message: `${s.nama} dipindahkan ke ${rm.namaFolder}.` };
      }

      case "adminToggleSiswaFlags": {
        const s = db.siswa.find((x) => x.id === p.siswaId);
        if (!s) return { ok: false, message: "Siswa tidak ditemukan." };
        if (p.isPDBK !== undefined) s.isPDBK = toBool(p.isPDBK);
        if (p.tinggalKelas !== undefined) s.tinggalKelas = toBool(p.tinggalKelas);
        if (p.semester !== undefined) s.semester = Number(p.semester);
        if (p.kelas !== undefined) s.kelas = String(p.kelas).trim();
        saveLocalDB(db);
        return { ok: true, message: "Status siswa diperbarui." };
      }

      case "adminBulkImportSiswa": {
        const rows = Array.isArray(p.rows) ? p.rows : [];
        const target = p.targetRombelId && p.targetRombelId !== "__AUTO__" ? db.rombel.find((r) => r.id === p.targetRombelId) : null;
        let inserted = 0, updated = 0, skipped = 0;
        rows.forEach((it) => {
          const id = String(it.id || "").trim(), nama = String(it.nama || "").trim();
          if (!id || !nama) { skipped++; return; }
          const gRaw = String(it.gender || "L").toUpperCase();
          const gender = gRaw.startsWith("P") ? "P" : "L";
          const isPDBK = toBool(it.isPDBK) || gRaw.includes("*");
          let rombelId = "", kelas = String(it.kelas || "").trim(), jurusan = String(it.jurusan || "").trim(), semester = Number(it.semester || 1);
          if (target) { rombelId = target.id; kelas = target.kelas; jurusan = target.jurusan; semester = Number(target.semester); }
          else if (kelas && jurusan) {
            let rm = db.rombel.find((r) => r.kelas.toLowerCase() === kelas.toLowerCase() && r.jurusan.toLowerCase() === jurusan.toLowerCase() && Number(r.semester) === semester);
            if (!rm) {
              rm = { id: "RMB-" + Date.now() + "-" + Math.floor(Math.random() * 9999), namaFolder: `${kelas} ${jurusan}`, kelas, jurusan, semester, guruId: "", createdAt: now };
              db.rombel.push(rm);
            }
            rombelId = rm.id;
          }
          const ex = db.siswa.find((s) => s.id.toLowerCase() === id.toLowerCase());
          if (ex) {
            Object.assign(ex, { nama, gender, isPDBK, rombelId: rombelId || ex.rombelId, kelas: kelas || ex.kelas, jurusan: jurusan || ex.jurusan, semester: semester || ex.semester });
            if (it.password && String(it.password).trim()) {
              const pw = String(it.password).trim();
              ex.passwordPlain = pw; ex.passwordHash = simpleHash(pw); ex.qrToken = makeLocalQr("siswa", ex.id, ex.passwordHash);
            }
            updated++;
          } else {
            const pw = String(it.password || id).trim();
            const pwHash = simpleHash(pw);
            db.siswa.push({ id, nama, gender, isPDBK, tinggalKelas: false, rombelId, kelas, jurusan, semester, passwordHash: pwHash, passwordPlain: pw, qrToken: makeLocalQr("siswa", id, pwHash), lastLoginAt: "", createdAt: now });
            inserted++;
          }
        });
        saveLocalDB(db);
        return { ok: true, message: `Import selesai: ${inserted} baru, ${updated} diperbarui, ${skipped} dilewati.` };
      }

      case "adminDeleteSiswa":
        db.siswa = db.siswa.filter((s) => s.id !== p.id);
        db.nilai = db.nilai.filter((n) => n.siswaId !== p.id);
        db.absensi = db.absensi.filter((a) => a.siswaId !== p.id);
        saveLocalDB(db);
        return { ok: true, message: "Siswa dihapus." };

      case "adminUpdateCredentials": {
        const newId = String(p.newId || db.admin.id).trim();
        const newHash = p.newPassword ? simpleHash(String(p.newPassword)) : db.admin.passwordHash;
        db.admin = { id: newId, passwordHash: newHash, updatedAt: now };
        saveLocalDB(db);
        return { ok: true, message: "Kredensial Admin diperbarui.", newId, newQrToken: makeLocalQr("admin", newId, newHash) };
      }

      case "adminSaveSettings":
        if (p.driveFolderId !== undefined) db.settings.driveFolderId = extractDriveId(p.driveFolderId) || String(p.driveFolderId).trim();
        saveLocalDB(db);
        return { ok: true, message: "Pengaturan Google Drive disimpan." };

      case "adminSaveLoginBanner": {
        if (p.clear) {
          db.settings.loginBannerFileId = "";
          db.settings.loginBannerUrl = "";
          db.settings.loginBannerDataUrl = "";
          db.settings.loginBannerUpdatedAt = now;
          saveLocalDB(db);
          return {
            ok: true,
            message: "Gambar halaman login dikembalikan ke tampilan default.",
            loginBannerFileId: "",
            loginBannerUrl: "",
            loginBannerDataUrl: "",
            loginBannerUpdatedAt: now,
          };
        }
        if (p.base64Data) {
          const mime = p.mimeType || "image/jpeg";
          const dataUrl = String(p.base64Data).startsWith("data:") ? p.base64Data : `data:${mime};base64,${p.base64Data}`;
          db.settings.loginBannerFileId = "";
          db.settings.loginBannerUrl = "";
          db.settings.loginBannerDataUrl = dataUrl;
          db.settings.loginBannerUpdatedAt = now;
          saveLocalDB(db);
          return {
            ok: true,
            message: "Gambar halaman login berhasil diperbarui.",
            loginBannerFileId: "",
            loginBannerUrl: "",
            loginBannerDataUrl: dataUrl,
            loginBannerUpdatedAt: now,
          };
        }
        const imgUrl = String(p.imageUrl || "").trim();
        if (!imgUrl) return { ok: false, message: "Pilih file gambar atau masukkan tautan gambar terlebih dahulu." };
        const driveId = extractDriveId(imgUrl);
        const finalUrl = driveId ? `https://drive.google.com/thumbnail?id=${driveId}&sz=w1600` : imgUrl;
        db.settings.loginBannerFileId = driveId || "";
        db.settings.loginBannerUrl = finalUrl;
        db.settings.loginBannerDataUrl = "";
        db.settings.loginBannerUpdatedAt = now;
        saveLocalDB(db);
        return {
          ok: true,
          message: "Gambar halaman login berhasil diperbarui.",
          loginBannerFileId: driveId || "",
          loginBannerUrl: finalUrl,
          loginBannerDataUrl: "",
          loginBannerUpdatedAt: now,
        };
      }

      case "guruGetData": {
        const myRombel = db.rombel.filter((r) => r.guruId === session.id);
        const rIds = myRombel.map((r) => r.id);
        const mySiswa = db.siswa.filter((s) => rIds.includes(s.rombelId)).map(clean);
        const sIds = mySiswa.map((s) => s.id);
        return {
          ok: true, rombel: myRombel, siswa: mySiswa,
          penilaian: db.penilaian.filter((x) => rIds.includes(x.rombelId)),
          nilai: db.nilai.filter((x) => rIds.includes(x.rombelId) || sIds.includes(x.siswaId)),
          pertemuan: db.pertemuan.filter((x) => rIds.includes(x.rombelId)),
          absensi: db.absensi.filter((x) => rIds.includes(x.rombelId) || sIds.includes(x.siswaId)),
          materi: db.materi, ujian: db.ujian, settings: db.settings,
        };
      }

      case "guruChangePassword": {
        const g = db.guru.find((x) => x.id === session.id);
        if (!g) return { ok: false, message: "Akun guru tidak ditemukan." };
        if (simpleHash(String(p.oldPassword || "")) !== g.passwordHash) return { ok: false, message: "Password lama tidak sesuai." };
        const nw = String(p.newPassword || "").trim();
        if (nw.length < 4) return { ok: false, message: "Password baru minimal 4 karakter." };
        g.passwordPlain = nw; g.passwordHash = simpleHash(nw); g.qrToken = makeLocalQr("guru", g.id, g.passwordHash);
        saveLocalDB(db);
        return { ok: true, message: "Password berhasil diubah.", qrToken: g.qrToken };
      }

      case "guruSaveBobot": {
        const sum = Number(p.bobotTugas) + Number(p.bobotPTS) + Number(p.bobotUAS) + Number(p.bobotSikap) + Number(p.bobotAbsensi);
        if (sum !== 100) return { ok: false, message: "Total 5 bobot harus tepat 100%." };
        Object.assign(db.settings, {
          bobotTugas: String(p.bobotTugas), bobotPTS: String(p.bobotPTS), bobotUAS: String(p.bobotUAS),
          bobotSikap: String(p.bobotSikap), bobotAbsensi: String(p.bobotAbsensi),
        });
        saveLocalDB(db);
        return { ok: true, message: "Bobot penilaian disimpan." };
      }

      case "guruSavePenilaian": {
        const namaKolom = String(p.namaKolom || "").trim();
        if (!namaKolom) return { ok: false, message: "Nama kolom wajib diisi." };
        if (p.id) {
          const ex = db.penilaian.find((x) => x.id === p.id);
          if (ex) { ex.namaKolom = namaKolom; saveLocalDB(db); return { ok: true, message: "Kolom tugas diperbarui.", id: ex.id }; }
        }
        const urutan = db.penilaian.filter((x) => x.rombelId === p.rombelId && Number(x.semester) === Number(p.semester)).length + 1;
        const id = "PNL-" + Date.now() + "-" + Math.floor(Math.random() * 999);
        db.penilaian.push({ id, rombelId: p.rombelId, semester: Number(p.semester), jenis: "TUGAS", namaKolom, urutan, createdAt: now });
        saveLocalDB(db);
        return { ok: true, message: "Kolom tugas ditambahkan.", id };
      }

      case "guruDeletePenilaian":
        db.penilaian = db.penilaian.filter((x) => x.id !== p.id);
        db.nilai = db.nilai.filter((n) => n.penilaianId !== p.id);
        saveLocalDB(db);
        return { ok: true, message: "Kolom tugas dihapus." };

      case "guruSaveNilaiBatch": {
        const sem = Number(p.semester), rid = String(p.rombelId);
        (p.changes || []).forEach((ch) => {
          const pid = String(ch.penilaianId || ch.jenis);
          const idx = db.nilai.findIndex((n) => n.siswaId === ch.siswaId && Number(n.semester) === sem && String(n.penilaianId || n.jenis) === pid);
          if (ch.skor === "" || ch.skor === null || ch.skor === undefined) {
            if (idx !== -1) db.nilai.splice(idx, 1);
          } else {
            const skor = Math.max(0, Math.min(100, Number(ch.skor)));
            if (isNaN(skor)) return;
            if (idx !== -1) Object.assign(db.nilai[idx], { rombelId: rid, jenis: ch.jenis, penilaianId: pid, judul: ch.judul || ch.jenis, skor, updatedAt: now });
            else db.nilai.push({ id: "NIL-" + Date.now() + "-" + Math.floor(Math.random() * 99999), siswaId: ch.siswaId, rombelId: rid, semester: sem, jenis: ch.jenis, penilaianId: pid, judul: ch.judul || ch.jenis, skor, updatedAt: now });
          }
        });
        saveLocalDB(db);
        return { ok: true, message: "Perubahan nilai berhasil disimpan." };
      }

      case "guruSavePertemuan": {
        const namaPertemuan = String(p.namaPertemuan || "").trim(), tanggal = String(p.tanggal || "").trim();
        if (!namaPertemuan || !tanggal) return { ok: false, message: "Nama pertemuan & tanggal wajib diisi." };
        if (p.id) {
          const ex = db.pertemuan.find((x) => x.id === p.id);
          if (ex) { ex.namaPertemuan = namaPertemuan; ex.tanggal = tanggal; saveLocalDB(db); return { ok: true, message: "Pertemuan diperbarui.", id: ex.id }; }
        }
        const id = "PRT-" + Date.now() + "-" + Math.floor(Math.random() * 999);
        db.pertemuan.push({ id, rombelId: p.rombelId, semester: Number(p.semester), namaPertemuan, tanggal, createdAt: now });
        saveLocalDB(db);
        return { ok: true, message: "Pertemuan ditambahkan.", id };
      }

      case "guruDeletePertemuan":
        db.pertemuan = db.pertemuan.filter((x) => x.id !== p.id);
        db.absensi = db.absensi.filter((a) => a.pertemuanId !== p.id);
        saveLocalDB(db);
        return { ok: true, message: "Pertemuan dihapus." };

      case "guruSaveAbsensiBatch": {
        const sem = Number(p.semester), rid = String(p.rombelId);
        (p.changes || []).forEach((ch) => {
          const idx = db.absensi.findIndex((a) => a.siswaId === ch.siswaId && a.pertemuanId === ch.pertemuanId);
          if (!ch.status) {
            if (idx !== -1) db.absensi.splice(idx, 1);
          } else if (idx !== -1) {
            Object.assign(db.absensi[idx], { rombelId: rid, semester: sem, tanggal: ch.tanggal || db.absensi[idx].tanggal, status: ch.status });
          } else {
            db.absensi.push({ id: "ABS-" + Date.now() + "-" + Math.floor(Math.random() * 99999), siswaId: ch.siswaId, rombelId: rid, semester: sem, pertemuanId: ch.pertemuanId, tanggal: ch.tanggal || "", status: ch.status, catatan: "" });
          }
        });
        saveLocalDB(db);
        return { ok: true, message: "Absensi berhasil disimpan." };
      }

      case "guruSaveMateri": {
        const obj = {
          id: p.id || ("MTR-" + Date.now()), judul: String(p.judul || "").trim(),
          kelas: p.kelas || "Semua", semester: Number(p.semester || 1), tipe: p.tipe || "PDF",
          driveInput: p.driveInput || "", driveFileId: extractDriveId(p.driveInput),
          deskripsi: p.deskripsi || "", guruId: session.id, updatedAt: now,
        };
        const idx = db.materi.findIndex((m) => m.id === obj.id);
        if (idx !== -1) db.materi[idx] = obj; else db.materi.unshift(obj);
        saveLocalDB(db);
        return { ok: true, message: "Materi PAI disimpan." };
      }

      case "guruDeleteMateri":
        db.materi = db.materi.filter((m) => m.id !== p.id);
        saveLocalDB(db);
        return { ok: true, message: "Materi dihapus." };

      case "guruSaveUjian": {
        const obj = {
          id: p.id || ("UJN-" + Date.now()), judul: String(p.judul || "").trim(),
          kelas: p.kelas || "Semua", semester: Number(p.semester || 1),
          url: String(p.url || "").trim(), token: String(p.token || "").trim(),
          aktif: Boolean(p.aktif), catatan: p.catatan || "", guruId: session.id, updatedAt: now,
        };
        const idx = db.ujian.findIndex((u) => u.id === obj.id);
        if (idx !== -1) db.ujian[idx] = obj; else db.ujian.unshift(obj);
        saveLocalDB(db);
        return { ok: true, message: "Link ujian disimpan." };
      }

      case "guruDeleteUjian":
        db.ujian = db.ujian.filter((u) => u.id !== p.id);
        saveLocalDB(db);
        return { ok: true, message: "Link ujian dihapus." };

      case "siswaGetData": {
        const s = db.siswa.find((x) => x.id === session.id);
        if (!s) return { ok: false, message: "Data siswa tidak ditemukan." };
        const profil = clean(s);
        const rombel = db.rombel.find((r) => r.id === profil.rombelId) || null;
        const guru = rombel && rombel.guruId ? db.guru.find((g) => g.id === rombel.guruId) : null;
        const classActivity = {};
        for (let sem = 1; sem <= 6; sem++) {
          const cN = db.nilai.filter((n) => n.rombelId === profil.rombelId && Number(n.semester) === sem);
          const cA = db.absensi.filter((a) => a.rombelId === profil.rombelId && Number(a.semester) === sem);
          classActivity[sem] = {
            hasTugas: cN.some((n) => String(n.jenis).toUpperCase() === "TUGAS"),
            hasPTS: cN.some((n) => String(n.jenis).toUpperCase() === "PTS"),
            hasUAS: cN.some((n) => ["UAS", "PAS"].includes(String(n.jenis).toUpperCase())),
            hasSikap: cN.some((n) => String(n.jenis).toUpperCase() === "SIKAP"),
            activePertemuanIds: Array.from(new Set(cA.map((a) => a.pertemuanId).filter(Boolean))),
          };
        }
        return {
          ok: true, profil, rombel, guruNama: guru ? guru.nama : "",
          materi: db.materi.filter((m) => m.kelas === "Semua" || m.kelas === profil.kelas),
          ujian: db.ujian.filter((u) => u.kelas === "Semua" || u.kelas === profil.kelas),
          nilai: db.nilai.filter((n) => n.siswaId === profil.id),
          absensi: db.absensi.filter((a) => a.siswaId === profil.id),
          penilaian: db.penilaian.filter((x) => x.rombelId === profil.rombelId),
          pertemuan: db.pertemuan.filter((x) => x.rombelId === profil.rombelId),
          classActivity, settings: db.settings,
        };
      }

      default:
        return { ok: false, message: "Aksi lokal tidak dikenal: " + action };
    }
  }

  async function apiCall(action, payload = {}, silent = false) {
    if (!silent) setLoading(true, "Memproses data...");
    try {
      let res;
      if (IS_CLOUD) {
        const r = await fetch(CONFIG.API_URL, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({ action, payload, session: state.session }),
        });
        res = await r.json();
      } else {
        await new Promise((ok) => setTimeout(ok, 120));
        res = await localApiCall(action, payload, state.session);
      }
      return res;
    } catch (err) {
      return { ok: false, message: "Gagal terhubung ke server: " + (err.message || err) };
    } finally {
      if (!silent) setLoading(false);
    }
  }

  /* ===================== QR CODE GENERATOR & PRINT ===================== */
  function showQrCardModal({ title, subtitle, id, qrToken, roleLabel }) {
    openModal(`Kartu QR Akun — ${title}`, `
      <div class="qr-card-preview" id="single-qr-card">
        <div class="badge badge-teal mb-8">${esc(CONFIG.SCHOOL_NAME)} • ${esc(roleLabel)}</div>
        <h4 style="font-size:1.05rem;font-weight:800;">${esc(title)}</h4>
        <p class="muted small">${esc(subtitle)}</p>
        <div class="qr-box" id="qr-canvas-target"></div>
        <div class="small" style="font-weight:700;">ID: ${esc(id)}</div>
        <p class="muted" style="font-size:0.72rem;margin-top:4px;">Scan QR ini di halaman login Portal Monitoring PAI</p>
      </div>
      <div class="flex gap-8 justify-between mt-16">
        <button type="button" class="btn btn-outline btn-full" id="btn-dl-qr">${ico("download", 15)} Unduh PNG</button>
        <button type="button" class="btn btn-primary btn-full" id="btn-print-one-qr">${ico("print", 15)} Cetak Kartu</button>
      </div>
    `);
    const target = qs("#qr-canvas-target");
    if (window.QRCode) {
      new window.QRCode(target, { text: qrToken, width: 170, height: 170, colorDark: "#0d4a35", colorLight: "#ffffff" });
    }
    qs("#btn-dl-qr").addEventListener("click", () => {
      const canvas = target.querySelector("canvas");
      const img = target.querySelector("img");
      const dataUrl = canvas ? canvas.toDataURL("image/png") : (img ? img.src : "");
      if (!dataUrl) return showToast("QR belum siap diunduh.", "error");
      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = `QR_${id}_${title.replace(/[^a-zA-Z0-9]/g, "_")}.png`;
      a.click();
    });
    qs("#btn-print-one-qr").addEventListener("click", () => {
      printBulkQrCards([{ nama: title, sub: subtitle, id, qrToken, roleLabel }]);
    });
  }

  function printBulkQrCards(items) {
    if (!items || !items.length) return showToast("Tidak ada akun untuk dicetak.", "error");
    const area = qs("#print-area");
    area.innerHTML = "";
    items.forEach((it, idx) => {
      const card = document.createElement("div");
      card.className = "print-qr-card";
      card.innerHTML = `
        <div style="font-size:10px;font-weight:700;color:#0f766e;">${esc(CONFIG.SCHOOL_NAME)} • ${esc(it.roleLabel || "PAI")}</div>
        <div style="font-size:12px;font-weight:800;margin-top:2px;">${esc(it.nama)}</div>
        <div style="font-size:10px;color:#475569;">${esc(it.sub || "")}</div>
        <div id="pqr-${idx}" style="margin:6px auto;display:flex;justify-content:center;"></div>
        <div style="font-size:11px;font-weight:700;">ID: ${esc(it.id)}</div>
      `;
      area.appendChild(card);
      if (window.QRCode) {
        new window.QRCode(card.querySelector(`#pqr-${idx}`), { text: it.qrToken, width: 120, height: 120, colorDark: "#0d4a35", colorLight: "#ffffff" });
      }
    });
    setTimeout(() => window.print(), 350);
  }

  /* ===================== QR SCANNER LOGIN ===================== */
  function openQrScannerModal() {
    qs("#qr-scanner-modal").classList.remove("hidden");
    const box = qs("#qr-reader");
    box.innerHTML = "";
    if (!window.Html5Qrcode) {
      box.innerHTML = `<p class="muted text-center" style="padding:24px;color:#fff;">Library QR Scanner tidak termuat. Gunakan unggah gambar atau login manual.</p>`;
      return;
    }
    try {
      state.qrScanner = new window.Html5Qrcode("qr-reader");
      state.qrScanner.start(
        { facingMode: "environment" },
        { fps: 10, qrbox: { width: 220, height: 220 } },
        (decoded) => {
          closeQrScannerModal();
          performQrLogin(decoded);
        },
        () => {}
      ).catch(() => {
        box.innerHTML = `<p style="padding:24px;color:#cbd5e1;text-align:center;font-size:0.85rem;">Kamera tidak tersedia atau izin ditolak. Silakan pilih gambar QR dari perangkat di bawah.</p>`;
      });
    } catch (_) {}
  }

  function closeQrScannerModal() {
    if (state.qrScanner) {
      try { state.qrScanner.stop().then(() => state.qrScanner.clear()).catch(() => {}); } catch (_) {}
      state.qrScanner = null;
    }
    qs("#qr-scanner-modal").classList.add("hidden");
  }

  async function performQrLogin(qrToken) {
    const res = await apiCall("login", { qrToken });
    if (!res.ok) return showToast(res.message || "QR tidak valid.", "error");
    onLoginSuccess(res.user);
  }

  /* ===================== GAMBAR HALAMAN LOGIN (PANEL KANAN) ===================== */
  function readBannerCache() {
    try {
      const raw = localStorage.getItem(BANNER_CACHE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function writeBannerCache(obj) {
    try {
      if (!obj || (!obj.dataUrl && !obj.url)) {
        localStorage.removeItem(BANNER_CACHE_KEY);
      } else {
        localStorage.setItem(BANNER_CACHE_KEY, JSON.stringify(obj));
      }
    } catch (_) {}
  }

  function applyLoginHeroImage(src) {
    const img = qs("#login-hero-img");
    const fallback = qs("#login-hero-fallback");
    const panel = qs("#login-hero-panel");
    const shell = qs("#login-view");
    if (!img || !fallback || !panel) return;

    const cleanSrc = String(src || "").trim();
    if (!cleanSrc) {
      img.classList.add("hidden");
      img.removeAttribute("src");
      fallback.classList.remove("hidden");
      panel.classList.remove("has-custom-image");
      if (shell) shell.classList.remove("has-mobile-banner");
      return;
    }

    img.onload = () => {
      img.classList.remove("hidden");
      fallback.classList.add("hidden");
      panel.classList.add("has-custom-image");
      if (shell) shell.classList.add("has-mobile-banner");
    };
    img.onerror = () => {
      img.classList.add("hidden");
      fallback.classList.remove("hidden");
      panel.classList.remove("has-custom-image");
      if (shell) shell.classList.remove("has-mobile-banner");
    };
    img.src = cleanSrc;
  }

  async function loadPublicLoginBanner() {
    const cached = readBannerCache();
    if (cached && (cached.dataUrl || cached.url)) {
      applyLoginHeroImage(cached.dataUrl || cached.url);
    } else {
      applyLoginHeroImage("");
    }

    try {
      const res = await apiCall(
        "getPublicConfig",
        { cachedUpdatedAt: cached ? (cached.updatedAt || "") : "" },
        true
      );
      if (!res || !res.ok) return;
      if (res.unchanged) return;
      const src = res.loginBannerDataUrl || res.loginBannerUrl || "";
      if (src) {
        writeBannerCache({
          dataUrl: res.loginBannerDataUrl || "",
          url: res.loginBannerUrl || "",
          updatedAt: res.loginBannerUpdatedAt || "",
        });
        applyLoginHeroImage(src);
      } else {
        writeBannerCache(null);
        applyLoginHeroImage("");
      }
    } catch (_) {}
  }

  function compressImageToDataUrl(file, maxWidth = 1440, quality = 0.84) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Gagal membaca file gambar."));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("Format file bukan gambar yang valid."));
        img.onload = () => {
          let w = img.naturalWidth || img.width;
          let h = img.naturalHeight || img.height;
          if (w > maxWidth) {
            h = Math.round((h * maxWidth) / w);
            w = maxWidth;
          }
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          const mimeType = "image/jpeg";
          const dataUrl = canvas.toDataURL(mimeType, quality);
          resolve({ dataUrl, mimeType });
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  /* ===================== LOGIN & SESSION FLOW ===================== */
  function updateLoginUI() {
    const isAdmin = state.adminLoginMode;
    qs("#role-tabs").classList.toggle("hidden", isAdmin);
    qs("#qr-login-section").classList.toggle("hidden", isAdmin);
    qs("#admin-secret-badge").classList.toggle("hidden", !isAdmin);

    const idLabel = qs("#login-id-label");
    const idInput = qs("#login-id");
    if (isAdmin) {
      idLabel.textContent = "ID Administrator";
      idInput.placeholder = "Masukkan ID Administrator";
    } else if (state.loginRole === "guru") {
      idLabel.textContent = "ID Guru PAI";
      idInput.placeholder = "Masukkan ID Guru";
    } else {
      idLabel.textContent = "NIS / ID Siswa";
      idInput.placeholder = "Masukkan NIS atau ID Siswa";
    }

    qsa(".role-tab").forEach((b) => b.classList.toggle("active", b.dataset.role === state.loginRole));
  }

  function enterAdminLoginMode() {
    state.adminLoginMode = true;
    qs("#login-id").value = "";
    qs("#login-password").value = "";
    updateLoginUI();
    showToast("Mode login Administrator diaktifkan.", "info");
  }

  function onLoginSuccess(user) {
    state.session = user;
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    qs("#login-view").classList.add("hidden");
    qs("#app-shell").classList.remove("hidden");
    state.adminOpenRombelId = null;
    state.dirtyNilai = {};
    state.dirtyAbsensi = {};

    const roleText = user.role === "admin" ? "Administrator" : user.role === "guru" ? "Guru PAI" : "Peserta Didik";
    qs("#sidebar-role-badge").textContent = `${CONFIG.SCHOOL_NAME} • ${roleText}`;
    qs("#user-avatar").textContent = (user.nama || "U").trim().charAt(0).toUpperCase();
    qs("#user-name").textContent = user.nama || user.id;
    qs("#user-sub").textContent = user.role === "siswa" ? `NIS ${user.id} • ${user.kelas || ""} ${user.jurusan || ""}` : `ID: ${user.id}`;

    const defaultPage = user.role === "admin" ? "admin_dashboard" : user.role === "guru" ? "guru_dashboard" : "siswa_dashboard";
  const fromHash = parseRouteFromHash();
  if (fromHash && isPageAllowedForRole(fromHash.page, user.role)) {
    state.activePage = fromHash.page;
    state.adminOpenRombelId = fromHash.page === "admin_rombel" ? (fromHash.folderId || null) : null;
  } else {
    state.activePage = defaultPage;
    state.adminOpenRombelId = null;
  }
  pushNavHistory(true);
    showToast(`Selamat datang, ${user.nama || user.id}!`, "success");
    syncAndRender();
  }

  function logout() {
    destroyCharts();
    state.session = null;
    state.data = {};
    state.dirtyNilai = {};
    state.dirtyAbsensi = {};
    localStorage.removeItem(SESSION_KEY);
    history.replaceState(null, "", window.location.pathname + window.location.search);
    qs("#app-shell").classList.add("hidden");
    qs("#login-view").classList.remove("hidden");
    qs("#login-password").value = "";
    updateLoginUI();
    loadPublicLoginBanner();
    showToast("Anda telah keluar dari portal.", "info");
  }

  async function syncAndRender() {
    if (!state.session) return;
    const action = state.session.role === "admin" ? "adminGetData" : state.session.role === "guru" ? "guruGetData" : "siswaGetData";
    const res = await apiCall(action, {});
    if (!res.ok) {
      showToast(res.message || "Gagal memuat data.", "error");
      if (/sesi/i.test(res.message || "")) logout();
      return;
    }
    state.data = res;
    if (state.session.role === "guru") {
      const rombels = res.rombel || [];
      if (!rombels.some((r) => r.id === state.selectedRombelId)) {
        state.selectedRombelId = rombels[0] ? rombels[0].id : "";
        state.selectedSemester = rombels[0] ? Number(rombels[0].semester || 1) : 1;
      }
    } else if (state.session.role === "siswa" && res.profil) {
      state.selectedSemester = Number(res.profil.semester || 1);
      qs("#user-sub").textContent = `NIS ${res.profil.id} • ${res.rombel ? res.rombel.namaFolder : (res.profil.kelas + " " + res.profil.jurusan)}`;
    }
    renderSidebar();
    renderCurrentPage();
  }

  function buildRouteHash(page, folderId) {
    return folderId ? `#${page}:${encodeURIComponent(folderId)}` : `#${page}`;
  }

  function parseRouteFromHash() {
    const raw = window.location.hash.replace(/^#/, "");
    if (!raw || raw === "admin-portal") return null;
    const [page, ...rest] = raw.split(":");
    const folderId = rest.length ? decodeURIComponent(rest.join(":")) : null;
    return { page, folderId };
  }

  function isPageAllowedForRole(page, role) {
    if (!page) return false;
    if (role === "admin") return ["admin_dashboard", "admin_guru", "admin_rombel", "admin_settings"].includes(page);
    if (role === "guru") return ["guru_dashboard", "guru_kelas", "guru_matriks_nilai", "guru_matriks_absensi", "guru_bobot_rekap", "guru_materi", "guru_ujian", "guru_akun"].includes(page);
    return ["siswa_dashboard", "siswa_nilai", "siswa_absensi", "siswa_materi", "siswa_ujian", "siswa_qr"].includes(page);
  }

  function pushNavHistory(replace = false) {
    if (!state.session) return;
    const navState = {
      page: state.activePage,
      folderId: state.activePage === "admin_rombel" ? state.adminOpenRombelId : null,
    };
    const hash = buildRouteHash(navState.page, navState.folderId);
    if (replace) {
      history.replaceState(navState, "", hash);
    } else if (
      !history.state ||
      history.state.page !== navState.page ||
      history.state.folderId !== navState.folderId
    ) {
      history.pushState(navState, "", hash);
    }
  }

  /* ===================== SIDEBAR NAVIGATION (WITH ACCORDION) ===================== */
  function renderSidebar() {
    const nav = qs("#sidebar-nav");
    const role = state.session.role;

    if (role === "admin") {
      const items = [
        { id: "admin_dashboard", icon: "chart", label: "Ringkasan" },
        { id: "admin_guru", icon: "users", label: "Kelola Guru PAI" },
        { id: "admin_rombel", icon: "folder", label: "Folder Kelas & Siswa" },
        { id: "admin_settings", icon: "settings", label: "Pengaturan & Tampilan" },
      ];
      nav.innerHTML = items.map((it) => `
        <button type="button" class="nav-item ${state.activePage === it.id ? "active" : ""}" data-page="${it.id}">
          ${ico(it.icon, 16)}<span>${it.label}</span>
        </button>
      `).join("");
    } else if (role === "guru") {
      const subPages = ["guru_matriks_nilai", "guru_matriks_absensi", "guru_bobot_rekap"];
      const hasActiveSub = subPages.includes(state.activePage);
      nav.innerHTML = `
        <button type="button" class="nav-item ${state.activePage === "guru_dashboard" ? "active" : ""}" data-page="guru_dashboard">
          ${ico("chart", 16)}<span>Ringkasan</span>
        </button>
        <button type="button" class="nav-item ${state.activePage === "guru_kelas" ? "active" : ""}" data-page="guru_kelas">
          ${ico("folder", 16)}<span>Kelas Diampu</span>
        </button>
        <div class="nav-group ${state.guruMenuOpen ? "open" : ""}" id="nav-group-nilai">
          <button type="button" class="nav-item nav-parent ${hasActiveSub ? "has-active" : ""}" id="btn-toggle-nilai-menu">
            <span class="nav-parent-left">${ico("edit", 16)}<span>Kelola Nilai & Absensi</span></span>
            <span class="nav-chevron">${ico("chevron", 14)}</span>
          </button>
          <div class="nav-submenu">
            <button type="button" class="nav-item nav-subitem ${state.activePage === "guru_matriks_nilai" ? "active" : ""}" data-page="guru_matriks_nilai">
              ${ico("clipboard", 15)}<span>Matriks Nilai</span>
            </button>
            <button type="button" class="nav-item nav-subitem ${state.activePage === "guru_matriks_absensi" ? "active" : ""}" data-page="guru_matriks_absensi">
              ${ico("calendar", 15)}<span>Matriks Absensi</span>
            </button>
            <button type="button" class="nav-item nav-subitem ${state.activePage === "guru_bobot_rekap" ? "active" : ""}" data-page="guru_bobot_rekap">
              ${ico("scale", 15)}<span>Bobot & Rekap Rapot</span>
            </button>
          </div>
        </div>
        <button type="button" class="nav-item ${state.activePage === "guru_materi" ? "active" : ""}" data-page="guru_materi">
          ${ico("book", 16)}<span>Materi PAI</span>
        </button>
        <button type="button" class="nav-item ${state.activePage === "guru_ujian" ? "active" : ""}" data-page="guru_ujian">
          ${ico("external", 16)}<span>Link Ujian / Evaluasi</span>
        </button>
        <button type="button" class="nav-item ${state.activePage === "guru_akun" ? "active" : ""}" data-page="guru_akun">
          ${ico("lock", 16)}<span>Akun & Password</span>
        </button>
      `;
      qs("#btn-toggle-nilai-menu").addEventListener("click", () => {
        state.guruMenuOpen = !state.guruMenuOpen;
        qs("#nav-group-nilai").classList.toggle("open", state.guruMenuOpen);
      });
    } else {
      const items = [
        { id: "siswa_dashboard", icon: "chart", label: "Ringkasan Belajar" },
        { id: "siswa_nilai", icon: "award", label: "Nilai & Rapot PAI" },
        { id: "siswa_absensi", icon: "calendar", label: "Riwayat Absensi" },
        { id: "siswa_materi", icon: "book", label: "Materi PAI" },
        { id: "siswa_ujian", icon: "external", label: "Ujian / Evaluasi" },
        { id: "siswa_qr", icon: "qr", label: "Kartu QR Saya" },
      ];
      nav.innerHTML = items.map((it) => `
        <button type="button" class="nav-item ${state.activePage === it.id ? "active" : ""}" data-page="${it.id}">
          ${ico(it.icon, 16)}<span>${it.label}</span>
        </button>
      `).join("");
    }

    qsa(".nav-item[data-page]", nav).forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.page;
        if (target === "admin_rombel") state.adminOpenRombelId = null;
        if (["guru_matriks_nilai", "guru_matriks_absensi", "guru_bobot_rekap"].includes(target)) state.guruMenuOpen = true;
        state.activePage = target;
        pushNavHistory();
        closeMobileSidebar();
        renderSidebar();
        renderCurrentPage();
      });
    });
  }

  function closeMobileSidebar() {
    qs("#sidebar").classList.remove("open");
    qs("#sidebar-backdrop").classList.add("hidden");
  }

  function setHeader(title, subtitle, actionsHtml = "") {
    qs("#page-title").textContent = title;
    qs("#page-subtitle").textContent = subtitle;
    qs("#topbar-actions").innerHTML = actionsHtml;
  }

  function renderCurrentPage() {
    destroyCharts();
    const page = state.activePage;
    switch (page) {
      case "admin_dashboard": return renderAdminDashboard();
      case "admin_guru": return renderAdminGuru();
      case "admin_rombel": return renderAdminRombel();
      case "admin_settings": return renderAdminSettings();
      case "guru_dashboard": return renderGuruDashboard();
      case "guru_kelas": return renderGuruKelas();
      case "guru_matriks_nilai": return renderGuruMatriksNilai();
      case "guru_matriks_absensi": return renderGuruMatriksAbsensi();
      case "guru_bobot_rekap": return renderGuruBobotRekap();
      case "guru_materi": return renderGuruMateri();
      case "guru_ujian": return renderGuruUjian();
      case "guru_akun": return renderGuruAkun();
      case "siswa_dashboard": return renderSiswaDashboard();
      case "siswa_nilai": return renderSiswaNilai();
      case "siswa_absensi": return renderSiswaAbsensi();
      case "siswa_materi": return renderSiswaMateri();
      case "siswa_ujian": return renderSiswaUjian();
      case "siswa_qr": return renderSiswaQr();
      default: return;
    }
  }

  /* =========================================================================
   * PORTAL ADMIN
   * ========================================================================= */
  function renderAdminDashboard() {
    const guru = state.data.guru || [];
    const rombel = state.data.rombel || [];
    const siswa = state.data.siswa || [];
    const pdbkCount = siswa.filter((s) => s.isPDBK).length;
    const tinggalCount = siswa.filter((s) => s.tinggalKelas).length;

    setHeader("Ringkasan Administrator", `Panel kendali master data Guru, Folder Kelas, & Peserta Didik ${CONFIG.SCHOOL_NAME}`);

    const recentUsers = [
      ...guru.filter((g) => g.lastLoginAt).map((g) => ({ role: "Guru PAI", nama: g.nama, id: g.id, at: g.lastLoginAt })),
      ...siswa.filter((s) => s.lastLoginAt).map((s) => ({ role: "Siswa", nama: s.nama, id: s.id, at: s.lastLoginAt })),
    ].sort((a, b) => new Date(b.at) - new Date(a.at)).slice(0, 8);

    qs("#main-content").innerHTML = `
      <div class="stats-grid">
        <div class="stat-card">
          <div><div class="stat-label">Total Guru PAI</div><div class="stat-value">${guru.length}</div><div class="stat-sub">Aktif mengampu PAI</div></div>
          <div class="stat-icon">${ico("users", 18)}</div>
        </div>
        <div class="stat-card">
          <div><div class="stat-label">Folder Kelas (Rombel)</div><div class="stat-value">${rombel.length}</div><div class="stat-sub">Terorganisir per jurusan</div></div>
          <div class="stat-icon">${ico("folder", 18)}</div>
        </div>
        <div class="stat-card">
          <div><div class="stat-label">Total Peserta Didik</div><div class="stat-value">${siswa.length}</div><div class="stat-sub">${pdbkCount} PDBK • ${tinggalCount} Tinggal Kelas</div></div>
          <div class="stat-icon">${ico("graduation", 18)}</div>
        </div>
        <div class="stat-card">
          <div><div class="stat-label">Penyimpanan Data</div><div class="stat-value" style="font-size:1.15rem;">${IS_CLOUD ? "Google Cloud" : "Lokal Perangkat"}</div><div class="stat-sub">${IS_CLOUD ? "Sheets & Drive aktif" : "Atur API_URL di config.js"}</div></div>
          <div class="stat-icon">${ico("cloud", 18)}</div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">${ico("clock", 17)} Aktivitas Login Terakhir</h3>
          </div>
          ${recentUsers.length ? `
            <div class="table-wrap">
              <table>
                <thead><tr><th>Nama</th><th>Peran</th><th>ID / NIS</th><th>Waktu Login</th></tr></thead>
                <tbody>
                  ${recentUsers.map((u) => `
                    <tr>
                      <td><strong>${esc(u.nama)}</strong></td>
                      <td><span class="badge ${u.role === "Guru PAI" ? "badge-teal" : "badge-blue"}">${u.role}</span></td>
                      <td>${esc(u.id)}</td>
                      <td class="small muted">${esc(formatDateTime(u.at))}</td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          ` : `<div class="empty-state"><div class="empty-icon">${ico("clock", 20)}</div><p>Belum ada riwayat login tercatat.</p></div>`}
        </div>

        <div class="card">
          <div class="card-header"><h3 class="card-title">Akses Cepat Admin</h3></div>
          <div class="flex flex-wrap gap-8">
            <button type="button" class="btn btn-primary" id="qa-add-guru">+ Tambah Guru PAI</button>
            <button type="button" class="btn btn-outline" id="qa-add-rombel">+ Buat Folder Kelas</button>
            <button type="button" class="btn btn-outline" id="qa-open-import">${ico("download", 15)} Import Massal Excel</button>
            <a href="${esc(CONFIG.TEMPLATE_URL)}" download class="btn btn-outline">${ico("clipboard", 15)} Unduh Template Excel</a>
          </div>
          <div class="info-banner mt-16">
            <strong>Tips Pengelolaan:</strong><br/>
            1. Buat <strong>Folder Kelas</strong> terlebih dahulu lalu pilih Guru PAI pengampunya.<br/>
            2. Gunakan <strong>Template Excel terkunci</strong> untuk mengimpor siswa secara massal (tanda <code>*</code> pada <code>L*</code>/<code>P*</code> otomatis menandai siswa PDBK).<br/>
            3. Fitur <strong>Naik Kelas Massal</strong> tersedia di dalam setiap folder dengan pengecualian otomatis bagi siswa berstatus <em>Tinggal Kelas</em>.
          </div>
        </div>
      </div>
    `;
    qs("#qa-add-guru").addEventListener("click", () => openGuruFormModal(null));
    qs("#qa-add-rombel").addEventListener("click", () => openRombelFormModal(null));
    qs("#qa-open-import").addEventListener("click", () => openBulkImportModal("__AUTO__"));
  }

  function renderAdminGuru() {
    const guru = state.data.guru || [];
    const rombel = state.data.rombel || [];
    setHeader(
      "Kelola Guru PAI",
      "Tambah akun guru, pantau login terakhir, lihat password, dan cetak kartu QR",
      `<button type="button" class="btn btn-outline btn-sm" id="btn-print-all-guru-qr">${ico("print", 15)} Cetak Semua QR</button>
       <button type="button" class="btn btn-primary btn-sm" id="btn-add-guru">+ Tambah Guru</button>`
    );

    qs("#main-content").innerHTML = `
      <div class="card">
        <div class="toolbar">
          <div class="filter-bar">
            <input type="text" id="filter-guru-q" placeholder="Cari nama, ID, atau NIP guru..." />
          </div>
          <span class="badge badge-slate">Total: ${guru.length} Guru</span>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID Guru</th><th>Nama Lengkap</th><th>NIP / Email</th><th>Password</th>
                <th>Login Terakhir</th><th>Folder Diampu</th><th class="text-right">Aksi</th>
              </tr>
            </thead>
            <tbody id="tbody-guru"></tbody>
          </table>
        </div>
      </div>
    `;

    const draw = () => {
      const q = (qs("#filter-guru-q").value || "").toLowerCase().trim();
      const filtered = guru.filter((g) => !q || `${g.id} ${g.nama} ${g.nip} ${g.email}`.toLowerCase().includes(q));
      const tb = qs("#tbody-guru");
      if (!filtered.length) {
        tb.innerHTML = `<tr><td colspan="7" class="text-center muted" style="padding:24px;">Tidak ada data guru.</td></tr>`;
        return;
      }
      tb.innerHTML = filtered.map((g) => {
        const myFolders = rombel.filter((r) => r.guruId === g.id);
        return `
          <tr>
            <td><strong>${esc(g.id)}</strong></td>
            <td><strong>${esc(g.nama)}</strong></td>
            <td class="small"><div>${esc(g.nip || "-")}</div><div class="muted">${esc(g.email || "-")}</div></td>
            <td>${pwRevealCell(g.passwordPlain)}</td>
            <td class="small muted">${esc(formatDateTime(g.lastLoginAt))}</td>
            <td>
              ${myFolders.length ? myFolders.map((f) => `<span class="badge badge-teal" style="margin:2px;">${esc(f.namaFolder)}</span>`).join("") : `<span class="muted small">Belum ada</span>`}
            </td>
            <td class="text-right" style="white-space:nowrap;">
              <button type="button" class="btn btn-outline btn-xs js-guru-qr" data-id="${esc(g.id)}">QR</button>
              <button type="button" class="btn btn-outline btn-xs js-guru-edit" data-id="${esc(g.id)}">Edit</button>
              <button type="button" class="btn btn-danger-soft btn-xs js-guru-del" data-id="${esc(g.id)}">Hapus</button>
            </td>
          </tr>
        `;
      }).join("");
      bindInlinePwReveals(tb);
      qsa(".js-guru-qr", tb).forEach((b) => b.addEventListener("click", () => {
        const g = guru.find((x) => x.id === b.dataset.id);
        if (g) showQrCardModal({ title: g.nama, subtitle: g.nip || "Guru PAI", id: g.id, qrToken: g.qrToken, roleLabel: "Guru PAI" });
      }));
      qsa(".js-guru-edit", tb).forEach((b) => b.addEventListener("click", () => openGuruFormModal(guru.find((x) => x.id === b.dataset.id))));
      qsa(".js-guru-del", tb).forEach((b) => b.addEventListener("click", async () => {
        if (!confirm(`Hapus akun guru ${b.dataset.id}? Folder kelas yang diampunya akan dilepas.`)) return;
        const res = await apiCall("adminDeleteGuru", { id: b.dataset.id });
        showToast(res.message, res.ok ? "success" : "error");
        if (res.ok) syncAndRender();
      }));
    };

    draw();
    qs("#filter-guru-q").addEventListener("input", draw);
    qs("#btn-add-guru").addEventListener("click", () => openGuruFormModal(null));
    qs("#btn-print-all-guru-qr").addEventListener("click", () => {
      printBulkQrCards(guru.map((g) => ({ nama: g.nama, sub: g.nip || "Guru PAI", id: g.id, qrToken: g.qrToken, roleLabel: "Guru PAI" })));
    });
  }

  function openGuruFormModal(existing) {
    const isEdit = Boolean(existing);
    openModal(isEdit ? `Edit Guru — ${existing.nama}` : "Tambah Akun Guru PAI", `
      <form id="form-guru">
        <div class="form-grid-2">
          <div class="form-group">
            <label>ID Guru (untuk login)*</label>
            <input type="text" name="id" value="${esc(existing ? existing.id : "")}" ${isEdit ? "readonly" : "required"} placeholder="Contoh: GURU03" />
          </div>
          <div class="form-group">
            <label>NIP</label>
            <input type="text" name="nip" value="${esc(existing ? existing.nip : "")}" placeholder="Opsional" />
          </div>
        </div>
        <div class="form-group">
          <label>Nama Lengkap & Gelar*</label>
          <input type="text" name="nama" value="${esc(existing ? existing.nama : "")}" required placeholder="Contoh: Ust. Muhammad Ridwan, S.Pd.I" />
        </div>
        <div class="form-group">
          <label>Email</label>
          <input type="email" name="email" value="${esc(existing ? existing.email : "")}" placeholder="nama@smkn8.sch.id" />
        </div>
        <div class="form-group">
          <label>${isEdit ? "Password Baru (kosongkan jika tidak ingin mengubah)" : "Password Awal (kosongkan agar otomatis = ID Guru)"}</label>
          ${pwInputHtml("guru-pw-inp", "password", isEdit ? "Kosongkan bila tetap" : "Opsional (default = ID Guru)")}
        </div>
        <div class="flex gap-8 mt-16">
          <button type="button" class="btn btn-outline btn-full" onclick="document.getElementById('modal-close').click()">Batal</button>
          <button type="submit" class="btn btn-primary btn-full">Simpan Akun Guru</button>
        </div>
      </form>
    `);
    qs("#form-guru").addEventListener("submit", async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const res = await apiCall("adminSaveGuru", {
        isEdit,
        id: fd.get("id"),
        nama: fd.get("nama"),
        nip: fd.get("nip"),
        email: fd.get("email"),
        password: fd.get("password"),
      });
      showToast(res.message, res.ok ? "success" : "error");
      if (res.ok) { closeModal(); syncAndRender(); }
    });
  }

  /* ===================== ADMIN: FOLDER KELAS (ROMBEL) & SISWA ===================== */
  function renderAdminRombel() {
    if (state.adminOpenRombelId !== null) {
      return renderAdminInsideFolder(state.adminOpenRombelId);
    }
    const rombel = state.data.rombel || [];
    const siswa = state.data.siswa || [];
    const guru = state.data.guru || [];
    const unassigned = siswa.filter((s) => !s.rombelId || !rombel.some((r) => r.id === s.rombelId));

    setHeader(
      "Folder Kelas & Peserta Didik",
      "Organisasi peserta didik berbasis folder rombel, guru pengampu, dan import massal Excel",
      `<a href="${esc(CONFIG.TEMPLATE_URL)}" download class="btn btn-outline btn-sm">${ico("clipboard", 15)} Template Excel</a>
       <button type="button" class="btn btn-outline btn-sm" id="btn-import-excel">${ico("download", 15)} Import Excel</button>
       <button type="button" class="btn btn-primary btn-sm" id="btn-add-rombel">+ Folder Kelas</button>`
    );

    qs("#main-content").innerHTML = `
      <div class="toolbar">
        <div class="filter-bar">
          <input type="text" id="filter-rombel-q" placeholder="Cari folder kelas / jurusan / guru..." />
          <select id="filter-rombel-kelas">
            <option value="">Semua Tingkat</option>
            <option value="X">Kelas X</option>
            <option value="XI">Kelas XI</option>
            <option value="XII">Kelas XII</option>
          </select>
        </div>
        <div class="flex gap-8">
          <button type="button" class="btn btn-outline btn-sm" id="btn-add-siswa-global">+ Tambah Siswa</button>
          <button type="button" class="btn btn-outline btn-sm" id="btn-print-all-siswa-qr">${ico("print", 15)} Cetak Semua QR Siswa</button>
        </div>
      </div>

      <div id="rombel-grid" class="folder-grid"></div>
    `;

    const draw = () => {
      const q = (qs("#filter-rombel-q").value || "").toLowerCase().trim();
      const k = qs("#filter-rombel-kelas").value;
      const list = rombel.filter((r) => {
        if (k && String(r.kelas).toUpperCase() !== k) return false;
        if (!q) return true;
        const gName = (guru.find((g) => g.id === r.guruId) || {}).nama || "";
        return `${r.namaFolder} ${r.kelas} ${r.jurusan} ${gName}`.toLowerCase().includes(q);
      });

      const grid = qs("#rombel-grid");
      let html = list.map((r) => {
        const members = siswa.filter((s) => s.rombelId === r.id);
        const pdbk = members.filter((s) => s.isPDBK).length;
        const tinggal = members.filter((s) => s.tinggalKelas).length;
        const gObj = guru.find((g) => g.id === r.guruId);
        return `
          <div class="folder-card">
            <div class="folder-top">
              <div class="flex items-center gap-12">
                <div class="folder-icon-box">${ico("folder", 18)}</div>
                <div>
                  <div class="folder-title">${esc(r.namaFolder)}</div>
                  <div class="folder-meta mt-8">
                    <span class="badge badge-teal">Kelas ${esc(r.kelas)}</span>
                    <span class="badge badge-blue">${esc(r.jurusan)}</span>
                    <span class="badge badge-slate">Sem ${esc(r.semester)}</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="folder-teacher">
              ${ico("users", 15)}
              <span>${gObj ? esc(gObj.nama) : `<em class="muted">Belum ada Guru PAI</em>`}</span>
            </div>
            <div class="flex items-center justify-between small">
              <span><strong>${members.length}</strong> Peserta Didik</span>
              <div class="flex gap-6">
                ${pdbk ? `<span class="badge badge-purple">${pdbk} PDBK</span>` : ""}
                ${tinggal ? `<span class="badge badge-amber">${tinggal} Tinggal</span>` : ""}
              </div>
            </div>
            <div class="folder-actions">
              <button type="button" class="btn btn-primary btn-xs js-open-folder" data-id="${esc(r.id)}">Buka Folder</button>
              <button type="button" class="btn btn-outline btn-xs js-promote-folder" data-id="${esc(r.id)}">⬆️ Naik Kelas</button>
              <button type="button" class="btn btn-outline btn-xs js-edit-folder" data-id="${esc(r.id)}">Edit</button>
              <button type="button" class="btn btn-danger-soft btn-xs js-del-folder" data-id="${esc(r.id)}">Hapus</button>
            </div>
          </div>
        `;
      }).join("");

      if (unassigned.length > 0 && !q && !k) {
        html += `
          <div class="folder-card" style="border-style:dashed;">
            <div class="folder-top">
              <div class="flex items-center gap-12">
                <div class="folder-icon-box" style="background:var(--amber-soft);color:var(--amber);">${ico("folder", 18)}</div>
                <div>
                  <div class="folder-title">Siswa Tanpa Folder</div>
                  <div class="small muted mt-8">Belum dimasukkan ke folder rombel</div>
                </div>
              </div>
            </div>
            <div class="small"><strong>${unassigned.length}</strong> Peserta Didik</div>
            <div class="folder-actions">
              <button type="button" class="btn btn-accent btn-xs js-open-folder" data-id="__UNASSIGNED__">Lihat & Pindahkan</button>
            </div>
          </div>
        `;
      }

      if (!html) {
        html = `<div class="card" style="grid-column:1/-1;"><div class="empty-state"><div class="empty-icon">${ico("folder", 20)}</div><p>Belum ada folder kelas yang sesuai. Klik <strong>+ Folder Kelas</strong> untuk membuat folder pertama.</p></div></div>`;
      }
      grid.innerHTML = html;

      qsa(".js-open-folder", grid).forEach((b) => b.addEventListener("click", () => {
        state.adminOpenRombelId = b.dataset.id;
        pushNavHistory();
        renderAdminRombel();
      }));
      qsa(".js-edit-folder", grid).forEach((b) => b.addEventListener("click", () => openRombelFormModal(rombel.find((r) => r.id === b.dataset.id))));
      qsa(".js-promote-folder", grid).forEach((b) => b.addEventListener("click", () => openPromoteRombelModal(rombel.find((r) => r.id === b.dataset.id))));
      qsa(".js-del-folder", grid).forEach((b) => b.addEventListener("click", () => openDeleteRombelModal(rombel.find((r) => r.id === b.dataset.id))));
    };

    draw();
    qs("#filter-rombel-q").addEventListener("input", draw);
    qs("#filter-rombel-kelas").addEventListener("change", draw);
    qs("#btn-add-rombel").addEventListener("click", () => openRombelFormModal(null));
    qs("#btn-import-excel").addEventListener("click", () => openBulkImportModal("__AUTO__"));
    qs("#btn-add-siswa-global").addEventListener("click", () => openSiswaFormModal(null, rombel[0] ? rombel[0].id : ""));
    qs("#btn-print-all-siswa-qr").addEventListener("click", () => {
      printBulkQrCards(siswa.map((s) => ({ nama: s.nama, sub: `${s.kelas} ${s.jurusan} • Sem ${s.semester}`, id: s.id, qrToken: s.qrToken, roleLabel: "Siswa" })));
    });
  }

  function renderAdminInsideFolder(folderId) {
    const rombel = state.data.rombel || [];
    const siswa = state.data.siswa || [];
    const guru = state.data.guru || [];
    const isUnassigned = folderId === "__UNASSIGNED__";
    const folder = isUnassigned ? null : rombel.find((r) => r.id === folderId);
    if (!isUnassigned && !folder) { state.adminOpenRombelId = null; return renderAdminRombel(); }

    const members = isUnassigned
      ? siswa.filter((s) => !s.rombelId || !rombel.some((r) => r.id === s.rombelId))
      : siswa.filter((s) => s.rombelId === folder.id);
    const guruObj = folder ? guru.find((g) => g.id === folder.guruId) : null;

    setHeader(
      isUnassigned ? "Siswa Tanpa Folder" : `Folder: ${folder.namaFolder}`,
      isUnassigned ? "Daftar siswa yang belum terhubung ke rombel mana pun" : `Kelas ${folder.kelas} • ${folder.jurusan} • Semester ${folder.semester} • Guru: ${guruObj ? guruObj.nama : "Belum ditentukan"}`,
      `<button type="button" class="btn btn-outline btn-sm" id="btn-back-folders">← Semua Folder</button>
       ${!isUnassigned ? `<button type="button" class="btn btn-outline btn-sm" id="btn-promote-inside">⬆️ Naik Kelas / Semester</button>` : ""}
       <button type="button" class="btn btn-outline btn-sm" id="btn-import-inside">${ico("download", 15)} Import ke Folder Ini</button>
       <button type="button" class="btn btn-primary btn-sm" id="btn-add-siswa-inside">+ Tambah Siswa</button>`
    );

    qs("#main-content").innerHTML = `
      <div class="breadcrumb-bar">
        <div class="breadcrumb-left">
          <span class="badge badge-teal">Total: ${members.length} Siswa</span>
          <span class="badge badge-purple">PDBK: ${members.filter((s) => s.isPDBK).length}</span>
          <span class="badge badge-amber">Tinggal Kelas: ${members.filter((s) => s.tinggalKelas).length}</span>
        </div>
        <div class="flex gap-8">
          <button type="button" class="btn btn-outline btn-xs" id="btn-print-folder-qr">${ico("print", 14)} Cetak QR Folder Ini</button>
        </div>
      </div>

      <div class="card">
        <div class="toolbar">
          <div class="filter-bar">
            <input type="text" id="filter-folder-siswa-q" placeholder="Cari nama atau NIS siswa..." />
            <select id="filter-folder-flag">
              <option value="">Semua Status</option>
              <option value="pdbk">Khusus PDBK</option>
              <option value="tinggal">Khusus Tinggal Kelas</option>
            </select>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>No</th><th>NIS / ID</th><th>Nama Peserta Didik</th><th>L/P</th>
                <th>Kelas / Sem</th><th>Password</th><th>Login Terakhir</th><th class="text-right">Aksi</th>
              </tr>
            </thead>
            <tbody id="tbody-folder-siswa"></tbody>
          </table>
        </div>
      </div>
    `;

    const draw = () => {
      const q = (qs("#filter-folder-siswa-q").value || "").toLowerCase().trim();
      const flag = qs("#filter-folder-flag").value;
      const list = members.filter((s) => {
        if (flag === "pdbk" && !s.isPDBK) return false;
        if (flag === "tinggal" && !s.tinggalKelas) return false;
        if (q && !`${s.id} ${s.nama}`.toLowerCase().includes(q)) return false;
        return true;
      });
      const tb = qs("#tbody-folder-siswa");
      if (!list.length) {
        tb.innerHTML = `<tr><td colspan="8" class="text-center muted" style="padding:28px;">Belum ada peserta didik pada tampilan ini.</td></tr>`;
        return;
      }
      tb.innerHTML = list.map((s, idx) => `
        <tr>
          <td>${idx + 1}</td>
          <td><strong>${esc(s.id)}</strong></td>
          <td>
            <div class="flex items-center gap-6 flex-wrap">
              <strong>${esc(s.nama)}</strong>
              ${s.isPDBK ? `<span class="badge badge-purple">PDBK</span>` : ""}
              ${s.tinggalKelas ? `<span class="badge badge-amber">Tinggal Kelas</span>` : ""}
            </div>
          </td>
          <td><span class="badge ${s.isPDBK ? "badge-purple" : "badge-slate"}">${esc(s.gender)}${s.isPDBK ? "*" : ""}</span></td>
          <td class="small">${esc(s.kelas)} ${esc(s.jurusan)} • Sem ${esc(s.semester)}</td>
          <td>${pwRevealCell(s.passwordPlain)}</td>
          <td class="small muted">${esc(formatDateTime(s.lastLoginAt))}</td>
          <td class="text-right" style="white-space:nowrap;">
            <button type="button" class="btn btn-outline btn-xs js-tog-pdbk" data-id="${esc(s.id)}" title="Toggle Status PDBK">${s.isPDBK ? "Hapus PDBK" : "PDBK"}</button>
            <button type="button" class="btn btn-outline btn-xs js-tog-tinggal" data-id="${esc(s.id)}" title="Toggle Status Tinggal Kelas">${s.tinggalKelas ? "Batal Tinggal" : "Tinggal"}</button>
            <button type="button" class="btn btn-outline btn-xs js-move-siswa" data-id="${esc(s.id)}">Pindah</button>
            <button type="button" class="btn btn-outline btn-xs js-qr-siswa" data-id="${esc(s.id)}">QR</button>
            <button type="button" class="btn btn-outline btn-xs js-edit-siswa" data-id="${esc(s.id)}">Edit</button>
            <button type="button" class="btn btn-danger-soft btn-xs js-del-siswa" data-id="${esc(s.id)}">Hapus</button>
          </td>
        </tr>
      `).join("");

      bindInlinePwReveals(tb);
      qsa(".js-tog-pdbk", tb).forEach((b) => b.addEventListener("click", async () => {
        const s = members.find((x) => x.id === b.dataset.id);
        const res = await apiCall("adminToggleSiswaFlags", { siswaId: s.id, isPDBK: !s.isPDBK });
        showToast(res.message, res.ok ? "success" : "error");
        if (res.ok) syncAndRender();
      }));
      qsa(".js-tog-tinggal", tb).forEach((b) => b.addEventListener("click", async () => {
        const s = members.find((x) => x.id === b.dataset.id);
        const res = await apiCall("adminToggleSiswaFlags", { siswaId: s.id, tinggalKelas: !s.tinggalKelas });
        showToast(res.message, res.ok ? "success" : "error");
        if (res.ok) syncAndRender();
      }));
      qsa(".js-move-siswa", tb).forEach((b) => b.addEventListener("click", () => openMoveSiswaModal(members.find((x) => x.id === b.dataset.id))));
      qsa(".js-qr-siswa", tb).forEach((b) => b.addEventListener("click", () => {
        const s = members.find((x) => x.id === b.dataset.id);
        showQrCardModal({ title: s.nama, subtitle: `${s.kelas} ${s.jurusan} • Sem ${s.semester}`, id: s.id, qrToken: s.qrToken, roleLabel: "Siswa" });
      }));
      qsa(".js-edit-siswa", tb).forEach((b) => b.addEventListener("click", () => openSiswaFormModal(members.find((x) => x.id === b.dataset.id), isUnassigned ? "" : folder.id)));
      qsa(".js-del-siswa", tb).forEach((b) => b.addEventListener("click", async () => {
        if (!confirm(`Hapus siswa ${b.dataset.id} beserta seluruh nilai & absensinya?`)) return;
        const res = await apiCall("adminDeleteSiswa", { id: b.dataset.id });
        showToast(res.message, res.ok ? "success" : "error");
        if (res.ok) {
          const delId = String(b.dataset.id);
          state.data.siswa = (state.data.siswa || []).filter((x) => String(x.id) !== delId);
          state.data.nilai = (state.data.nilai || []).filter((x) => String(x.siswaId) !== delId);
          state.data.absensi = (state.data.absensi || []).filter((x) => String(x.siswaId) !== delId);
          renderAdminRombel();
        }
      }));
    };

    draw();
    qs("#filter-folder-siswa-q").addEventListener("input", draw);
    qs("#filter-folder-flag").addEventListener("change", draw);
    qs("#btn-back-folders").addEventListener("click", () => { state.adminOpenRombelId = null; pushNavHistory(); renderAdminRombel(); });
    qs("#btn-add-siswa-inside").addEventListener("click", () => openSiswaFormModal(null, isUnassigned ? "" : folder.id));
    qs("#btn-import-inside").addEventListener("click", () => openBulkImportModal(isUnassigned ? "__AUTO__" : folder.id));
    if (qs("#btn-promote-inside")) qs("#btn-promote-inside").addEventListener("click", () => openPromoteRombelModal(folder));
    qs("#btn-print-folder-qr").addEventListener("click", () => {
      printBulkQrCards(members.map((s) => ({ nama: s.nama, sub: `${s.kelas} ${s.jurusan} • Sem ${s.semester}`, id: s.id, qrToken: s.qrToken, roleLabel: "Siswa" })));
    });
  }

  function openRombelFormModal(existing) {
    const guru = state.data.guru || [];
    openModal(existing ? `Edit Folder: ${existing.namaFolder}` : "Buat Folder Kelas Baru", `
      <form id="form-rombel">
        <div class="form-group">
          <label>Nama Folder Kelas*</label>
          <input type="text" name="namaFolder" value="${esc(existing ? existing.namaFolder : "")}" required placeholder="Contoh: X DKV 1" />
        </div>
        <div class="form-grid-3">
          <div class="form-group">
            <label>Tingkat Kelas*</label>
            <input type="text" name="kelas" value="${esc(existing ? existing.kelas : "X")}" required placeholder="X / XI / XII" />
          </div>
          <div class="form-group">
            <label>Jurusan*</label>
            <input type="text" name="jurusan" value="${esc(existing ? existing.jurusan : "")}" required placeholder="DKV / Kuliner / AKL" />
          </div>
          <div class="form-group">
            <label>Semester*</label>
            <select name="semester">
              ${[1, 2, 3, 4, 5, 6].map((n) => `<option value="${n}" ${Number(existing ? existing.semester : 1) === n ? "selected" : ""}>Semester ${n}</option>`).join("")}
            </select>
          </div>
        </div>
        <div class="form-group">
          <label>Guru PAI Pengampu</label>
          <select name="guruId">
            <option value="">-- Belum ditentukan --</option>
            ${guru.map((g) => `<option value="${esc(g.id)}" ${existing && existing.guruId === g.id ? "selected" : ""}>${esc(g.nama)} (${esc(g.id)})</option>`).join("")}
          </select>
        </div>
        <div class="flex gap-8 mt-16">
          <button type="button" class="btn btn-outline btn-full" onclick="document.getElementById('modal-close').click()">Batal</button>
          <button type="submit" class="btn btn-primary btn-full">Simpan Folder</button>
        </div>
      </form>
    `);
    qs("#form-rombel").addEventListener("submit", async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const res = await apiCall("adminSaveRombel", {
        id: existing ? existing.id : "",
        namaFolder: fd.get("namaFolder"),
        kelas: fd.get("kelas"),
        jurusan: fd.get("jurusan"),
        semester: Number(fd.get("semester")),
        guruId: fd.get("guruId"),
      });
      showToast(res.message, res.ok ? "success" : "error");
      if (res.ok) { closeModal(); syncAndRender(); }
    });
  }

  function openPromoteRombelModal(folder) {
    const nextSem = Math.min(6, Number(folder.semester || 1) + 1);
    const nextKelas = nextSem <= 2 ? "X" : nextSem <= 4 ? "XI" : "XII";
    const sugName = folder.namaFolder.replace(/^(XII|XI|X)\b/i, nextKelas);
    openModal(`Naik Kelas / Semester — ${folder.namaFolder}`, `
      <form id="form-promote">
        <div class="info-banner mb-16">
          Perbarui tingkat kelas dan semester secara massal untuk seluruh siswa di folder <strong>${esc(folder.namaFolder)}</strong>.
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label>Tingkat Kelas Baru*</label>
            <input type="text" name="newKelas" value="${esc(nextKelas)}" required />
          </div>
          <div class="form-group">
            <label>Semester Baru*</label>
            <select name="newSemester">
              ${[1, 2, 3, 4, 5, 6].map((n) => `<option value="${n}" ${n === nextSem ? "selected" : ""}>Semester ${n}</option>`).join("")}
            </select>
          </div>
        </div>
        <div class="form-group">
          <label>Nama Folder Baru*</label>
          <input type="text" name="newNamaFolder" value="${esc(sugName)}" required />
        </div>
        <label class="checkbox-row mb-16">
          <input type="checkbox" name="excludeTinggalKelas" checked />
          <span>Kecualikan siswa yang berstatus <strong>Tinggal Kelas</strong> (kelas & semester mereka tetap)</span>
        </label>
        <div class="flex gap-8">
          <button type="button" class="btn btn-outline btn-full" onclick="document.getElementById('modal-close').click()">Batal</button>
          <button type="submit" class="btn btn-primary btn-full">Proses Naik Kelas</button>
        </div>
      </form>
    `);
    qs("#form-promote").addEventListener("submit", async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const res = await apiCall("adminPromoteRombel", {
        rombelId: folder.id,
        newKelas: fd.get("newKelas"),
        newSemester: Number(fd.get("newSemester")),
        newNamaFolder: fd.get("newNamaFolder"),
        excludeTinggalKelas: fd.get("excludeTinggalKelas") === "on",
      });
      showToast(res.message, res.ok ? "success" : "error");
      if (res.ok) { closeModal(); syncAndRender(); }
    });
  }

  function openDeleteRombelModal(folder) {
    openModal(`Hapus Folder: ${folder.namaFolder}`, `
      <p class="mb-12">Pilih perlakuan terhadap peserta didik yang saat ini berada di folder <strong>${esc(folder.namaFolder)}</strong>:</p>
      <div class="flex flex-wrap gap-8">
        <button type="button" class="btn btn-outline btn-full" id="del-rmb-unassign">Hapus Folder Saja (Pindah Siswa ke Tanpa Folder)</button>
        <button type="button" class="btn btn-danger btn-full" id="del-rmb-all">Hapus Folder BESERTA Seluruh Siswa & Nilainya</button>
      </div>
    `);
    qs("#del-rmb-unassign").addEventListener("click", async () => {
      const res = await apiCall("adminDeleteRombel", { id: folder.id, mode: "unassign" });
      showToast(res.message, res.ok ? "success" : "error");
      if (res.ok) { closeModal(); syncAndRender(); }
    });
    qs("#del-rmb-all").addEventListener("click", async () => {
      if (!confirm("Yakin menghapus permanen folder beserta seluruh siswa, nilai, dan absensinya?")) return;
      const res = await apiCall("adminDeleteRombel", { id: folder.id, mode: "delete_siswa" });
      showToast(res.message, res.ok ? "success" : "error");
      if (res.ok) { closeModal(); syncAndRender(); }
    });
  }

  function openSiswaFormModal(existing, defaultRombelId = "") {
    const isEdit = Boolean(existing);
    const rombel = state.data.rombel || [];
    const selRmbId = existing ? existing.rombelId : defaultRombelId;
    const selRmb = rombel.find((r) => r.id === selRmbId);
    openModal(isEdit ? `Edit Siswa — ${existing.nama}` : "Tambah Peserta Didik", `
      <form id="form-siswa">
        <div class="form-grid-2">
          <div class="form-group">
            <label>NIS / ID Siswa*</label>
            <input type="text" name="id" value="${esc(existing ? existing.id : "")}" ${isEdit ? "readonly" : "required"} placeholder="Contoh: 2026005" />
          </div>
          <div class="form-group">
            <label>Jenis Kelamin*</label>
            <select name="gender">
              <option value="L" ${!existing || existing.gender === "L" ? "selected" : ""}>L (Laki-laki)</option>
              <option value="P" ${existing && existing.gender === "P" ? "selected" : ""}>P (Perempuan)</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label>Nama Lengkap*</label>
          <input type="text" name="nama" value="${esc(existing ? existing.nama : "")}" required />
        </div>
        <div class="form-group">
          <label>Folder Kelas (Rombel)</label>
          <select name="rombelId" id="siswa-rombel-sel">
            <option value="">-- Tanpa Folder --</option>
            ${rombel.map((r) => `<option value="${esc(r.id)}" ${selRmbId === r.id ? "selected" : ""}>${esc(r.namaFolder)} (Sem ${r.semester})</option>`).join("")}
          </select>
        </div>
        <div class="form-grid-3">
          <div class="form-group">
            <label>Kelas</label>
            <input type="text" name="kelas" id="siswa-kelas-inp" value="${esc(existing ? existing.kelas : (selRmb ? selRmb.kelas : "X"))}" />
          </div>
          <div class="form-group">
            <label>Jurusan</label>
            <input type="text" name="jurusan" id="siswa-jurusan-inp" value="${esc(existing ? existing.jurusan : (selRmb ? selRmb.jurusan : ""))}" />
          </div>
          <div class="form-group">
            <label>Semester</label>
            <select name="semester" id="siswa-sem-inp">
              ${[1, 2, 3, 4, 5, 6].map((n) => `<option value="${n}" ${Number(existing ? existing.semester : (selRmb ? selRmb.semester : 1)) === n ? "selected" : ""}>${n}</option>`).join("")}
            </select>
          </div>
        </div>
        <div class="form-grid-2 mb-12">
          <label class="checkbox-row">
            <input type="checkbox" name="isPDBK" ${existing && existing.isPDBK ? "checked" : ""} />
            <span>Peserta Didik PDBK (*)</span>
          </label>
          <label class="checkbox-row">
            <input type="checkbox" name="tinggalKelas" ${existing && existing.tinggalKelas ? "checked" : ""} />
            <span>Status Tinggal Kelas</span>
          </label>
        </div>
        <div class="form-group">
          <label>${isEdit ? "Password Baru (kosongkan bila tidak diubah)" : "Password Awal (kosongkan agar otomatis = NIS)"}</label>
          ${pwInputHtml("siswa-pw-inp", "password", isEdit ? "Kosongkan bila tetap" : "Opsional (default = NIS)")}
        </div>
        <div class="flex gap-8 mt-16">
          <button type="button" class="btn btn-outline btn-full" onclick="document.getElementById('modal-close').click()">Batal</button>
          <button type="submit" class="btn btn-primary btn-full">Simpan Siswa</button>
        </div>
      </form>
    `);

    qs("#siswa-rombel-sel").addEventListener("change", (e) => {
      const rm = rombel.find((r) => r.id === e.target.value);
      if (rm) {
        qs("#siswa-kelas-inp").value = rm.kelas;
        qs("#siswa-jurusan-inp").value = rm.jurusan;
        qs("#siswa-sem-inp").value = String(rm.semester);
      }
    });

    qs("#form-siswa").addEventListener("submit", async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const res = await apiCall("adminSaveSiswa", {
        isEdit,
        id: fd.get("id"),
        nama: fd.get("nama"),
        gender: fd.get("gender"),
        rombelId: fd.get("rombelId"),
        kelas: fd.get("kelas"),
        jurusan: fd.get("jurusan"),
        semester: Number(fd.get("semester")),
        isPDBK: fd.get("isPDBK") === "on",
        tinggalKelas: fd.get("tinggalKelas") === "on",
        password: fd.get("password"),
      });
      showToast(res.message, res.ok ? "success" : "error");
      if (res.ok) { closeModal(); syncAndRender(); }
    });
  }

  function openMoveSiswaModal(siswaObj) {
    const rombel = state.data.rombel || [];
    openModal(`Pindah Folder — ${siswaObj.nama}`, `
      <form id="form-move-siswa">
        <div class="form-group">
          <label>Folder Kelas Tujuan</label>
          <select name="targetRombelId">
            <option value="">-- Keluarkan (Tanpa Folder) --</option>
            ${rombel.map((r) => `<option value="${esc(r.id)}" ${siswaObj.rombelId === r.id ? "selected" : ""}>${esc(r.namaFolder)} (Kelas ${esc(r.kelas)} • Sem ${r.semester})</option>`).join("")}
          </select>
        </div>
        <label class="checkbox-row mb-16">
          <input type="checkbox" name="keepSemester" />
          <span>Pertahankan semester siswa saat ini (Semester ${esc(siswaObj.semester)})</span>
        </label>
        <div class="flex gap-8">
          <button type="button" class="btn btn-outline btn-full" onclick="document.getElementById('modal-close').click()">Batal</button>
          <button type="submit" class="btn btn-primary btn-full">Pindahkan Siswa</button>
        </div>
      </form>
    `);
    qs("#form-move-siswa").addEventListener("submit", async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const res = await apiCall("adminMoveSiswa", {
        siswaId: siswaObj.id,
        targetRombelId: fd.get("targetRombelId"),
        keepSemester: fd.get("keepSemester") === "on",
      });
      showToast(res.message, res.ok ? "success" : "error");
      if (res.ok) { closeModal(); syncAndRender(); }
    });
  }

  function openBulkImportModal(defaultTargetId = "__AUTO__") {
    const rombel = state.data.rombel || [];
    let parsedRows = [];

    openModal("Import Massal Peserta Didik (Excel / CSV)", `
      <div class="info-banner mb-12">
        Gunakan template resmi terkunci agar format kolom selalu cocok.
        <a href="${esc(CONFIG.TEMPLATE_URL)}" download class="btn-link" style="margin-left:6px;">⬇️ Unduh Template_Import_Siswa_SMKN8.xlsx</a>
      </div>
      <div class="form-group">
        <label>Tujuan Penempatan Folder Kelas</label>
        <select id="imp-target-rombel">
          <option value="__AUTO__" ${defaultTargetId === "__AUTO__" ? "selected" : ""}>Otomatis sesuai kolom Kelas + Jurusan + Semester di Excel</option>
          ${rombel.map((r) => `<option value="${esc(r.id)}" ${defaultTargetId === r.id ? "selected" : ""}>Masukkan semua ke folder: ${esc(r.namaFolder)} (Sem ${r.semester})</option>`).join("")}
        </select>
      </div>
      <div class="form-group">
        <label>Pilih File Excel (.xlsx / .xls / .csv)</label>
        <input type="file" id="imp-file-input" accept=".xlsx,.xls,.csv" />
      </div>
      <div id="imp-preview-area" class="mt-12"></div>
      <div class="flex gap-8 mt-16">
        <button type="button" class="btn btn-outline btn-full" onclick="document.getElementById('modal-close').click()">Batal</button>
        <button type="button" class="btn btn-primary btn-full" id="btn-run-import" disabled>Mulai Import Data</button>
      </div>
    `, true);

    qs("#imp-file-input").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      if (!window.XLSX) return showToast("Library Excel (SheetJS) belum termuat.", "error");
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const wb = window.XLSX.read(new Uint8Array(ev.target.result), { type: "array" });
          const sheetName = wb.SheetNames.includes("Data_Siswa") ? "Data_Siswa" : wb.SheetNames[0];
          const aoa = window.XLSX.utils.sheet_to_json(wb.Sheets[sheetName], { header: 1, defval: "" });

          // Cari baris header asli (NIS dan Nama di kolom berbeda, bukan kalimat petunjuk)
          let headerIdx = aoa.findIndex((row) => {
            const iNis = row.findIndex((c) => {
              const t = String(c).trim();
              return t.length <= 40 && /\b(nis|id siswa)\b/i.test(t);
            });
            const iNama = row.findIndex((c) => {
              const t = String(c).trim();
              return t.length <= 40 && /\bnama\b/i.test(t);
            });
            return iNis !== -1 && iNama !== -1 && iNis !== iNama;
          });
          if (headerIdx === -1) headerIdx = 3;
          const headers = aoa[headerIdx].map((h) => String(h).toLowerCase().trim());

          const findCol = (regex, fallback) => {
            const i = headers.findIndex((h) => h.length <= 40 && regex.test(h));
            return i !== -1 ? i : fallback;
          };
          const cId = findCol(/^(nis|id)/, 1);
          const cNama = findCol(/^nama/, 2);
          const cGender = findCol(/l\/p|gender|kelamin/, 3);
          const cPdbk = findCol(/pdbk/, 4);
          const cKelas = findCol(/kelas/, 5);
          const cJur = findCol(/jurusan/, 6);
          const cSem = findCol(/sem/, 7);
          const cPw = findCol(/pass/, 8);

          parsedRows = [];
          for (let r = headerIdx + 1; r < aoa.length; r++) {
            const row = aoa[r];
            const id = String(row[cId] || "").trim();
            const nama = String(row[cNama] || "").trim();
            if (!id || !nama) continue;
            const gRaw = String(row[cGender] || "L").trim().toUpperCase();
            const pdbkRaw = String(row[cPdbk] || "").trim().toLowerCase();
            parsedRows.push({
              id,
              nama,
              gender: gRaw.startsWith("P") ? "P" : "L",
              isPDBK: gRaw.includes("*") || pdbkRaw === "ya" || pdbkRaw === "true" || pdbkRaw === "1",
              kelas: String(row[cKelas] || "").trim(),
              jurusan: String(row[cJur] || "").trim(),
              semester: Number(row[cSem] || 1) || 1,
              password: String(row[cPw] || "").trim(),
            });
          }

          const preview = qs("#imp-preview-area");
          if (!parsedRows.length) {
            preview.innerHTML = `<div class="warn-banner">Tidak ditemukan baris data siswa yang valid pada file tersebut.</div>`;
            qs("#btn-run-import").disabled = true;
            return;
          }
          qs("#btn-run-import").disabled = false;
          preview.innerHTML = `
            <div class="badge badge-green mb-8">Terbaca ${parsedRows.length} siswa siap diimpor</div>
            <div class="table-wrap" style="max-height:240px;overflow-y:auto;border:1px solid var(--border);border-radius:10px;">
              <table>
                <thead><tr><th>NIS</th><th>Nama</th><th>L/P</th><th>PDBK</th><th>Kelas</th><th>Jurusan</th><th>Sem</th></tr></thead>
                <tbody>
                  ${parsedRows.slice(0, 30).map((r) => `
                    <tr>
                      <td>${esc(r.id)}</td><td>${esc(r.nama)}</td><td>${esc(r.gender)}${r.isPDBK ? "*" : ""}</td>
                      <td>${r.isPDBK ? `<span class="badge badge-purple">Ya</span>` : "Tidak"}</td>
                      <td>${esc(r.kelas || "-")}</td><td>${esc(r.jurusan || "-")}</td><td>${r.semester}</td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
            ${parsedRows.length > 30 ? `<p class="small muted mt-8">Menampilkan 30 dari ${parsedRows.length} baris...</p>` : ""}
          `;
        } catch (err) {
          showToast("Gagal membaca file Excel: " + err.message, "error");
        }
      };
      reader.readAsArrayBuffer(file);
    });

    qs("#btn-run-import").addEventListener("click", async () => {
      if (!parsedRows.length) return;
      const targetRombelId = qs("#imp-target-rombel").value;
      const res = await apiCall("adminBulkImportSiswa", { targetRombelId, rows: parsedRows });
      showToast(res.message, res.ok ? "success" : "error");
      if (res.ok) { closeModal(); syncAndRender(); }
    });
  }

  function renderAdminSettings() {
    const settings = state.data.settings || {};
    const cachedBanner = readBannerCache();
    const currentBannerSrc =
      settings.loginBannerDataUrl ||
      (cachedBanner && (cachedBanner.dataUrl || cachedBanner.url)) ||
      settings.loginBannerUrl ||
      "";

    setHeader("Pengaturan & Tampilan Portal", "Kelola gambar halaman login, kredensial administrator, dan integrasi Google Drive");
    qs("#main-content").innerHTML = `
      <div class="card mb-20">
        <div class="card-header">
          <h3 class="card-title">${ico("image", 18)} Gambar Halaman Login (Panel Kanan)</h3>
          ${currentBannerSrc ? `<button type="button" class="btn btn-danger-soft btn-sm" id="btn-clear-banner">Kembalikan ke Default</button>` : ""}
        </div>
        <div class="grid-2">
          <div>
            <div class="banner-preview-box" id="banner-preview-box">
              ${currentBannerSrc
                ? `<img id="banner-preview-img" src="${esc(currentBannerSrc)}" alt="Pratinjau Gambar Halaman Login" />`
                : `<div class="banner-preview-empty">Belum ada gambar kustom.<br/>Panel kanan halaman login saat ini menggunakan tampilan default SMKN 8.</div>`}
            </div>
            <p class="small muted">Disarankan gambar lanskap atau potret beresolusi tinggi (JPG, PNG, atau WebP). Gambar yang diunggah akan otomatis dioptimalkan agar halaman login tetap cepat dimuat.</p>
          </div>
          <div>
            <form id="form-banner-upload" class="mb-16">
              <div class="form-group">
                <label>Unggah Gambar dari Perangkat</label>
                <input type="file" id="input-banner-file" accept="image/*" />
              </div>
              <button type="submit" class="btn btn-primary" id="btn-save-banner-file">Simpan Gambar Unggahan</button>
            </form>
            <div class="divider"><span>atau gunakan tautan gambar</span></div>
            <form id="form-banner-url">
              <div class="form-group">
                <label>URL Gambar / Tautan File Google Drive</label>
                <input type="url" name="imageUrl" value="${esc(settings.loginBannerUrl || "")}" placeholder="https://... atau link bagikan Google Drive" />
              </div>
              <button type="submit" class="btn btn-outline">Simpan dari Tautan</button>
            </form>
          </div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h3 class="card-title mb-12">${ico("lock", 17)} Kredensial Administrator</h3>
          <form id="form-admin-cred">
            <div class="form-group">
              <label>ID Administrator</label>
              <input type="text" name="newId" value="${esc(state.data.adminId || state.session.id)}" required />
            </div>
            <div class="form-group">
              <label>Password Baru (kosongkan bila tidak diubah)</label>
              ${pwInputHtml("adm-new-pw", "newPassword", "Masukkan password baru")}
            </div>
            <button type="submit" class="btn btn-primary">Simpan Kredensial</button>
          </form>
        </div>

        <div class="card">
          <h3 class="card-title mb-12">${ico("cloud", 17)} Integrasi Folder Google Drive</h3>
          <form id="form-admin-drive">
            <div class="form-group">
              <label>Tautan atau ID Folder Google Drive</label>
              <input type="text" name="driveFolderId" value="${esc(settings.driveFolderId || "")}" placeholder="Tempel URL folder atau Folder ID" />
            </div>
            <button type="submit" class="btn btn-primary">Simpan Pengaturan Drive</button>
          </form>
          ${!IS_CLOUD ? `
            <hr style="border:none;border-top:1px solid var(--border);margin:20px 0;" />
            <h4 class="mb-8" style="font-size:0.9rem;">Kosongkan Penyimpanan Lokal Browser</h4>
            <p class="small muted mb-12">Menghapus seluruh data guru, kelas, siswa, nilai, dan materi yang tersimpan di browser ini.</p>
            <button type="button" class="btn btn-danger-soft btn-sm" id="btn-clear-local">Kosongkan Data Lokal</button>
          ` : ""}
        </div>
      </div>
    `;
    bindPwToggles(qs("#main-content"));

    let pendingBanner = null;
    qs("#input-banner-file").addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file) { pendingBanner = null; return; }
      try {
        pendingBanner = await compressImageToDataUrl(file, 1440, 0.84);
        qs("#banner-preview-box").innerHTML = `<img id="banner-preview-img" src="${pendingBanner.dataUrl}" alt="Pratinjau Gambar Halaman Login" />`;
      } catch (err) {
        pendingBanner = null;
        showToast(err.message || "Gagal memproses file gambar.", "error");
      }
    });

    qs("#form-banner-upload").addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!pendingBanner) return showToast("Pilih file gambar terlebih dahulu.", "error");
      const res = await apiCall("adminSaveLoginBanner", {
        base64Data: pendingBanner.dataUrl,
        mimeType: pendingBanner.mimeType,
      });
      showToast(res.message, res.ok ? "success" : "error");
      if (res.ok) {
        const src = res.loginBannerDataUrl || res.loginBannerUrl || pendingBanner.dataUrl;
        writeBannerCache({
          dataUrl: res.loginBannerDataUrl || pendingBanner.dataUrl,
          url: res.loginBannerUrl || "",
          updatedAt: res.loginBannerUpdatedAt || new Date().toISOString(),
        });
        applyLoginHeroImage(src);
        syncAndRender();
      }
    });

    qs("#form-banner-url").addEventListener("submit", async (e) => {
      e.preventDefault();
      const imageUrl = String(new FormData(e.target).get("imageUrl") || "").trim();
      if (!imageUrl) return showToast("Masukkan URL gambar terlebih dahulu.", "error");
      const res = await apiCall("adminSaveLoginBanner", { imageUrl });
      showToast(res.message, res.ok ? "success" : "error");
      if (res.ok) {
        const src = res.loginBannerDataUrl || res.loginBannerUrl || imageUrl;
        writeBannerCache({
          dataUrl: res.loginBannerDataUrl || "",
          url: res.loginBannerUrl || imageUrl,
          updatedAt: res.loginBannerUpdatedAt || new Date().toISOString(),
        });
        applyLoginHeroImage(src);
        syncAndRender();
      }
    });

    if (qs("#btn-clear-banner")) {
      qs("#btn-clear-banner").addEventListener("click", async () => {
        if (!confirm("Kembalikan tampilan panel kanan halaman login ke default?")) return;
        const res = await apiCall("adminSaveLoginBanner", { clear: true });
        showToast(res.message, res.ok ? "success" : "error");
        if (res.ok) {
          writeBannerCache(null);
          applyLoginHeroImage("");
          syncAndRender();
        }
      });
    }

    qs("#form-admin-cred").addEventListener("submit", async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const res = await apiCall("adminUpdateCredentials", { newId: fd.get("newId"), newPassword: fd.get("newPassword") });
      showToast(res.message, res.ok ? "success" : "error");
      if (res.ok) {
        state.session.id = res.newId;
        state.session.qrToken = res.newQrToken;
        localStorage.setItem(SESSION_KEY, JSON.stringify(state.session));
        qs("#user-sub").textContent = `ID: ${res.newId}`;
        syncAndRender();
      }
    });

    qs("#form-admin-drive").addEventListener("submit", async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const res = await apiCall("adminSaveSettings", { driveFolderId: fd.get("driveFolderId") });
      showToast(res.message, res.ok ? "success" : "error");
      if (res.ok) syncAndRender();
    });

    if (qs("#btn-clear-local")) {
      qs("#btn-clear-local").addEventListener("click", () => {
        if (!confirm("Hapus seluruh data yang tersimpan di browser ini dan kembalikan ke database kosong?")) return;
        localStorage.removeItem(LOCAL_DB_KEY);
        writeBannerCache(null);
        applyLoginHeroImage("");
        showToast("Database lokal dikosongkan. Silakan login kembali.", "info");
        logout();
      });
    }
  }

  /* =========================================================================
   * PORTAL GURU PAI
   * ========================================================================= */
  function renderGuruDashboard() {
    const rombel = state.data.rombel || [];
    const siswa = state.data.siswa || [];
    const materi = state.data.materi || [];
    const ujian = (state.data.ujian || []).filter((u) => u.aktif);

    setHeader("Ringkasan Guru PAI", `Selamat mengajar, ${state.session.nama}`);
    qs("#main-content").innerHTML = `
      <div class="stats-grid">
        <div class="stat-card"><div><div class="stat-label">Kelas Diampu</div><div class="stat-value">${rombel.length}</div><div class="stat-sub">Folder rombel aktif</div></div><div class="stat-icon">${ico("folder", 18)}</div></div>
        <div class="stat-card"><div><div class="stat-label">Total Peserta Didik</div><div class="stat-value">${siswa.length}</div><div class="stat-sub">${siswa.filter((s) => s.isPDBK).length} siswa PDBK</div></div><div class="stat-icon">${ico("graduation", 18)}</div></div>
        <div class="stat-card"><div><div class="stat-label">Materi PAI</div><div class="stat-value">${materi.length}</div><div class="stat-sub">Tersedia untuk siswa</div></div><div class="stat-icon">${ico("book", 18)}</div></div>
        <div class="stat-card"><div><div class="stat-label">Ujian Aktif</div><div class="stat-value">${ujian.length}</div><div class="stat-sub">Dapat diakses siswa</div></div><div class="stat-icon">${ico("external", 18)}</div></div>
      </div>

      <div class="card">
        <div class="card-header"><h3 class="card-title">${ico("folder", 17)} Akses Cepat Kelas Diampu</h3></div>
        ${rombel.length ? `
          <div class="folder-grid">
            ${rombel.map((r) => {
              const cnt = siswa.filter((s) => s.rombelId === r.id).length;
              return `
                <div class="folder-card">
                  <div class="folder-title">${esc(r.namaFolder)}</div>
                  <div class="folder-meta">
                    <span class="badge badge-teal">Kelas ${esc(r.kelas)}</span>
                    <span class="badge badge-blue">${esc(r.jurusan)}</span>
                    <span class="badge badge-slate">Sem ${esc(r.semester)}</span>
                    <span class="badge badge-green">${cnt} Siswa</span>
                  </div>
                  <div class="folder-actions">
                    <button type="button" class="btn btn-primary btn-xs js-jump-nilai" data-id="${esc(r.id)}" data-sem="${r.semester}">Input Nilai</button>
                    <button type="button" class="btn btn-outline btn-xs js-jump-absen" data-id="${esc(r.id)}" data-sem="${r.semester}">Absensi</button>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        ` : `<div class="empty-state"><div class="empty-icon">${ico("folder", 20)}</div><p>Belum ada folder kelas yang ditugaskan ke akun Anda. Hubungi Admin PAI untuk penugasan kelas.</p></div>`}
      </div>
    `;

    qsa(".js-jump-nilai").forEach((b) => b.addEventListener("click", () => {
      state.selectedRombelId = b.dataset.id;
      state.selectedSemester = Number(b.dataset.sem || 1);
      state.guruMenuOpen = true;
      state.activePage = "guru_matriks_nilai";
      pushNavHistory(); renderSidebar(); renderCurrentPage();
    }));
    qsa(".js-jump-absen").forEach((b) => b.addEventListener("click", () => {
      state.selectedRombelId = b.dataset.id;
      state.selectedSemester = Number(b.dataset.sem || 1);
      state.guruMenuOpen = true;
      state.activePage = "guru_matriks_absensi";
      pushNavHistory(); renderSidebar(); renderCurrentPage();
    }));
  }

  function renderGuruKelas() {
    const rombel = state.data.rombel || [];
    const siswa = state.data.siswa || [];
    setHeader("Kelas Diampu", "Daftar peserta didik pada setiap folder kelas yang Anda ampu");

    if (!rombel.length) {
      qs("#main-content").innerHTML = `<div class="card"><div class="empty-state"><div class="empty-icon">${ico("folder", 20)}</div><p>Belum ada folder kelas yang ditugaskan kepada Anda.</p></div></div>`;
      return;
    }

    const activeRmb = rombel.find((r) => r.id === state.selectedRombelId) || rombel[0];
    state.selectedRombelId = activeRmb.id;
    const members = siswa.filter((s) => s.rombelId === activeRmb.id);

    qs("#main-content").innerHTML = `
      <div class="card mb-16">
        <div class="toolbar" style="margin-bottom:0;">
          <div class="filter-bar">
            <label class="small" style="font-weight:700;">Pilih Kelas:</label>
            <select id="gk-sel-rombel">
              ${rombel.map((r) => `<option value="${esc(r.id)}" ${r.id === activeRmb.id ? "selected" : ""}>${esc(r.namaFolder)} (Sem ${r.semester})</option>`).join("")}
            </select>
          </div>
          <div class="flex gap-8">
            <button type="button" class="btn btn-primary btn-sm" id="gk-go-nilai">Matriks Nilai</button>
            <button type="button" class="btn btn-outline btn-sm" id="gk-go-absen">Matriks Absensi</button>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Daftar Siswa — ${esc(activeRmb.namaFolder)} (${members.length} Siswa)</h3>
          <div class="flex gap-6">
            <span class="badge badge-purple">${members.filter((s) => s.isPDBK).length} PDBK</span>
            <span class="badge badge-amber">${members.filter((s) => s.tinggalKelas).length} Tinggal Kelas</span>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>No</th><th>NIS</th><th>Nama Lengkap</th><th>L/P</th><th>Semester</th><th>Nilai Akhir (Sem ${activeRmb.semester})</th><th>Predikat</th></tr></thead>
            <tbody>
              ${members.length ? members.map((s, idx) => {
                const sum = calcRaportSummary({
                  siswaId: s.id, rombelId: activeRmb.id, semester: activeRmb.semester,
                  penilaianList: state.data.penilaian, nilaiList: state.data.nilai,
                  pertemuanList: state.data.pertemuan, absensiList: state.data.absensi,
                  settings: state.data.settings,
                });
                return `
                  <tr>
                    <td>${idx + 1}</td>
                    <td><strong>${esc(s.id)}</strong></td>
                    <td>
                      <strong>${esc(s.nama)}</strong>
                      ${s.isPDBK ? `<span class="badge badge-purple" style="margin-left:5px;">PDBK</span>` : ""}
                      ${s.tinggalKelas ? `<span class="badge badge-amber" style="margin-left:5px;">Tinggal</span>` : ""}
                    </td>
                    <td>${esc(s.gender)}${s.isPDBK ? "*" : ""}</td>
                    <td>Sem ${esc(s.semester)}</td>
                    <td><strong>${sum.nilaiAkhir !== null ? sum.nilaiAkhir : "-"}</strong></td>
                    <td>${predikatBadge(sum.predikat)}</td>
                  </tr>
                `;
              }).join("") : `<tr><td colspan="7" class="text-center muted" style="padding:24px;">Belum ada siswa di kelas ini.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;
    qs("#gk-sel-rombel").addEventListener("change", (e) => { state.selectedRombelId = e.target.value; renderGuruKelas(); });
    qs("#gk-go-nilai").addEventListener("click", () => { state.selectedSemester = Number(activeRmb.semester || 1); state.activePage = "guru_matriks_nilai"; pushNavHistory(); renderSidebar(); renderCurrentPage(); });
    qs("#gk-go-absen").addEventListener("click", () => { state.selectedSemester = Number(activeRmb.semester || 1); state.activePage = "guru_matriks_absensi"; pushNavHistory(); renderSidebar(); renderCurrentPage(); });
  }

  /* ===================== GURU: MATRIKS NILAI (SPREADSHEET-LIKE) ===================== */
  function renderGuruMatriksNilai() {
    const rombel = state.data.rombel || [];
    setHeader(
      "Matriks Nilai (Spreadsheet)",
      "Input nilai Tugas dinamis, PTS, UAS, dan Sikap secara langsung dengan kalkulasi Nilai Akhir real-time"
    );
    if (!rombel.length) {
      qs("#main-content").innerHTML = `<div class="card"><div class="empty-state"><div class="empty-icon">${ico("clipboard", 20)}</div><p>Belum ada kelas yang Anda ampu.</p></div></div>`;
      return;
    }

    const activeRmb = rombel.find((r) => r.id === state.selectedRombelId) || rombel[0];
    state.selectedRombelId = activeRmb.id;
    const sem = Number(state.selectedSemester || activeRmb.semester || 1);
    state.selectedSemester = sem;
    state.dirtyNilai = {};

    const members = (state.data.siswa || []).filter((s) => s.rombelId === activeRmb.id);
    const tugasCols = (state.data.penilaian || [])
      .filter((p) => p.rombelId === activeRmb.id && Number(p.semester) === sem)
      .sort((a, b) => Number(a.urutan || 0) - Number(b.urutan || 0));

    // Buat salinan nilai sementara agar live preview akurat saat mengetik
    const workingNilai = (state.data.nilai || []).map((n) => Object.assign({}, n));

    const getVal = (siswaId, pid) => {
      const hit = workingNilai.find((n) => n.siswaId === siswaId && Number(n.semester) === sem && String(n.penilaianId || n.jenis) === String(pid));
      return hit && hit.skor !== "" && hit.skor !== null && hit.skor !== undefined ? hit.skor : "";
    };

    qs("#main-content").innerHTML = `
      <div class="card mb-16">
        <div class="toolbar" style="margin-bottom:0;">
          <div class="filter-bar">
            <select id="mn-rombel">
              ${rombel.map((r) => `<option value="${esc(r.id)}" ${r.id === activeRmb.id ? "selected" : ""}>${esc(r.namaFolder)}</option>`).join("")}
            </select>
            <select id="mn-sem">
              ${[1, 2, 3, 4, 5, 6].map((n) => `<option value="${n}" ${n === sem ? "selected" : ""}>Semester ${n}</option>`).join("")}
            </select>
          </div>
          <div class="flex flex-wrap gap-8">
            <button type="button" class="btn btn-outline btn-sm" id="btn-add-tugas-col">+ Kolom Tugas</button>
            <button type="button" class="btn btn-outline btn-sm" id="btn-export-nilai-xlsx">${ico("download", 15)} Export Excel</button>
            <button type="button" class="btn btn-primary btn-sm" id="btn-save-nilai-batch" disabled>Simpan Perubahan (0)</button>
          </div>
        </div>
      </div>

      <div class="matrix-wrap">
        <table class="matrix-table" id="table-matriks-nilai">
          <thead>
            <tr>
              <th class="col-sticky-no">No</th>
              <th class="col-sticky-name">Peserta Didik</th>
              ${tugasCols.map((col) => `
                <th>
                  <div class="col-head-box">
                    <span>${esc(col.namaKolom)}</span>
                    <div class="col-head-actions">
                      <button type="button" class="col-mini-btn js-ren-col" data-id="${esc(col.id)}" data-name="${esc(col.namaKolom)}" title="Ubah nama kolom">Ubah</button>
                      <button type="button" class="col-mini-btn danger js-del-col" data-id="${esc(col.id)}" title="Hapus kolom">Hapus</button>
                    </div>
                  </div>
                </th>
              `).join("")}
              <th>PTS</th>
              <th>UAS</th>
              <th>Sikap</th>
              <th>Absensi</th>
              <th>Nilai Akhir</th>
              <th>Predikat</th>
            </tr>
          </thead>
          <tbody>
            ${members.length ? members.map((s, idx) => {
              const sum = calcRaportSummary({
                siswaId: s.id, rombelId: activeRmb.id, semester: sem,
                penilaianList: state.data.penilaian, nilaiList: workingNilai,
                pertemuanList: state.data.pertemuan, absensiList: state.data.absensi,
                settings: state.data.settings,
              });
              const mkCell = (jenis, pid, judul) => {
                const v = getVal(s.id, pid);
                return `<td class="text-center">
                  <input type="number" min="0" max="100" step="1" class="grade-input ${v === "" ? "is-empty" : ""}"
                    data-siswa="${esc(s.id)}" data-jenis="${esc(jenis)}" data-pid="${esc(pid)}" data-judul="${esc(judul)}" value="${esc(v)}" placeholder="-" />
                </td>`;
              };
              return `
                <tr data-row-siswa="${esc(s.id)}">
                  <td class="col-sticky-no">${idx + 1}</td>
                  <td class="col-sticky-name">
                    <div style="font-weight:700;">${esc(s.nama)}</div>
                    <div class="small muted">
                      ${esc(s.id)} • ${esc(s.gender)}${s.isPDBK ? "*" : ""}
                      ${s.isPDBK ? `<span class="badge badge-purple" style="font-size:0.65rem;padding:1px 6px;">PDBK</span>` : ""}
                    </div>
                  </td>
                  ${tugasCols.map((col) => mkCell("TUGAS", col.id, col.namaKolom)).join("")}
                  ${mkCell("PTS", "PTS", "PTS")}
                  ${mkCell("UAS", "UAS", "UAS")}
                  ${mkCell("SIKAP", "SIKAP", "Sikap")}
                  <td class="text-center small muted js-cell-abs">${sum.skorAbsensi !== null ? sum.skorAbsensi + "%" : "-"}</td>
                  <td class="text-center"><strong class="js-cell-akhir">${sum.nilaiAkhir !== null ? sum.nilaiAkhir : "-"}</strong></td>
                  <td class="text-center js-cell-pred">${predikatBadge(sum.predikat)}</td>
                </tr>
              `;
            }).join("") : `<tr><td colspan="${tugasCols.length + 8}" class="text-center muted" style="padding:28px;">Belum ada siswa di folder kelas ini.</td></tr>`}
          </tbody>
        </table>
      </div>
      <p class="small muted mt-12">Petunjuk: Ketik angka 0–100 pada sel. Sel kuning berarti belum diisi, sel hijau berarti baru diubah. Nilai Akhir dihitung otomatis dengan rumus bobot adil (hanya komponen yang sudah dinilai di kelas yang masuk pembagi).</p>
    `;

    const refreshLiveSummary = () => {
      members.forEach((s) => {
        const tr = qs(`tr[data-row-siswa="${CSS.escape(s.id)}"]`);
        if (!tr) return;
        const sum = calcRaportSummary({
          siswaId: s.id, rombelId: activeRmb.id, semester: sem,
          penilaianList: state.data.penilaian, nilaiList: workingNilai,
          pertemuanList: state.data.pertemuan, absensiList: state.data.absensi,
          settings: state.data.settings,
        });
        qs(".js-cell-akhir", tr).textContent = sum.nilaiAkhir !== null ? sum.nilaiAkhir : "-";
        qs(".js-cell-pred", tr).innerHTML = predikatBadge(sum.predikat);
      });
    };

    const updateSaveBtn = () => {
      const cnt = Object.keys(state.dirtyNilai).length;
      const btn = qs("#btn-save-nilai-batch");
      btn.disabled = cnt === 0;
      btn.textContent = `Simpan Perubahan (${cnt})`;
    };

    qsa(".grade-input", qs("#table-matriks-nilai")).forEach((inp) => {
      inp.addEventListener("input", () => {
        const siswaId = inp.dataset.siswa, jenis = inp.dataset.jenis, pid = inp.dataset.pid, judul = inp.dataset.judul;
        let val = inp.value.trim();
        if (val !== "") {
          let num = Number(val);
          if (num > 100) { num = 100; inp.value = "100"; }
          if (num < 0) { num = 0; inp.value = "0"; }
          val = num;
        }
        inp.classList.toggle("is-empty", val === "");
        inp.classList.add("is-dirty");
        state.dirtyNilai[`${siswaId}|${pid}`] = { siswaId, jenis, penilaianId: pid, judul, skor: val };

        // Update workingNilai untuk kalkulasi real-time
        const idx = workingNilai.findIndex((n) => n.siswaId === siswaId && Number(n.semester) === sem && String(n.penilaianId || n.jenis) === pid);
        if (val === "") { if (idx !== -1) workingNilai.splice(idx, 1); }
        else if (idx !== -1) { workingNilai[idx].skor = val; }
        else { workingNilai.push({ siswaId, rombelId: activeRmb.id, semester: sem, jenis, penilaianId: pid, judul, skor: val }); }

        updateSaveBtn();
        refreshLiveSummary();
      });
    });

    qs("#mn-rombel").addEventListener("change", (e) => {
      const rm = rombel.find((r) => r.id === e.target.value);
      state.selectedRombelId = e.target.value;
      if (rm) state.selectedSemester = Number(rm.semester || 1);
      renderGuruMatriksNilai();
    });
    qs("#mn-sem").addEventListener("change", (e) => { state.selectedSemester = Number(e.target.value); renderGuruMatriksNilai(); });

    qs("#btn-add-tugas-col").addEventListener("click", () => {
      const nama = prompt("Nama kolom tugas baru (contoh: Tugas 3: Hafalan Q.S. Al-Maidah):", `Tugas ${tugasCols.length + 1}`);
      if (!nama || !nama.trim()) return;
      apiCall("guruSavePenilaian", { rombelId: activeRmb.id, semester: sem, namaKolom: nama.trim() }).then((res) => {
        showToast(res.message, res.ok ? "success" : "error");
        if (res.ok) syncAndRender();
      });
    });

    qsa(".js-ren-col").forEach((b) => b.addEventListener("click", () => {
      const nama = prompt("Ubah nama kolom tugas:", b.dataset.name);
      if (!nama || !nama.trim()) return;
      apiCall("guruSavePenilaian", { id: b.dataset.id, rombelId: activeRmb.id, semester: sem, namaKolom: nama.trim() }).then((res) => {
        showToast(res.message, res.ok ? "success" : "error");
        if (res.ok) syncAndRender();
      });
    }));

    qsa(".js-del-col").forEach((b) => b.addEventListener("click", () => {
      if (!confirm("Hapus kolom tugas ini beserta seluruh nilainya?")) return;
      apiCall("guruDeletePenilaian", { id: b.dataset.id }).then((res) => {
        showToast(res.message, res.ok ? "success" : "error");
        if (res.ok) syncAndRender();
      });
    }));

    qs("#btn-save-nilai-batch").addEventListener("click", async () => {
      const changes = Object.values(state.dirtyNilai);
      const res = await apiCall("guruSaveNilaiBatch", { rombelId: activeRmb.id, semester: sem, changes });
      showToast(res.message, res.ok ? "success" : "error");
      if (res.ok) { state.dirtyNilai = {}; syncAndRender(); }
    });

    qs("#btn-export-nilai-xlsx").addEventListener("click", () => exportRekapExcel(activeRmb, sem));
  }

  /* ===================== GURU: MATRIKS ABSENSI ===================== */
  function renderGuruMatriksAbsensi() {
    const rombel = state.data.rombel || [];
    setHeader("Matriks Absensi Pertemuan", "Catat kehadiran peserta didik (H / S / I / A) per pertemuan secara cepat");
    if (!rombel.length) {
      qs("#main-content").innerHTML = `<div class="card"><div class="empty-state"><div class="empty-icon">${ico("calendar", 20)}</div><p>Belum ada kelas yang Anda ampu.</p></div></div>`;
      return;
    }

    const activeRmb = rombel.find((r) => r.id === state.selectedRombelId) || rombel[0];
    state.selectedRombelId = activeRmb.id;
    const sem = Number(state.selectedSemester || activeRmb.semester || 1);
    state.selectedSemester = sem;
    state.dirtyAbsensi = {};

    const members = (state.data.siswa || []).filter((s) => s.rombelId === activeRmb.id);
    const meetings = (state.data.pertemuan || [])
      .filter((p) => p.rombelId === activeRmb.id && Number(p.semester) === sem)
      .sort((a, b) => String(a.tanggal || "").localeCompare(String(b.tanggal || "")));

    const workingAbs = (state.data.absensi || []).map((a) => Object.assign({}, a));
    const getStatus = (siswaId, prtId) => {
      const hit = workingAbs.find((a) => a.siswaId === siswaId && a.pertemuanId === prtId);
      return hit ? hit.status : "";
    };

    qs("#main-content").innerHTML = `
      <div class="card mb-16">
        <div class="toolbar" style="margin-bottom:0;">
          <div class="filter-bar">
            <select id="ma-rombel">
              ${rombel.map((r) => `<option value="${esc(r.id)}" ${r.id === activeRmb.id ? "selected" : ""}>${esc(r.namaFolder)}</option>`).join("")}
            </select>
            <select id="ma-sem">
              ${[1, 2, 3, 4, 5, 6].map((n) => `<option value="${n}" ${n === sem ? "selected" : ""}>Semester ${n}</option>`).join("")}
            </select>
          </div>
          <div class="flex flex-wrap gap-8">
            <button type="button" class="btn btn-outline btn-sm" id="btn-add-pertemuan">+ Tambah Pertemuan</button>
            <button type="button" class="btn btn-primary btn-sm" id="btn-save-absen-batch" disabled>Simpan Absensi (0)</button>
          </div>
        </div>
      </div>

      <div class="matrix-wrap">
        <table class="matrix-table" id="table-matriks-absen">
          <thead>
            <tr>
              <th class="col-sticky-no">No</th>
              <th class="col-sticky-name">Peserta Didik</th>
              ${meetings.map((m) => `
                <th>
                  <div class="col-head-box">
                    <span>${esc(m.namaPertemuan)}</span>
                    <small class="muted" style="font-weight:500;">${esc(formatDateShort(m.tanggal))}</small>
                    <div class="col-head-actions">
                      <button type="button" class="col-mini-btn js-hadir-all" data-id="${esc(m.id)}" data-tgl="${esc(m.tanggal)}" title="Tandai semua Hadir">H Semua</button>
                      <button type="button" class="col-mini-btn js-edit-prt" data-id="${esc(m.id)}" title="Edit pertemuan">Ubah</button>
                      <button type="button" class="col-mini-btn danger js-del-prt" data-id="${esc(m.id)}" title="Hapus pertemuan">Hapus</button>
                    </div>
                  </div>
                </th>
              `).join("")}
              <th>H / S / I / A</th>
              <th>% Hadir</th>
            </tr>
          </thead>
          <tbody>
            ${members.length ? members.map((s, idx) => `
              <tr data-abs-siswa="${esc(s.id)}">
                <td class="col-sticky-no">${idx + 1}</td>
                <td class="col-sticky-name">
                  <div style="font-weight:700;">${esc(s.nama)}</div>
                  <div class="small muted">${esc(s.id)} ${s.isPDBK ? `<span class="badge badge-purple" style="font-size:0.65rem;padding:1px 6px;">PDBK</span>` : ""}</div>
                </td>
                ${meetings.map((m) => {
                  const st = getStatus(s.id, m.id);
                  const opts = [
                    { code: "H", val: "Hadir" },
                    { code: "S", val: "Sakit" },
                    { code: "I", val: "Izin" },
                    { code: "A", val: "Alpa" },
                  ];
                  return `<td class="text-center">
                    <div class="att-btn-group" data-siswa="${esc(s.id)}" data-prt="${esc(m.id)}" data-tgl="${esc(m.tanggal)}">
                      ${opts.map((o) => `<button type="button" class="att-btn ${st === o.val ? "active-" + o.val : ""}" data-val="${o.val}" title="${o.val}">${o.code}</button>`).join("")}
                    </div>
                  </td>`;
                }).join("")}
                <td class="text-center small js-abs-counts">-</td>
                <td class="text-center"><strong class="js-abs-pct">-</strong></td>
              </tr>
            `).join("") : `<tr><td colspan="${meetings.length + 4}" class="text-center muted" style="padding:28px;">Belum ada siswa di kelas ini.</td></tr>`}
          </tbody>
        </table>
      </div>
      <p class="small muted mt-12">Petunjuk: Klik tombol <strong>H</strong> (Hadir), <strong>S</strong> (Sakit), <strong>I</strong> (Izin), atau <strong>A</strong> (Alpa). Klik ulang tombol aktif untuk mengosongkan status.</p>
    `;

    const refreshAbsSummary = () => {
      members.forEach((s) => {
        const tr = qs(`tr[data-abs-siswa="${CSS.escape(s.id)}"]`);
        if (!tr) return;
        const c = { Hadir: 0, Sakit: 0, Izin: 0, Alpa: 0 };
        let filled = 0;
        meetings.forEach((m) => {
          const st = getStatus(s.id, m.id);
          if (st && c[st] !== undefined) { c[st]++; filled++; }
        });
        qs(".js-abs-counts", tr).textContent = `${c.Hadir} / ${c.Sakit} / ${c.Izin} / ${c.Alpa}`;
        qs(".js-abs-pct", tr).textContent = filled > 0 ? Math.round((c.Hadir / filled) * 100) + "%" : "-";
      });
    };

    const updateSaveBtn = () => {
      const cnt = Object.keys(state.dirtyAbsensi).length;
      const btn = qs("#btn-save-absen-batch");
      btn.disabled = cnt === 0;
      btn.textContent = `Simpan Absensi (${cnt})`;
    };

    const setCellStatus = (groupEl, newStatus) => {
      const siswaId = groupEl.dataset.siswa, prtId = groupEl.dataset.prt, tanggal = groupEl.dataset.tgl;
      const idx = workingAbs.findIndex((a) => a.siswaId === siswaId && a.pertemuanId === prtId);
      if (!newStatus) { if (idx !== -1) workingAbs.splice(idx, 1); }
      else if (idx !== -1) { workingAbs[idx].status = newStatus; }
      else { workingAbs.push({ siswaId, rombelId: activeRmb.id, semester: sem, pertemuanId: prtId, tanggal, status: newStatus }); }

      qsa(".att-btn", groupEl).forEach((b) => {
        b.className = "att-btn" + (b.dataset.val === newStatus ? " active-" + newStatus : "");
      });
      state.dirtyAbsensi[`${siswaId}|${prtId}`] = { siswaId, pertemuanId: prtId, tanggal, status: newStatus };
      updateSaveBtn();
      refreshAbsSummary();
    };

    refreshAbsSummary();

    qsa(".att-btn", qs("#table-matriks-absen")).forEach((btn) => {
      btn.addEventListener("click", () => {
        const grp = btn.closest(".att-btn-group");
        const cur = getStatus(grp.dataset.siswa, grp.dataset.prt);
        const val = btn.dataset.val;
        setCellStatus(grp, cur === val ? "" : val);
      });
    });

    qsa(".js-hadir-all").forEach((b) => b.addEventListener("click", () => {
      const prtId = b.dataset.id;
      qsa(`.att-btn-group[data-prt="${CSS.escape(prtId)}"]`).forEach((grp) => setCellStatus(grp, "Hadir"));
    }));

    qs("#ma-rombel").addEventListener("change", (e) => {
      const rm = rombel.find((r) => r.id === e.target.value);
      state.selectedRombelId = e.target.value;
      if (rm) state.selectedSemester = Number(rm.semester || 1);
      renderGuruMatriksAbsensi();
    });
    qs("#ma-sem").addEventListener("change", (e) => { state.selectedSemester = Number(e.target.value); renderGuruMatriksAbsensi(); });

    qs("#btn-add-pertemuan").addEventListener("click", () => openPertemuanModal(null, activeRmb.id, sem, meetings.length + 1));
    qsa(".js-edit-prt").forEach((b) => b.addEventListener("click", () => openPertemuanModal(meetings.find((m) => m.id === b.dataset.id), activeRmb.id, sem, 1)));
    qsa(".js-del-prt").forEach((b) => b.addEventListener("click", async () => {
      if (!confirm("Hapus pertemuan ini beserta catatan absensinya?")) return;
      const res = await apiCall("guruDeletePertemuan", { id: b.dataset.id });
      showToast(res.message, res.ok ? "success" : "error");
      if (res.ok) syncAndRender();
    }));

    qs("#btn-save-absen-batch").addEventListener("click", async () => {
      const changes = Object.values(state.dirtyAbsensi);
      const res = await apiCall("guruSaveAbsensiBatch", { rombelId: activeRmb.id, semester: sem, changes });
      showToast(res.message, res.ok ? "success" : "error");
      if (res.ok) { state.dirtyAbsensi = {}; syncAndRender(); }
    });
  }

  function openPertemuanModal(existing, rombelId, semester, nextNum) {
    openModal(existing ? "Edit Pertemuan" : "Tambah Pertemuan Baru", `
      <form id="form-pertemuan">
        <div class="form-group">
          <label>Nama Pertemuan*</label>
          <input type="text" name="namaPertemuan" value="${esc(existing ? existing.namaPertemuan : "Pertemuan " + nextNum)}" required />
        </div>
        <div class="form-group">
          <label>Tanggal*</label>
          <input type="date" name="tanggal" value="${esc(existing ? existing.tanggal : todayISO())}" required />
        </div>
        <div class="flex gap-8 mt-16">
          <button type="button" class="btn btn-outline btn-full" onclick="document.getElementById('modal-close').click()">Batal</button>
          <button type="submit" class="btn btn-primary btn-full">Simpan Pertemuan</button>
        </div>
      </form>
    `);
    qs("#form-pertemuan").addEventListener("submit", async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const res = await apiCall("guruSavePertemuan", {
        id: existing ? existing.id : "",
        rombelId, semester,
        namaPertemuan: fd.get("namaPertemuan"),
        tanggal: fd.get("tanggal"),
      });
      showToast(res.message, res.ok ? "success" : "error");
      if (res.ok) { closeModal(); syncAndRender(); }
    });
  }

  /* ===================== GURU: BOBOT 5 KOMPONEN & REKAP RAPOT ===================== */
  function renderGuruBobotRekap() {
    const rombel = state.data.rombel || [];
    const bobot = getBobot(state.data.settings);
    const activeRmb = rombel.find((r) => r.id === state.selectedRombelId) || rombel[0] || null;
    const sem = Number(state.selectedSemester || (activeRmb ? activeRmb.semester : 1));
    const members = activeRmb ? (state.data.siswa || []).filter((s) => s.rombelId === activeRmb.id) : [];

    setHeader("Bobot Penilaian & Rekap Rapot", "Atur 5 komposisi bobot (Total 100%) dan unduh rekap nilai rapot Excel");

    qs("#main-content").innerHTML = `
      <div class="card mb-20">
        <div class="card-header">
          <h3 class="card-title">${ico("scale", 17)} Pengaturan 5 Bobot Nilai Rapot</h3>
          <span class="badge badge-teal" id="bobot-total-badge">Total: 100%</span>
        </div>
        <form id="form-bobot">
          <div class="form-grid-5">
            <div class="form-group"><label>Tugas (%)</label><input type="number" min="0" max="100" name="bobotTugas" value="${bobot.tugas}" class="js-bobot-inp" required /></div>
            <div class="form-group"><label>PTS (%)</label><input type="number" min="0" max="100" name="bobotPTS" value="${bobot.pts}" class="js-bobot-inp" required /></div>
            <div class="form-group"><label>UAS (%)</label><input type="number" min="0" max="100" name="bobotUAS" value="${bobot.uas}" class="js-bobot-inp" required /></div>
            <div class="form-group"><label>Sikap (%)</label><input type="number" min="0" max="100" name="bobotSikap" value="${bobot.sikap}" class="js-bobot-inp" required /></div>
            <div class="form-group"><label>Absensi (%)</label><input type="number" min="0" max="100" name="bobotAbsensi" value="${bobot.absensi}" class="js-bobot-inp" required /></div>
          </div>
          <div class="info-banner mb-12">
            <strong>Rumus Adil Dinamis:</strong> Jika suatu komponen (misal UAS) belum dilaksanakan di kelas, bobot komponen tersebut tidak masuk ke pembagi sehingga nilai sementara siswa tetap proporsional (skala 0–100). Skor Absensi dihitung dari <code>(Jumlah Hadir / Total Pertemuan Aktif) × 100</code>.
          </div>
          <button type="submit" class="btn btn-primary">Simpan Bobot Penilaian</button>
        </form>
      </div>

      <div class="card">
        <div class="toolbar">
          <div class="filter-bar">
            ${rombel.length ? `
              <select id="br-rombel">
                ${rombel.map((r) => `<option value="${esc(r.id)}" ${activeRmb && r.id === activeRmb.id ? "selected" : ""}>${esc(r.namaFolder)}</option>`).join("")}
              </select>
              <select id="br-sem">
                ${[1, 2, 3, 4, 5, 6].map((n) => `<option value="${n}" ${n === sem ? "selected" : ""}>Semester ${n}</option>`).join("")}
              </select>
            ` : ""}
          </div>
          ${activeRmb ? `<button type="button" class="btn btn-primary btn-sm" id="btn-export-rekap">${ico("download", 15)} Export Excel Rekap Rapot</button>` : ""}
        </div>

        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>No</th><th>NIS</th><th>Nama Siswa</th><th>Rata Tugas</th><th>PTS</th><th>UAS</th><th>Sikap</th><th>Absensi</th><th>Nilai Akhir</th><th>Predikat</th>
              </tr>
            </thead>
            <tbody>
              ${members.length ? members.map((s, idx) => {
                const sum = calcRaportSummary({
                  siswaId: s.id, rombelId: activeRmb.id, semester: sem,
                  penilaianList: state.data.penilaian, nilaiList: state.data.nilai,
                  pertemuanList: state.data.pertemuan, absensiList: state.data.absensi,
                  settings: state.data.settings,
                });
                return `
                  <tr>
                    <td>${idx + 1}</td>
                    <td>${esc(s.id)}</td>
                    <td><strong>${esc(s.nama)}</strong> ${s.isPDBK ? `<span class="badge badge-purple">PDBK</span>` : ""}</td>
                    <td>${sum.rataTugas !== null ? sum.rataTugas : "-"}</td>
                    <td>${sum.skorPTS !== null ? sum.skorPTS : "-"}</td>
                    <td>${sum.skorUAS !== null ? sum.skorUAS : "-"}</td>
                    <td>${sum.skorSikap !== null ? sum.skorSikap : "-"}</td>
                    <td>${sum.skorAbsensi !== null ? sum.skorAbsensi + "%" : "-"}</td>
                    <td><strong>${sum.nilaiAkhir !== null ? sum.nilaiAkhir : "-"}</strong></td>
                    <td>${predikatBadge(sum.predikat)}</td>
                  </tr>
                `;
              }).join("") : `<tr><td colspan="10" class="text-center muted" style="padding:24px;">Tidak ada data siswa untuk ditampilkan.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;

    const checkSum = () => {
      const total = qsa(".js-bobot-inp").reduce((a, el) => a + Number(el.value || 0), 0);
      const badge = qs("#bobot-total-badge");
      badge.textContent = `Total: ${total}%`;
      badge.className = `badge ${total === 100 ? "badge-green" : "badge-red"}`;
    };
    qsa(".js-bobot-inp").forEach((i) => i.addEventListener("input", checkSum));
    checkSum();

    qs("#form-bobot").addEventListener("submit", async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const res = await apiCall("guruSaveBobot", {
        bobotTugas: Number(fd.get("bobotTugas")),
        bobotPTS: Number(fd.get("bobotPTS")),
        bobotUAS: Number(fd.get("bobotUAS")),
        bobotSikap: Number(fd.get("bobotSikap")),
        bobotAbsensi: Number(fd.get("bobotAbsensi")),
      });
      showToast(res.message, res.ok ? "success" : "error");
      if (res.ok) syncAndRender();
    });

    if (qs("#br-rombel")) {
      qs("#br-rombel").addEventListener("change", (e) => { state.selectedRombelId = e.target.value; renderGuruBobotRekap(); });
      qs("#br-sem").addEventListener("change", (e) => { state.selectedSemester = Number(e.target.value); renderGuruBobotRekap(); });
      qs("#btn-export-rekap").addEventListener("click", () => exportRekapExcel(activeRmb, sem));
    }
  }

  function exportRekapExcel(rombelObj, semester) {
    if (!window.XLSX) return showToast("Library Excel belum termuat.", "error");
    const members = (state.data.siswa || []).filter((s) => s.rombelId === rombelObj.id);
    const tugasCols = (state.data.penilaian || [])
      .filter((p) => p.rombelId === rombelObj.id && Number(p.semester) === semester)
      .sort((a, b) => Number(a.urutan || 0) - Number(b.urutan || 0));

    const rows = members.map((s, idx) => {
      const sum = calcRaportSummary({
        siswaId: s.id, rombelId: rombelObj.id, semester,
        penilaianList: state.data.penilaian, nilaiList: state.data.nilai,
        pertemuanList: state.data.pertemuan, absensiList: state.data.absensi,
        settings: state.data.settings,
      });
      const rec = {
        No: idx + 1,
        NIS: s.id,
        "Nama Siswa": s.nama,
        "L/P": s.gender + (s.isPDBK ? "*" : ""),
        PDBK: s.isPDBK ? "Ya" : "Tidak",
      };
      tugasCols.forEach((col) => {
        const hit = (state.data.nilai || []).find((n) => n.siswaId === s.id && Number(n.semester) === semester && String(n.penilaianId) === String(col.id));
        rec[col.namaKolom] = hit ? Number(hit.skor) : "";
      });
      rec["Rata Tugas"] = sum.rataTugas !== null ? sum.rataTugas : "";
      rec["PTS"] = sum.skorPTS !== null ? sum.skorPTS : "";
      rec["UAS"] = sum.skorUAS !== null ? sum.skorUAS : "";
      rec["Sikap"] = sum.skorSikap !== null ? sum.skorSikap : "";
      rec["Absensi (%)"] = sum.skorAbsensi !== null ? sum.skorAbsensi : "";
      rec["Nilai Akhir"] = sum.nilaiAkhir !== null ? sum.nilaiAkhir : "";
      rec["Predikat"] = sum.predikat;
      return rec;
    });

    const ws = window.XLSX.utils.json_to_sheet(rows);
    const wb = window.XLSX.utils.book_new();
    window.XLSX.utils.book_append_sheet(wb, ws, "Rekap_PAI");
    const fname = `Rekap_Nilai_PAI_${rombelObj.namaFolder.replace(/\s+/g, "_")}_Sem${semester}.xlsx`;
    window.XLSX.writeFile(wb, fname);
    showToast(`File ${fname} berhasil diunduh.`, "success");
  }

  /* ===================== GURU: MATERI PAI & UJIAN & AKUN ===================== */
  function renderGuruMateri() {
    const materi = state.data.materi || [];
    setHeader("Materi Pembelajaran PAI", "Kelola bahan ajar Google Drive untuk peserta didik", `<button type="button" class="btn btn-primary btn-sm" id="btn-add-materi">+ Tambah Materi</button>`);
    qs("#main-content").innerHTML = materi.length ? `
      <div class="grid-cards">
        ${materi.map((m) => `
          <div class="item-card">
            <div class="flex items-center justify-between gap-8">
              <span class="badge badge-teal">${esc(m.tipe || "PDF")}</span>
              <span class="badge badge-slate">Kelas ${esc(m.kelas)} • Sem ${esc(m.semester)}</span>
            </div>
            <h4>${esc(m.judul)}</h4>
            <p>${esc(m.deskripsi || "Tidak ada deskripsi.")}</p>
            <div class="item-card-footer">
              <div class="flex gap-6">
                ${m.driveFileId ? `<button type="button" class="btn btn-outline btn-xs js-prev-mtr" data-id="${esc(m.id)}">Pratinjau</button>` : ""}
                ${getDriveViewUrl(m.driveInput, m.driveFileId) ? `<a href="${esc(getDriveViewUrl(m.driveInput, m.driveFileId))}" target="_blank" rel="noopener" class="btn btn-outline btn-xs">Buka</a>` : ""}
              </div>
              <div class="flex gap-6">
                <button type="button" class="btn btn-outline btn-xs js-edit-mtr" data-id="${esc(m.id)}">Edit</button>
                <button type="button" class="btn btn-danger-soft btn-xs js-del-mtr" data-id="${esc(m.id)}">Hapus</button>
              </div>
            </div>
          </div>
        `).join("")}
      </div>
    ` : `<div class="card"><div class="empty-state"><div class="empty-icon">${ico("book", 20)}</div><p>Belum ada materi PAI. Klik <strong>+ Tambah Materi</strong> untuk menambahkan.</p></div></div>`;

    qs("#btn-add-materi").addEventListener("click", () => openMateriModal(null));
    qsa(".js-prev-mtr").forEach((b) => b.addEventListener("click", () => {
      const m = materi.find((x) => x.id === b.dataset.id);
      openModal(`Pratinjau: ${m.judul}`, `<iframe class="drive-preview-frame" src="${esc(getDrivePreviewUrl(m.driveFileId))}" allow="autoplay"></iframe>`, true);
    }));
    qsa(".js-edit-mtr").forEach((b) => b.addEventListener("click", () => openMateriModal(materi.find((x) => x.id === b.dataset.id))));
    qsa(".js-del-mtr").forEach((b) => b.addEventListener("click", async () => {
      if (!confirm("Hapus materi ini?")) return;
      const res = await apiCall("guruDeleteMateri", { id: b.dataset.id });
      showToast(res.message, res.ok ? "success" : "error");
      if (res.ok) syncAndRender();
    }));
  }

  function openMateriModal(existing) {
    openModal(existing ? "Edit Materi PAI" : "Tambah Materi PAI", `
      <form id="form-materi">
        <div class="form-group"><label>Judul Materi*</label><input type="text" name="judul" value="${esc(existing ? existing.judul : "")}" required /></div>
        <div class="form-grid-3">
          <div class="form-group">
            <label>Target Kelas</label>
            <select name="kelas">
              ${["Semua", "X", "XI", "XII"].map((k) => `<option value="${k}" ${existing && existing.kelas === k ? "selected" : ""}>${k}</option>`).join("")}
            </select>
          </div>
          <div class="form-group">
            <label>Semester</label>
            <select name="semester">
              ${[1, 2, 3, 4, 5, 6].map((n) => `<option value="${n}" ${Number(existing ? existing.semester : 1) === n ? "selected" : ""}>Semester ${n}</option>`).join("")}
            </select>
          </div>
          <div class="form-group">
            <label>Tipe</label>
            <select name="tipe">
              ${["PDF", "Slide", "Video", "Dokumen", "Tautan"].map((t) => `<option value="${t}" ${existing && existing.tipe === t ? "selected" : ""}>${t}</option>`).join("")}
            </select>
          </div>
        </div>
        <div class="form-group">
          <label>Link Google Drive / File ID / URL Materi</label>
          <input type="text" name="driveInput" value="${esc(existing ? existing.driveInput : "")}" placeholder="Tempel link Google Drive (pastikan akses: Siapa saja yang memiliki link)" />
        </div>
        <div class="form-group"><label>Deskripsi Singkat</label><textarea name="deskripsi">${esc(existing ? existing.deskripsi : "")}</textarea></div>
        <div class="flex gap-8 mt-16">
          <button type="button" class="btn btn-outline btn-full" onclick="document.getElementById('modal-close').click()">Batal</button>
          <button type="submit" class="btn btn-primary btn-full">Simpan Materi</button>
        </div>
      </form>
    `);
    qs("#form-materi").addEventListener("submit", async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const res = await apiCall("guruSaveMateri", {
        id: existing ? existing.id : "",
        judul: fd.get("judul"), kelas: fd.get("kelas"), semester: Number(fd.get("semester")),
        tipe: fd.get("tipe"), driveInput: fd.get("driveInput"), deskripsi: fd.get("deskripsi"),
      });
      showToast(res.message, res.ok ? "success" : "error");
      if (res.ok) { closeModal(); syncAndRender(); }
    });
  }

  function renderGuruUjian() {
    const ujian = state.data.ujian || [];
    setHeader("Link Ujian & Evaluasi", "Kelola tautan ujian online (Google Form, Quizizz, CBT) dan token akses", `<button type="button" class="btn btn-primary btn-sm" id="btn-add-ujian">+ Tambah Ujian</button>`);
    qs("#main-content").innerHTML = ujian.length ? `
      <div class="grid-cards">
        ${ujian.map((u) => `
          <div class="item-card">
            <div class="flex items-center justify-between gap-8">
              <span class="badge ${u.aktif ? "badge-green" : "badge-slate"}">${u.aktif ? "● Aktif" : "○ Nonaktif"}</span>
              <span class="badge badge-blue">Kelas ${esc(u.kelas)} • Sem ${esc(u.semester)}</span>
            </div>
            <h4>${esc(u.judul)}</h4>
            <p>${esc(u.catatan || "Tidak ada catatan.")}</p>
            ${u.token ? `<div class="small">Token: <code style="background:#f1f5f9;padding:2px 7px;border-radius:6px;font-weight:700;">${esc(u.token)}</code></div>` : ""}
            <div class="item-card-footer">
              <a href="${esc(u.url)}" target="_blank" rel="noopener" class="btn btn-outline btn-xs">Uji Tautan</a>
              <div class="flex gap-6">
                <button type="button" class="btn btn-outline btn-xs js-edit-ujn" data-id="${esc(u.id)}">Edit</button>
                <button type="button" class="btn btn-danger-soft btn-xs js-del-ujn" data-id="${esc(u.id)}">Hapus</button>
              </div>
            </div>
          </div>
        `).join("")}
      </div>
    ` : `<div class="card"><div class="empty-state"><div class="empty-icon">${ico("external", 20)}</div><p>Belum ada link ujian. Klik <strong>+ Tambah Ujian</strong> untuk membuat.</p></div></div>`;

    qs("#btn-add-ujian").addEventListener("click", () => openUjianModal(null));
    qsa(".js-edit-ujn").forEach((b) => b.addEventListener("click", () => openUjianModal(ujian.find((x) => x.id === b.dataset.id))));
    qsa(".js-del-ujn").forEach((b) => b.addEventListener("click", async () => {
      if (!confirm("Hapus link ujian ini?")) return;
      const res = await apiCall("guruDeleteUjian", { id: b.dataset.id });
      showToast(res.message, res.ok ? "success" : "error");
      if (res.ok) syncAndRender();
    }));
  }

  function openUjianModal(existing) {
    openModal(existing ? "Edit Link Ujian" : "Tambah Link Ujian", `
      <form id="form-ujian">
        <div class="form-group"><label>Judul Ujian / Kuis*</label><input type="text" name="judul" value="${esc(existing ? existing.judul : "")}" required /></div>
        <div class="form-grid-3">
          <div class="form-group"><label>Target Kelas</label><select name="kelas">${["Semua", "X", "XI", "XII"].map((k) => `<option value="${k}" ${existing && existing.kelas === k ? "selected" : ""}>${k}</option>`).join("")}</select></div>
          <div class="form-group"><label>Semester</label><select name="semester">${[1, 2, 3, 4, 5, 6].map((n) => `<option value="${n}" ${Number(existing ? existing.semester : 1) === n ? "selected" : ""}>Semester ${n}</option>`).join("")}</select></div>
          <div class="form-group"><label>Token (Opsional)</label><input type="text" name="token" value="${esc(existing ? existing.token : "")}" placeholder="Contoh: PAI2026" /></div>
        </div>
        <div class="form-group"><label>URL Tautan Ujian*</label><input type="url" name="url" value="${esc(existing ? existing.url : "")}" required placeholder="https://forms.google.com/..." /></div>
        <div class="form-group"><label>Catatan / Petunjuk</label><textarea name="catatan">${esc(existing ? existing.catatan : "")}</textarea></div>
        <label class="checkbox-row mb-16"><input type="checkbox" name="aktif" ${!existing || existing.aktif ? "checked" : ""} /><span>Aktifkan ujian (tampilkan tombol kerjakan ke siswa)</span></label>
        <div class="flex gap-8">
          <button type="button" class="btn btn-outline btn-full" onclick="document.getElementById('modal-close').click()">Batal</button>
          <button type="submit" class="btn btn-primary btn-full">Simpan Ujian</button>
        </div>
      </form>
    `);
    qs("#form-ujian").addEventListener("submit", async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const res = await apiCall("guruSaveUjian", {
        id: existing ? existing.id : "", judul: fd.get("judul"), kelas: fd.get("kelas"),
        semester: Number(fd.get("semester")), url: fd.get("url"), token: fd.get("token"),
        aktif: fd.get("aktif") === "on", catatan: fd.get("catatan"),
      });
      showToast(res.message, res.ok ? "success" : "error");
      if (res.ok) { closeModal(); syncAndRender(); }
    });
  }

  function renderGuruAkun() {
    const u = state.session;
    setHeader("Akun & Ganti Password Guru", "Kelola keamanan akun dan cetak ulang Kartu QR Login Anda");
    qs("#main-content").innerHTML = `
      <div class="grid-2">
        <div class="card">
          <h3 class="card-title mb-12">${ico("lock", 17)} Ganti Password Mandiri</h3>
          <form id="form-guru-pw">
            <div class="form-group"><label>Password Lama*</label>${pwInputHtml("g-old-pw", "oldPassword", "Masukkan password saat ini", "", true)}</div>
            <div class="form-group"><label>Password Baru* (min. 4 karakter)</label>${pwInputHtml("g-new-pw", "newPassword", "Masukkan password baru", "", true)}</div>
            <div class="form-group"><label>Konfirmasi Password Baru*</label>${pwInputHtml("g-cfm-pw", "confirmPassword", "Ulangi password baru", "", true)}</div>
            <button type="submit" class="btn btn-primary">Simpan Password Baru</button>
          </form>
          <p class="small muted mt-12">Perhatian: Mengubah password akan otomatis memperbarui token Kartu QR Login Anda demi keamanan.</p>
        </div>
        <div class="card text-center">
          <h3 class="card-title mb-12">${ico("qr", 17)} Kartu QR Login Saya</h3>
          <div class="qr-card-preview">
            <div class="badge badge-teal mb-8">${esc(CONFIG.SCHOOL_NAME)} • Guru PAI</div>
            <h4>${esc(u.nama)}</h4>
            <p class="small muted">${esc(u.nip || u.email || "Guru PAI")}</p>
            <div class="qr-box" id="guru-self-qr"></div>
            <div class="small" style="font-weight:700;">ID: ${esc(u.id)}</div>
          </div>
          <button type="button" class="btn btn-outline mt-16" id="btn-print-self-guru-qr">${ico("print", 15)} Cetak Kartu QR Saya</button>
        </div>
      </div>
    `;
    bindPwToggles(qs("#main-content"));
    if (window.QRCode) {
      new window.QRCode(qs("#guru-self-qr"), { text: u.qrToken, width: 160, height: 160, colorDark: "#0d4a35", colorLight: "#ffffff" });
    }
    qs("#btn-print-self-guru-qr").addEventListener("click", () => {
      printBulkQrCards([{ nama: u.nama, sub: u.nip || "Guru PAI", id: u.id, qrToken: u.qrToken, roleLabel: "Guru PAI" }]);
    });
    qs("#form-guru-pw").addEventListener("submit", async (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      if (fd.get("newPassword") !== fd.get("confirmPassword")) return showToast("Konfirmasi password baru tidak cocok.", "error");
      const res = await apiCall("guruChangePassword", { oldPassword: fd.get("oldPassword"), newPassword: fd.get("newPassword") });
      showToast(res.message, res.ok ? "success" : "error");
      if (res.ok) {
        state.session.qrToken = res.qrToken;
        localStorage.setItem(SESSION_KEY, JSON.stringify(state.session));
        renderGuruAkun();
      }
    });
  }

  /* =========================================================================
   * PORTAL SISWA
   * ========================================================================= */
  function renderSiswaDashboard() {
    const p = state.data.profil || state.session;
    const rombel = state.data.rombel;
    const sem = Number(p.semester || 1);
    const sum = calcRaportSummary({
      siswaId: p.id, rombelId: p.rombelId, semester: sem,
      penilaianList: state.data.penilaian, nilaiList: state.data.nilai,
      pertemuanList: state.data.pertemuan, absensiList: state.data.absensi,
      settings: state.data.settings,
      classActivity: (state.data.classActivity || {})[sem],
    });
    const ujianAktif = (state.data.ujian || []).filter((u) => u.aktif);

    setHeader("Ringkasan Belajar PAI", `${p.nama} • ${rombel ? rombel.namaFolder : (p.kelas + " " + p.jurusan)} (Semester ${sem})`);
    qs("#main-content").innerHTML = `
      <div class="stats-grid">
        <div class="stat-card"><div><div class="stat-label">Nilai Akhir PAI (Sem ${sem})</div><div class="stat-value">${sum.nilaiAkhir !== null ? sum.nilaiAkhir : "-"}</div><div class="stat-sub">Predikat: ${sum.predikat}</div></div><div class="stat-icon">${ico("award", 18)}</div></div>
        <div class="stat-card"><div><div class="stat-label">Kehadiran PAI</div><div class="stat-value">${sum.skorAbsensi !== null ? sum.skorAbsensi + "%" : "-"}</div><div class="stat-sub">H:${sum.absCounts.Hadir} S:${sum.absCounts.Sakit} I:${sum.absCounts.Izin} A:${sum.absCounts.Alpa}</div></div><div class="stat-icon">${ico("calendar", 18)}</div></div>
        <div class="stat-card"><div><div class="stat-label">Materi Tersedia</div><div class="stat-value">${(state.data.materi || []).length}</div><div class="stat-sub">Bahan ajar kelas ${esc(p.kelas)}</div></div><div class="stat-icon">${ico("book", 18)}</div></div>
        <div class="stat-card"><div><div class="stat-label">Ujian Aktif</div><div class="stat-value">${ujianAktif.length}</div><div class="stat-sub">Siap dikerjakan</div></div><div class="stat-icon">${ico("external", 18)}</div></div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-header"><h3 class="card-title">${ico("chart", 17)} Grafik Capaian Nilai PAI (Semester ${sem})</h3></div>
          <div class="chart-container"><canvas id="siswa-grade-chart"></canvas></div>
        </div>
        <div class="card">
          <div class="card-header"><h3 class="card-title">${ico("graduation", 17)} Profil Peserta Didik</h3></div>
          <table>
            <tbody>
              <tr><td class="muted">NIS / ID</td><td><strong>${esc(p.id)}</strong></td></tr>
              <tr><td class="muted">Nama Lengkap</td><td><strong>${esc(p.nama)}</strong> ${p.isPDBK ? `<span class="badge badge-purple">PDBK</span>` : ""}</td></tr>
              <tr><td class="muted">Folder Kelas</td><td>${esc(rombel ? rombel.namaFolder : (p.kelas + " " + p.jurusan))}</td></tr>
              <tr><td class="muted">Semester Aktif</td><td>Semester ${sem}</td></tr>
              <tr><td class="muted">Guru PAI Pengampu</td><td><strong>${esc(state.data.guruNama || "Belum ditentukan")}</strong></td></tr>
            </tbody>
          </table>
          ${ujianAktif.length ? `
            <div class="info-banner mt-16">
              <strong>Tersedia ${ujianAktif.length} ujian aktif</strong>
              <button type="button" class="btn-link" id="go-siswa-ujian" style="margin-left:6px;">Buka Halaman Ujian →</button>
            </div>
          ` : ""}
        </div>
      </div>
    `;

    if (qs("#go-siswa-ujian")) {
      qs("#go-siswa-ujian").addEventListener("click", () => { state.activePage = "siswa_ujian"; pushNavHistory(); renderSidebar(); renderCurrentPage(); });
    }

    if (window.Chart) {
      const ctx = qs("#siswa-grade-chart");
      state.charts.siswa = new window.Chart(ctx, {
        type: "bar",
        data: {
          labels: ["Rata Tugas", "PTS", "UAS", "Sikap", "Absensi", "Nilai Akhir"],
          datasets: [{
            label: "Skor",
            data: [sum.rataTugas || 0, sum.skorPTS || 0, sum.skorUAS || 0, sum.skorSikap || 0, sum.skorAbsensi || 0, sum.nilaiAkhir || 0],
            backgroundColor: ["#14b8a6", "#0ea5e9", "#8b5cf6", "#f59e0b", "#10b981", "#0f766e"],
            borderRadius: 8,
          }],
        },
        options: { responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: true, max: 100 } }, plugins: { legend: { display: false } } },
      });
    }
  }

  function renderSiswaNilai() {
    const p = state.data.profil || state.session;
    const sem = Number(state.selectedSemester || p.semester || 1);
    const sum = calcRaportSummary({
      siswaId: p.id, rombelId: p.rombelId, semester: sem,
      penilaianList: state.data.penilaian, nilaiList: state.data.nilai,
      pertemuanList: state.data.pertemuan, absensiList: state.data.absensi,
      settings: state.data.settings,
      classActivity: (state.data.classActivity || {})[sem],
    });
    const tugasCols = (state.data.penilaian || []).filter((x) => Number(x.semester) === sem);
    const myNilaiSem = (state.data.nilai || []).filter((n) => Number(n.semester) === sem);

    setHeader("Nilai & Rapot PAI", "Rincian nilai per komponen dengan perhitungan bobot adil");
    qs("#main-content").innerHTML = `
      <div class="card mb-16">
        <div class="toolbar" style="margin-bottom:0;">
          <div class="filter-bar">
            <label class="small" style="font-weight:700;">Pilih Semester:</label>
            <select id="sn-sem">${[1, 2, 3, 4, 5, 6].map((n) => `<option value="${n}" ${n === sem ? "selected" : ""}>Semester ${n}</option>`).join("")}</select>
          </div>
          <div class="flex items-center gap-12">
            <span class="small muted">Nilai Akhir:</span>
            <strong style="font-size:1.35rem;color:var(--primary);">${sum.nilaiAkhir !== null ? sum.nilaiAkhir : "-"}</strong>
            ${predikatBadge(sum.predikat)}
          </div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <h3 class="card-title mb-12">${ico("clipboard", 17)} Rincian Komponen Rapot (Semester ${sem})</h3>
          <table>
            <thead><tr><th>Komponen</th><th>Status Kelas</th><th>Nilai</th></tr></thead>
            <tbody>
              <tr><td>Rata-rata Tugas</td><td>${sum.hasTugas ? `<span class="badge badge-green">Aktif</span>` : `<span class="badge badge-slate">Belum ada</span>`}</td><td><strong>${sum.rataTugas !== null ? sum.rataTugas : "-"}</strong></td></tr>
              <tr><td>PTS</td><td>${sum.hasPTS ? `<span class="badge badge-green">Aktif</span>` : `<span class="badge badge-slate">Belum dilaksanakan</span>`}</td><td><strong>${sum.skorPTS !== null ? sum.skorPTS : "-"}</strong></td></tr>
              <tr><td>UAS</td><td>${sum.hasUAS ? `<span class="badge badge-green">Aktif</span>` : `<span class="badge badge-slate">Belum dilaksanakan</span>`}</td><td><strong>${sum.skorUAS !== null ? sum.skorUAS : "-"}</strong></td></tr>
              <tr><td>Sikap</td><td>${sum.hasSikap ? `<span class="badge badge-green">Aktif</span>` : `<span class="badge badge-slate">Belum dinilai</span>`}</td><td><strong>${sum.skorSikap !== null ? sum.skorSikap : "-"}</strong></td></tr>
              <tr><td>Absensi</td><td>${sum.hasAbsensi ? `<span class="badge badge-green">Aktif</span>` : `<span class="badge badge-slate">Belum ada</span>`}</td><td><strong>${sum.skorAbsensi !== null ? sum.skorAbsensi + "%" : "-"}</strong></td></tr>
            </tbody>
          </table>
        </div>

        <div class="card">
          <h3 class="card-title mb-12">${ico("edit", 17)} Daftar Nilai Tugas</h3>
          ${tugasCols.length ? `
            <table>
              <thead><tr><th>Nama Tugas</th><th>Nilai</th></tr></thead>
              <tbody>
                ${tugasCols.map((col) => {
                  const hit = myNilaiSem.find((n) => String(n.penilaianId) === String(col.id));
                  return `<tr><td>${esc(col.namaKolom)}</td><td><strong>${hit ? hit.skor : "-"}</strong></td></tr>`;
                }).join("")}
              </tbody>
            </table>
          ` : `<div class="empty-state"><p>Belum ada daftar tugas pada semester ini.</p></div>`}
        </div>
      </div>
    `;
    qs("#sn-sem").addEventListener("change", (e) => { state.selectedSemester = Number(e.target.value); renderSiswaNilai(); });
  }

  function renderSiswaAbsensi() {
    const p = state.data.profil || state.session;
    const sem = Number(state.selectedSemester || p.semester || 1);
    const meetings = (state.data.pertemuan || []).filter((m) => Number(m.semester) === sem);
    const myAbs = (state.data.absensi || []).filter((a) => Number(a.semester) === sem);
    const c = { Hadir: 0, Sakit: 0, Izin: 0, Alpa: 0 };
    myAbs.forEach((a) => { if (c[a.status] !== undefined) c[a.status]++; });
    const pct = myAbs.length ? Math.round((c.Hadir / myAbs.length) * 100) : null;

    setHeader("Riwayat Absensi PAI", "Pantau kehadiran Anda pada setiap pertemuan PAI");
    qs("#main-content").innerHTML = `
      <div class="card mb-16">
        <div class="toolbar" style="margin-bottom:0;">
          <div class="filter-bar">
            <label class="small" style="font-weight:700;">Semester:</label>
            <select id="sa-sem">${[1, 2, 3, 4, 5, 6].map((n) => `<option value="${n}" ${n === sem ? "selected" : ""}>Semester ${n}</option>`).join("")}</select>
          </div>
          <div class="flex flex-wrap gap-8">
            <span class="badge badge-green">Hadir: ${c.Hadir}</span>
            <span class="badge badge-blue">Sakit: ${c.Sakit}</span>
            <span class="badge badge-amber">Izin: ${c.Izin}</span>
            <span class="badge badge-red">Alpa: ${c.Alpa}</span>
            <span class="badge badge-teal">Persentase: ${pct !== null ? pct + "%" : "-"}</span>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="table-wrap">
          <table>
            <thead><tr><th>No</th><th>Pertemuan</th><th>Tanggal</th><th>Status Kehadiran</th></tr></thead>
            <tbody>
              ${meetings.length ? meetings.map((m, idx) => {
                const hit = myAbs.find((a) => a.pertemuanId === m.id);
                const st = hit ? hit.status : "-";
                const cls = st === "Hadir" ? "badge-green" : st === "Sakit" ? "badge-blue" : st === "Izin" ? "badge-amber" : st === "Alpa" ? "badge-red" : "badge-slate";
                return `<tr><td>${idx + 1}</td><td><strong>${esc(m.namaPertemuan)}</strong></td><td>${esc(formatDateShort(m.tanggal))}</td><td><span class="badge ${cls}">${esc(st)}</span></td></tr>`;
              }).join("") : `<tr><td colspan="4" class="text-center muted" style="padding:24px;">Belum ada data pertemuan pada semester ini.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;
    qs("#sa-sem").addEventListener("change", (e) => { state.selectedSemester = Number(e.target.value); renderSiswaAbsensi(); });
  }

  function renderSiswaMateri() {
    const materi = state.data.materi || [];
    setHeader("Materi Pembelajaran PAI", "Baca pratinjau langsung atau buka tautan bahan ajar dari Guru PAI");
    qs("#main-content").innerHTML = materi.length ? `
      <div class="grid-cards">
        ${materi.map((m) => `
          <div class="item-card">
            <div class="flex items-center justify-between gap-8">
              <span class="badge badge-teal">${esc(m.tipe || "PDF")}</span>
              <span class="badge badge-slate">Sem ${esc(m.semester)}</span>
            </div>
            <h4>${esc(m.judul)}</h4>
            <p>${esc(m.deskripsi || "Bahan ajar PAI.")}</p>
            <div class="item-card-footer">
              ${m.driveFileId ? `<button type="button" class="btn btn-primary btn-xs js-s-prev" data-id="${esc(m.id)}">Pratinjau</button>` : ""}
              ${getDriveViewUrl(m.driveInput, m.driveFileId) ? `<a href="${esc(getDriveViewUrl(m.driveInput, m.driveFileId))}" target="_blank" rel="noopener" class="btn btn-outline btn-xs">Buka File</a>` : ""}
            </div>
          </div>
        `).join("")}
      </div>
    ` : `<div class="card"><div class="empty-state"><div class="empty-icon">${ico("book", 20)}</div><p>Belum ada materi PAI untuk kelas Anda.</p></div></div>`;

    qsa(".js-s-prev").forEach((b) => b.addEventListener("click", () => {
      const m = materi.find((x) => x.id === b.dataset.id);
      openModal(`Materi: ${m.judul}`, `<iframe class="drive-preview-frame" src="${esc(getDrivePreviewUrl(m.driveFileId))}" allow="autoplay"></iframe>`, true);
    }));
  }

  function renderSiswaUjian() {
    const ujian = state.data.ujian || [];
    setHeader("Ujian & Evaluasi PAI", "Akses link ujian online yang diaktifkan oleh Guru PAI");
    qs("#main-content").innerHTML = ujian.length ? `
      <div class="grid-cards">
        ${ujian.map((u) => `
          <div class="item-card">
            <div class="flex items-center justify-between gap-8">
              <span class="badge ${u.aktif ? "badge-green" : "badge-slate"}">${u.aktif ? "● Sedang Dibuka" : "○ Belum Dibuka"}</span>
              <span class="badge badge-blue">Sem ${esc(u.semester)}</span>
            </div>
            <h4>${esc(u.judul)}</h4>
            <p>${esc(u.catatan || "Ikuti petunjuk Guru PAI.")}</p>
            ${u.token ? `
              <div class="flex items-center justify-between" style="background:#f8fafc;padding:8px 10px;border-radius:8px;border:1px solid var(--border);">
                <span class="small">Token: <strong>${esc(u.token)}</strong></span>
                <button type="button" class="btn btn-outline btn-xs js-copy-tok" data-tok="${esc(u.token)}">Salin</button>
              </div>
            ` : ""}
            <div class="item-card-footer">
              ${u.aktif ? `<a href="${esc(u.url)}" target="_blank" rel="noopener" class="btn btn-primary btn-sm btn-full">Kerjakan Ujian Sekarang</a>` : `<button type="button" class="btn btn-outline btn-sm btn-full" disabled>Ujian Belum Dibuka</button>`}
            </div>
          </div>
        `).join("")}
      </div>
    ` : `<div class="card"><div class="empty-state"><div class="empty-icon">${ico("external", 20)}</div><p>Belum ada jadwal ujian PAI.</p></div></div>`;

    qsa(".js-copy-tok").forEach((b) => b.addEventListener("click", () => {
      navigator.clipboard.writeText(b.dataset.tok).then(() => showToast("Token berhasil disalin!", "success")).catch(() => showToast("Token: " + b.dataset.tok, "info"));
    }));
  }

  function renderSiswaQr() {
    const p = state.data.profil || state.session;
    const rombel = state.data.rombel;
    const sub = `${rombel ? rombel.namaFolder : (p.kelas + " " + p.jurusan)} • Sem ${p.semester}`;
    setHeader("Kartu QR Login Saya", "Simpan atau cetak kartu ini untuk masuk lebih cepat menggunakan kamera");
    qs("#main-content").innerHTML = `
      <div class="card text-center" style="max-width:440px;margin:0 auto;">
        <div class="qr-card-preview">
          <div class="badge badge-teal mb-8">${esc(CONFIG.SCHOOL_NAME)} • Peserta Didik</div>
          <h4>${esc(p.nama)}</h4>
          <p class="small muted">${esc(sub)}</p>
          <div class="qr-box" id="siswa-self-qr"></div>
          <div class="small" style="font-weight:700;">NIS: ${esc(p.id)}</div>
        </div>
        <button type="button" class="btn btn-primary mt-16" id="btn-print-my-qr">${ico("print", 15)} Cetak Kartu QR Saya</button>
      </div>
    `;
    if (window.QRCode) {
      new window.QRCode(qs("#siswa-self-qr"), { text: p.qrToken, width: 175, height: 175, colorDark: "#0d4a35", colorLight: "#ffffff" });
    }
    qs("#btn-print-my-qr").addEventListener("click", () => {
      printBulkQrCards([{ nama: p.nama, sub, id: p.id, qrToken: p.qrToken, roleLabel: "Siswa" }]);
    });
  }

  /* ===================== INISIALISASI GLOBAL ===================== */
  function init() {
    qs("#footer-year").textContent = String(new Date().getFullYear());

    // Role Tabs
    qsa(".role-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        state.loginRole = tab.dataset.role;
        updateLoginUI();
      });
    });

    // Toggle Password Login
    qs("#toggle-login-pw").addEventListener("click", () => {
      const inp = qs("#login-password");
      const show = inp.type === "password";
      inp.type = show ? "text" : "password";
      qs("#toggle-login-pw .icon-eye").classList.toggle("hidden", show);
      qs("#toggle-login-pw .icon-eye-off").classList.toggle("hidden", !show);
    });

    // Hidden Admin Access: 5x klik logo, Ctrl+Shift+A, atau hash #admin-portal
    qs("#secret-admin-trigger").addEventListener("click", () => {
      state.secretClicks++;
      clearTimeout(state.secretTimer);
      state.secretTimer = setTimeout(() => { state.secretClicks = 0; }, 1800);
      if (state.secretClicks >= 5) {
        state.secretClicks = 0;
        enterAdminLoginMode();
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "a" && !state.session) {
        e.preventDefault();
        enterAdminLoginMode();
      }
    });
    if (window.location.hash === "#admin-portal") state.adminLoginMode = true;

    qs("#exit-admin-login").addEventListener("click", () => {
      state.adminLoginMode = false;
      updateLoginUI();
    });

    // Login Form Submit
    qs("#login-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const role = state.adminLoginMode ? "admin" : state.loginRole;
      const id = qs("#login-id").value.trim();
      const password = qs("#login-password").value;
      const res = await apiCall("login", { role, id, password });
      if (!res.ok) return showToast(res.message || "Login gagal.", "error");
      onLoginSuccess(res.user);
    });

    // QR Scanner Events
    qs("#btn-open-qr-scanner").addEventListener("click", openQrScannerModal);
    qs("#qr-scanner-close").addEventListener("click", closeQrScannerModal);
    qs("#qr-file-input").addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file || !window.Html5Qrcode) return;
      try {
        const tmp = new window.Html5Qrcode("qr-reader");
        const decoded = await tmp.scanFile(file, true);
        closeQrScannerModal();
        performQrLogin(decoded);
      } catch (_) {
        showToast("Gagal membaca QR dari gambar tersebut.", "error");
      } finally {
        e.target.value = "";
      }
    });

    // Modal & Sidebar Controls
    qs("#modal-close").addEventListener("click", closeModal);
    qs("#modal-overlay").addEventListener("click", (e) => { if (e.target.id === "modal-overlay") closeModal(); });
    qs("#btn-open-sidebar").addEventListener("click", () => {
      qs("#sidebar").classList.add("open");
      qs("#sidebar-backdrop").classList.remove("hidden");
    });
    qs("#btn-close-sidebar").addEventListener("click", closeMobileSidebar);
    qs("#sidebar-backdrop").addEventListener("click", closeMobileSidebar);
    qs("#btn-refresh-data").addEventListener("click", () => syncAndRender());
    qs("#btn-logout").addEventListener("click", logout);

    window.addEventListener("popstate", (e) => {
      if (!state.session) return;
      const target = e.state && isPageAllowedForRole(e.state.page, state.session.role)
        ? e.state
        : parseRouteFromHash();
      if (!target || !isPageAllowedForRole(target.page, state.session.role)) return;
      state.activePage = target.page;
      state.adminOpenRombelId = target.page === "admin_rombel" ? (target.folderId || null) : null;
      if (["guru_matriks_nilai", "guru_matriks_absensi", "guru_bobot_rekap"].includes(target.page)) {
        state.guruMenuOpen = true;
      }
      closeMobileSidebar();
      renderSidebar();
      renderCurrentPage();
    });

    updateLoginUI();
    loadPublicLoginBanner();

    // Auto-restore sesi jika ada
    try {
      const saved = localStorage.getItem(SESSION_KEY);
      if (saved) {
        const user = JSON.parse(saved);
        if (user && user.role && user.id && user.qrToken) {
          onLoginSuccess(user);
        }
      }
    } catch (_) {}
  }

  document.addEventListener("DOMContentLoaded", init);
})();
