const BASE_URL = "https://equran.id/api/v2";
const CACHE_KEY = "quranly_daftar_surah";

export const DAFTAR_JUZ = [
  { juz: 1, nama: "Alif Lam Mim", arab: "بِسْمِ اللّٰهِ", mulai: [1, 1], akhir: [2, 141], info: "Al-Fatihah 1:1" },
  { juz: 2, nama: "Sayaqul", arab: "سَيَقُولُ", mulai: [2, 142], akhir: [2, 252], info: "Al-Baqarah 2:142" },
  { juz: 3, nama: "Tilkar Rusul", arab: "تِلْكَ الرُّسُلُ", mulai: [2, 253], akhir: [3, 92], info: "Al-Baqarah 2:253" },
  { juz: 4, nama: "Lan Tanalu", arab: "لَنْ تَنَالُوا", mulai: [3, 93], akhir: [4, 23], info: "Ali 'Imran 3:93 " },
  { juz: 5, nama: "Wal Muhsanat", arab: "وَالْمُحْصَنَاتُ", mulai: [4, 24], akhir: [4, 147], info: "An-Nisa' 4:24" },
  { juz: 6, nama: "La Yuhibbullah", arab: "لَا يُحِبُّ اللَّهُ", mulai: [4, 148], akhir: [5, 81], info: "An-Nisa' 4:148" },
  { juz: 7, nama: "Wa Iza Sami'u", arab: "وَإِذَا سَمِعُوا", mulai: [5, 83], akhir: [6, 110], info: "Al-Ma'idah 5:83 " },
  { juz: 8, nama: "Wa Lau Annana", arab: "وَلَوْ أَنَّنَا", mulai: [6, 111], akhir: [7, 87], info: "Al-An'am 6:111" },
  { juz: 9, nama: "Qalal Mala'u", arab: "قَالَ الْمَلَأُ", mulai: [7, 88], akhir: [8, 40], info: "Al-A'raf 7:88 " },
  { juz: 10, nama: "Wa'lamu", arab: "وَاعْلَمُوا", mulai: [8, 41], akhir: [9, 92], info: "Al-Anfal 8:41" },
  { juz: 11, nama: "Ya'tazirun", arab: "يَعْتَذِرُونَ", mulai: [9, 94], akhir: [11, 5], info: "At-Taubah 9:94" },
  { juz: 12, nama: "Wa Ma Min Dabbah", arab: "وَمَا مِنْ دَابَّةٍ", mulai: [11, 6], akhir: [12, 52], info: "Hud 11:6" },
  { juz: 13, nama: "Wa Ma Ubarri'u", arab: "وَمَا أُبَرِّئُ", mulai: [12, 53], akhir: [14, 52], info: "Yusuf 12:53" },
  { juz: 14, nama: "Rubama", arab: "رُبَمَا", mulai: [15, 2], akhir: [16, 128], info: "Al-Hijr 15:2" },
  { juz: 15, nama: "Subhanallazi", arab: "سُبْحَانَ الَّذِي", mulai: [17, 1], akhir: [18, 74], info: "Al-Isra' 17:1" },
  { juz: 16, nama: "Qala Alam", arab: "قَالَ أَلَمْ", mulai: [18, 75], akhir: [20, 135], info: "Al-Kahf 18:75" },
  { juz: 17, nama: "Iqtaraba", arab: "اقْتَرَبَ", mulai: [21, 1], akhir: [22, 78], info: "Al-Anbiya' 21:1" },
  { juz: 18, nama: "Qad Aflaha", arab: "قَدْ أَفْلَحَ", mulai: [23, 1], akhir: [25, 20], info: "Al-Mu'minun 23:1" },
  { juz: 19, nama: "Wa Qalallazina", arab: "وَقَالَ الَّذِينَ", mulai: [25, 21], akhir: [27, 55], info: "Al-Furqan 25:21" },
  { juz: 20, nama: "Amman Khalaqa", arab: "أَمَّنْ خَلَقَ", mulai: [27, 60], akhir: [29, 45], info: "An-Naml 27:60" },
  { juz: 21, nama: "Utlu Ma Uhiya", arab: "اتْلُ مَا أُوحِيَ", mulai: [29, 45], akhir: [33, 30], info: "Al-'Ankabut 29:45" },
  { juz: 22, nama: "Wa May Yaqnut", arab: "وَمَنْ يَقْنُتْ", mulai: [33, 31], akhir: [36, 27], info: "Al-Ahzab 33:31" },
  { juz: 23, nama: "Wa Ma Liya", arab: "وَمَا لِيَ", mulai: [36, 22], akhir: [39, 31], info: "Yasin 36:22" },
  { juz: 24, nama: "Faman Azlamu", arab: "فَمَنْ أَظْلَمُ", mulai: [39, 32], akhir: [41, 46], info: "Az-Zumar 39:32" },
  { juz: 25, nama: "Ilaihi Yuraddu", arab: "إِلَيْهِ يُرَدُّ", mulai: [41, 47], akhir: [45, 37], info: "Fussilat 41:47" },
  { juz: 26, nama: "Ha Mim", arab: "حم", mulai: [46, 1], akhir: [51, 30], info: "Al-Ahqaf 46:1" },
  { juz: 27, nama: "Qala Fama Khatbukum", arab: "قَالَ فَمَا خَطْبُكُمْ", mulai: [51, 31], akhir: [57, 29], info: "Az-Zariyat 51:31" },
  { juz: 28, nama: "Qad Sami'allah", arab: "قَدْ سَمِعَ اللَّهُ", mulai: [58, 1], akhir: [66, 12], info: "Al-Mujadilah 58:1" },
  { juz: 29, nama: "Tabarakallazi", arab: "تَبَارَكَ الَّذِي", mulai: [67, 1], akhir: [77, 50], info: "Al-Mulk 67:1" },
  { juz: 30, nama: "'Amma Yatasa'alun", arab: "عَمَّ يَتَسَاءَلُونَ", mulai: [78, 1], akhir: [114, 6], info: "An-Naba' 78:1" }
];

export async function getAllSurah() {
  //cek data ada di sesi browser
  const cachedData = sessionStorage.getItem(CACHE_KEY);
  if (cachedData) {
    return JSON.parse(cachedData)
  }
  try {
    //request ke endpoint daftar surah
    const response = await fetch(`${BASE_URL}/surat`);

    if (!response.ok) {
      throw new Error(`HTTP Error! Status: ${response.status}`);
    }
    const result = await response.json();

    //pastikan sesuai wrapper v2 (code:200)
    if (result.code !== 200 || !Array.isArray(result.data)) {
      throw new Error("Format data dari server api tidak sesuai");
    }
    //simpan ke sessionstorage biar hemat request
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(result.data));

    return result.data;
  } catch (error) {
    console.log("Gagal memuat daftar surah:", error);
    throw error;
  }

}

export async function getSurahDetail(nomor) {
  const cacheKey = `quranly_surah_${nomor}`;
  const cachedData = sessionStorage.getItem(cacheKey);

  if (cachedData) {
    return JSON.parse(cachedData);
  }
  try {
    const response = await fetch(`${BASE_URL}/surat/${nomor}`);

    if (!response.ok) {
      throw new Error(`HTTP Error! Status: ${response.status}`);
    }
    const result = await response.json();

    if (result.code !== 200 || !result.data) {
      throw new Error("Format data dari server api tidak sesuai");
    }
    sessionStorage.setItem(cacheKey, JSON.stringify(result.data));
    return result.data;
  } catch (error) {
    console.log(`Gagal memuat surah nomor ${nomor}:`, error);
    throw error;
  }
}

// fungsi detail juz, menggabungkan ayat dari beberapa surah sesuai range juz
export async function getJuzDetail(nomorJuz) {
  const juzData = DAFTAR_JUZ.find((j) => j.juz === Number(nomorJuz));
  if (!juzData) {
    throw new Error("Nomor Juz tidak valid (pilih antara 1 sampai 30).");
  }

  const [startSurah, startAyat] = juzData.mulai;
  const [endSurah, endAyat] = juzData.akhir;

  // Panggil getSurahDetail secara paralel agar tetap memanfaatkan cache sessionStorage
  const promises = [];
  for (let s = startSurah; s <= endSurah; s++) {
    promises.push(getSurahDetail(s));
  }

  const surahList = await Promise.all(promises);
  const ayatGabungan = [];

  surahList.forEach((surah) => {
    const noSurah = surah.nomor;
    surah.ayat.forEach((a) => {
      const isAfterStart = noSurah > startSurah || (noSurah === startSurah && a.nomorAyat >= startAyat);
      const isBeforeEnd = noSurah < endSurah || (noSurah === endSurah && a.nomorAyat <= endAyat);

      if (isAfterStart && isBeforeEnd) {
        ayatGabungan.push({
          ...a,
          nomorSurah: noSurah,
          namaSurah: surah.namaLatin,
          namaSurahArab: surah.nama,
          artiSurah: surah.arti,
          jumlahAyatSurah: surah.jumlahAyat,
          tempatTurun: surah.tempatTurun,
          isAyatPertamaSurah: a.nomorAyat === 1
        });
      }
    });
  });

  return {
    juz: juzData.juz,
    nama: juzData.nama,
    arab: juzData.arab,
    info: juzData.info,
    ayat: ayatGabungan
  };
}