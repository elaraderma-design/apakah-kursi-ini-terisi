// ==========================================
// 1. INFORMASI KASUS UTAMA
// ==========================================
export const CASE_INFO = {
  id: "case-01",
  title: "APAKAH KURSI INI TERISI?",
  subtitle: "Sepuluh tersangka. Sepuluh kursi. Baca dengan teliti dan dudukkan para kru.",
  description: "Kapal dilanda kekacauan saat malam hari. Setiap anggota kru mengklaim posisi duduk yang berbeda di dek utama. Analisis petunjuk dan kesaksian mereka untuk menentukan posisi kursi yang benar!",
  totalSeats: 10
};

// ==========================================
// 2. DAFTAR KURSI (A - J)
// ==========================================
export const SEATS = [
  { id: "seat-a", label: "A" },
  { id: "seat-b", label: "B" },
  { id: "seat-c", label: "C" },
  { id: "seat-d", label: "D" },
  { id: "seat-e", label: "E" },
  { id: "seat-f", label: "F" },
  { id: "seat-g", label: "G" },
  { id: "seat-h", label: "H" },
  { id: "seat-i", label: "I" },
  { id: "seat-j", label: "J" }
];

// ==========================================
// 3. DATA KARAKTER & PUZZLE
// ==========================================
export const DEFAULT_CHARACTERS = [
  {
    id: "char-1",
    name: "Musisi",
    role: "Pemain Biola Utama",
    // Jalur gambar di folder public/assets/characters/
    image: "/assets/characters/satu.png",
    chibiImage: "/assets/characters/satu.png",
    bio: "Pemain biola kapal yang selalu membawa instrumen musiknya. Menyukai pemandangan laut dari sisi paling kiri.",
    correctSeatId: "seat-a", // Kunci jawaban posisi kursi
    statement: "Saya selalu duduk di paling ujung kiri (Kursi A) agar gesekan busur biola saya tidak mengganggu kru lain di sebelah kanan."
  },
  {
    id: "char-2",
    name: "Cendekiawan",
    role: "Peneliti Peta Kuno",
    image: "/assets/characters/cendekiawan.png",
    chibiImage: "/assets/characters/cendekiawan.png",
    bio: "Seorang peneliti yang menghabiskan waktunya membaca buku dan mencatat peta pelayaran.",
    correctSeatId: "seat-b",
    statement: "Saya harus duduk persis di sebelah kanan Musisi (Kursi B) untuk mendapatkan pencahayaan lampu lentera yang cukup."
  },
  {
    id: "char-3",
    name: "Arkeolog",
    role: "Pencari Benda Kuno",
    image: "/assets/characters/arkeolog.png",
    chibiImage: "/assets/characters/arkeolog.png",
    bio: "Pengembara yang menyukai barang antik dan selalu membawa kompas tua.",
    correctSeatId: "seat-c",
    statement: "Jangan tempatkan saya di dekat bagian ekor kapal. Kursi C adalah tempat favorit saya sejak awal pelayaran."
  },
  {
    id: "char-4",
    name: "Tukang Kayu",
    role: "Pembuat Kapal",
    image: "/assets/characters/tukang_kayu.png",
    chibiImage: "/assets/characters/tukang_kayu.png",
    bio: "Memperbaiki dan merawat struktur kayu kapal. Berbau minyak pinus dan sangat takhayul soal kursi pelayaran.",
    correctSeatId: "seat-d",
    statement: "Jangan sekali-kali meletakkan saya di Kursi J. Kenangan buruk di sana! Saya akan mengambil Kursi D."
  },
  {
    id: "char-5",
    name: "Angkatan Laut",
    role: "Pengawal Komando",
    image: "/assets/characters/angkatan_laut.png",
    chibiImage: "/assets/characters/angkatan_laut.png",
    bio: "Mantan perwira laut yang menjaga ketertiban dan keamanan seluruh kru.",
    correctSeatId: "seat-e",
    statement: "Sebagai pengawas, saya harus berada di posisi tengah geladak (Kursi E) agar bisa memantau sisi kiri dan kanan."
  },
  {
    id: "char-6",
    name: "Koki Kapal",
    role: "Kepala Dapur",
    image: "/assets/characters/koki.png",
    chibiImage: "/assets/characters/koki.png",
    bio: "Penanggung jawab pasokan makanan dan piring untuk seluruh anggota kapal.",
    correctSeatId: "seat-f",
    statement: "Saya duduk di Kursi F, tepat di sebelah kanan posisi pengawal Angkatan Laut."
  },
  {
    id: "char-7",
    name: "Navigator",
    role: "Pengarah Arah Angin",
    image: "/assets/characters/navigator.png",
    chibiImage: "/assets/characters/navigator.png",
    bio: "Membaca arah bintang dan cuaca malam untuk memastikan pelayaran aman.",
    correctSeatId: "seat-g",
    statement: "Saya membutuhkan Kursi G agar garis pandang saya lurus menuju teropong bintang di geladak kanan."
  },
  {
    id: "char-8",
    name: "Dokter",
    role: "Medis Pelayaran",
    image: "/assets/characters/dokter.png",
    chibiImage: "/assets/characters/dokter.png",
    bio: "Menyiapkan ramuan herbal dan merawat kesehatan anggota kru yang terluka.",
    correctSeatId: "seat-h",
    statement: "Saya memilih Kursi H agar dekat dengan kotak obat-obatan yang disimpan di sisi kanan."
  },
  {
    id: "char-9",
    name: "Penembak Jitu",
    role: "Pengawas Jarak Jauh",
    image: "/assets/characters/penembak.png",
    chibiImage: "/assets/characters/penembak.png",
    bio: "Menjaga kapal dari ancaman musuh menggunakan teropong dan senapan.",
    correctSeatId: "seat-i",
    statement: "Saya berada di Kursi I, persis satu baris sebelum kursi paling belakang."
  },
  {
    id: "char-10",
    name: "Kapten",
    role: "Pemimpin Pelayaran",
    image: "/assets/characters/kapten.png",
    chibiImage: "/assets/characters/kapten.png",
    bio: "Pemimpin armada yang selalu memantau belakang kapal dari posisi tertinggi.",
    correctSeatId: "seat-j",
    statement: "Saya mengambil Kursi J paling kanan untuk mengawasi seluruh kru dari bagian belakang dek."
  }
];