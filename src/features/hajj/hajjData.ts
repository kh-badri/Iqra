import type {
  HajjTypeOption,
  IhramProhibitionGroup,
  ManasikPrayerSnippet,
  ManasikStep,
  MiqatLocationItem,
  PillarComparisonItem,
} from './types';

export const HAJJ_TYPES: HajjTypeOption[] = [
  {
    id: 'tamattu',
    name: "Haji Tamattu'",
    arabicName: 'حَجُّ التَّمَتُّعِ',
    badge: 'Mayoritas Jamaah Indonesia',
    damStatus: 'Wajib Dam Nusuk (1 Kambing / Puasa 10 Hari)',
    description:
      'Mengerjakan Umrah terlebih dahulu pada bulan-bulan haji hingga selesai (tahallul), lalu berihram kembali untuk Haji pada tanggal 8 Dzulhijjah.',
    flow: [
      'Ihram Umrah dari Miqat → Thawaf → Sa’i → Tahallul (bebas larangan ihram)',
      'Tanggal 8 Dzulhijjah berihram Haji dari penginapan di Makkah',
      'Wukuf Arafah → Muzdalifah → Mina → Thawaf Ifadhah & Sa’i Haji',
    ],
  },
  {
    id: 'ifrad',
    name: 'Haji Ifrad',
    arabicName: 'حَجُّ الْإِفْرَادِ',
    badge: 'Bebas Dam Nusuk',
    damStatus: 'Tidak Wajib Membayar Dam Nusuk',
    description:
      'Mendahulukan pelaksanaan ibadah Haji saja sejak dari Miqat hingga selesai seluruh rangkaian haji, kemudian baru melaksanakan Umrah di luar rangkaian tersebut.',
    flow: [
      'Ihram khusus Haji dari Miqat (`Labbaykallāhumma ḥajjan`)',
      'Tetap menjaga pakaian & larangan ihram hingga 10 Dzulhijjah (Tahallul Awal)',
      'Melaksanakan Umrah setelah hari Tasyriq dari Miqat Tan’im / Ji’ranah',
    ],
  },
  {
    id: 'qiran',
    name: 'Haji Qiran',
    arabicName: 'حَجُّ الْقِرَانِ',
    badge: 'Digabung Satu Niat',
    damStatus: 'Wajib Dam Nusuk (1 Kambing / Puasa 10 Hari)',
    description:
      'Menggabungkan niat Haji dan Umrah sekaligus sejak dari Miqat dalam satu kali ihram, satu kali Thawaf Ifadhah, dan satu kali Sa’i.',
    flow: [
      'Ihram Haji & Umrah sekaligus dari Miqat (`Labbaykallāhumma ḥajjan wa ‘umratan`)',
      'Thawaf Qudum setiba di Makkah (tanpa tahallul, tetap berihram)',
      'Lanjut Wukuf 9 Dzulhijjah hingga selesai seluruh manasik Haji',
    ],
  },
];

export const UMRAH_STEPS: ManasikStep[] = [
  {
    id: 'umrah-1-ihram',
    order: 1,
    title: 'Persiapan, Pakaian Ihram & Niat di Miqat',
    arabicTitle: 'اَلْإِحْرَامُ مِنَ الْمِيْقَاتِ',
    timingBadge: 'Tahap 1 · Miqat',
    location: 'Bir Ali (Madinah) / Yalamlam / Bandara Jeddah',
    statusType: 'Rukun',
    summary:
      'Membersihkan diri, memakai pakaian ihram, dan mengucapkan niat ihram Umrah sebelum atau tepat saat melewati batas Miqat, lalu memperbanyak Talbiyah.',
    details: [
      'Sunnah memotong kuku, merapikan kumis/bulu, mandi sunnah ihram, dan memakai wewangian di badan (sebelum berniat ihram).',
      'Pria memakai 2 lembar kain ihram putih tanpa jahitan membentuk pakaian & tanpa penutup kepala; wanita memakai busana muslimah syar’i tanpa cadar dan tanpa sarung tangan.',
      'Menetapkan niat Umrah di dalam hati disertai melafadzkan talbiyah niat umrah tepat di Miqat.',
      'Sejak berniat, seluruh larangan ihram mulai berlaku dan jamaah memperbanyak bacaan Talbiyah sepanjang perjalanan menuju Masjidil Haram.',
    ],
    tips: 'Bagi jamaah Gelombang II dari Indonesia via pesawat menuju Jeddah, pakaian ihram sudah dikenakan sejak di bandara keberangkatan/pesawat dan niat diucapkan saat pesawat melintasi garis sejajar Miqat Yalamlam / Qarnul Manazil.',
    dua: {
      label: 'Lafadz Niat Ihram Umrah & Talbiyah',
      arabic:
        'لَبَّيْكَ اللّٰهُمَّ عُمْرَةً ۝ لَبَّيْكَ اللّٰهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيْكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيْكَ لَكَ',
      latin:
        "Labbaykallāhumma ‘umratan. Labbaykallāhumma labbayk, labbayka lā syarīka laka labbayk. Innal-ḥamda wan-ni‘mata laka wal-mulk, lā syarīka lak.",
      translation:
        'Aku penuhi panggilan-Mu ya Allah untuk berumrah. Aku penuhi panggilan-Mu ya Allah, aku penuhi panggilan-Mu. Tiada sekutu bagi-Mu. Sesungguhnya segala puji, nikmat, dan kerajaan adalah milik-Mu, tiada sekutu bagi-Mu.',
      source: 'HR. Bukhari no. 1549 & Muslim no. 1184',
    },
  },
  {
    id: 'umrah-2-thawaf',
    order: 2,
    title: "Thawaf Mengelilingi Ka'bah (7 Putaran)",
    arabicTitle: 'طَوَافُ الْعُمْرَةِ',
    timingBadge: 'Tahap 2 · Mataf',
    location: "Pelataran Ka'bah, Masjidil Haram",
    statusType: 'Rukun',
    summary:
      "Mengelilingi Ka'bah sebanyak 7 kali putaran berlawanan arah jarum jam (posisi Ka'bah di sebelah kiri badan), dimulai dan diakhiri sejajar Hajar Aswad dalam keadaan suci dari hadats.",
    details: [
      'Wajib dalam keadaan suci dari hadats besar & kecil (berwudhu seperti hendak sholat) serta menutup aurat.',
      'Khusus pria disunnahkan Idhthiba’ (membuka bahu kanan saat Thawaf) dan Raml (jalan cepat langkah pendek) pada 3 putaran pertama.',
      'Memulai putaran dari garis lurus sudut Hajar Aswad sambil menghadap/melambaikan tangan ke arah Hajar Aswad (Istilam) seraya membaca "Bismillāhi wallāhu akbar" (tanpa saling mendorong).',
      'Saat melewati Rukun Yamani disunnahkan mengusapnya bila mudah (tanpa mencium/melambai), lalu membaca doa Sapu Jagat di antara Rukun Yamani dan Hajar Aswad.',
    ],
    tips: 'Jika batal wudhu di tengah Thawaf, segera berwudhu kembali lalu lanjutkan hitungan putaran sesuai pendapat yang dipilih pembimbing (lebih hati-hati mengulang putaran yang terputus).',
    dua: {
      label: 'Doa Antara Rukun Yamani & Hajar Aswad',
      arabic:
        'رَبَّنَآ اٰتِنَا فِى الدُّنْيَا حَسَنَةً وَّفِى الْاٰخِرَةِ حَسَنَةً وَّقِنَا عَذَابَ النَّارِ',
      latin:
        'Rabbanā ātinā fid-dunyā ḥasanataw wa fil-ākhirati ḥasanataw wa qinā ‘ażāban-nār.',
      translation:
        'Ya Tuhan kami, berilah kami kebaikan di dunia dan kebaikan di akhirat, serta lindungilah kami dari azab neraka.',
      source: 'QS. Al-Baqarah: 201 & HR. Abu Dawud no. 1892',
    },
  },
  {
    id: 'umrah-3-maqam-zamzam',
    order: 3,
    title: 'Sholat Sunnah Thawaf & Minum Air Zamzam',
    arabicTitle: 'صَلَاةُ رَكْعَتَيِ الطَّوَافِ وَشُرْبُ زَمْزَمَ',
    timingBadge: 'Tahap 3 · Maqam Ibrahim',
    location: 'Belakang Maqam Ibrahim & Dispenser Zamzam',
    statusType: 'Sunnah Muakkadah',
    summary:
      'Menutup kembali kedua bahu (bagi pria), melaksanakan sholat sunnah 2 rakaat searah belakang Maqam Ibrahim, lalu meminum air Zamzam sambil berdoa.',
    details: [
      'Menuju arah belakang Maqam Ibrahim sambil membaca ayat: "Wattakhiżū mim maqāmi Ibrāhīma muṣallā" (QS. Al-Baqarah: 125). Jika padat, boleh sholat di bagian mana saja di dalam Masjidil Haram.',
      'Rakaat pertama setelah Al-Fatihah disunnahkan membaca Surah Al-Kafirun, dan rakaat kedua membaca Surah Al-Ikhlas.',
      'Setelah salam, menuju tempat air Zamzam, meminumnya dengan menghadap kiblat, membaca Basmalah, bernafas di luar gelas tiga kali, serta berdoa memohon ilmu bermanfaat, rezeki luas, dan kesembuhan.',
    ],
    dua: {
      label: 'Doa Ketika Minum Air Zamzam',
      arabic:
        'اَللّٰهُمَّ إِنِّيْ أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا وَاسِعًا، وَشِفَآءً مِنْ كُلِّ دَآءٍ',
      latin:
        'Allāhumma innī as’aluka ‘ilman nāfi‘ā, wa rizqan wāsi‘ā, wa syifā’am min kulli dā’.',
      translation:
        'Ya Allah, sesungguhnya aku memohon kepada-Mu ilmu yang bermanfaat, rezeki yang luas, dan kesembuhan dari segala penyakit.',
      source: 'HR. Ibnu Majah & Ad-Daruquthni (dari Ibnu Abbas radhiyallahu anhuma)',
    },
  },
  {
    id: 'umrah-4-sai',
    order: 4,
    title: "Sa'i Antara Bukit Shafa & Marwah (7 Kali)",
    arabicTitle: 'اَلسَّعْيُ بَيْنَ الصَّفَا وَالْمَرْوَةِ',
    timingBadge: 'Tahap 4 · Mas’a',
    location: 'Jalur Bukit Shafa ke Bukit Marwah',
    statusType: 'Rukun',
    summary:
      'Berjalan sebanyak 7 kali perjalanan dimulai dari Bukit Shafa dan berakhir di Bukit Marwah dengan penuh penghayatan ketawakalan Siti Hajar.',
    details: [
      'Hitungan Sa’i: dari Shafa ke Marwah dihitung 1 kali, kembali dari Marwah ke Shafa dihitung ke-2, demikian seterusnya hingga perjalanan ke-7 berakhir di Bukit Marwah.',
      'Saat menaiki Bukit Shafa pertama kali, membaca QS. Al-Baqarah: 158, lalu menghadap arah Ka’bah seraya bertakbir, bertahlil, dan berdoa.',
      'Khusus jamaah pria disunnahkan berlari-lari kecil ringan saat melintasi area di antara dua penanda lampu hijau; jamaah wanita tetap berjalan biasa.',
      'Selama perjalanan bebas berdzikir, membaca Al-Qur’an, dan memanjatkan doa kebaikan dunia akhirat.',
    ],
    dua: {
      label: 'Bacaan Saat Memulai di Bukit Shafa',
      arabic:
        'إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَآئِرِ اللّٰهِ ۚ أَبْدَأُ بِمَا بَدَأَ اللّٰهُ بِهِ',
      latin:
        'Innash-shafā wal-marwata min sya‘ā’irillāh. Abda’u bimā bada’allāhu bih.',
      translation:
        'Sesungguhnya Shafa dan Marwah merupakan sebagian syiar (agama) Allah. Aku memulai dengan apa yang dimulai oleh Allah.',
      source: 'QS. Al-Baqarah: 158 & HR. Muslim no. 1218',
    },
  },
  {
    id: 'umrah-5-tahallul',
    order: 5,
    title: 'Tahallul (Mencukur / Memendekkan Rambut)',
    arabicTitle: 'اَلتَّحَلُّلُ (اَلْحَلْقُ أَوِ التَّقْصِيْرُ)',
    timingBadge: 'Tahap 5 · Selesai',
    location: 'Area Marwah / Tempat Cukur Luar Masjid',
    statusType: 'Rukun',
    summary:
      'Mencukur gundul (Halq) atau memendekkan rambut kepala (Taqshir) sebagai tanda selesainya seluruh rangkaian ibadah Umrah dan halalnya kembali larangan ihram.',
    details: [
      'Bagi pria, mencukur gundul (Halq) lebih utama karena didoakan ampunan tiga kali oleh Rasulullah ﷺ; namun jika sedang Haji Tamattu’ dan waktu Wukuf sudah dekat, cukup memendekkan rata (Taqshir) agar disisakan gundul saat selesai Haji.',
      'Bagi wanita, dilarang menggundul rambut; cukup memotong ujung seluruh bagian rambut yang dikumpulkan sepanjang kurang lebih satu ruas ujung jari (± 1–2 cm) di tempat tertutup.',
      'Minimal menurut Madzhab Syafi’i adalah memotong sekurang-kurangnya tiga helai rambut kepala, namun meratakan ke seluruh bagian kepala jauh lebih sempurna.',
      'Dengan selesainya Tahallul, ibadah Umrah telah sah dan jamaah boleh kembali mengenakan pakaian biasa.',
    ],
  },
];

export const HAJJ_STEPS: ManasikStep[] = [
  {
    id: 'haji-1-tarwiyah',
    order: 1,
    title: 'Ihram Haji & Mabit Tarwiyah di Mina',
    arabicTitle: 'يَوْمُ التَّرْوِيَةِ بِمِنًى',
    timingBadge: '8 Dzulhijjah',
    location: 'Penginapan Makkah → Mina',
    statusType: 'Rukun',
    summary:
      'Berihram niat Haji dari tempat tinggal di Makkah (bagi jamaah Tamattu’), lalu berangkat menuju Mina untuk mabit dan mempersiapkan fisik & ruhani menjelang Arafah.',
    details: [
      'Niat Ihram Haji merupakan Rukun Haji pertama; sedangkan keberangkatan ke Mina pada tanggal 8 Dzulhijjah (Hari Tarwiyah) hukumnya Sunnah Muakkadah.',
      'Mandi sunnah, mengenakan pakaian ihram, berniat Haji (`Labbaykallāhumma ḥajjan`), dan memperbanyak Talbiyah.',
      'Di Mina melaksanakan sholat Dzuhur, Ashar, Maghrib, Isya, dan Subuh (9 Dzulhijjah) tepat pada waktunya masing-masing dengan meng-qashar sholat 4 rakaat menjadi 2 rakaat (tanpa dijama’).',
    ],
    dua: {
      label: 'Lafadz Niat Ihram Haji',
      arabic: 'لَبَّيْكَ اللّٰهُمَّ حَجًّا',
      latin: 'Labbaykallāhumma ḥajjan.',
      translation: 'Aku penuhi panggilan-Mu ya Allah untuk menunaikan ibadah haji.',
      source: 'HR. Muslim no. 1218',
    },
  },
  {
    id: 'haji-2-wukuf',
    order: 2,
    title: 'Wukuf di Padang Arafah (Puncak Ibadah Haji)',
    arabicTitle: 'اَلْوُقُوْفُ بِعَرَفَةَ',
    timingBadge: '9 Dzulhijjah',
    location: 'Padang Arafah',
    statusType: 'Rukun',
    summary:
      'Hadir dan berdiam diri di kawasan Padang Arafah mulai tergelincir matahari (waktu Dzuhur) tanggal 9 Dzulhijjah hingga terbenam matahari. Rasulullah ﷺ bersabda: "Al-Hajju ‘Arafah" (Inti Haji adalah Wukuf di Arafah).',
    details: [
      'Mendengarkan khutbah Wukuf, kemudian melaksanakan sholat Dzuhur dan Ashar secara Jama’ Taqdim dan Qashar (masing-masing 2 rakaat dengan 1 adzan dan 2 iqamah).',
      'Menghabiskan waktu siang hingga Maghrib dengan penuh kekhusyukan: bertaubat, berdzikir, membaca Al-Qur’an, dan bermunajat menghadap kiblat.',
      'Pastikan berada di dalam batas resmi wilayah Arafah (perhatikan rambu batas Arafah) dan tetap berada di Arafah hingga matahari benar-benar terbenam.',
    ],
    tips: 'Jangan habiskan waktu emas Arafah untuk berbincang atau berswafoto; siapkan daftar doa terbaik untuk diri, orang tua, keluarga, dan umat Islam.',
    dua: {
      label: 'Sebaik-Baik Dzikir & Doa Hari Arafah',
      arabic:
        'لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيْكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلٰى كُلِّ شَيْءٍ قَدِيْرٌ',
      latin:
        'Lā ilāha illallāhu waḥdahū lā syarīka lah, lahul-mulku wa lahul-ḥamdu wa huwa ‘alā kulli syay’in qadīr.',
      translation:
        'Tiada Tuhan yang berhak disembah selain Allah semata, tiada sekutu bagi-Nya. Milik-Nya segala kerajaan dan segala pujian, dan Dia Maha Kuasa atas segala sesuatu.',
      source: 'HR. Tirmidzi no. 3585',
    },
  },
  {
    id: 'haji-3-muzdalifah',
    order: 3,
    title: 'Mabit (Bermalam) di Muzdalifah',
    arabicTitle: 'اَلْمَبِيْتُ بِمُزْدَلِفَةَ',
    timingBadge: 'Malam 10 Dzulhijjah',
    location: 'Muzdalifah',
    statusType: 'Wajib',
    summary:
      'Bertolak dari Arafah setelah Maghrib menuju Muzdalifah untuk melaksanakan Jama’ Ta’khir Maghrib-Isya, bermalam (mabit), dan mengumpulkan batu kerikil lontar jumrah.',
    details: [
      'Setibanya di Muzdalifah, melaksanakan sholat Maghrib (3 rakaat) dan Isya (di-qashar 2 rakaat) secara Jama’ Ta’khir.',
      'Berdiam / beristirahat di Muzdalifah sekurang-kurangnya hingga melewati pertengahan malam (bagi lansia, wanita lemah, & pendamping diperbolehkan murur/melintas atau berangkat lebih awal setelah lewat tengah malam menuju Mina).',
      'Mengambil kerikil sebesar biji kacang tanah/kacang bogor sebanyak 7 butir untuk Jumrah Aqabah esok pagi (atau sekalian 49 butir untuk Nafar Awal / 70 butir untuk Nafar Tsani).',
    ],
  },
  {
    id: 'haji-4-nahar',
    order: 4,
    title: 'Hari Nahar: Jumrah Aqabah, Hadyu & Tahallul Awal',
    arabicTitle: 'يَوْمُ النَّحْرِ وَجَمْرَةُ الْعَقَبَةِ وَالتَّحَلُّلُ',
    timingBadge: '10 Dzulhijjah',
    location: 'Jamarat Mina & Masjidil Haram',
    statusType: 'Wajib',
    summary:
      'Pada Hari Raya Idul Adha (10 Dzulhijjah), jamaah menghentikan Talbiyah saat mulai melontar Jumrah Aqabah, menyembelih Hadyu/Dam, dan mencukur rambut (Tahallul Awal).',
    details: [
      'Melontar Jumrah Aqabah saja dengan 7 butir kerikil satu per satu sambil bertakbir ("Bismillāhi wallāhu akbar") dan memastikan kerikil masuk ke dalam bak/sumur marma.',
      'Menyembelih hewan Hadyu/Dam bagi jamaah Haji Tamattu’ dan Qiran.',
      'Melakukan Tahallul Awal (mencukur gundul bagi pria atau memotong ujung rambut bagi wanita). Setelah Tahallul Awal, seluruh larangan ihram telah halal kecuali hubungan suami-istri.',
    ],
    dua: {
      label: 'Bacaan Setiap Melontar Kerikil Jumrah',
      arabic: 'بِسْمِ اللّٰهِ وَاللّٰهُ أَكْبَرُ، رَغْمًا لِلشَّيْطَانِ وَرِضًا لِلرَّحْمٰنِ',
      latin: 'Bismillāhi wallāhu akbar, raghmal lisy-syayṭāni wa riḍal lir-raḥmān.',
      translation:
        'Dengan nama Allah dan Allah Maha Besar, sebagai kehinaan bagi setan dan demi meraih ridha Allah Yang Maha Pengasih.',
      source: 'Atsar Ibnu Mas’ud & Panduan Manasik Kemenag RI',
    },
  },
  {
    id: 'haji-5-ifadhah',
    order: 5,
    title: "Thawaf Ifadhah & Sa'i Haji (Tahallul Tsani)",
    arabicTitle: 'طَوَافُ الْإِفَاضَةِ وَسَعْيُ الْحَجِّ',
    timingBadge: '10 Dzulhijjah / Hari Tasyriq',
    location: 'Masjidil Haram, Makkah',
    statusType: 'Rukun',
    summary:
      "Menuju Masjidil Haram untuk melaksanakan Thawaf Ifadhah 7 putaran dan Sa'i Haji 7 perjalanan (bagi jamaah Tamattu' atau yang belum Sa'i). Setelah ini tercapailah Tahallul Tsani (sempurna).",
    details: [
      'Thawaf Ifadhah adalah Rukun Haji yang tidak sah haji tanpanya dan tidak dapat diganti dengan Dam.',
      'Waktu utama pelaksanaannya adalah pada 10 Dzulhijjah, namun boleh dilakukan pada hari-hari Tasyriq atau setelah kembali dari Mina menyesuaikan kebugaran & jadwal kloter.',
      'Apabila telah menyelesaikan Lontar Jumrah Aqabah, Tahallul (cukur), serta Thawaf Ifadhah & Sa’i, maka tercapai Tahallul Tsani — seluruh larangan ihram termasuk hubungan suami-istri kembali halal.',
    ],
  },
  {
    id: 'haji-6-tasyriq',
    order: 6,
    title: 'Mabit di Mina & Melontar 3 Jumrah Hari Tasyriq',
    arabicTitle: 'أَيَّامُ التَّشْرِيْقِ وَرَمْيُ الْجِمَارِ',
    timingBadge: '11, 12 & 13 Dzulhijjah',
    location: 'Tenda Mina & Jamarat',
    statusType: 'Wajib',
    summary:
      'Bermalam di Mina pada malam-malam Tasyriq (sebagian besar waktu malam) dan melontar ketiga Jumrah berurutan setiap hari setelah tergelincir matahari (Dzuhur).',
    details: [
      'Urutan wajib lontar jumrah setiap hari Tasyriq: (1) Jumrah Ula/Sughra (7 kerikil), berdoa menghadap kiblat → (2) Jumrah Wustha (7 kerikil), berdoa menghadap kiblat → (3) Jumrah Aqabah (7 kerikil), langsung berlalu tanpa berhenti berdoa.',
      'Nafar Awal: Meninggalkan Mina pada tanggal 12 Dzulhijjah setelah melontar 3 jumrah, wajib sudah keluar batas Mina sebelum matahari terbenam (total 49 kerikil sejak 10 Dzulhijjah).',
      'Nafar Tsani: Tetap bermalam hingga melontar 3 jumrah pada tanggal 13 Dzulhijjah (lebih afdhal, total 70 kerikil sejak 10 Dzulhijjah).',
    ],
  },
  {
    id: 'haji-7-wada',
    order: 7,
    title: "Thawaf Wada' (Thawaf Perpisahan)",
    arabicTitle: 'طَوَافُ الْوَدَاعِ',
    timingBadge: 'Menjelang Kepulangan',
    location: 'Masjidil Haram, Makkah',
    statusType: 'Wajib',
    summary:
      "Thawaf 7 putaran tanpa pakaian ihram dan tanpa Sa'i sebagai penghormatan terakhir kepada Baitullah tepat sebelum jamaah meninggalkan kota suci Makkah.",
    details: [
      'Merupakan amalan penutup terakhir di kota Makkah sebelum bertolak menuju Bandara Jeddah atau Madinah.',
      'Wanita yang sedang haid atau nifas dibebaskan (gugur kewajiban) dari Thawaf Wada’ tanpa dikenakan Dam, cukup berdoa di depan gerbang luar Masjidil Haram.',
    ],
  },
];

export const SYARAT_WAJIB_HAJI: string[] = [
  'Beragama Islam',
  'Baligh (dewasa)',
  'Berakal sehat (mukallaf)',
  'Merdeka',
  "Istitha'ah (Mampu fisik, biaya perjalanan & nafkah keluarga yang ditinggal, keamanan perjalanan, serta mendapatkan kuota resmi)",
];

export const RUKUN_HAJI: PillarComparisonItem[] = [
  {
    number: 1,
    title: 'Ihram (Niat Haji)',
    arabic: 'اَلْإِحْرَامُ',
    explanation: 'Meniatkan masuk ke dalam ibadah haji di dalam hati.',
  },
  {
    number: 2,
    title: 'Wukuf di Padang Arafah',
    arabic: 'اَلْوُقُوْفُ بِعَرَفَةَ',
    explanation: 'Hadir di Arafah pada waktu antara Dzuhur 9 Dzulhijjah hingga terbit fajar 10 Dzulhijjah.',
  },
  {
    number: 3,
    title: 'Thawaf Ifadhah',
    arabic: 'طَوَافُ الْإِفَاضَةِ',
    explanation: "Mengelilingi Ka'bah 7 putaran setelah Wukuf di Arafah.",
  },
  {
    number: 4,
    title: "Sa'i Haji",
    arabic: 'اَلسَّعْيُ',
    explanation: 'Berjalan 7 kali antara Bukit Shafa dan Marwah setelah Thawaf.',
  },
  {
    number: 5,
    title: 'Tahallul (Mencukur Rambut)',
    arabic: 'اَلْحَلْقُ أَوِ التَّقْصِيْرُ',
    explanation: 'Mencukur gundul atau memotong sedikitnya 3 helai rambut kepala.',
  },
  {
    number: 6,
    title: 'Tertib pada Mayoritas Rukun',
    arabic: 'اَلتَّرْتِيْبُ',
    explanation: 'Mendahulukan Ihram, lalu Wukuf sebelum Thawaf Ifadhah.',
  },
];

export const RUKUN_UMRAH: PillarComparisonItem[] = [
  {
    number: 1,
    title: 'Ihram (Niat Umrah)',
    arabic: 'اَلْإِحْرَامُ',
    explanation: 'Meniatkan memulai ibadah umrah.',
  },
  {
    number: 2,
    title: 'Thawaf Umrah',
    arabic: 'اَلطَّوَافُ',
    explanation: "Mengelilingi Ka'bah 7 kali putaran dalam keadaan suci.",
  },
  {
    number: 3,
    title: "Sa'i Umrah",
    arabic: 'اَلسَّعْيُ',
    explanation: 'Berjalan 7 kali perjalanan dari Bukit Shafa berakhir di Marwah.',
  },
  {
    number: 4,
    title: 'Tahallul',
    arabic: 'اَلْحَلْقُ أَوِ التَّقْصِيْرُ',
    explanation: 'Mencukur atau memendekkan rambut kepala.',
  },
  {
    number: 5,
    title: 'Tertib Berurutan',
    arabic: 'اَلتَّرْتِيْبُ',
    explanation: 'Melaksanakan kelima rukun umrah secara berurutan dari awal hingga akhir.',
  },
];

export const WAJIB_HAJI: string[] = [
  'Berihram (memulai niat) dari Miqat yang telah ditentukan',
  'Mabit (bermalam) di Muzdalifah pada malam 10 Dzulhijjah',
  'Melontar Jumrah Aqabah pada Hari Nahar (10 Dzulhijjah)',
  'Mabit (bermalam) di Mina pada malam-malam Hari Tasyriq (11, 12, 13 Dzulhijjah)',
  'Melontar 3 Jumrah (Ula, Wustha, Aqabah) pada Hari Tasyriq',
  "Melaksanakan Thawaf Wada' sebelum meninggalkan kota Makkah",
  'Menjauhi seluruh larangan selama dalam keadaan Ihram',
];

export const WAJIB_UMRAH: string[] = [
  'Berihram (memulai niat umrah) dari Miqat Makani yang sah',
  'Menjauhi segala larangan selama dalam keadaan Ihram hingga Tahallul',
];

export const MIQAT_LOCATIONS: MiqatLocationItem[] = [
  {
    name: 'Dzulhulaifah (Bir Ali / Abyar Ali)',
    modernName: 'Masjid Miqat Bir Ali, Madinah',
    distanceFromMakkah: '± 450 km Utara Makkah',
    designatedFor: 'Penduduk Madinah & Jamaah Indonesia Gelombang I yang berangkat dari Madinah menuju Makkah.',
  },
  {
    name: 'Yalamlam (As-Sa’diyah) / Bandara King Abdulaziz',
    modernName: 'Garis Udara Yalamlam & Bandara Jeddah (Fatwa MUI)',
    distanceFromMakkah: '± 92–120 km Selatan/Barat Makkah',
    designatedFor: 'Penduduk Yaman & Jamaah Indonesia Gelombang II dari tanah air menuju Jeddah/Makkah.',
  },
  {
    name: 'Al-Juhfah (Rabigh)',
    modernName: 'Kota Rabigh',
    distanceFromMakkah: '± 183 km Barat Laut Makkah',
    designatedFor: 'Jamaah dari arah Syam, Mesir, Maroko, dan Afrika Utara.',
  },
  {
    name: 'Qarnul Manazil (As-Sail Al-Kabir)',
    modernName: 'As-Sail Al-Kabir, dekat Thaif',
    distanceFromMakkah: '± 75 km Timur Makkah',
    designatedFor: 'Penduduk Najd, Riyadh, Thaif, dan negara-negara Teluk bagian timur.',
  },
  {
    name: 'Dzat Irqin',
    modernName: 'Adh-Dharibah',
    distanceFromMakkah: '± 94 km Timur Laut Makkah',
    designatedFor: 'Jamaah yang datang dari arah Irak dan wilayah timur laut.',
  },
  {
    name: "Tan'im (Masjid Aisyah) & Ji'ranah",
    modernName: 'Tanah Halal terdekat luar batas Tanah Haram',
    distanceFromMakkah: '± 7,5 km & 22 km dari Masjidil Haram',
    designatedFor: 'Miqat Umrah bagi orang yang sudah berada di dalam kota Makkah.',
  },
];

export const IHRAM_PROHIBITIONS: IhramProhibitionGroup[] = [
  {
    id: 'umum',
    target: 'Berlaku Bagi Pria & Wanita',
    badge: 'Umum',
    items: [
      'Memakai wangi-wangian (parfum, sabun/tisu berparfum kuat) pada badan atau pakaian setelah berniat ihram.',
      'Memotong kuku tangan/kaki serta mencukur atau mencabut rambut/bulu badan.',
      'Melakukan akad nikah, menikahkan, atau meminang (khitbah).',
      'Bercumbu dengan syahwat atau melakukan hubungan suami-istri (merusak haji/umrah bila sebelum Tahallul Awal).',
      'Berburu atau membunuh binatang buruan darat yang halal dimakan, serta memotong pepohonan liar di Tanah Haram.',
      'Berkata kotor (rafats), berbuat maksiat (fusuq), dan bertengkar/berdebat kusir (jidal).',
    ],
  },
  {
    id: 'pria',
    target: 'Khusus Jamaah Pria',
    badge: 'Laki-Laki',
    items: [
      'Memakai pakaian berjahit yang membentuk lekuk tubuh (baju, kaus, celana dalam, celana panjang, kaus kaki). Sabuk/ikat pinggang diperbolehkan.',
      'Menutup kepala dengan sesuatu yang menempel langsung (peci, topi, sorban, tudung jaket). Payung tidak menempel di kepala diperbolehkan.',
      'Memakai sepatu yang menutup mata kaki (hendaknya memakai sandal yang memperlihatkan punggung & mata kaki).',
    ],
  },
  {
    id: 'wanita',
    target: 'Khusus Jamaah Wanita',
    badge: 'Perempuan',
    items: [
      'Memakai cadar/niqab atau masker yang diikat khusus menutup wajah (jika di hadapan non-mahram boleh menjulurkan kain dari atas kepala tanpa diikat ke wajah).',
      'Memakai sarung tangan yang membungkus telapak dan jari-jemari tangan.',
    ],
  },
];

export const MANASIK_DUA_COLLECTION: ManasikPrayerSnippet[] = [
  {
    label: '1. Bacaan Talbiyah Lengkap',
    arabic:
      'لَبَّيْكَ اللّٰهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيْكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيْكَ لَكَ',
    latin:
      'Labbaykallāhumma labbayk, labbayka lā syarīka laka labbayk. Innal-ḥamda wan-ni‘mata laka wal-mulk, lā syarīka lak.',
    translation:
      'Aku penuhi panggilan-Mu ya Allah, aku penuhi panggilan-Mu. Tiada sekutu bagi-Mu. Sesungguhnya segala puji, nikmat, dan kerajaan adalah milik-Mu, tiada sekutu bagi-Mu.',
    source: 'HR. Bukhari no. 1549 & Muslim no. 1184',
  },
  {
    label: '2. Doa Masuk Masjidil Haram',
    arabic:
      'بِسْمِ اللّٰهِ وَالصَّلَاةُ وَالسَّلَامُ عَلٰى رَسُوْلِ اللّٰهِ، اَللّٰهُمَّ افْتَحْ لِيْ أَبْوَابَ رَحْمَتِكَ',
    latin:
      'Bismillāhi wash-shalātu was-salāmu ‘alā Rasūlillāh, Allāhummaftaḥ lī abwāba raḥmatik.',
    translation:
      'Dengan nama Allah, shalawat serta salam tercurah kepada Rasulullah. Ya Allah, bukakanlah untukku pintu-pintu rahmat-Mu.',
    source: 'HR. Muslim no. 713 & Abu Dawud no. 465',
  },
  {
    label: "3. Doa Ketika Melihat Ka'bah",
    arabic:
      'اَللّٰهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، فَحَيِّنَا رَبَّنَا بِالسَّلَامِ',
    latin:
      'Allāhumma antas-salāmu wa minkas-salām, faḥayyinā rabbanā bis-salām.',
    translation:
      'Ya Allah, Engkaulah sumber keselamatan dan dari-Mu datangnya keselamatan, maka hidupkanlah kami wahai Tuhan kami dengan penuh keselamatan.',
    source: 'Atsar Umar bin Al-Khattab (Mushannaf Ibnu Abi Syaibah & Al-Baihaqi)',
  },
  {
    label: '4. Doa Antara Rukun Yamani & Hajar Aswad',
    arabic:
      'رَبَّنَآ اٰتِنَا فِى الدُّنْيَا حَسَنَةً وَّفِى الْاٰخِرَةِ حَسَنَةً وَّقِنَا عَذَابَ النَّارِ',
    latin:
      'Rabbanā ātinā fid-dunyā ḥasanataw wa fil-ākhirati ḥasanataw wa qinā ‘ażāban-nār.',
    translation:
      'Ya Tuhan kami, berilah kami kebaikan di dunia dan kebaikan di akhirat, serta lindungilah kami dari azab neraka.',
    source: 'QS. Al-Baqarah: 201 & HR. Abu Dawud no. 1892',
  },
  {
    label: '5. Dzikir Utama Bukit Shafa-Marwah & Wukuf Arafah',
    arabic:
      'لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيْكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلٰى كُلِّ شَيْءٍ قَدِيْرٌ',
    latin:
      'Lā ilāha illallāhu waḥdahū lā syarīka lah, lahul-mulku wa lahul-ḥamdu wa huwa ‘alā kulli syay’in qadīr.',
    translation:
      'Tiada Tuhan yang berhak disembah selain Allah semata, tiada sekutu bagi-Nya. Milik-Nya segala kerajaan dan segala pujian, dan Dia Maha Kuasa atas segala sesuatu.',
    source: 'HR. Muslim no. 1218 & Tirmidzi no. 3585',
  },
  {
    label: '6. Doa Minum Air Zamzam',
    arabic:
      'اَللّٰهُمَّ إِنِّيْ أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا وَاسِعًا، وَشِفَآءً مِنْ كُلِّ دَآءٍ',
    latin:
      'Allāhumma innī as’aluka ‘ilman nāfi‘ā, wa rizqan wāsi‘ā, wa syifā’am min kulli dā’.',
    translation:
      'Ya Allah, sesungguhnya aku memohon kepada-Mu ilmu yang bermanfaat, rezeki yang luas, dan kesembuhan dari segala penyakit.',
    source: 'HR. Ibnu Majah & Ad-Daruquthni',
  },
];
