import { getSurahDetail, getJuzDetail } from "./api.js";

// Ambil parameter ?nomor=... dari URL
const urlParams = new URLSearchParams(window.location.search);
const nomorSurah = Number(urlParams.get("nomor"));
const nomorJuz = Number(urlParams.get("juz"));

// Seleksi elemen DOM (aman walau ada elemen yang dihapus di HTML)
const breadcrumbSurahEl = document.getElementById("breadcrumb-surah");
const indexEl = document.getElementById("surah-index");
const titleEl = document.getElementById("surah-title");
const subtitleEl = document.getElementById("surah-subtitle");
const arabicNameEl = document.getElementById("surah-arabic-name");

const ayatSelectEl = document.getElementById("ayat-select");
const qariSelectEl = document.getElementById("qari-select");
const audioBarEl = document.querySelector(".hero-audio-bar");
const audioPlayerEl = document.getElementById("surah-audio");
const audioStatusEl = document.getElementById("audio-status");
const playSurahBtn = document.getElementById("play-surah-btn");
const playIconEl = document.getElementById("play-icon");
const playTextEl = document.getElementById("play-text");

const loadingEl = document.getElementById("loading");
const errorBoxEl = document.getElementById("error-box");
const errorMsgEl = document.getElementById("error-message");
const retryBtn = document.getElementById("retry-btn");
const ayatListEl = document.getElementById("ayat-list");

const paginationNavEl = document.getElementById("surah-pagination");
const prevSurahBtn = document.getElementById("prev-surah-btn");
const nextSurahBtn = document.getElementById("next-surah-btn");

let currentAudioMap = {};

function updateAudioSource() {
  if (!qariSelectEl || !audioPlayerEl) return;

  const selectedQari = qariSelectEl.value;
  const audioUrl = currentAudioMap[selectedQari];

  if (audioStatusEl) audioStatusEl.textContent = "";

  if (audioUrl) {
    audioPlayerEl.src = audioUrl;
  } else if (audioStatusEl) {
    audioStatusEl.textContent = "Audio untuk qari ini tidak tersedia.";
  }
}

function updateSurahNavigation(data) {
  if (!paginationNavEl) return;
  paginationNavEl.hidden = false;

  if (prevSurahBtn) {
    if (data.suratSebelumnya && data.suratSebelumnya.nomor) {
      prevSurahBtn.href = `surah.html?nomor=${data.suratSebelumnya.nomor}`;
      prevSurahBtn.textContent = `← ${data.suratSebelumnya.namaLatin}`;
      prevSurahBtn.hidden = false;
    } else {
      prevSurahBtn.hidden = true;
    }
  }

  if (nextSurahBtn) {
    if (data.suratSelanjutnya && data.suratSelanjutnya.nomor) {
      nextSurahBtn.href = `surah.html?nomor=${data.suratSelanjutnya.nomor}`;
      nextSurahBtn.textContent = `${data.suratSelanjutnya.namaLatin} →`;
      nextSurahBtn.hidden = false;
    } else {
      nextSurahBtn.hidden = true;
    }
  }
}

function updateJuzNavigation(juz) {
  if (!paginationNavEl) return;
  paginationNavEl.hidden = false;

  if (prevSurahBtn) {
    if (juz > 1) {
      prevSurahBtn.href = `surah.html?juz=${juz - 1}`;
      prevSurahBtn.textContent = `← Juz ${juz - 1}`;
      prevSurahBtn.hidden = false;
    } else {
      prevSurahBtn.hidden = true;
    }
  }

  if (nextSurahBtn) {
    if (juz < 30) {
      nextSurahBtn.href = `surah.html?juz=${juz + 1}`;
      nextSurahBtn.textContent = `Juz ${juz + 1} →`;
      nextSurahBtn.hidden = false;
    } else {
      nextSurahBtn.hidden = true;
    }
  }
}

function renderSurahDetail(data) {
  const paddedNumber = String(data.nomor).padStart(3, "0");
  document.title = `${data.namaLatin} — QuranBase`;

  if (breadcrumbSurahEl) breadcrumbSurahEl.textContent = data.namaLatin.toLowerCase();
  if (indexEl) indexEl.textContent = `SURAT ${paddedNumber} / 114`;
  if (titleEl) titleEl.textContent = data.namaLatin;
  if (subtitleEl) subtitleEl.textContent = `${data.arti} · ${data.jumlahAyat} ayat · ${data.tempatTurun}`;
  if (arabicNameEl) arabicNameEl.textContent = data.nama;

  if (audioBarEl) audioBarEl.hidden = false;
  // Siapkan audio full surah
  if (data.audioFull) {
    currentAudioMap = data.audioFull;
    updateAudioSource();
  }

  // Isi dropdown Ke ayat
  if (ayatSelectEl && Array.isArray(data.ayat)) {
    ayatSelectEl.innerHTML =
      `<option value="">Ke ayat</option>` +
      data.ayat
        .map((item) => `<option value="ayat-${item.nomorAyat}">Ayat ${item.nomorAyat}</option>`)
        .join("");
  }

  // Render daftar ayat
  if (ayatListEl && Array.isArray(data.ayat)) {
    ayatListEl.innerHTML = data.ayat
      .map(
        (item) => `
        <article class="ayat-card" id="ayat-${item.nomorAyat}">
          <div class="ayat-top">
            <span class="ayat-number">${data.nomor}:${item.nomorAyat}</span>
          </div>
          <p class="ayat-arabic" lang="ar" dir="rtl">${item.teksArab}</p>
          <p class="ayat-latin">${item.teksLatin}</p>
          <p class="ayat-translation">${item.teksIndonesia}</p>
        </article>
      `
      )
      .join("");
  }

  updateSurahNavigation(data);
}

function renderJuzDetail(data) {
  const paddedJuz = String(data.juz).padStart(2, "0");
  document.title = `Juz ${data.juz} — QuranBase`;

  if (breadcrumbSurahEl) breadcrumbSurahEl.textContent = `juz-${data.juz}`;
  if (indexEl) indexEl.textContent = `JUZ ${paddedJuz} / 30`;
  if (titleEl) titleEl.textContent = data.nama;
  if (titleEl) titleEl.textContent = `Juz ${data.juz}`;
  if (subtitleEl) subtitleEl.textContent = `${data.info} · ${data.ayat.length} ayat`;
  if (arabicNameEl) arabicNameEl.textContent = data.arab;

  // Sembunyikan audio full surah karena dalam 1 juz terdapat beberapa surah
  if (audioBarEl) audioBarEl.hidden = true;

  if (ayatSelectEl) {
    ayatSelectEl.innerHTML =
      `<option value="">Ke surah / ayat</option>` +
      data.ayat
        .map(
          (item) =>
            `<option value="ayat-${item.nomorSurah}-${item.nomorAyat}">${item.namaSurah} : ${item.nomorAyat}</option>`
        )
        .join("");
  }

  if (ayatListEl) {
    ayatListEl.innerHTML = data.ayat
      .map((item) => {
        const bannerSurah = item.isAyatPertamaSurah
          ? `
          <div class="juz-surah-divider">
            <div>
              <strong>Surah ${item.namaSurah}</strong>
              <span>${item.artiSurah} · ${item.jumlahAyatSurah} Ayat · ${item.tempatTurun}</span>
            </div>
            <span class="divider-arabic" lang="ar" dir="rtl">${item.namaSurahArab}</span>
          </div>
        `
          : "";

        return `
          ${bannerSurah}
          <article class="ayat-card" id="ayat-${item.nomorSurah}-${item.nomorAyat}">
            <div class="ayat-top">
              <span class="ayat-number">${item.namaSurah} · ${item.nomorSurah}:${item.nomorAyat}</span>
            </div>
            <p class="ayat-arabic" lang="ar" dir="rtl">${item.teksArab}</p>
            <p class="ayat-latin">${item.teksLatin}</p>
            <p class="ayat-translation">${item.teksIndonesia}</p>
          </article>
        `;
      })
      .join("");
  }

  updateJuzNavigation(data.juz);
}

async function initSurah() {
  if (loadingEl) loadingEl.hidden = false;
  if (errorBoxEl) errorBoxEl.hidden = true;
  if (ayatListEl) ayatListEl.innerHTML = "";

  try {
    if (nomorJuz) {
      if (nomorJuz < 1 || nomorJuz > 30) {
        throw new Error("Nomor Juz tidak valid (pilih antara 1 sampai 30).");
      }
      const juzData = await getJuzDetail(nomorJuz);
      renderJuzDetail(juzData);
    } else {
      if (!nomorSurah || nomorSurah < 1 || nomorSurah > 114) {
        throw new Error("Nomor surah tidak valid (pilih antara 1 sampai 114).");
      }
      const surahData = await getSurahDetail(nomorSurah);
      renderSurahDetail(surahData);
    }
  } catch (error) {
    console.error("Detail error:", error);
    if (errorBoxEl) errorBoxEl.hidden = false;
    if (errorMsgEl) errorMsgEl.textContent = error.message || "Gagal memuat data.";
  } finally {
    if (loadingEl) loadingEl.hidden = true;
  }
}

if (ayatSelectEl) {
  ayatSelectEl.addEventListener("change", (event) => {
    const targetId = event.target.value;
    if (!targetId) return;
    const targetAyatEl = document.getElementById(targetId);
    if (targetAyatEl) {
      targetAyatEl.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });
}



// Event: Dropdown Ke ayat
if (ayatSelectEl) {
  ayatSelectEl.addEventListener("change", (event) => {
    const targetId = event.target.value;
    if (!targetId) return;

    const targetAyatEl = document.getElementById(targetId);
    if (targetAyatEl) {
      targetAyatEl.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    }
  });
}

// Event: Ganti pilihan Qari
if (qariSelectEl && audioPlayerEl) {
  qariSelectEl.addEventListener("change", () => {
    const wasPlaying = !audioPlayerEl.paused;
    updateAudioSource();
    if (wasPlaying) {
      audioPlayerEl.play().catch(() => {
        if (audioStatusEl) audioStatusEl.textContent = "Klik tombol Putar surat untuk memutar qari baru.";
      });
    }
  });
}

// Event: Tombol Putar / Jeda surat custom
if (playSurahBtn && audioPlayerEl) {
  playSurahBtn.addEventListener("click", () => {
    if (audioPlayerEl.paused) {
      audioPlayerEl.play().catch(() => {
        if (audioStatusEl) audioStatusEl.textContent = "Gagal memutar audio. Periksa koneksi internet.";
      });
    } else {
      audioPlayerEl.pause();
    }
  });

  audioPlayerEl.addEventListener("play", () => {
    if (playIconEl) playIconEl.textContent = "❚❚";
    if (playTextEl) playTextEl.textContent = "Jeda surat";
  });

  audioPlayerEl.addEventListener("pause", () => {
    if (playIconEl) playIconEl.textContent = "▷";
    if (playTextEl) playTextEl.textContent = "Putar surat";
  });

  audioPlayerEl.addEventListener("ended", () => {
    if (playIconEl) playIconEl.textContent = "▷";
    if (playTextEl) playTextEl.textContent = "Putar surat";
  });

  audioPlayerEl.addEventListener("error", () => {
    if (audioStatusEl) audioStatusEl.textContent = "Gagal memuat file audio. Coba ganti qari.";
  });
}

// Event: Lipat kontrol tombol saat di-scroll di HP
const heroHeaderEl = document.querySelector(".surah-hero-wrapper");
if (heroHeaderEl) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 80) {
      heroHeaderEl.classList.add("is-scrolled");
    } else {
      heroHeaderEl.classList.remove("is-scrolled");
    }
  });
}

if (retryBtn) {
  retryBtn.addEventListener("click", initSurah);
}

initSurah();