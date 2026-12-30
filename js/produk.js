/* =====================================================================
   DAFTAR KARYA
   Satu blok { ... } mewakili satu karya. Untuk menambah karya, salin satu
   blok, ubah isinya, lalu simpan gambarnya di folder assets/img.
   - harga  : angka tanpa titik. Isi null apabila harga ingin ditanyakan langsung.
   - gambar : gambar pertama menjadi sampul; gambar kedua muncul saat kartu disorot.
   - Untuk gambar bernama "talenan-1", sediakan talenan-1.webp (besar) dan talenan-1-k.webp (kecil).
   ===================================================================== */
window.KATEGORI = ['Ruang kerja', 'Dapur', 'Perabot', 'Hiasan dan hadiah'];

window.PRODUK = [
  {
    id: 'rak', nama: 'Rak charger kayu', kategori: 'Ruang kerja', harga: 25500, unggulan: true,
    kayu: 'Pinus',
    ringkas: 'Enam charger, satu tempat, tanpa kabel yang saling melilit.',
    uraian: 'Dua papan kayu pinus disatukan menjadi rak dinding dengan enam lubang. Kepala charger duduk di atas papan, sedangkan kabelnya turun rapi melalui celah di bagian depan. Dua ring kait di sisi atas membuatnya mudah digantung dan mudah pula dipindahkan.',
    rincian: { 'Ukuran': '30 × 9 × 6 cm', 'Susunan': 'Dua papan', 'Kapasitas': 'Enam charger', 'Pemasangan': 'Dua ring kait logam' },
    gambar: ['rak-1', 'rak-2', 'rak-3', 'rak-4', 'rak-5'], sampulLebar: 'rak-lebar'
  },
  {
    id: 'talenan', nama: 'Talenan gagang trembesi', kategori: 'Dapur', harga: 145000, kayu: 'Trembesi',
    ringkas: 'Cukup tebal untuk memotong, cukup indah untuk menyajikan.',
    uraian: 'Satu bilah trembesi utuh tanpa sambungan, dengan gagang berlubang agar dapat digantung setelah dicuci. Seluruh tepinya dibulatkan sehingga nyaman digenggam.',
    rincian: { 'Ukuran': '46 × 20 × 2 cm', 'Penyelesaian': 'Minyak aman pangan', 'Pengerjaan': '5 hari' },
    gambar: ['talenan-1', 'talenan-2']
  },
  {
    id: 'mangkuk', nama: 'Mangkuk bubut mahoni', kategori: 'Dapur', harga: 245000, kayu: 'Mahoni',
    ringkas: 'Dibubut dari satu balok sehingga seratnya melingkar tanpa putus.',
    uraian: 'Dinding mangkuk menipis perlahan dari kaki ke bibir. Bentuknya lapang untuk buah, roti, atau sekadar menjadi pusat perhatian di atas meja makan.',
    rincian: { 'Ukuran': 'Ø 25 × 12 cm', 'Penyelesaian': 'Minyak aman pangan', 'Pengerjaan': '7 hari' },
    gambar: ['mangkuk-1', 'mangkuk-2']
  },
  {
    id: 'bangku', nama: 'Bangku bundar jati', kategori: 'Perabot', harga: 495000, kayu: 'Jati',
    ringkas: 'Tiga kaki yang selalu menapak, bahkan di lantai yang tidak rata.',
    uraian: 'Dudukan jati setebal tiga sentimeter ditopang tiga kaki yang melebar ke luar dan diikat palang di bagian tengah. Dapat berperan sebagai tempat duduk maupun meja kecil di samping ranjang.',
    rincian: { 'Ukuran': 'Ø 32 × 45 cm', 'Penyelesaian': 'Minyak kayu doff', 'Pengerjaan': '10 hari' },
    gambar: ['bangku-1', 'bangku-2']
  },
  {
    id: 'meja', nama: 'Meja samping mindi', kategori: 'Perabot', harga: 725000, kayu: 'Mindi',
    ringkas: 'Dua tingkat bundar untuk buku, cangkir, dan lampu baca.',
    uraian: 'Daun meja berdiameter 40 sentimeter berpadu dengan rak bawah yang lebih kecil. Empat kakinya ramping, tetapi dikunci oleh rak bawah sehingga meja tetap kokoh.',
    rincian: { 'Ukuran': 'Ø 40 × 50 cm', 'Penyelesaian': 'Pernis doff berbahan dasar air', 'Pengerjaan': '14 hari' },
    gambar: ['meja-1', 'meja-2']
  },
  {
    id: 'lampu', nama: 'Lampu meja mahoni', kategori: 'Hiasan dan hadiah', harga: 285000, kayu: 'Mahoni',
    ringkas: 'Batang bubut mahoni dengan kap berwarna gading.',
    uraian: 'Lekuk batangnya dibentuk di mesin bubut, lalu dihaluskan hingga memantulkan cahaya kap dengan lembut. Lampu ini menggunakan fiting E27 yang umum tersedia di Indonesia.',
    rincian: { 'Ukuran': 'Ø 27 × 34 cm', 'Kelistrikan': 'Fiting E27, bohlam tidak termasuk', 'Pengerjaan': '10 hari' },
    gambar: ['lampu-1', 'lampu-2']
  },
  {
    id: 'perkakas', nama: 'Kotak perkakas pinus', kategori: 'Ruang kerja', harga: 165000, kayu: 'Pinus dan trembesi',
    ringkas: 'Kotak jinjing klasik yang akrab di setiap bengkel kayu.',
    uraian: 'Kotak terbuka dari papan pinus dengan pegangan trembesi yang menembus kedua sisi. Cocok untuk palu dan pahat, tetapi sama baiknya untuk alat gambar atau perlengkapan berkebun.',
    rincian: { 'Ukuran': '45 × 20 × 22 cm', 'Penyelesaian': 'Minyak kayu doff', 'Pengerjaan': '6 hari' },
    gambar: ['perkakas-1', 'perkakas-2']
  },
  {
    id: 'jam', nama: 'Jam dinding sonokeling', kategori: 'Hiasan dan hadiah', harga: 295000, kayu: 'Sonokeling',
    ringkas: 'Alur gelap sonokeling dengan dua belas titik kuningan.',
    uraian: 'Piringan sonokeling dibiarkan memperlihatkan alurnya, sedangkan penanda jamnya dibuat dari kuningan. Dua jarum putih membuat waktu mudah dibaca dari seberang ruangan.',
    rincian: { 'Ukuran': 'Ø 30 × 2 cm', 'Penggerak': 'Mesin kuarsa, satu baterai AA', 'Pengerjaan': '8 hari' },
    gambar: ['jam-1', 'jam-2']
  },
  {
    id: 'ambalan', nama: 'Ambalan pasak jati', kategori: 'Perabot', harga: 325000, kayu: 'Jati dan pinus',
    ringkas: 'Rak di atas, lima gantungan di bawah.',
    uraian: 'Papan jati menampung buku dan tanaman, sementara lima pasak pinus di bawahnya siap menahan tas, topi, atau kunci. Setiap pasak dimiringkan sedikit agar barang tidak tergelincir.',
    rincian: { 'Ukuran': '60 × 13 × 13 cm', 'Penyelesaian': 'Minyak kayu doff', 'Pengerjaan': '9 hari' },
    gambar: ['ambalan-1', 'ambalan-2']
  },
  {
    id: 'ponsel', nama: 'Dudukan ponsel trembesi', kategori: 'Ruang kerja', harga: 75000, kayu: 'Trembesi',
    ringkas: 'Pasangan yang tepat bagi rak charger di atas meja.',
    uraian: 'Satu balok trembesi dipotong miring agar layar menghadap mata. Alur di bagian depan menahan ponsel dalam posisi tegak, juga ketika sedang diisi daya.',
    rincian: { 'Ukuran': '8 × 10 × 8 cm', 'Penyelesaian': 'Minyak kayu doff', 'Pengerjaan': '4 hari' },
    gambar: ['ponsel-1', 'ponsel-2']
  },
  {
    id: 'mobil', nama: 'Mobil kayu mindi', kategori: 'Hiasan dan hadiah', harga: 110000, kayu: 'Mindi dan mahoni',
    ringkas: 'Roda yang benar-benar berputar dan sudut yang aman digenggam.',
    uraian: 'Badan mobil dipotong dari satu balok mindi, kemudian setiap sudutnya dibulatkan. Empat roda mahoni berputar pada poros pasak tanpa paku maupun sekrup.',
    rincian: { 'Ukuran': '20 × 9 × 11 cm', 'Penyelesaian': 'Minyak aman pangan', 'Pengerjaan': '5 hari' },
    gambar: ['mobil-1', 'mobil-2']
  }
];

window.KAYU = [
  { id: 'jati', nama: 'Jati', sifat: 'Padat, berminyak alami, dan awet' },
  { id: 'mahoni', nama: 'Mahoni', sifat: 'Kemerahan dan mudah dihaluskan' },
  { id: 'trembesi', nama: 'Trembesi', sifat: 'Cokelat hangat dengan serat lebar' },
  { id: 'mindi', nama: 'Mindi', sifat: 'Terang dan ringan' },
  { id: 'sonokeling', nama: 'Sonokeling', sifat: 'Gelap dengan alur yang tegas' },
  { id: 'pinus', nama: 'Pinus', sifat: 'Terang, ringan, dan mudah dibentuk' }
];

/* Titik sentuh pada gambar etalase: [mendatar %, tegak %] */
window.TITIK = {
  rak: [61.09, 22.91],
  jam: [84.25, 23.06],
  ambalan: [83.22, 44.84],
  lampu: [42.95, 36.35],
  ponsel: [50.0, 43.64],
  meja: [45.69, 75.71],
  mangkuk: [71.38, 51.4],
  bangku: [70.1, 59.4],
  perkakas: [86.38, 79.53],
  talenan: [34.47, 70.58],
  mobil: [16.1, 79.41]
};
