// ============================================================
// SEMUA data yang perlu diganti pemilik usaha ada di file ini.
// Nama usaha, nomor WhatsApp, kota layanan, dan harga di bawah
// masih CONTOH — ganti dengan data asli sebelum dipublikasikan.
// ============================================================

export const site = {
  nama: 'Aqiqah Berkah',
  kota: 'Jabodetabek',
  // Format internasional tanpa "+" dan tanpa spasi, contoh: 6281234567890
  whatsapp: '6281234567890',
  alamat: 'Jl. Contoh Raya No. 1, Jakarta',
  jamLayanan: 'Setiap hari, 07.00–21.00 WIB',
};

export const waLink = (pesan: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(pesan)}`;

export const paket = [
  {
    nama: 'Paket Hemat',
    harga: 'Rp1.850.000',
    ringkas: 'Untuk syukuran keluarga dekat',
    isi: [
      '1 ekor kambing betina sehat',
      '50 nasi box (nasi putih + lauk)',
      'Sate & gulai dari kambing aqiqah',
      'Acar, kerupuk, buah, air mineral',
      'Kartu ucapan nama anak',
      'Gratis antar radius 10 km',
    ],
    unggulan: false,
  },
  {
    nama: 'Paket Berkah',
    harga: 'Rp2.450.000',
    ringkas: 'Paling banyak dipilih orang tua',
    isi: [
      '1 ekor kambing jantan sehat',
      '80 nasi box (nasi kebuli + lauk)',
      'Sate & gulai dari kambing aqiqah',
      'Acar, kerupuk, buah, puding, air mineral',
      'Kartu ucapan + stiker nama anak',
      'Dokumentasi foto & video penyembelihan',
      'Gratis antar radius 20 km',
    ],
    unggulan: true,
  },
  {
    nama: 'Paket Premium',
    harga: 'Rp3.900.000',
    ringkas: 'Untuk tamu undangan lebih banyak',
    isi: [
      '1 ekor domba jantan besar',
      '120 nasi box premium (nasi kebuli + lauk)',
      'Sate, gulai & tengkleng',
      'Acar, kerupuk udang, buah, puding, air mineral',
      'Kartu ucapan eksklusif + stiker nama anak',
      'Dokumentasi foto & video penyembelihan',
      'Gratis antar se-Jabodetabek',
    ],
    unggulan: false,
  },
];

export const menu = [
  { nama: 'Sate kambing', ket: 'Dibakar saat pesanan disiapkan, bumbu kecap rempah.' },
  { nama: 'Gulai kambing', ket: 'Kuah santan gurih, tidak terlalu pedas untuk tamu umum.' },
  { nama: 'Nasi kebuli / nasi putih', ket: 'Pilih salah satu, dimasak di hari pengantaran.' },
  { nama: 'Pelengkap box', ket: 'Acar segar, kerupuk, buah, puding, dan air mineral.' },
];

export const langkah = [
  {
    judul: 'Konsultasi & pilih paket',
    ket: 'Chat WhatsApp, ceritakan tanggal acara dan jumlah tamu. Kami bantu hitungkan kebutuhan box-nya.',
  },
  {
    judul: 'Pilih hewan & tentukan tanggal',
    ket: 'Hewan sehat dan cukup umur sesuai syariat. Boleh datang melihat langsung atau cukup lewat foto/video.',
  },
  {
    judul: 'Penyembelihan terdokumentasi',
    ket: 'Disembelih atas nama anak Anda, didokumentasikan foto dan video, lalu dimasak di dapur kami.',
  },
  {
    judul: 'Diantar tepat waktu',
    ket: 'Nasi box tiba hangat sebelum acara dimulai, lengkap dengan kartu ucapan nama anak.',
  },
];

export const keunggulan = [
  {
    judul: 'Sesuai syariat',
    ket: 'Hewan cukup umur, sehat, tidak cacat, dan disembelih atas nama anak.',
  },
  {
    judul: 'Dokumentasi jujur',
    ket: 'Foto dan video penyembelihan dikirim ke WhatsApp Anda di hari yang sama.',
  },
  {
    judul: 'Dapur bersih',
    ket: 'Dimasak di dapur produksi sendiri, dikemas rapi, dan diberi label nama anak.',
  },
  {
    judul: 'Tepat waktu',
    ket: 'Jadwal antar disepakati di awal dan dikonfirmasi ulang sehari sebelum acara.',
  },
];

export const testimoni = [
  {
    isi: 'Pesan H-3 untuk aqiqah anak pertama. Dokumentasi penyembelihannya dikirim pagi hari, nasi box datang sebelum tamu tiba. Rasanya enak, tamu banyak yang tanya pesan di mana.',
    nama: 'Rina — Jakarta Timur',
  },
  {
    isi: 'Awalnya ragu karena tidak bisa lihat kambingnya langsung. Ternyata dikirim foto dan video lengkap. Box-nya rapi, ada kartu nama anak kami. Recommended.',
    nama: 'Fajar — Depok',
  },
  {
    isi: 'Sudah dua kali pesan untuk anak pertama dan kedua. Admin fast-respon, pengantaran tidak pernah telat. Gulai-nya juara.',
    nama: 'Sari — Bekasi',
  },
];

export const faq = [
  {
    tanya: 'Berapa lama sebelum acara saya harus pesan?',
    jawab:
      'Idealnya 3–7 hari sebelum acara agar pilihan hewan lebih banyak. Pesan mendadak H-1 tetap kami usahakan selama stok hewan dan slot dapur tersedia.',
  },
  {
    tanya: 'Apakah saya bisa melihat hewannya dulu?',
    jawab:
      'Bisa. Anda boleh datang ke kandang kami, atau kami kirimkan foto dan video hewan yang akan disembelih atas nama anak Anda.',
  },
  {
    tanya: 'Untuk anak laki-laki dan perempuan, jumlah hewannya berapa?',
    jawab:
      'Sesuai tuntunan, anak laki-laki dua ekor kambing dan anak perempuan satu ekor. Paket di halaman ini dihitung per satu ekor; untuk dua ekor tinggal kami kalikan dan sesuaikan jumlah box-nya.',
  },
  {
    tanya: 'Apakah bisa request menu tidak pedas / tanpa santan?',
    jawab:
      'Bisa. Sampaikan saat pemesanan, misalnya gulai dibuat tidak pedas atau diganti tongseng dan sop. Menu pelengkap juga bisa disesuaikan.',
  },
  {
    tanya: 'Area pengantarannya sampai mana?',
    jawab:
      'Kami melayani Jabodetabek. Gratis ongkir sesuai radius tiap paket; di luar radius itu ada biaya antar yang kami sampaikan di awal, tanpa biaya tersembunyi.',
  },
  {
    tanya: 'Bagaimana cara pembayarannya?',
    jawab:
      'DP 50% saat pemesanan untuk mengunci hewan dan jadwal, pelunasan setelah nasi box diterima. Pembayaran bisa transfer bank atau e-wallet.',
  },
];
