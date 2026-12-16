import { getAllSurah, DAFTAR_JUZ } from "./api.js";
import { initTheme } from "./theme.js";
initTheme();

const surahListEl = document.getElementById("surah-list");
const errorBoxEl = document.getElementById("error-box");
const retryBtn = document.getElementById("retry-btn");
const searchInput = document.getElementById("search-input");
const statusBoxEl = document.getElementById("status-box");
const loadingEl = document.getElementById("loading");

const paginationBarEl = document.getElementById("surah-pagination");
const prevBtn = document.getElementById("surah-prev-btn");
const nextBtn = document.getElementById("surah-next-btn");
const pageIndicatorEl = document.getElementById("surah-page-indicator");
const tabButtons = document.querySelectorAll(".source-tab-btn");

const SURAH_PER_PAGE = 15;
const TAB_STORAGE_KEY = "quranbase_active_tab";
let activeTab = sessionStorage.getItem(TAB_STORAGE_KEY) || "surah";
let allSurah = [];
let filteredSurah = [];
let currentPage = 1;

function renderSurahPage() {
  const totalItems = filteredSurah.length;

  if (totalItems === 0) {
    surahListEl.innerHTML = "";
    paginationBarEl.hidden = true;
    statusBoxEl.hidden = false;
    statusBoxEl.textContent = "Surah tidak ditemukan.";
    return;
  }

  statusBoxEl.hidden = true;
  const totalPages = Math.ceil(totalItems / SURAH_PER_PAGE);
  currentPage = Math.max(1, Math.min(currentPage, totalPages));

  const startIndex = (currentPage - 1) * SURAH_PER_PAGE;
  const pageItems = filteredSurah.slice(startIndex, startIndex + SURAH_PER_PAGE);

  surahListEl.innerHTML = pageItems
    .map(
      (surah) => `
      <article class="item-card">
        <a href="surah.html?nomor=${surah.nomor}">
          <div class="card-left">
            <span class="number-badge">${surah.nomor}</span>
            <div class="card-info">
              <h2>${surah.namaLatin}</h2>
              <p>${surah.arti} · ${surah.jumlahAyat} Ayat</p>
            </div>
          </div>
          <span class="card-arabic" lang="ar" dir="rtl">${surah.nama}</span>
        </a>
      </article>
    `
    )
    .join("");

  // Sembunyikan paginasi otomatis jika hasil pencarian <= 15 surah
  if (totalPages <= 1) {
    paginationBarEl.hidden = true;
  } else {
    paginationBarEl.hidden = false;
    pageIndicatorEl.textContent = `Halaman ${currentPage} dari ${totalPages}`;
    prevBtn.disabled = currentPage <= 1;
    nextBtn.disabled = currentPage >= totalPages;
  }
}

function renderJuzList(keyword = "") {
  paginationBarEl.hidden = true;

  const filteredJuz = DAFTAR_JUZ.filter(
    (j) =>
      `juz ${j.juz}`.includes(keyword) ||
      String(j.juz) === keyword ||
      j.nama.toLowerCase().includes(keyword) ||
      j.info.toLowerCase().includes(keyword)
  );

  if (filteredJuz.length === 0) {
    surahListEl.innerHTML = "";
    statusBoxEl.hidden = false;
    statusBoxEl.textContent = "Juz tidak ditemukan.";
    return;
  }

  statusBoxEl.hidden = true;
  surahListEl.innerHTML = filteredJuz
    .map(
      (j) => `
      <article class="item-card">
        <a href="surah.html?juz=${j.juz}">
          <div class="card-left">
            <span class="number-badge">${j.juz}</span>
            <div class="card-info">
              <h2>Juz ${j.juz}</h2>
              <p>${j.info}</p>
            </div>
          </div>
          <span class="card-arabic" lang="ar" dir="rtl">${j.arab}</span>
        </a>
      </article>
    `
    )
    .join("");
}

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeTab = btn.dataset.tab;
    sessionStorage.setItem(TAB_STORAGE_KEY, activeTab);
    searchInput.value = "";

    if (activeTab === "surah") {
      searchInput.placeholder = "Cari nama surah (contoh: Al-kahf, Yasin)...";
      filteredSurah = allSurah;
      currentPage = 1;
      renderSurahPage();
    } else {
      searchInput.placeholder = "Cari nomor juz atau nama surah di dalamnya...";
      renderJuzList();
    }
  });
});

prevBtn.addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    renderSurahPage();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
});

nextBtn.addEventListener("click", () => {
  const totalPages = Math.ceil(filteredSurah.length / SURAH_PER_PAGE);
  if (currentPage < totalPages) {
    currentPage++;
    renderSurahPage();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
});

searchInput.addEventListener("input", (e) => {
  const keyword = e.target.value.toLowerCase().trim();
  if (activeTab === "juz") {
    renderJuzList(keyword);
    return;
  }

  filteredSurah = allSurah.filter(
    (s) =>
      s.namaLatin.toLowerCase().includes(keyword) ||
      s.arti.toLowerCase().includes(keyword) ||
      String(s.nomor).includes(keyword)
  );
  currentPage = 1;
  renderSurahPage();
});

async function initHome() {
  loadingEl.hidden = false;
  errorBoxEl.hidden = true;
  surahListEl.innerHTML = "";

  // Sesuaikan tombol tab aktif berdasarkan status tersimpan
  tabButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === activeTab);
  });

  try {
    allSurah = await getAllSurah();
    filteredSurah = allSurah;

    if (activeTab === "juz") {
      searchInput.placeholder = "Cari nomor juz atau nama surah di dalamnya...";
      renderJuzList();
    } else {
      searchInput.placeholder = "Cari nama surah (contoh: Al-kahf, Yasin)...";
      renderSurahPage();
    }
  } catch (error) {
    console.error("Penyebab gagal memuat:", error);
    errorBoxEl.hidden = false;
  } finally {
    loadingEl.hidden = true;
  }
}

retryBtn.addEventListener("click", initHome);

initHome();