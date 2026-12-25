import type { AsnafItem, ZakatPrayerItem, ZakatTypeGuide } from './types';

export const DEFAULT_GOLD_PRICE_PER_GRAM = 1550000;
export const DEFAULT_SILVER_PRICE_PER_GRAM = 18000;
export const DEFAULT_RICE_PRICE_PER_KG = 18000;

export const ZAKAT_QURAN_DALIL = {
  surah: 'QS. At-Taubah : 103',
  arabic:
    'خُذْ مِنْ أَمْوَالِهِمْ صَدَقَةً تُطَهِّرُهُمْ وَتُزَكِّيْهِمْ بِهَا وَصَلِّ عَلَيْهِمْ ۗ إِنَّ صَلَاتَكَ سَكَنٌ لَّهُمْ ۗ وَاللّٰهُ سَمِيْعٌ عَلِيْمٌ',
  latin:
    'Khuż min amwālihim ṣadaqatan tuṭahhiruhum wa tuzakkīhim bihā wa ṣalli ‘alayhim, inna ṣalātaka sakanul lahum, wallāhu samī‘un ‘alīm.',
  translation:
    'Ambillah zakat dari harta mereka, guna membersihkan dan menyucikan mereka, dan berdoalah untuk mereka. Sesungguhnya doamu itu (menumbuhkan) ketenteraman jiwa bagi mereka. Allah Maha Mendengar, Maha Mengetahui.',
};

export const SYARAT_WAJIB_ZAKAT: { title: string; desc: string }[] = [
  {
    title: '1. Beragama Islam & Merdeka',
    desc: 'Zakat merupakan rukun Islam ketiga yang diwajibkan atas setiap muslim.',
  },
  {
    title: '2. Kepemilikan Sempurna (Al-Milk At-Tam)',
    desc: 'Harta berada penuh dalam kekuasaan pemilik secara sah, bukan harta pinjaman atau harta sengketa.',
  },
  {
    title: '3. Berkembang / Produktif (An-Nama’)',
    desc: 'Harta memiliki nilai tambah atau berpotensi berkembang (baik nyata maupun potensial seperti emas & uang simpanan).',
  },
  {
    title: '4. Mencapai Nishab & Melebihi Kebutuhan Pokok',
    desc: 'Jumlah harta bersih telah melampaui batas minimal wajib zakat (Nishab) setelah dikurangi kebutuhan pokok & utang jatuh tempo.',
  },
  {
    title: '5. Mencapai Haul (1 Tahun Hijriah)',
    desc: 'Khusus harta simpanan, emas/perak, perdagangan, dan ternak telah dimiliki genap 1 tahun (kecuali zakat pertanian saat panen, penghasilan saat diterima, & rikaz).',
  },
];

export const ZAKAT_TYPES_GUIDE: ZakatTypeGuide[] = [
  {
    id: 'fitrah',
    title: '1. Zakat Fitrah (Zakat Jiwa)',
    arabicTitle: 'زَكَاةُ الْفِطْرِ',
    nishabLabel: 'Kelebihan makanan malam & Hari Idul Fitri',
    haulLabel: 'Bulan Ramadhan s.d. sebelum Sholat Idul Fitri',
    rateLabel: '2,5 kg / 3,5 liter beras per jiwa',
    description:
      'Zakat jiwa yang wajib dikeluarkan oleh setiap muslim (laki-laki, perempuan, dewasa, hingga bayi yang lahir sebelum terbenam matahari akhir Ramadhan) sebagai penyuci jiwa orang yang berpuasa dan santunan fakir miskin di Hari Raya.',
    highlights: [
      'Ditunaikan berupa makanan pokok daerah setempat (beras) sebesar 1 Sha’ (setara 2,5 kg atau 3,5 liter sesuai standar BAZNAS & Kemenag RI).',
      'Ulama Hanafiyah serta Fatwa MUI & BAZNAS membolehkan pembayaran menggunakan nilai uang (qimah) seharga beras yang dikonsumsi sehari-hari agar lebih maslahat bagi mustahik.',
    ],
  },
  {
    id: 'penghasilan',
    title: '2. Zakat Penghasilan / Profesi',
    arabicTitle: 'زَكَاةُ كَسْبِ الْعَمَلِ',
    nishabLabel: 'Setara 85 gram emas per tahun (± 7,08 gr/bln)',
    haulLabel: 'Saat diterima tiap bulan atau diakumulasi tahunan',
    rateLabel: '2,5%',
    description:
      'Zakat yang dikeluarkan dari penghasilan halal rutin maupun tidak rutin seperti gaji pegawai, honorarium dokter, arsitek, konsultan, freelancer, maupun jasa profesi lainnya.',
    highlights: [
      'Berdasarkan Fatwa MUI No. 3 Tahun 2003, zakat penghasilan dapat dikeluarkan langsung setiap bulan saat gaji diterima apabila penghasilan setahun mencapai nishab 85 gram emas.',
      'Dapat dihitung dari penghasilan kotor (bruto — lebih utama & hati-hati) atau penghasilan bersih (netto) setelah dikurangi kebutuhan pokok dasar dan utang jatuh tempo.',
    ],
  },
  {
    id: 'emas-perak',
    title: '3. Zakat Emas, Perak & Logam Mulia',
    arabicTitle: 'زَكَاةُ الذَّهَبِ وَالْفِضَّةِ',
    nishabLabel: 'Emas: 85 gram · Perak: 595 gram',
    haulLabel: '1 Tahun (Haul)',
    rateLabel: '2,5%',
    description:
      'Zakat atas kepemilikan emas batangan, koin dinar/dirham, logam mulia investasi, atau perhiasan yang disimpan maupun melebihi batas kewajaran pemakaian.',
    highlights: [
      'Menurut Jumhur Ulama (Syafi’i, Maliki, Hanbali), perhiasan emas wanita yang dipakai secara wajar dan tidak berlebihan tidak wajib dizakati; sedangkan emas simpanan/investasi wajib dizakati bila mencapai 85 gram.',
    ],
  },
  {
    id: 'tabungan',
    title: '4. Zakat Uang Tunai, Tabungan, Deposito & Saham',
    arabicTitle: 'زَكَاةُ النُّقُوْدِ وَالْأَسْهُمِ',
    nishabLabel: 'Setara 85 gram emas murni',
    haulLabel: '1 Tahun (Haul)',
    rateLabel: '2,5%',
    description:
      'Zakat atas uang simpanan di rekening bank, deposito syariah, reksadana, maupun portofolio saham/surat berharga syariah yang telah bertahan mencapai nishab selama 1 tahun.',
    highlights: [
      'Jika menabung di bank konvensional, bunga bank wajib dipisahkan terlebih dahulu (disalurkan untuk fasilitas sosial umum, bukan dihitung sebagai harta zakat pribadi).',
    ],
  },
  {
    id: 'perdagangan',
    title: '5. Zakat Perdagangan / Perniagaan',
    arabicTitle: 'زَكَاةُ عُرُوْضِ التِّجَارَةِ',
    nishabLabel: 'Setara 85 gram emas murni',
    haulLabel: '1 Tahun (Haul)',
    rateLabel: '2,5%',
    description:
      'Zakat atas harta usaha jual-beli barang maupun komoditas yang diniatkan untuk diperdagangkan (toko ritel, grosir, distributor, e-commerce, properti jual-beli).',
    highlights: [
      'Rumus: (Kas/Modal Berputar + Nilai Stok Barang Dagangan + Piutang Lancar − Utang Jangka Pendek Jatuh Tempo) × 2,5%.',
      'Aset tetap yang tidak dijual (seperti gedung toko, rak, kendaraan operasional, mesin) tidak ikut dihitung dalam objek zakat perdagangan.',
    ],
  },
  {
    id: 'pertanian',
    title: '6. Zakat Pertanian, Perkebunan & Hasil Panen',
    arabicTitle: 'زَكَاةُ الزُّرُوْعِ وَالثِّمَارِ',
    nishabLabel: '5 Wasaq = 653 kg gabah / ± 524 kg beras',
    haulLabel: 'Setiap Kali Panen (Tanpa menunggu 1 tahun)',
    rateLabel: '10% (Tadah Hujan) atau 5% (Irigasi Berbiaya)',
    description:
      'Zakat atas hasil panen tanaman makanan pokok yang dapat disimpan (padi, gandum, jagung, kurma) berdasarkan firman Allah: "Dan tunaikanlah haknya pada hari memetik hasilnya" (QS. Al-An’am: 141).',
    highlights: [
      'Tarif 10% berlaku jika lahan diairi secara alami oleh air hujan atau aliran sungai tanpa biaya pompa.',
      'Tarif 5% berlaku jika petani mengeluarkan biaya pengairan seperti mesin pompa air, listrik/solar irigasi, atau membeli air.',
    ],
  },
  {
    id: 'peternakan-rikaz',
    title: '7. Zakat Peternakan & Rikaz (Barang Temuan)',
    arabicTitle: 'زَكَاةُ الْأَنْعَامِ وَالرِّكَازِ',
    nishabLabel: 'Kambing ≥ 40 ekor · Sapi ≥ 30 ekor · Unta ≥ 5 ekor',
    haulLabel: 'Ternak: 1 Tahun (Digembalakan) · Rikaz: Seketika',
    rateLabel: 'Ternak: Tabel Syar’i · Rikaz: 20% (1/5)',
    description:
      'Zakat hewan ternak (kambing/domba, sapi/kerbau, unta) yang digembalakan di padang rumput bebas (sa’imah) selama 1 tahun, serta zakat Rikaz (harta karun purbakala terpendam).',
    highlights: [
      'Contoh nishab kambing: 40–120 ekor zakatnya 1 ekor kambing; sapi: 30–39 ekor zakatnya 1 ekor tabi’ (anak sapi umur 1 tahun).',
      'Jika hewan ternak dipelihara khusus untuk diperjualbelikan (penggemukan komersial), maka dihitung menggunakan rumus Zakat Perdagangan (2,5%).',
      'Rikaz (harta terpendam zaman dahulu yang ditemukan tanpa pemilik) wajib dikeluarkan zakatnya sebesar 20% (khumus) seketika saat ditemukan.',
    ],
  },
];

export const ASNAF_DELAPAN: AsnafItem[] = [
  {
    number: 1,
    name: 'Fakir',
    arabic: 'اَلْفُقَرَآءُ',
    description:
      'Orang yang hampir tidak memiliki harta maupun penghasilan sehingga tidak mampu memenuhi setengah pun dari kebutuhan pokok hidupnya.',
  },
  {
    number: 2,
    name: 'Miskin',
    arabic: 'اَلْمَسَاكِيْنُ',
    description:
      'Orang yang memiliki pekerjaan atau penghasilan, namun tetap tidak mencukupi untuk memenuhi kebutuhan dasar sehari-hari diri dan keluarganya.',
  },
  {
    number: 3,
    name: 'Amil Zakat',
    arabic: 'اَلْعَامِلِيْنَ عَلَيْهَا',
    description:
      'Lembaga atau petugas resmi yang diangkat untuk menghimpun, mengelola, menjaga, mencatat, dan mendistribusikan dana zakat.',
  },
  {
    number: 4,
    name: 'Muallaf',
    arabic: 'اَلْمُؤَلَّفَةِ قُلُوْبُهُمْ',
    description:
      'Orang yang baru memeluk agama Islam yang masih perlu dikuatkan imannya serta dibantu kemandirian ekonominya.',
  },
  {
    number: 5,
    name: 'Riqab (Memerdekakan Hamba Sahaya)',
    arabic: 'فِى الرِّقَابِ',
    description:
      'Pembebasan budak belian pada masa lalu, atau dalam konteks kontemporer mencakup pembebasan muslim yang terjerat perbudakan/penindasan manusia.',
  },
  {
    number: 6,
    name: 'Gharimin (Orang Berutang)',
    arabic: 'اَلْغَارِمِيْنَ',
    description:
      'Orang yang terlilit utang untuk kebutuhan hidup mendasar yang halal (bukan maksiat/gaya hidup mewah) atau demi mendamaikan perselisihan masyarakat dan tak sanggup melunasinya.',
  },
  {
    number: 7,
    name: 'Fisabilillah',
    arabic: 'فِيْ سَبِيْلِ اللّٰهِ',
    description:
      'Pejuang dan penggiat yang berjuang menegakkan agama Allah, dakwah Islam, pendidikan umat, serta kemaslahatan syiar Islam.',
  },
  {
    number: 8,
    name: 'Ibnu Sabil (Musafir Kehabisan Bekal)',
    arabic: 'اِبْنِ السَّبِيْلِ',
    description:
      'Musafir yang sedang dalam perjalanan ketaatan/bukan maksiat (seperti penuntut ilmu atau perantau terputus akses) yang kehabisan bekal untuk kembali.',
  },
];

export const ZAKAT_PRAYERS: ZakatPrayerItem[] = [
  {
    id: 'niat-maal',
    title: '1. Niat Mengeluarkan Zakat Maal / Penghasilan',
    arabic: 'نَوَيْتُ أَنْ أُخْرِجَ زَكَاةَ مَالِيْ فَرْضًا لِلّٰهِ تَعَالٰى',
    latin: 'Nawaytu an ukhrija zakāta mālī farḍal lillāhi ta‘ālā.',
    translation:
      'Aku berniat mengeluarkan zakat hartaku, fardhu karena Allah Ta’ala.',
    note: 'Niat wajib hadir di dalam hati saat menyerahkan/mentransfer zakat; melafadzkannya boleh untuk membantu kemantapan hati.',
  },
  {
    id: 'niat-fitrah-diri',
    title: '2. Niat Zakat Fitrah (Untuk Diri Sendiri & Keluarga)',
    arabic:
      'نَوَيْتُ أَنْ أُخْرِجَ زَكَاةَ الْفِطْرِ عَنِّيْ وَعَنْ جَمِيْعِ مَا يَلْزَمُنِيْ نَفَقَاتُهُمْ شَرْعًا فَرْضًا لِلّٰهِ تَعَالٰى',
    latin:
      'Nawaytu an ukhrija zakātal-fiṭri ‘annī wa ‘an jamī‘i mā yalzamunī nafaqātuhum syar‘an farḍal lillāhi ta‘ālā.',
    translation:
      'Aku berniat mengeluarkan zakat fitrah untuk diriku dan seluruh orang yang nafkahnya menjadi tanggunganku menurut syariat, fardhu karena Allah Ta’ala.',
    note: 'Dibaca oleh kepala keluarga yang membayarkan zakat fitrah untuk dirinya beserta istri dan anak-anaknya.',
  },
  {
    id: 'doa-muzakki-sendiri',
    title: '3. Doa Ketika Menyerahkan Zakat / Sedekah',
    arabic: 'رَبَّنَا تَقَبَّلْ مِنَّا ۖ إِنَّكَ أَنْتَ السَّمِيْعُ الْعَلِيْمُ',
    latin: 'Rabbanā taqabbal minnā, innaka antas-samī‘ul-‘alīm.',
    translation:
      'Ya Tuhan kami, terimalah (amal) dari kami. Sungguh, Engkaulah Yang Maha Mendengar, Maha Mengetahui.',
    note: 'QS. Al-Baqarah: 127',
  },
  {
    id: 'doa-penerima-zakat',
    title: '4. Doa Penerima Zakat untuk Muzakki (Pemberi Zakat)',
    arabic:
      'اَللّٰهُمَّ صَلِّ عَلَيْهِمْ ۝ اٰجَرَكَ اللّٰهُ فِيْمَا أَعْطَيْتَ، وَبَارَكَ فِيْمَا أَبْقَيْتَ، وَجَعَلَهُ لَكَ طَهُوْرًا',
    latin:
      'Allāhumma ṣalli ‘alayhim. Ājarakallāhu fīmā a‘ṭayta, wa bāraka fīmā abqayta, wa ja‘alahū laka ṭahūrā.',
    translation:
      'Ya Allah limpahkanlah rahmat atas mereka. Semoga Allah memberikan pahala atas apa yang engkau berikan, memberkahi harta yang masih engkau sisakan, dan menjadikannya pembersih jiwa serta hartamu.',
    note: 'HR. Bukhari no. 1497 & Atsar Imam Asy-Syafi’i',
  },
];
