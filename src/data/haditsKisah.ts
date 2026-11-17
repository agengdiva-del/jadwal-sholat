/**
 * Daily Hadits & Kisah Teladan Sahabat (Motivasi Amaliah)
 * Curated authentic traditions and inspiring stories for daily motivation
 */

export interface HaditsKisahItem {
  id: string;
  title: string;
  arabic?: string;
  matanIndo: string;
  source: string;
  hikmah: string;
  category: 'sholat' | 'sedekah' | 'akhlak' | 'quran' | 'istiqomah' | 'dzikir';
}

export const DAILY_HADITS_COLLECTION: HaditsKisahItem[] = [
  {
    id: 'hadits-1',
    title: 'Keutamaan Sholat di Awal Waktu',
    arabic: 'سُئِلَ النَّبِيُّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ: أَيُّ الْعَمَلِ أَحَبُّ إِلَى اللَّهِ؟ قَالَ: الصَّلَاةُ عَلَى وَقْتِهَا',
    matanIndo: 'Nabi SAW ditanya: "Amalan apakah yang paling dicintai oleh Allah?" Beliau menjawab: "Sholat tepat pada waktunya."',
    source: 'HR. Bukhari no. 527 & Muslim no. 85',
    hikmah: 'Menjaga waktu sholat adalah cerminan loyalitas dan cinta tertinggi seorang hamba kepada Sang Pencipta di tengah kesibukan dunia.',
    category: 'sholat',
  },
  {
    id: 'hadits-2',
    title: 'Amalan yang Paling Dicintai adalah yang Istiqomah',
    arabic: 'أَحَبُّ الأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ',
    matanIndo: 'Rasulullah SAW bersabda: "Amalan yang paling dicintai oleh Allah adalah amalan yang dilakukan secara kontinu (istiqomah) walaupun sedikit."',
    source: 'HR. Bukhari no. 6464 & Muslim no. 783',
    hikmah: 'Kebaikan kecil yang dirutinkan setiap hari jauh lebih bernilai di sisi Allah daripada amalan besar yang hanya dilakukan sesekali lalu terhenti.',
    category: 'istiqomah',
  },
  {
    id: 'hadits-3',
    title: 'Dua Rakaat Sebelum Subuh Lebih Baik dari Dunia',
    arabic: 'رَكْعَتَا الْفَجْرِ خَيْرٌ مِنَ الدُّنْيَا وَمَا فِيهَا',
    matanIndo: 'Rasulullah SAW bersabda: "Dua rakaat sholat sunnah fajar (sebelum Subuh) lebih baik daripada dunia beserta seluruh isinya."',
    source: 'HR. Muslim no. 725',
    hikmah: 'Jika dua rakaat sunnahnya saja melampaui kekayaan seisi bumi, betapa agung kemuliaan sholat fardhu Subuh yang ditegakkan berjamaah.',
    category: 'sholat',
  },
  {
    id: 'hadits-4',
    title: 'Sedekah Tidak Mengurangi Harta',
    arabic: 'مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ، وَمَا زَادَ اللَّهُ عَبْدًا بِعَفْوٍ إِلَّا عِزًّا',
    matanIndo: 'Rasulullah SAW bersabda: "Sedekah tidak akan mengurangi harta, dan tidaklah Allah menambah bagi seorang hamba yang pemaaf melainkan kemuliaan."',
    source: 'HR. Muslim no. 2588',
    hikmah: 'Secara hitungan matematika harta berkurang, namun secara hakikat Allah melipatgandakan keberkahan, kesehatan, dan penjagaan tak terlihat.',
    category: 'sedekah',
  },
  {
    id: 'hadits-5',
    title: 'Kisah Sahabat yang Selalu Dirindukan Surga',
    matanIndo: 'Rasulullah SAW memberitahu para sahabat bahwa seorang lelaki Anshar adalah calon penghuni surga. Sahabat Abdullah bin Amr menginap di rumahnya selama 3 hari dan melihat ibadahnya biasa saja, namun lelaki itu berkata: "Setiap kali aku hendak tidur di malam hari, tidak ada secuil pun rasa iri, dengki, atau dendam di hatiku kepada sesama muslim."',
    source: 'Musnad Ahmad no. 12697 (Sanad Shahih)',
    hikmah: 'Hati yang bersih, memaafkan kesalahan orang lain sebelum tidur, dan terbebas dari iri dengki adalah amalan ringan yang mengantarkan ke surga.',
    category: 'akhlak',
  },
  {
    id: 'hadits-6',
    title: 'Keajaiban Membaca Satu Huruf Al-Qur’an',
    arabic: 'مَنْ قَرَأَ حَرْفًا مِنْ كِتَابِ اللَّهِ فَلَهُ بِهِ حَسَنَةٌ، وَالحَسَنَةُ بِعَشْرِ أَمْثَالِهَا',
    matanIndo: 'Barangsiapa membaca satu huruf dari Kitabullah (Al-Qur\'an), maka baginya satu kebaikan, dan satu kebaikan dilipatgandakan menjadi sepuluh kali lipat.',
    source: 'HR. At-Tirmidzi no. 2910 (Hasan Shahih)',
    hikmah: 'Jangan biarkan hari kita berlalu tanpa melantunkan kalam Ilahi, walau hanya satu lembar atau beberapa ayat penyejuk kalbu.',
    category: 'quran',
  },
  {
    id: 'hadits-7',
    title: 'Dahsyatnya Doa di Waktu Sepertiga Malam Terakhir',
    arabic: 'يَنْزِلُ رَبُّنَا تَبَارَكَ وَتَعَالَى كُلَّ لَيْلَةٍ إِلَى السَّمَاءِ الدُّنْيَا حِينَ يَبْقَى ثُلُثُ اللَّيْلِ الآخِرُ',
    matanIndo: 'Allah Tabaraka wa Ta\'ala turun ke langit dunia setiap malam pada sepertiga malam terakhir, seraya berfirman: "Siapa yang berdoa kepada-Ku niscaya Aku kabulkan, siapa yang meminta kepada-Ku niscaya Aku beri, dan siapa yang memohon ampun kepada-Ku niscaya Aku ampuni."',
    source: 'HR. Bukhari no. 1145 & Muslim no. 758',
    hikmah: 'Bangunlah di waktu sepertiga malam saat dunia terlelap. Curahkan isi hatimu kepada Dzat Yang Maha Mendengar segala bisikan.',
    category: 'sholat',
  },
  {
    id: 'hadits-8',
    title: 'Sholat Dhuha: Hak 360 Persendian Tubuh',
    arabic: 'يُصْبِحُ عَلَى كُلِّ سُلاَمَى مِنْ أَحَدِكُمْ صَدَقَةٌ... وَيُجْزِئُ مِنْ ذَلِكَ رَكْعَتَانِ يَرْكَعُهُمَا مِنَ الضُّحَى',
    matanIndo: 'Setiap pagi setiap persendian dari kalian wajib disedekahi... Dan semua itu cukup digantikan dengan mendirikan dua rakaat sholat Dhuha.',
    source: 'HR. Muslim no. 720',
    hikmah: 'Dua rakaat Dhuha yang kita tunaikan di sela rutinitas pagi adalah wujud syukur atas nikmat fisik yang sehat dan pembuka pintu rizki berkah.',
    category: 'sholat',
  },
  {
    id: 'hadits-9',
    title: 'Kisah Pohon Kurma yang Menangis Rindu',
    matanIndo: 'Batang pohon kurma yang biasa menjadi sandaran Nabi SAW saat khutbah merintih dan menangis seperti anak kecil ketika sebuah mimbar baru dibuat. Rasulullah SAW turun, memeluk pohon itu hingga ia tenang, lalu bersabda: "Ia menangis karena mendengar dzikir yang biasa dibacakan di dekatnya."',
    source: 'HR. Bukhari no. 3585',
    hikmah: 'Bahkan sebatang kayu kering pun memiliki kerinduan mendalam kepada Rasulullah SAW dan majelis dzikir. Bagaimana dengan hati kita?',
    category: 'akhlak',
  },
  {
    id: 'hadits-10',
    title: 'Kekuatan Istighfar Pembuka Segala Pintu Masalah',
    arabic: 'مَنْ لَزِمَ الِاسْتِغْفَارَ جَعَلَ اللَّهُ لَهُ مِنْ كُلِّ ضِيقٍ مَخْرَجًا، وَمِنْ كُلِّ هَمٍّ فَرَجًا',
    matanIndo: 'Barangsiapa melazimkan istighfar, Allah akan jadikan jalan keluar dari setiap kesempitan, jalan lapang dari setiap kesedihan, dan memberi rizki dari arah tak disangka-sangka.',
    source: 'HR. Abu Dawud no. 1518 & Ibnu Majah',
    hikmah: 'Basahilah lisan kita dengan ucapan Astaghfirullah. Istighfar adalah magnet pembuka berkah dan peredam kesulitan hidup.',
    category: 'dzikir',
  },
  {
    id: 'hadits-11',
    title: 'Menyebarkan Salam dan Memberi Makan',
    arabic: 'أَفْشُوا السَّلَامَ، وَأَطْعِمُوا الطَّعَامَ، وَصِلُوا الْأَرْحَامَ، وَصَلُّوا بِاللَّيْلِ وَالنَّاسُ نِيَامٌ، تَدْخُلُوا الْجَنَّةَ بِسَلَامٍ',
    matanIndo: 'Sebarkanlah salam, berikanlah makanan, sambunglah tali silaturahim, dan sholatlah di malam hari ketika manusia sedang tertidur, niscaya kalian masuk surga dengan selamat sejahtera.',
    source: 'HR. At-Tirmidzi no. 2485 & Ibnu Majah (Shahih)',
    hikmah: 'Empat amalan pembuka gerbang surga yang memadukan kebaikan sosial kepada sesama dan keintiman ibadah kepada Allah.',
    category: 'akhlak',
  },
  {
    id: 'hadits-12',
    title: 'Keutamaan Sholat Berjamaah 27 Derajat',
    arabic: 'صَلاَةُ الْجَمَاعَةِ تَفْضُلُ صَلاَةَ الْفَذِّ بِسَبْعٍ وَعِشْرِينَ دَرَجَةً',
    matanIndo: 'Sholat berjamaah melampaui keutamaan sholat sendirian sebanyak dua puluh tujuh derajat.',
    source: 'HR. Bukhari no. 645 & Muslim no. 650',
    hikmah: 'Langkah kaki menuju masjid bukan hanya melipatgandakan pahala sholat, tetapi juga menggugurkan dosa dan mempererat persaudaraan umat.',
    category: 'sholat',
  },
  {
    id: 'hadits-13',
    title: 'Dua Kalimat Ringan di Lisan Berat di Timbangan',
    arabic: 'كَلِمَتَانِ خَفِيفَتَانِ عَلَى اللِّسَانِ، ثَقِيلَتَانِ فِي المِيزَانِ، حَبِيبَتَانِ إِلَى الرَّحْمَنِ: سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ العَظِيمِ',
    matanIndo: 'Dua kalimat yang ringan di lisan, berat di timbangan (mizan), dan sangat dicintai oleh Ar-Rahman: Subhanallahi wa bihamdihi, Subhanallahil \'Azhim.',
    source: 'HR. Bukhari no. 6406 & Muslim no. 2694',
    hikmah: 'Dzikir yang sangat mudah diucapkan kapan pun di sela kesibukan kita, namun timbangannya memberatkan amal kebajikan di akhirat.',
    category: 'dzikir',
  },
  {
    id: 'hadits-14',
    title: 'Sebaik-Baik Manusia adalah yang Paling Bermanfaat',
    arabic: 'خَيْرُ النَّاسِ أَنْفَعُهُمْ لِلنَّاسِ',
    matanIndo: 'Sebaik-baik manusia adalah yang paling banyak memberikan manfaat bagi sesama manusia.',
    source: 'HR. At-Thabrani dalam Al-Ausath (Shahih)',
    hikmah: 'Kadar keimanan seseorang terpancar dari sejauh mana kehadiran dirinya menjadi solusi, meringankan beban, dan membawa kebahagiaan bagi sekitarnya.',
    category: 'akhlak',
  },
  {
    id: 'hadits-15',
    title: 'Menjaga Lisan dan Tangan',
    arabic: 'المُسْلِمُ مَنْ سَلِمَ المُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ',
    matanIndo: 'Seorang muslim sejati adalah orang yang kaum muslimin lainnya merasa aman dan selamat dari keburukan lisan serta tangannya.',
    source: 'HR. Bukhari no. 10 & Muslim no. 40',
    hikmah: 'Ibadah ritual tidak akan sempurna jika tidak diimbangi dengan menjaga ucapan dari ghibah, fitnah, dan perbuatan yang menyakiti sesama.',
    category: 'akhlak',
  },
  {
    id: 'hadits-16',
    title: 'Menuntut Ilmu Adalah Jalan Menuju Surga',
    arabic: 'مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ',
    matanIndo: 'Barangsiapa menempuh suatu jalan dalam rangka menuntut ilmu (syar\'i), maka Allah akan memudahkan baginya jalan menuju surga.',
    source: 'HR. Muslim no. 2699',
    hikmah: 'Setiap detik yang kita luangkan untuk membaca, mengaji, dan memahami agama adalah langkah nyata yang mempermudah langkah menuju jannah.',
    category: 'istiqomah',
  },
  {
    id: 'hadits-17',
    title: 'Sabar Menghadapi Ujian Menggugurkan Dosa',
    arabic: 'مَا يُصِيبُ المُسْلِمَ مِنْ نَصَبٍ وَلاَ وَصَبٍ وَلاَ هَمٍّ وَلاَ حُزْنٍ وَلاَ أَذًى وَلاَ غَمٍّ، حَتَّى الشَّوْكَةِ يُشَاكُهَا، إِلَّا كَفَّرَ اللَّهُ بِهَا مِنْ خَطَايَاهُ',
    matanIndo: 'Tidaklah menimpa seorang muslim berupa keletihan, penyakit, kegelisahan, kesedihan, gangguan, atau duka cita, bahkan duri yang menusuknya, melainkan Allah jadikan sebagai penggugur dosa-dosanya.',
    source: 'HR. Bukhari no. 5641 & Muslim no. 2573',
    hikmah: 'Bahkan rasa lelah sepulang bekerja mencari nafkah halal dengan niat ibadah dihitung Allah sebagai penghapus dosa-dosa kita.',
    category: 'istiqomah',
  },
  {
    id: 'hadits-18',
    title: 'Keutamaan Membaca Al-Qur’an di Hari Kiamat',
    arabic: 'اقْرَؤُوا القُرْآنَ فَإِنَّهُ يَأْتِي يَوْمَ القِيَامَةِ شَفِيعًا لِأَصْحَابِهِ',
    matanIndo: 'Bacalah Al-Qur\'an, karena sesungguhnya ia akan datang pada hari kiamat kelak sebagai pemberi syafa\'at bagi para sahabat karibnya (yang rajin membacanya).',
    source: 'HR. Muslim no. 804',
    hikmah: 'Al-Qur\'an akan menjadi pembela setia di saat manusia kebingungan mencari pertolongan di padang mahsyar.',
    category: 'quran',
  },
  {
    id: 'hadits-19',
    title: 'Doa Ketika Ditimpa Kesulitan',
    arabic: 'اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا',
    matanIndo: 'Ya Allah, tidak ada kemudahan kecuali apa yang Engkau jadikan mudah, dan Engkau menjadikan kesulitan jika Engkau kehendaki menjadi mudah.',
    source: 'HR. Ibnu Hibban no. 974 (Shahih)',
    hikmah: 'Gantungkan seluruh urusan yang terasa berat kepada Allah, sebab tak ada gunung kesulitan yang tak dapat diratakan oleh kekuasaan-Nya.',
    category: 'dzikir',
  },
  {
    id: 'hadits-20',
    title: 'Senyum Adalah Sedekah',
    arabic: 'تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ لَكَ صَدَقَةٌ',
    matanIndo: 'Senyum manismu di hadapan wajah saudaramu terhitung sebagai sedekah bagimu.',
    source: 'HR. At-Tirmidzi no. 1956 (Shahih)',
    hikmah: 'Islam mengajarkan keindahan bermuamalah. Wajah yang ramah dan menyejukkan hati orang lain bernilai ibadah di sisi Allah Ta\'ala.',
    category: 'akhlak',
  },
  {
    "id": "hadits-21",
    "title": "Sholat adalah Tiang Agama dan Cahaya",
    "arabic": "الصَّلَاةُ نُورٌ",
    "matanIndo": "Rasulullah SAW bersabda: \"Kesucian adalah setengah dari iman, Alhamdulillah memenuhi timbangan, dan sholat adalah cahaya.\"",
    "source": "HR. Muslim no. 223",
    "hikmah": "Sholat menerangi hati dari kegelapan maksiat dan menuntun langkah kehidupan menuju petunjuk Allah.",
    "category": "sholat"
  },
  {
    "id": "hadits-22",
    "title": "Perumpamaan Sholat Lima Waktu Seperti Sungai Jernih",
    "matanIndo": "Nabi SAW bersabda: \"Bagaimana pendapat kalian jika di depan pintu rumah salah seorang dari kalian ada sungai yang ia mandi di dalamnya lima kali sehari, apakah masih ada kotoran tersisa?\" Para sahabat menjawab: \"Tidak.\" Beliau bersabda: \"Begitulah perumpamaan sholat lima waktu, Allah menghapus dosa-dosa dengannya.\"",
    "source": "HR. Bukhari no. 528 & Muslim no. 667",
    "hikmah": "Setiap kali kita berdiri menghadap Allah lima kali sehari, jiwa dibersihkan dari noda khilaf dan dosa kecil.",
    "category": "sholat"
  },
  {
    "id": "hadits-23",
    "title": "Amalan Pertama yang Dihisab pada Hari Kiamat",
    "arabic": "أَوَّلُ مَا يُحَاسَبُ بِهِ الْعَبْدُ يَوْمَ الْقِيَامَةِ الصَّلَاةُ",
    "matanIndo": "Sesungguhnya amalan seorang hamba yang pertama kali dihisab pada hari kiamat adalah sholatnya. Jika sholatnya baik, maka ia beruntung dan selamat; jika rusak, maka ia merugi.",
    "source": "HR. Abu Dawud no. 864 & At-Tirmidzi no. 413 (Shahih)",
    "hikmah": "Memperbaiki kualitas dan ketepatan sholat berarti memperbaiki fondasi seluruh amal ibadah kita.",
    "category": "sholat"
  },
  {
    "id": "hadits-24",
    "title": "Doa Setelah Wudhu Membuka Delapan Pintu Surga",
    "matanIndo": "Tidaklah salah seorang di antara kalian berwudhu lalu menyempurnakan wudhunya, kemudian mengucapkan Asyhadu alla ilaha illallah wahdahu la syarikalah wa asyhadu anna Muhammadan 'abduhu wa rasuluh, melainkan dibukakan baginya delapan pintu surga.",
    "source": "HR. Muslim no. 234",
    "hikmah": "Jangan terburu-buru meninggalkan tempat wudhu sebelum membaca doa singkat yang mengundang rahmat besar ini.",
    "category": "sholat"
  },
  {
    "id": "hadits-25",
    "title": "Gugurnya Dosa Bersama Tetesan Air Wudhu",
    "matanIndo": "Apabila seorang hamba muslim berwudhu lalu membasuh wajahnya, keluarlah dari wajahnya setiap dosa yang dilihat oleh kedua matanya bersama tetesan air terakhir.",
    "source": "HR. Muslim no. 244",
    "hikmah": "Hadirkan kesadaran hati saat air wudhu menyentuh anggota tubuh, karena bukan hanya debu yang luruh, melainkan juga dosa.",
    "category": "sholat"
  },
  {
    "id": "hadits-26",
    "title": "Menjawab Adzan dengan Penuh Keyakinan",
    "matanIndo": "Apabila kalian mendengar muadzin mengumandangkan adzan, maka ucapkanlah seperti apa yang diucapkan muadzin, kemudian bershalawatlah kepadaku.",
    "source": "HR. Muslim no. 384",
    "hikmah": "Menjawab seruan adzan dengan lisan dan hati adalah adab mulia menyambut panggilan Allah SWT.",
    "category": "sholat"
  },
  {
    "id": "hadits-27",
    "title": "Doa Antara Adzan dan Iqamah Tidak Tertolak",
    "arabic": "الدُّعَاءُ لَا يُرَدُّ بَيْنَ الْأَذَانِ وَالْإِقَامَةِ",
    "matanIndo": "Doa yang dipanjatkan antara adzan dan iqamah tidak akan ditolak oleh Allah SWT.",
    "source": "HR. Abu Dawud no. 521 & At-Tirmidzi no. 212 (Shahih)",
    "hikmah": "Manfaatkan jeda beberapa menit setelah adzan untuk memohon hajat dunia dan akhirat dengan penuh harap.",
    "category": "sholat"
  },
  {
    "id": "hadits-28",
    "title": "Langkah Kaki Menuju Masjid Meninggikan Derajat",
    "matanIndo": "Barangsiapa bersuci di rumahnya kemudian berjalan menuju salah satu rumah Allah (masjid) untuk menunaikan sholat fardhu, maka satu langkahnya menghapus kesalahan dan langkah berikutnya mengangkat satu derajat.",
    "source": "HR. Muslim no. 666",
    "hikmah": "Semakin jauh langkah menuju rumah Allah, semakin besar tabungan pahala dan ampunan yang dicatat malaikat.",
    "category": "sholat"
  },
  {
    "id": "hadits-29",
    "title": "Keutamaan Menjaga Sholat Subuh dan Ashar",
    "arabic": "مَنْ صَلَّى الْبَرْدَيْنِ دَخَلَ الْجَنَّةَ",
    "matanIndo": "Barangsiapa yang senantiasa mengerjakan sholat pada dua waktu dingin (Subuh dan Ashar), maka ia akan masuk surga.",
    "source": "HR. Bukhari no. 574 & Muslim no. 635",
    "hikmah": "Subuh saat manusia terlelap dan Ashar di puncak lelah bekerja adalah ujian kesungguhan iman yang berbalas surga.",
    "category": "sholat"
  },
  {
    "id": "hadits-30",
    "title": "Jaminan Perlindungan Allah bagi Penjaga Sholat Subuh",
    "arabic": "مَنْ صَلَّى الصُّبْحَ فَهُوَ فِي ذِمَّةِ اللَّهِ",
    "matanIndo": "Barangsiapa yang menunaikan sholat Subuh, maka ia berada dalam jaminan perlindungan Allah SWT.",
    "source": "HR. Muslim no. 657",
    "hikmah": "Mengawali hari dengan sholat Subuh berjamaah berarti menitipkan keselamatan diri sepanjang hari dalam penjagaan Allah.",
    "category": "sholat"
  },
  {
    "id": "hadits-31",
    "title": "Dua Belas Rakaat Rawatib Dibangunkan Istana di Surga",
    "matanIndo": "Tidaklah seorang hamba muslim sholat sunnah karena Allah dua belas rakaat setiap hari selain sholat fardhu, melainkan Allah akan membangunkan baginya sebuah rumah di surga.",
    "source": "HR. Muslim no. 728",
    "hikmah": "Konsistensi menjaga sholat sunnah rawatib mengokohkan kekurangan sholat wajib dan berhadiah hunian abadi di jannah.",
    "category": "sholat"
  },
  {
    "id": "hadits-32",
    "title": "Sholat Tahajud Adalah Kebiasaan Orang Sholeh",
    "matanIndo": "Hendaklah kalian mengerjakan sholat malam, karena sholat malam itu adalah kebiasaan orang-orang sholeh sebelum kalian, sarana mendekatkan diri kepada Allah, pencegah dosa, dan penghapus kesalahan.",
    "source": "HR. At-Tirmidzi no. 3549 (Hasan)",
    "hikmah": "Kesunyian malam mempertemukan hamba yang jujur dengan Rabb-nya tanpa sekat keramaian dunia.",
    "category": "sholat"
  },
  {
    "id": "hadits-33",
    "title": "Sholat Paling Utama Setelah Fardhu adalah Qiyamul Lail",
    "arabic": "أَفْضَلُ الصَّلَاةِ بَعْدَ الْفَرِيضَةِ صَلَاةُ اللَّيْلِ",
    "matanIndo": "Sebaik-baik puasa setelah bulan Ramadhan adalah puasa di bulan Muharram, dan sebaik-baik sholat setelah sholat wajib adalah sholat malam.",
    "source": "HR. Muslim no. 1163",
    "hikmah": "Meskipun hanya dua rakaat ringan sebelum Subuh, sholat malam memancarkan wibawa dan ketenangan batin.",
    "category": "sholat"
  },
  {
    "id": "hadits-34",
    "title": "Keutamaan Menjaga Sholat Isya dan Subuh Berjamaah",
    "matanIndo": "Barangsiapa sholat Isya berjamaah maka seakan-akan ia telah sholat setengah malam, dan barangsiapa sholat Subuh berjamaah maka seakan-akan ia telah sholat sepanjang malam.",
    "source": "HR. Muslim no. 656",
    "hikmah": "Menghidupkan Isya dan Subuh berjamaah menghadiahkan pahala ibadah sepanjang malam secara utuh.",
    "category": "sholat"
  },
  {
    "id": "hadits-35",
    "title": "Malaikat Mendoakan Orang yang Menunggu Sholat",
    "matanIndo": "Para malaikat senantiasa bershalawat (mendoakan ampunan) kepada salah seorang di antara kalian selama ia berada di tempat sholatnya dan belum berhadats: Ya Allah ampunilah dia, Ya Allah rahmatilah dia.",
    "source": "HR. Bukhari no. 445 & Muslim no. 649",
    "hikmah": "Duduk tenang menanti waktu sholat di masjid atau sajadah membuat kita didoakan langsung oleh makhluk suci Allah.",
    "category": "sholat"
  },
  {
    "id": "hadits-36",
    "title": "Cahaya Sempurna di Hari Kiamat bagi Pejalan dalam Gelap",
    "matanIndo": "Berikanlah kabar gembira kepada orang-orang yang berjalan menuju masjid dalam kegelapan malam bahwa mereka akan mendapatkan cahaya yang sempurna pada hari kiamat.",
    "source": "HR. Abu Dawud no. 561 & At-Tirmidzi no. 223 (Shahih)",
    "hikmah": "Kegelapan Subuh dan Isya tidak menghalangi langkah mukmin sejati yang mendambakan cahaya abadi.",
    "category": "sholat"
  },
  {
    "id": "hadits-37",
    "title": "Posisi Terdekat Hamba dengan Rabb-nya Adalah Saat Sujud",
    "arabic": "أَقْرَبُ مَا يَكُونُ الْعَبْدُ مِنْ رَبِّهِ وَهُوَ سَاجِدٌ فَأَكْثِرُوا الدُّعَاءَ",
    "matanIndo": "Keadaan paling dekat seorang hamba dengan Rabb-nya adalah ketika ia sedang bersujud, maka perbanyaklah doa di dalamnya.",
    "source": "HR. Muslim no. 482",
    "hikmah": "Saat dahi menyentuh bumi dengan kerendahan hati, langit terbuka lebar menampung doa-doa terdalam kita.",
    "category": "sholat"
  },
  {
    "id": "hadits-38",
    "title": "Meluruskan dan Merapatkan Shaf dalam Sholat",
    "matanIndo": "Luruskanlah shaf-shaf kalian, karena sesungguhnya meluruskan shaf termasuk bagian dari kesempurnaan sholat.",
    "source": "HR. Bukhari no. 723 & Muslim no. 433",
    "hikmah": "Kerapian barisan sholat melatih kedisiplinan, persatuan hati, dan keharmonisan umat.",
    "category": "sholat"
  },
  {
    "id": "hadits-39",
    "title": "Keutamaan Shaf Pertama dan Adzan",
    "matanIndo": "Seandainya manusia mengetahui pahala yang ada pada seruan adzan dan shaf pertama, lalu mereka tidak bisa mendapatkannya kecuali dengan mengundi, niscaya mereka akan melakukan undian.",
    "source": "HR. Bukhari no. 615 & Muslim no. 437",
    "hikmah": "Bersegera datang sebelum iqamah adalah cara cerdas memperebutkan keutamaan tertinggi dalam sholat berjamaah.",
    "category": "sholat"
  },
  {
    "id": "hadits-40",
    "title": "Tuma'ninah: Tenang dalam Setiap Gerakan Sholat",
    "matanIndo": "Ketika engkau berdiri untuk sholat, bertakbirlah, bacalah ayat Al-Qur'an yang mudah bagimu, lalu rukuklah hingga engkau tuma'ninah (tenang sejenak) dalam rukukmu.",
    "source": "HR. Bukhari no. 757 & Muslim no. 397",
    "hikmah": "Sholat bukan sekadar menggugurkan kewajiban dengan tergesa-gesa, melainkan dialog khusyu' yang menenteramkan jiwa.",
    "category": "sholat"
  },
  {
    "id": "hadits-41",
    "title": "Sholat Sunnah di Rumah Menghidupkan Keberkahan",
    "arabic": "اجْعَلُوا فِي بُيُوتِكُمْ مِنْ صَلَاتِكُمْ وَلَا تَتَّخِذُوهَا قُبُورًا",
    "matanIndo": "Jadikanlah sebagian sholat (sunnah) kalian di rumah-rumah kalian, dan janganlah kalian menjadikan rumah kalian seperti kuburan.",
    "source": "HR. Bukhari no. 432 & Muslim no. 777",
    "hikmah": "Rumah yang sering dipakai sholat sunnah dan dzikir akan dipenuhi keteduhan serta terjaga dari gangguan setan.",
    "category": "sholat"
  },
  {
    "id": "hadits-42",
    "title": "Keutamaan Empat Rakaat Sebelum dan Sesudah Zhuhur",
    "matanIndo": "Barangsiapa menjaga empat rakaat sebelum Zhuhur dan empat rakaat sesudahnya, maka Allah mengharamkan baginya api neraka.",
    "source": "HR. Abu Dawud no. 1269 & At-Tirmidzi no. 428 (Shahih)",
    "hikmah": "Menyisihkan beberapa menit di tengah jam kerja untuk rawatib Zhuhur menjadi perisai diri dari siksa api neraka.",
    "category": "sholat"
  },
  {
    "id": "hadits-43",
    "title": "Rahmat Allah bagi Penjaga Sunnah Sebelum Ashar",
    "arabic": "رَحِمَ اللَّهُ امْرَأً صَلَّى قَبْلَ الْعَصْرِ أَرْبَعًا",
    "matanIndo": "Semoga Allah merahmati seseorang yang menunaikan sholat sunnah empat rakaat sebelum sholat Ashar.",
    "source": "HR. Abu Dawud no. 1271 & At-Tirmidzi no. 430 (Hasan)",
    "hikmah": "Doa langsung dari Rasulullah SAW untuk orang yang menyempatkan empat rakaat sunnah sebelum Ashar.",
    "category": "sholat"
  },
  {
    "id": "hadits-44",
    "title": "Jangan Lupakan Sholat Witir Sebelum Tidur atau Akhir Malam",
    "arabic": "اجْعَلُوا آخِرَ صَلَاتِكُمْ بِاللَّيْلِ وِتْرًا",
    "matanIndo": "Jadikanlah sholat Witir sebagai penutup rangkaian sholat kalian di waktu malam.",
    "source": "HR. Bukhari no. 998 & Muslim no. 751",
    "hikmah": "Witir menutup ibadah malam dengan bilangan ganjil yang dicintai Allah SWT.",
    "category": "sholat"
  },
  {
    "id": "hadits-45",
    "title": "Sholat Istikharah Memohon Pilihan Terbaik Allah",
    "matanIndo": "Rasulullah SAW mengajarkan kepada kami sholat Istikharah dalam segala urusan sebagaimana beliau mengajarkan satu surah dari Al-Qur'an.",
    "source": "HR. Bukhari no. 1162",
    "hikmah": "Dalam setiap persimpangan hidup, libatkan ilmu dan hikmah Allah sebelum melangkah agar hati mantap.",
    "category": "sholat"
  },
  {
    "id": "hadits-46",
    "title": "Sholat Taubat Menghapus Dosa yang Terlanjur Terjadi",
    "matanIndo": "Tidaklah seorang hamba melakukan suatu dosa, lalu ia bersuci dengan baik, kemudian berdiri sholat dua rakaat dan memohon ampunan kepada Allah, melainkan Allah pasti mengampuninya.",
    "source": "HR. Abu Dawud no. 1521 & At-Tirmidzi no. 406 (Shahih)",
    "hikmah": "Seberapa pun gelap kekhilafan masa lalu, wudhu dan dua rakaat taubat selalu membuka lembaran putih baru.",
    "category": "sholat"
  },
  {
    "id": "hadits-47",
    "title": "Membaca Ayat Kursi Setiap Selesai Sholat Fardhu",
    "matanIndo": "Barangsiapa membaca Ayat Kursi setiap selesai sholat fardhu, maka tidak ada yang menghalanginya masuk surga kecuali kematian.",
    "source": "HR. An-Nasa'i dalam Al-Kubra no. 9928 (Shahih)",
    "hikmah": "Satu ayat agung yang tidak sampai satu menit membacanya, menjadi penjamin jalan menuju surga setelah tiap sholat.",
    "category": "sholat"
  },
  {
    "id": "hadits-48",
    "title": "Keutamaan Mengucapkan Amin Serempak dengan Malaikat",
    "matanIndo": "Apabila imam mengucapkan Amin, maka ucapkanlah Amin. Sesungguhnya barangsiapa ucapan Amin-nya bertepatan dengan ucapan Amin para malaikat, maka diampuni dosa-dosanya yang telah lalu.",
    "source": "HR. Bukhari no. 780 & Muslim no. 410",
    "hikmah": "Khusyu' menyimak bacaan Al-Fatihah imam dan mengaminkan doa di akhir surah mendatangkan ampunan agung.",
    "category": "sholat"
  },
  {
    "id": "hadits-49",
    "title": "Keutamaan Hari Jumat sebagai Penghulu Segala Hari",
    "matanIndo": "Sebaik-baik hari di mana matahari terbit adalah hari Jumat. Pada hari itu Adam diciptakan, pada hari itu dimasukkan ke surga, dan pada hari itu pula dikeluarkan darinya.",
    "source": "HR. Muslim no. 854",
    "hikmah": "Sambut hari Jumat dengan persiapan terbaik: mandi sunnah, pakaian bersih, wewangian, dan perbanyak ibadah.",
    "category": "sholat"
  },
  {
    "id": "hadits-50",
    "title": "Pahala Besar Datang Lebih Awal untuk Sholat Jumat",
    "matanIndo": "Barangsiapa mandi pada hari Jumat seperti mandi janabah lalu berangkat pada waktu pertama, maka seakan ia berkurban seekor unta.",
    "source": "HR. Bukhari no. 881 & Muslim no. 850",
    "hikmah": "Datang lebih awal ke masjid di hari Jumat mencerminkan penghormatan terhadap hari raya pekanan kaum muslimin.",
    "category": "sholat"
  },
  {
    "id": "hadits-51",
    "title": "Waktu Mustajab di Hari Jumat untuk Berdoa",
    "matanIndo": "Pada hari Jumat terdapat satu waktu yang tidaklah seorang hamba muslim mendapatinya sedang berdiri sholat memohon sesuatu kepada Allah, melainkan Allah pasti memberikannya.",
    "source": "HR. Bukhari no. 935 & Muslim no. 852",
    "hikmah": "Jangan lewatkan sore hari Jumat menjelang Maghrib tanpa berdoa dengan penuh harap kepada Allah.",
    "category": "sholat"
  },
  {
    "id": "hadits-52",
    "title": "Ancaman Meninggalkan Sholat Jumat Tanpa Udzur",
    "matanIndo": "Barangsiapa meninggalkan sholat Jumat tiga kali berturut-turut karena meremehkannya, maka Allah akan mengunci mati hatinya.",
    "source": "HR. Abu Dawud no. 1052 & An-Nasa'i no. 1369 (Hasan Shahih)",
    "hikmah": "Menjaga panggilan Jumat melindungi kejernihan hati dari sikap lalai dan keras kepala.",
    "category": "sholat"
  },
  {
    "id": "hadits-53",
    "title": "Sholat Tahiyatul Masjid Sebelum Duduk",
    "matanIndo": "Apabila salah seorang di antara kalian masuk ke dalam masjid, maka janganlah ia duduk sehingga ia sholat dua rakaat terlebih dahulu.",
    "source": "HR. Bukhari no. 444 & Muslim no. 714",
    "hikmah": "Tahiyatul masjid adalah salam penghormatan seorang tamu saat memasuki rumah Allah SWT.",
    "category": "sholat"
  },
  {
    "id": "hadits-54",
    "title": "Membangun Masjid karena Allah Dibangunkan Rumah di Surga",
    "matanIndo": "Barangsiapa membangun masjid karena mengharap wajah Allah, maka Allah akan membangunkan baginya bangunan yang semisalnya di dalam surga.",
    "source": "HR. Bukhari no. 450 & Muslim no. 533",
    "hikmah": "Berpartisipasi walau dengan sedekah kecil untuk pembangunan atau kemakmuran masjid adalah investasi akhirat abadi.",
    "category": "sholat"
  },
  {
    "id": "hadits-55",
    "title": "Keutamaan Sholat Isyraq Pagi Hari",
    "matanIndo": "Barangsiapa sholat Subuh berjamaah lalu duduk berdzikir kepada Allah hingga matahari terbit, kemudian sholat dua rakaat, maka baginya pahala seperti pahala haji dan umrah yang sempurna.",
    "source": "HR. At-Tirmidzi no. 586 (Hasan)",
    "hikmah": "Menyediakan waktu tenang di pagi hari untuk dzikir dan dua rakaat Isyraq menghadirkan pahala luar biasa.",
    "category": "sholat"
  },
  {
    "id": "hadits-56",
    "title": "Keistimewaan Bersiwak atau Membersihkan Mulut Sebelum Sholat",
    "matanIndo": "Seandainya tidak memberatkan umatku, niscaya aku perintahkan mereka untuk bersiwak setiap kali hendak melaksanakan sholat.",
    "source": "HR. Bukhari no. 887 & Muslim no. 252",
    "hikmah": "Kebersihan diri, termasuk kebersihan mulut sebelum sholat dan membaca Al-Qur'an, sangat dicintai Allah.",
    "category": "sholat"
  },
  {
    "id": "hadits-57",
    "title": "Tidak Menoleh-noleh Ketika Sedang Sholat",
    "matanIndo": "Sesungguhnya Allah senantiasa menghadap kepada wajah hamba-Nya selama ia berada dalam sholatnya, selama ia tidak menoleh ke kanan dan ke kiri.",
    "source": "HR. Abu Dawud no. 909 & An-Nasa'i no. 1195 (Shahih)",
    "hikmah": "Fokuskan pandangan mata ke tempat sujud dan hadirkan hati bahwa kita sedang berdiri di hadapan Raja Semesta Alam.",
    "category": "sholat"
  },
  {
    "id": "hadits-58",
    "title": "Mendahulukan Kebaikan Saat Hujan Turun dan Waktu Adzan",
    "matanIndo": "Dua doa yang tidak tertolak: doa ketika adzan berkumandang dan doa ketika hujan turun dari langit.",
    "source": "HR. Al-Hakim no. 2534 & Abu Dawud no. 2540 (Hasan)",
    "hikmah": "Jadikan turunnya hujan dan kumandang adzan sebagai momen emas memanjatkan doa-doa terbaik.",
    "category": "sholat"
  },
  {
    "id": "hadits-59",
    "title": "Duduk di Tempat Sholat Membaca Tasbih, Tahmid, dan Takbir",
    "matanIndo": "Barangsiapa bertasbih kepada Allah setiap selesai sholat 33 kali, bertahmid 33 kali, bertakbir 33 kali, lalu menyempurnakannya ke 100 dengan La ilaha illallah, diampuni dosanya meski sebanyak buih di lautan.",
    "source": "HR. Muslim no. 597",
    "hikmah": "Jangan terburu bangkit setelah salam; luangkan dua menit untuk dzikir pengampun dosa yang ringan ini.",
    "category": "sholat"
  },
  {
    "id": "hadits-60",
    "title": "Mengqadha Sholat yang Tertidur atau Terlupa",
    "matanIndo": "Barangsiapa lupa mengerjakan sholat atau tertidur darinya, maka kafaratnya adalah mengerjakannya segera ketika ia teringat.",
    "source": "HR. Bukhari no. 597 & Muslim no. 684",
    "hikmah": "Jika benar-benar tertidur tanpa sengaja, segeralah bersuci dan dirikan sholat begitu terbangun tanpa menunda.",
    "category": "sholat"
  },
  {
    "id": "hadits-61",
    "title": "Ketenangan Berjalan Menuju Sholat Tanpa Tergesa",
    "matanIndo": "Apabila kalian mendengar iqamah telah dikumandangkan, berjalanlah menuju sholat dengan tenang dan berwibawa, jangan tergesa-gesa; apa yang kalian dapati ikutilah, dan yang tertinggal sempurnakanlah.",
    "source": "HR. Bukhari no. 636 & Muslim no. 602",
    "hikmah": "Adab berjalan menuju masjid dengan tenang menjaga kekhusyukan napas dan pikiran sebelum Takbiratul Ihram.",
    "category": "sholat"
  },
  {
    "id": "hadits-62",
    "title": "Rabbana Lakal Hamdu yang Diperebutkan Tiga Puluh Malaikat",
    "matanIndo": "Ketika seorang sahabat membaca Robbana wa lakal hamdu hamdan katsiran thayyiban mubarakan fih saat i'tidal, Nabi SAW bersabda: Aku melihat lebih dari tiga puluh malaikat berlomba-lomba mencatatnya.",
    "source": "HR. Bukhari no. 799",
    "hikmah": "Bacaan pujian yang keluar dari hati saat bangkit dari rukuk mengundang decak kagum dan catatan istimewa para malaikat.",
    "category": "sholat"
  },
  {
    "id": "hadits-63",
    "title": "Menahan Menguap Ketika Sholat",
    "matanIndo": "Apabila salah seorang dari kalian menguap ketika sedang sholat, hendaklah ia menahannya semampunya.",
    "source": "HR. Muslim no. 2995",
    "hikmah": "Menjaga adab dan kesegaran tubuh saat beribadah menghormati keagungan sholat di hadapan Allah.",
    "category": "sholat"
  },
  {
    "id": "hadits-64",
    "title": "Mendoakan Saudara Seiman di Akhir Sholat dan Di Luar Sholat",
    "matanIndo": "Doa seorang muslim untuk saudaranya yang tidak berada di hadapannya adalah doa yang mustajab; di dekat kepalanya ada malaikat yang berkata: Amin, dan bagimu seperti itu juga.",
    "source": "HR. Muslim no. 2733",
    "hikmah": "Mengalirkan kebaikan lewat doa tulus untuk keluarga dan sahabat juga berarti mendoakan keberkahan untuk diri sendiri.",
    "category": "sholat"
  },
  {
    "id": "hadits-65",
    "title": "Sholat Khauf dan Kemudahan Safar dalam Islam",
    "matanIndo": "Sesungguhnya Allah menyukai rukhsah (keringanan)-Nya diambil sebagaimana Dia membenci kemaksiatan kepada-Nya dilakukan.",
    "source": "HR. Ahmad no. 5866 & Ibnu Hibban (Shahih)",
    "hikmah": "Syariat qashar dan jamak saat safar adalah kasih sayang Allah agar hamba tetap nyaman beribadah di mana saja.",
    "category": "sholat"
  },
  {
    "id": "hadits-66",
    "title": "Sholat Gerhana sebagai Pengingat Kebesaran Allah",
    "matanIndo": "Sesungguhnya matahari dan bulan adalah dua tanda kebesaran Allah; keduanya tidak mengalami gerhana karena kematian atau kelahiran seseorang. Jika kalian melihatnya, berdoalah dan sholatlah.",
    "source": "HR. Bukhari no. 1044 & Muslim no. 901",
    "hikmah": "Fenomena alam menyadarkan keterbatasan manusia dan mengembalikan hati kepada Sang Pengatur Semesta.",
    "category": "sholat"
  },
  {
    "id": "hadits-67",
    "title": "Sholat Sunnah Sebelum Tidur dalam Keadaan Suci",
    "matanIndo": "Barangsiapa tidur dalam keadaan suci (berwudhu), maka malaikat bermalam bersamanya; setiap kali ia terbangun di malam hari, malaikat berdoa: Ya Allah ampunilah hamba-Mu ini.",
    "source": "HR. Ibnu Hibban no. 1051 (Hasan Shahih)",
    "hikmah": "Berwudhu sebelum tidur menjadikan istirahat kita bernilai ibadah dan dijaga oleh doa malaikat hingga pagi.",
    "category": "sholat"
  },
  {
    "id": "hadits-68",
    "title": "Keutamaan Sujud Tilawah Saat Membaca Ayat Sajdah",
    "matanIndo": "Apabila anak Adam membaca ayat sajdah lalu bersujud, setan menyingkir sambil menangis dan berkata: Celakalah aku, ia diperintah sujud lalu sujud maka baginya surga.",
    "source": "HR. Muslim no. 81",
    "hikmah": "Kepatuhan seketika untuk bersujud meruntuhkan kesombongan nafsu dan mengundang murka setan.",
    "category": "sholat"
  },
  {
    "id": "hadits-69",
    "title": "Tidak Melewati Depan Orang yang Sedang Sholat",
    "matanIndo": "Seandainya orang yang lewat di depan orang yang sedang sholat mengetahui dosa yang ditanggungnya, niscaya ia lebih memilih menunggu empat puluh daripada melintas di depannya.",
    "source": "HR. Bukhari no. 510 & Muslim no. 507",
    "hikmah": "Menghargai kekhusyukan saudara yang sedang bermunajat kepada Allah adalah adab penting di masjid dan rumah.",
    "category": "sholat"
  },
  {
    "id": "hadits-70",
    "title": "Keutamaan Berjalan Kaki Menuju Masjid Saat Hujan atau Berat",
    "matanIndo": "Maukah kalian aku tunjukkan amalan yang dengannya Allah menghapus dosa dan mengangkat derajat? Menyempurnakan wudhu di saat yang terasa berat, memperbanyak langkah ke masjid, dan menanti sholat setelah sholat.",
    "source": "HR. Muslim no. 251",
    "hikmah": "Mengalahkan rasa malas saat udara dingin atau lelah menandakan kecintaan sejati kepada ibadah.",
    "category": "sholat"
  },
  {
    "id": "hadits-71",
    "title": "Sholat Dhuha Sebagai Wasiat Abadi Nabi kepada Abu Hurairah",
    "matanIndo": "Kekasihku (Rasulullah SAW) mewasiatkan kepadaku tiga perkara yang tidak akan pernah kutinggalkan hingga mati: puasa tiga hari setiap bulan, sholat Dhuha, dan sholat Witir sebelum tidur.",
    "source": "HR. Bukhari no. 1178 & Muslim no. 721",
    "hikmah": "Tiga amalan ringan namun sarat pahala ini dapat menjadi rutinitas emas seorang muslim di tengah aktivitas modern.",
    "category": "sholat"
  },
  {
    "id": "hadits-72",
    "title": "Mengajak Keluarga dan Anak Mendirikan Sholat dengan Lembut",
    "matanIndo": "Perintahkan anak-anak kalian mengerjakan sholat ketika mereka berusia tujuh tahun.",
    "source": "HR. Abu Dawud no. 495 (Hasan Shahih)",
    "hikmah": "Membiasakan anak mengenal sajadah sejak dini dengan kasih sayang menumbuhkan karakter taat hingga dewasa.",
    "category": "sholat"
  },
  {
    "id": "hadits-73",
    "title": "Bacaan Istiftah Pembuka Kekhusyukan",
    "matanIndo": "Sesungguhnya sholatku, ibadahku, hidupku, dan matiku hanyalah untuk Allah Rabb semesta alam.",
    "source": "HR. Muslim no. 771",
    "hikmah": "Mengikrar ulang kalimat ini di awal sholat meluruskan kembali orientasi hidup agar tidak tersesat oleh ambisi dunia.",
    "category": "sholat"
  },
  {
    "id": "hadits-74",
    "title": "Sholat Tasbih dan Keutamaan Memuji Allah",
    "matanIndo": "Maha Suci Allah, segala puji bagi Allah, tiada Tuhan selain Allah, dan Allah Maha Besar.",
    "source": "HR. Muslim no. 2695",
    "hikmah": "Empat kalimat tasbih, tahmid, tahlil, dan takbir adalah ucapan yang paling dicintai oleh Allah SWT.",
    "category": "sholat"
  },
  {
    "id": "hadits-75",
    "title": "Keutamaan Imam Sholat yang Meringankan Jamaah",
    "matanIndo": "Apabila salah seorang di antara kalian mengimami orang banyak, hendaklah ia meringankan sholatnya, karena di antara mereka ada yang lemah, sakit, dan lanjut usia.",
    "source": "HR. Bukhari no. 703 & Muslim no. 467",
    "hikmah": "Kepemimpinan dalam Islam senantiasa menimbang empati, kemudahan, dan kondisi orang-orang yang dipimpinnya.",
    "category": "sholat"
  },
  {
    "id": "hadits-76",
    "title": "Menjaga Pakaian dan Tempat Sholat Tetap Bersih dan Wangi",
    "matanIndo": "Barangsiapa makan bawang putih atau bawang merah hendaklah menjauhi masjid kami agar tidak mengganggu orang lain dengan baunya.",
    "source": "HR. Bukhari no. 854 & Muslim no. 564",
    "hikmah": "Menghormati kenyamanan jamaah lain dengan menjaga kebersihan badan dan aroma pakaian adalah akhlak beribadah.",
    "category": "sholat"
  },
  {
    "id": "hadits-77",
    "title": "Doa Keluar Rumah Sebelum Menuju Masjid atau Bekerja",
    "matanIndo": "Barangsiapa keluar dari rumahnya lalu membaca Bismillahi tawakkaltu 'alallah la haula wa la quwwata illa billah, maka dikatakan kepadanya: Engkau diberi petunjuk, dicukupi, dan dilindungi.",
    "source": "HR. Abu Dawud no. 5095 & At-Tirmidzi no. 3426 (Shahih)",
    "hikmah": "Setiap langkah keluar rumah dengan tawakal menghadirkan perisai perlindungan Allah dari marabahaya.",
    "category": "sholat"
  },
  {
    "id": "hadits-78",
    "title": "Doa Masuk dan Keluar Masjid Memohon Pintu Rahmat",
    "matanIndo": "Apabila salah seorang di antara kalian masuk masjid hendaklah ia membaca: Allahummaftahli abwaba rahmatik (Ya Allah bukakanlah untukku pintu-pintu rahmat-Mu).",
    "source": "HR. Muslim no. 713",
    "hikmah": "Masjid bukan sekadar bangunan fisik, melainkan gerbang rahmat ketika kita memasukinya dengan doa dan kerendahan hati.",
    "category": "sholat"
  },
  {
    "id": "hadits-79",
    "title": "Sholat Dua Rakaat Saat Kembali dari Safar",
    "matanIndo": "Dahulu apabila Nabi SAW pulang dari suatu perjalanan jauh pada waktu Dhuha, beliau masuk ke masjid dan sholat dua rakaat terlebih dahulu sebelum duduk.",
    "source": "HR. Bukhari no. 3088 & Muslim no. 716",
    "hikmah": "Mengawali kepulangan dari perjalanan dengan syukur dua rakaat menandai rasa terima kasih atas keselamatan dari Allah.",
    "category": "sholat"
  },
  {
    "id": "hadits-80",
    "title": "Keutamaan Membaca Qul Huwallahu Ahad dalam Sholat",
    "matanIndo": "Nabi SAW bersabda kepada sahabat yang selalu membaca surah Al-Ikhlas dalam setiap sholat karena mencintainya: Kecintaanmu kepadanya memasukkanmu ke dalam surga.",
    "source": "HR. Bukhari no. 774",
    "hikmah": "Kecintaan murni terhadap sifat keesaan Allah dalam Al-Ikhlas membawa keteguhan tauhid dan balasan surga.",
    "category": "sholat"
  },
  {
    "id": "hadits-81",
    "title": "Sholat Tarawih dengan Iman dan Mengharap Pahala",
    "matanIndo": "Barangsiapa mendirikan sholat malam di bulan Ramadhan dengan penuh keimanan dan mengharap pahala dari Allah, niscaya diampuni dosa-dosanya yang telah lalu.",
    "source": "HR. Bukhari no. 37 & Muslim no. 759",
    "hikmah": "Menghidupkan malam Ramadhan bukan sekadar tradisi tahunan, melainkan momentum pengampunan dosa total.",
    "category": "sholat"
  },
  {
    "id": "hadits-82",
    "title": "Menghidupkan Lailatul Qadar dengan Sholat dan Doa",
    "matanIndo": "Barangsiapa berdiri sholat pada malam Lailatul Qadar karena iman dan mengharap pahala, diampuni dosa-dosanya yang telah lalu.",
    "source": "HR. Bukhari no. 1901 & Muslim no. 760",
    "hikmah": "Sepuluh malam terakhir Ramadhan adalah perlombaan ruhani mencari keberkahan satu malam yang lebih baik dari seribu bulan.",
    "category": "sholat"
  },
  {
    "id": "hadits-83",
    "title": "Sholat Sunnah dua Rakaat Setelah Maghrib dan Sebelum Tidur",
    "matanIndo": "Aku menjaga sepuluh rakaat dari Nabi SAW: dua rakaat sebelum Zhuhur, dua sesudahnya, dua rakaat setelah Maghrib di rumah beliau, dua setelah Isya, dan dua rakaat sebelum Subuh.",
    "source": "HR. Bukhari no. 1180 & Muslim no. 729",
    "hikmah": "Menjaga rawatib muakkadah ini menjaga kesinambungan hubungan hati dengan Allah dari pagi hingga malam.",
    "category": "sholat"
  },
  {
    "id": "hadits-84",
    "title": "Membaca Doa Sebelum Salam Berlindung dari Empat Keburukan",
    "matanIndo": "Apabila salah seorang di antara kalian selesai dari tasyahud akhir, hendaklah ia memohon perlindungan kepada Allah dari empat hal: siksa neraka Jahannam, siksa kubur, fitnah hidup dan mati, serta fitnah Al-Masih Dajjal.",
    "source": "HR. Muslim no. 588",
    "hikmah": "Menutup sholat dengan doa perlindungan ini menjadi benteng spiritual yang sangat kokoh dalam hidup.",
    "category": "sholat"
  },
  {
    "id": "hadits-85",
    "title": "Khusyu' Menghilangkan Gelisah Duniawi",
    "matanIndo": "Wahai Bilal, kumandangkanlah iqamah untuk sholat, tenangkanlah hati kami dengannya.",
    "source": "HR. Abu Dawud no. 4985 (Shahih)",
    "hikmah": "Bagi seorang mukmin sejati, sholat bukanlah beban melelahkan, melainkan tempat istirahat terindah dari penatnya dunia.",
    "category": "sholat"
  },
  {
    "id": "hadits-86",
    "title": "Sholat Sunnah Wudhu Mengantarkan Bilal ke Surga",
    "matanIndo": "Nabi SAW bertanya kepada Bilal tentang amalan paling diandalkan karena beliau mendengar suara terompahnya di surga. Bilal menjawab: Setiap kali aku berwudhu siang atau malam, aku selalu sholat sunnah semampuku.",
    "source": "HR. Bukhari no. 1149 & Muslim no. 2458",
    "hikmah": "Amalan pribadi yang tersembunyi dan konsisten dilakukan setiap kali usai berwudhu sanggup mengantarkan seorang hamba ke derajat tertinggi.",
    "category": "sholat"
  },
  {
    "id": "hadits-87",
    "title": "Menghargai Jeda Rukuk dan Sujud yang Tenang",
    "matanIndo": "Seburuk-buruk pencuri adalah orang yang mencuri dari sholatnya sendiri. Para sahabat bertanya: Bagaimana ia mencuri sholatnya? Beliau bersabda: Ia tidak menyempurnakan rukuk dan sujudnya.",
    "source": "HR. Ahmad no. 22642 & Al-Hakim (Shahih)",
    "hikmah": "Berikan waktu yang pantas dalam rukuk dan sujud agar jiwa benar-benar merasakan nikmatnya bermunajat.",
    "category": "sholat"
  },
  {
    "id": "hadits-88",
    "title": "Keutamaan Membaca Surah Al-Fatihah sebagai Dialog dengan Allah",
    "matanIndo": "Allah Ta'ala berfirman: Aku membagi sholat (Al-Fatihah) antara Aku dan hamba-Ku menjadi dua bagian, dan bagi hamba-Ku apa yang ia minta.",
    "source": "HR. Muslim no. 395",
    "hikmah": "Setiap ayat Al-Fatihah yang kita baca dijawab langsung oleh Allah SWT; resapilah maknanya perlahan.",
    "category": "sholat"
  },
  {
    "id": "hadits-89",
    "title": "Menutup Aurat dan Berhias Indah Ketika Menghadap Allah",
    "matanIndo": "Sesungguhnya Allah Maha Indah dan menyukai keindahan.",
    "source": "HR. Muslim no. 91",
    "hikmah": "Mengenakan pakaian yang bersih, rapi, dan pantas saat sholat adalah wujud penghormatan saat bertemu Dzat Yang Maha Agung.",
    "category": "sholat"
  },
  {
    "id": "hadits-90",
    "title": "Keberkahan Masjid Quba dengan Dua Rakaat",
    "matanIndo": "Barangsiapa bersuci di rumahnya kemudian mendatangi Masjid Quba lalu sholat di dalamnya, maka baginya pahala seperti pahala umrah.",
    "source": "HR. Ibnu Majah no. 1412 & An-Nasa'i no. 699 (Shahih)",
    "hikmah": "Masjid pertama yang dibangun atas dasar takwa mengajarkan bahwa niat tulus dan persatuan umat melahirkan kemuliaan abadi.",
    "category": "sholat"
  },
  {
    "id": "hadits-91",
    "title": "Sebaik-baik Kalian adalah yang Belajar dan Mengajarkan Al-Qur'an",
    "arabic": "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ",
    "matanIndo": "Sebaik-baik kalian adalah orang yang mempelajari Al-Qur'an dan mengajarkannya kepada orang lain.",
    "source": "HR. Bukhari no. 5027",
    "hikmah": "Waktu yang dicurahkan untuk belajar memperbaiki bacaan Qur'an dan berbagi ilmu dengannya menempatkan kita di barisan manusia terbaik.",
    "category": "quran"
  },
  {
    "id": "hadits-92",
    "title": "Orang yang Terbata-bata Membaca Al-Qur'an Mendapat Dua Pahala",
    "matanIndo": "Orang yang mahir membaca Al-Qur'an akan bersama para malaikat yang mulia lagi taat, sedangkan orang yang membaca Al-Qur'an dengan terbata-bata dan terasa berat baginya, maka ia mendapatkan dua pahala.",
    "source": "HR. Bukhari no. 4937 & Muslim no. 798",
    "hikmah": "Jangan pernah malu belajar Al-Qur'an dari awal di usia berapa pun; setiap kesulitan mengejanya dibalas pahala berlipat.",
    "category": "quran"
  },
  {
    "id": "hadits-93",
    "title": "Perumpamaan Mukmin yang Membaca Al-Qur'an Seperti Buah Utrujah",
    "matanIndo": "Perumpamaan orang mukmin yang membaca Al-Qur'an adalah seperti buah utrujah: aromanya harum dan rasanya manis.",
    "source": "HR. Bukhari no. 5427 & Muslim no. 797",
    "hikmah": "Kedekatan dengan Al-Qur'an memperindah akhlak luar dan menumbuhkan ketenangan manis di dalam hati.",
    "category": "quran"
  },
  {
    "id": "hadits-94",
    "title": "Al-Qur'an Akan Meminta Allah Memberi Mahkota Kemuliaan",
    "matanIndo": "Al-Qur'an akan datang pada hari kiamat lalu berkata: Wahai Rabb, berilah ia perhiasan. Maka dipakaikan kepadanya mahkota kemuliaan.",
    "source": "HR. At-Tirmidzi no. 2915 (Hasan Shahih)",
    "hikmah": "Sahabat setia Al-Qur'an di dunia akan dimuliakan di hadapan seluruh makhluk di akhirat.",
    "category": "quran"
  },
  {
    "id": "hadits-95",
    "title": "Bacalah Al-Qur'an dan Naiklah ke Derajat Surga Tertinggi",
    "matanIndo": "Dikatakan kepada ahli Al-Qur'an kelak: Bacalah dan naiklah, serta tartilkanlah sebagaimana engkau mentartilkannya di dunia; sesungguhnya kedudukanmu adalah pada akhir ayat yang engkau baca.",
    "source": "HR. Abu Dawud no. 1464 & At-Tirmidzi no. 2914 (Shahih)",
    "hikmah": "Setiap hafalan dan ayat yang sering dibaca di dunia menjadi anak tangga ketinggian derajat di surga.",
    "category": "quran"
  },
  {
    "id": "hadits-96",
    "title": "Membaca Surah Al-Baqarah dan Ali Imran Sebagai Pembela di Hari Kiamat",
    "matanIndo": "Bacalah Az-Zahrawain (dua surah cemerlang), yaitu Al-Baqarah dan Ali Imran, karena keduanya akan datang pada hari kiamat bagaikan dua awan yang menaungi pembacanya.",
    "source": "HR. Muslim no. 804",
    "hikmah": "Menekuni ayat-ayat Al-Baqarah dan Ali Imran mendatangkan naungan teduh di hari terik padang mahsyar.",
    "category": "quran"
  },
  {
    "id": "hadits-97",
    "title": "Keutamaan Dua Ayat Terakhir Surah Al-Baqarah di Malam Hari",
    "matanIndo": "Barangsiapa membaca dua ayat terakhir dari surah Al-Baqarah pada suatu malam, maka dua ayat itu telah mencukupinya.",
    "source": "HR. Bukhari no. 5009 & Muslim no. 808",
    "hikmah": "Dua ayat penutup Al-Baqarah sebelum tidur menjadi kecukupan dan perlindungan dari segala gangguan malam.",
    "category": "quran"
  },
  {
    "id": "hadits-98",
    "title": "Surah Al-Baqarah Mengusir Setan dari Rumah Tangga",
    "matanIndo": "Janganlah kalian menjadikan rumah-rumah kalian seperti kuburan; sesungguhnya setan lari dari rumah yang di dalamnya dibacakan surah Al-Baqarah.",
    "source": "HR. Muslim no. 780",
    "hikmah": "Menghidupkan tilawah di ruang keluarga mengundang malaikat rahmat dan menjauhkan gangguan batin.",
    "category": "quran"
  },
  {
    "id": "hadits-99",
    "title": "Surah Al-Mulk Pelindung dari Siksa Alam Kubur",
    "matanIndo": "Sesungguhnya di dalam Al-Qur'an terdapat satu surah berisi tiga puluh ayat yang terus memberi syafaat kepada seseorang hingga ia diampuni, yaitu surah Tabarakalladzi biyadihil mulk.",
    "source": "HR. Abu Dawud no. 1400 & At-Tirmidzi no. 2891 (Hasan)",
    "hikmah": "Membiasakan membaca surah Al-Mulk setiap malam sebelum tidur adalah hadiah perlindungan terbaik bagi diri sendiri.",
    "category": "quran"
  },
  {
    "id": "hadits-100",
    "title": "Keutamaan Surah Al-Kahfi di Hari Jumat",
    "matanIndo": "Barangsiapa membaca surah Al-Kahfi pada hari Jumat, niscaya akan dipancarkan baginya cahaya di antara dua Jumat.",
    "source": "HR. Al-Hakim no. 3392 & Al-Baihaqi (Shahih)",
    "hikmah": "Cahaya petunjuk Al-Kahfi menuntun cara pandang mukmin menghadapi fitnah harta, ilmu, kekuasaan, dan zaman.",
    "category": "quran"
  },
  {
    "id": "hadits-101",
    "title": "Sepuluh Ayat Awal Surah Al-Kahfi Benteng Fitnah Dajjal",
    "matanIndo": "Barangsiapa menghafal sepuluh ayat pertama dari surah Al-Kahfi, niscaya ia akan terlindungi dari fitnah Dajjal.",
    "source": "HR. Muslim no. 809",
    "hikmah": "Menghafal dan merenungi sepuluh ayat pembuka Al-Kahfi membentengi iman dari fitnah terberat akhir zaman.",
    "category": "quran"
  },
  {
    "id": "hadits-102",
    "title": "Surah Al-Ikhlas Menyamai Sepertiga Al-Qur'an",
    "matanIndo": "Apakah salah seorang di antara kalian tidak mampu membaca sepertiga Al-Qur'an dalam satu malam? Beliau bersabda: Qul huwallahu ahad setara dengan sepertiga Al-Qur'an.",
    "source": "HR. Bukhari no. 5015 & Muslim no. 811",
    "hikmah": "Surah Al-Ikhlas merangkum inti tauhid paling murni tentang keesaan Allah yang tak bersekutu.",
    "category": "quran"
  },
  {
    "id": "hadits-103",
    "title": "Al-Mu'awwidzat (Al-Falaq & An-Nas) sebagai Pelindung Terbaik",
    "matanIndo": "Wahai Uqbah, bacalah Qul a'udzu birabbil falaq dan Qul a'udzu birabbin nas; tidaklah seorang pemohon perlindungan berlindung dengan sesuatu yang menyamai keduanya.",
    "source": "HR. Abu Dawud no. 1463 & An-Nasa'i no. 5430 (Shahih)",
    "hikmah": "Jadikan surah Al-Ikhlas, Al-Falaq, dan An-Nas sebagai wirid pagi, petang, dan sebelum tidur.",
    "category": "quran"
  },
  {
    "id": "hadits-104",
    "title": "Ketenangan Turun Saat Berkumpul Membaca Al-Qur'an",
    "matanIndo": "Tidaklah suatu kaum berkumpul di salah satu rumah Allah untuk membaca Kitabullah dan mempelajarinya bersama, melainkan turun kepada mereka ketenangan (sakinah), mereka diliputi rahmat, dan dikelilingi para malaikat.",
    "source": "HR. Muslim no. 2699",
    "hikmah": "Belajar Al-Qur'an dalam halaqah atau keluarga menghadirkan ketenteraman batin yang tidak dibeli oleh harta.",
    "category": "quran"
  },
  {
    "id": "hadits-105",
    "title": "Menghafal Al-Qur'an dan Menjaganya dari Lupa",
    "matanIndo": "Peliharalah hafalan Al-Qur'an ini, karena demi Dzat yang jiwaku berada di tangan-Nya, ia lebih cepat lepas daripada unta yang terikat.",
    "source": "HR. Bukhari no. 5033 & Muslim no. 791",
    "hikmah": "Muraja'ah rutin setiap hari menjaga ikatan hati dengan ayat-ayat Allah agar tidak memudar oleh kesibukan.",
    "category": "quran"
  },
  {
    "id": "hadits-106",
    "title": "Mengindahan Suara dalam Membaca Al-Qur'an",
    "arabic": "زَيِّنُوا الْقُرْآنَ بِأَصْوَاتِكُمْ",
    "matanIndo": "Hiasilah bacaan Al-Qur'an dengan suara-suara kalian yang merdu dan khusyu'.",
    "source": "HR. Abu Dawud no. 1468 & An-Nasa'i no. 1015 (Shahih)",
    "hikmah": "Membaca Al-Qur'an dengan tajwid yang benar dan irama syahdu membantu hati meresapi pesan wahyu.",
    "category": "quran"
  },
  {
    "id": "hadits-107",
    "title": "Allah Mendengarkan Lantunan Al-Qur'an Pembacanya",
    "matanIndo": "Tidaklah Allah mendengarkan sesuatu sebagaimana Dia mendengarkan Nabi-Nya yang bersuara indah melantunkan Al-Qur'an dengan jelas.",
    "source": "HR. Bukhari no. 5023 & Muslim no. 792",
    "hikmah": "Saat membaca Al-Qur'an dengan tenang, sadarilah bahwa Allah SWT menyimak langsung lantunan ayat suci dari lisan kita.",
    "category": "quran"
  },
  {
    "id": "hadits-108",
    "title": "Iri yang Diperbolehkan Hanya dalam Dua Perkara",
    "matanIndo": "Tidak boleh hasad kecuali dalam dua hal: seseorang yang diberi Allah Al-Qur'an lalu ia membacanya siang dan malam, dan seseorang yang diberi Allah harta lalu ia menginfakkannya siang dan malam.",
    "source": "HR. Bukhari no. 5025 & Muslim no. 815",
    "hikmah": "Jadikan ahli Qur'an dan dermawan yang ikhlas sebagai inspirasi persaingan positif dalam kebaikan.",
    "category": "quran"
  },
  {
    "id": "hadits-109",
    "title": "Hati Kosong Tanpa Al-Qur'an Bagaikan Rumah Usang",
    "matanIndo": "Sesungguhnya orang yang di dalam rongga hatinya tidak ada sedikit pun hafalan Al-Qur'an adalah bagaikan rumah yang roboh tak berpenghuni.",
    "source": "HR. At-Tirmidzi no. 2913 (Hasan Shahih)",
    "hikmah": "Isi memori dan hati dengan ayat-ayat Al-Qur'an agar batin tetap hidup, kokoh, dan terarah.",
    "category": "quran"
  },
  {
    "id": "hadits-110",
    "title": "Keluarga Allah di Muka Bumi Adalah Ahli Al-Qur'an",
    "matanIndo": "Sesungguhnya Allah mempunyai keluarga di antara manusia. Para sahabat bertanya: Siapakah mereka wahai Rasulullah? Beliau menjawab: Mereka adalah ahli Al-Qur'an; merekalah keluarga Allah dan orang-orang pilihan-Nya.",
    "source": "HR. Ibnu Majah no. 215 & Ahmad no. 12279 (Shahih)",
    "hikmah": "Berinteraksi harian dengan Al-Qur'an mengangkat status hamba menjadi insan pilihan di sisi Sang Pencipta.",
    "category": "quran"
  },
  {
    "id": "hadits-111",
    "title": "Mempelajari Satu Ayat Al-Qur'an Lebih Baik dari Unta Mewah",
    "matanIndo": "Tidakkah salah seorang di antara kalian pergi ke masjid lalu belajar atau membaca dua ayat dari Kitabullah, yang demikian itu lebih baik baginya daripada dua ekor unta besar.",
    "source": "HR. Muslim no. 803",
    "hikmah": "Satu atau dua ayat yang dipahami maknanya setiap pagi bernilai jauh melampaui aset kekayaan duniawi.",
    "category": "quran"
  },
  {
    "id": "hadits-112",
    "title": "Orang Tua Penghafal Qur'an Dipakaikan Mahkota Cahaya",
    "matanIndo": "Barangsiapa membaca Al-Qur'an, mempelajarinya, dan mengamalkannya, maka pada hari kiamat kedua orang tuanya akan dipakaikan mahkota dari cahaya yang sinarnya seperti cahaya matahari.",
    "source": "HR. Al-Hakim no. 2086 & Ahmad (Hasan)",
    "hikmah": "Mendidik anak mencintai Al-Qur'an adalah bakti dan investasi kemuliaan terbesar bagi seluruh keluarga.",
    "category": "quran"
  },
  {
    "id": "hadits-113",
    "title": "Khatam Al-Qur'an Secara Tartil Minimal Sebulan Sekali",
    "matanIndo": "Bacalah Al-Qur'an hingga khatam dalam setiap satu bulan.",
    "source": "HR. Bukhari no. 5054 & Muslim no. 1159",
    "hikmah": "Membaca satu juz (atau sekitar 4 lembar tiap sholat fardhu) memampukan siapa pun mengkhatamkan Qur'an tiap bulan.",
    "category": "quran"
  },
  {
    "id": "hadits-114",
    "title": "Menyimak Bacaan Al-Qur'an dengan Hati Lembut",
    "matanIndo": "Ketika Abdullah bin Mas'ud membacakan surah An-Nisa di hadapan Nabi SAW hingga ayat saksi umat, kedua mata Rasulullah SAW meneteskan air mata haru.",
    "source": "HR. Bukhari no. 5050 & Muslim no. 800",
    "hikmah": "Air mata yang jatuh karena tersentuh makna ayat Allah adalah tanda hati yang masih hidup dan lembut.",
    "category": "quran"
  },
  {
    "id": "hadits-115",
    "title": "Al-Qur'an Adalah Tali Allah yang Kokoh",
    "matanIndo": "Kitabullah ini adalah tali Allah yang membentang dari langit hingga bumi.",
    "source": "HR. Muslim no. 2408",
    "hikmah": "Berpegang teguh pada ajaran Al-Qur'an melindungi umat dari perpecahan dan kebingungan arah hidup.",
    "category": "quran"
  },
  {
    "id": "hadits-116",
    "title": "Berdoa Memohon Ilmu yang Bermanfaat Setiap Pagi",
    "matanIndo": "Nabi SAW biasa berdoa usai sholat Subuh: Ya Allah, sesungguhnya aku memohon kepada-Mu ilmu yang bermanfaat, rezeki yang halal lagi baik, dan amal yang diterima.",
    "source": "HR. Ibnu Majah no. 925 & Ahmad (Shahih)",
    "hikmah": "Awali pagi dengan meminta ilmu yang menggerakkan amal, rezeki yang berkah, dan keikhlasan ibadah.",
    "category": "quran"
  },
  {
    "id": "hadits-117",
    "title": "Allah Memudahkan Pemahaman Agama bagi Hamba yang Dikehendaki Baik",
    "arabic": "مَنْ يُرِدِ اللَّهُ بِهِ خَيْرًا يُفَقِّهْهُ فِي الدِّينِ",
    "matanIndo": "Barangsiapa yang Allah kehendaki kebaikan baginya, maka Allah akan memahamkannya dalam urusan agama.",
    "source": "HR. Bukhari no. 71 & Muslim no. 1037",
    "hikmah": "Rasa haus ingin mempelajari hukum dan hikmah Islam merupakan tanda nyata bahwa Allah menginginkan kebaikan pada diri kita.",
    "category": "quran"
  },
  {
    "id": "hadits-118",
    "title": "Keutamaan Ulama Dibanding Ahli Ibadah Seperti Purnama",
    "matanIndo": "Keutamaan seorang alim (berilmu) atas seorang ahli ibadah bagaikan keutamaan bulan purnama di atas seluruh bintang-bintang.",
    "source": "HR. Abu Dawud no. 3641 & At-Tirmidzi no. 2682 (Shahih)",
    "hikmah": "Ilmu membimbing ibadah agar tepat sasaran dan menebarkan cahaya petunjuk bagi masyarakat luas.",
    "category": "quran"
  },
  {
    "id": "hadits-119",
    "title": "Sampaikan Walau Satu Ayat",
    "arabic": "بَلِّغُوا عَنِّي وَلَوْ آيَةً",
    "matanIndo": "Sampaikanlah dariku kebenaran agama walaupun hanya satu ayat.",
    "source": "HR. Bukhari no. 3461",
    "hikmah": "Berbagi nasihat baik sesuai kapasitas ilmu yang dipahami dengan sahih membuka aliran pahala kebaikan.",
    "category": "quran"
  },
  {
    "id": "hadits-120",
    "title": "Menghargai Majelis Ilmu dan Tidak Merasa Paling Tahu",
    "matanIndo": "Malaikat meletakkan sayap-sayapnya karena ridha kepada penuntut ilmu atas apa yang sedang dicarinya.",
    "source": "HR. Abu Dawud no. 3641 & Ibnu Majah no. 223 (Shahih)",
    "hikmah": "Kerendahan hati penuntut ilmu membuat seluruh penghuni langit dan bumi memintakan ampunan untuknya.",
    "category": "quran"
  },
  {
    "id": "hadits-121",
    "title": "Ilmu yang Bermanfaat Adalah Amal Jariyah",
    "matanIndo": "Apabila anak Adam meninggal dunia, terputuslah amalnya kecuali tiga perkara: sedekah jariyah, ilmu yang bermanfaat, dan anak sholeh yang mendoakannya.",
    "source": "HR. Muslim no. 1631",
    "hikmah": "Mengajarkan satu kebaikan atau tulisan bermanfaat membuat pahala terus mengalir bahkan setelah ajal menjemput.",
    "category": "quran"
  },
  {
    "id": "hadits-122",
    "title": "Menjaga Hafalan dengan Sholat Malam",
    "matanIndo": "Apabila sahabat Al-Qur'an bangun membacanya di waktu malam dan siang, ia akan selalu mengingatnya; namun jika ia meninggalkannya, ia pun akan melupakannya.",
    "source": "HR. Muslim no. 789",
    "hikmah": "Membaca ayat hafalan dalam sholat sunnah mengikat kuat hafalan tersebut di dalam ingatan dan jiwa.",
    "category": "quran"
  },
  {
    "id": "hadits-123",
    "title": "Mengamalkan Isi Al-Qur'an Sebelum Membanggakan Bacaan",
    "matanIndo": "Al-Qur'an itu bisa menjadi pembela bagimu atau justru menjadi penuntut atasmu pada hari kiamat.",
    "source": "HR. Muslim no. 223",
    "hikmah": "Jadikan Al-Qur'an sebagai pedoman akhlak, kejujuran, dan muamalah kita sehari-hari, bukan sekadar pajangan.",
    "category": "quran"
  },
  {
    "id": "hadits-124",
    "title": "Mencari Kebijaksanaan dan Nasihat dengan Hati Terbuka",
    "matanIndo": "Agama adalah nasihat. Kami bertanya: Untuk siapa? Beliau menjawab: Untuk Allah, Kitab-Nya, Rasul-Nya, para pemimpin muslimin, dan kaum muslimin umumnya.",
    "source": "HR. Muslim no. 55",
    "hikmah": "Nasihat yang disampaikan dengan adab dan kasih sayang menjaga keutuhan masyarakat beriman.",
    "category": "quran"
  },
  {
    "id": "hadits-125",
    "title": "Keutamaan Mengkaji Kitab Allah dengan Tadabbur",
    "matanIndo": "Orang-orang beriman saling bersatu selama mereka membaca Al-Qur'an dan memahami maknanya bersama.",
    "source": "HR. Bukhari no. 5060",
    "hikmah": "Tadabbur menyatukan hati dan mencegah kesalahpahaman akibat memotong ayat tanpa ilmu.",
    "category": "quran"
  },
  {
    "id": "hadits-126",
    "title": "Membaca Surah Yasin untuk Mengingat Kebesaran Akhirat",
    "matanIndo": "Bacakanlah kebaikan ayat-ayat Al-Qur'an dan ingatkanlah kaum mukminin akan hari perjumpaan dengan Allah agar hati mereka menjadi lembut.",
    "source": "HR. Ahmad no. 20300 & An-Nasa'i",
    "hikmah": "Ayat-ayat tentang kebangkitan dalam Al-Qur'an melunakkan hati yang mengeras karena sibuk mengejar dunia.",
    "category": "quran"
  },
  {
    "id": "hadits-127",
    "title": "Tiga Orang yang Tidak Boleh Diremehkan",
    "matanIndo": "Termasuk mengagungkan Allah adalah memuliakan orang muslim yang sudah beruban, penghafal Al-Qur'an yang tidak berlebihan dan tidak menjauhinya, serta pemimpin yang adil.",
    "source": "HR. Abu Dawud no. 4843 (Hasan)",
    "hikmah": "Menghormati orang tua dan para pengemban Al-Qur'an mengundang keberkahan dari Allah Ta'ala.",
    "category": "quran"
  },
  {
    "id": "hadits-128",
    "title": "Mempelajari Hadits Nabi dan Menyampaikannya Secara Utuh",
    "matanIndo": "Semoga Allah mencerahkan wajah seseorang yang mendengar perkataanku, lalu ia menghafalnya, memahaminya, dan menyampaikannya sebagaimana yang ia dengar.",
    "source": "HR. At-Tirmidzi no. 2658 & Abu Dawud no. 3660 (Shahih)",
    "hikmah": "Menjaga amanah ilmiah dan kejujuran dalam menyampaikan ajaran Nabi adalah kemuliaan tersendiri.",
    "category": "quran"
  },
  {
    "id": "hadits-129",
    "title": "Doa Ketika Belajar Memohon Kefahaman",
    "matanIndo": "Ya Allah, berilah aku manfaat dari ilmu yang Engkau ajarkan kepadaku, ajarkanlah aku ilmu yang bermanfaat bagiku, dan tambahkanlah ilmu kepadaku.",
    "source": "HR. At-Tirmidzi no. 3599 & Ibnu Majah no. 251 (Shahih)",
    "hikmah": "Ilmu tanpa keberkahan hanya menambah kesombongan, sedangkan ilmu yang diberkahi menambah ketawadhuan.",
    "category": "quran"
  },
  {
    "id": "hadits-130",
    "title": "Jangan Bertanya Hal yang Tidak Bermanfaat",
    "matanIndo": "Di antara tanda baiknya keislaman seseorang adalah ia meninggalkan sesuatu yang tidak berguna bagi dirinya.",
    "source": "HR. At-Tirmidzi no. 2317 & Ibnu Majah no. 3976 (Shahih)",
    "hikmah": "Fokuskan energi membaca dan berdiskusi pada ilmu yang menyehatkan iman, keluarga, dan karya nyata.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-131",
    "title": "Bersama Orang Sholeh yang Membawa Aroma Kebaikan",
    "matanIndo": "Perumpamaan teman yang baik dan teman yang buruk adalah seperti penjual minyak wangi dan pandai besi; penjual minyak wangi mungkin memberimu hadiah atau engkau mencium bau harumnya.",
    "source": "HR. Bukhari no. 5534 & Muslim no. 2628",
    "hikmah": "Lingkungan pergaulan yang mencintai masjid dan ilmu akan ikut membentuk karakter positif diri kita.",
    "category": "akhlak"
  },
  {
    "id": "hadits-132",
    "title": "Mengawali Setiap Pekerjaan Penting dengan Basmalah",
    "matanIndo": "Setiap perkara penting yang tidak dimulai dengan menyebut nama Allah (Bismillah), maka ia terputus dari keberkahan.",
    "source": "HR. Abu Dawud no. 4840 & Ibnu Hibban",
    "hikmah": "Mengucapkan Bismillahirrahmanirrahim mengubah aktivitas kerja biasa menjadi bernilai ibadah dan penuh berkah.",
    "category": "dzikir"
  },
  {
    "id": "hadits-133",
    "title": "Sungguh Menakjubkan Urusan Orang Beriman",
    "arabic": "عَجَبًا لِأَمْرِ الْمُؤْمِنِ إِنَّ أَمْرَهُ كُلَّهُ خَيْرٌ",
    "matanIndo": "Sungguh menakjubkan urusan orang mukmin! Seluruh perkaranya adalah kebaikan baginya: jika mendapat nikmat ia bersyukur maka itu baik, dan jika ditimpa musibah ia bersabar maka itu pun baik baginya.",
    "source": "HR. Muslim no. 2999",
    "hikmah": "Syukur saat lapang dan sabar saat sempit adalah dua sayap yang membuat hati mukmin selalu tenang.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-134",
    "title": "Menghargai Dua Nikmat yang Sering Dilupakan Manusia",
    "arabic": "نِعْمَتَانِ مَغْبُونٌ فِيهِمَا كَثِيرٌ مِنَ النَّاسِ: الصِّحَّةُ وَالْفَرَاغُ",
    "matanIndo": "Ada dua nikmat yang banyak manusia tertipu dan lalai di dalamnya: nikmat kesehatan dan nikmat waktu luang.",
    "source": "HR. Bukhari no. 6412",
    "hikmah": "Gunakan masa sehat dan waktu senggang sebelum datangnya sakit dan kesibukan yang menyempitkan amal.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-135",
    "title": "Manfaatkan Lima Perkara Sebelum Lima Perkara",
    "matanIndo": "Manfaatkanlah lima perkara sebelum lima perkara: masa mudamu sebelum masa tuamu, sehatmu sebelum sakitmu, kayamu sebelum miskinmu, waktu luangmu sebelum sibukmu, dan hidupmu sebelum matimu.",
    "source": "HR. Al-Hakim no. 7846 (Shahih)",
    "hikmah": "Hidup adalah modal waktu yang terus berkurang setiap detik; isi hari ini dengan karya terbaik untuk akhirat.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-136",
    "title": "Sesungguhnya Amal Itu Tergantung Niatnya",
    "arabic": "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ",
    "matanIndo": "Sesungguhnya setiap amal perbuatan tergantung pada niatnya, dan setiap orang hanya mendapatkan balasan sesuai dengan apa yang ia niatkan.",
    "source": "HR. Bukhari no. 1 & Muslim no. 1907",
    "hikmah": "Perbarui niat hanya karena Allah sebelum bekerja, belajar, dan beribadah agar setiap lelah bernilai pahala.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-137",
    "title": "Allah Melihat Hati dan Amal Bukan Rupa dan Harta",
    "arabic": "إِنَّ اللَّهَ لَا يَنْظُرُ إِلَى صُوَرِكُمْ وَأَمْوَالِكُمْ وَلَكِنْ يَنْظُرُ إِلَى قُلُوبِكُمْ وَأَعْمَالِكُمْ",
    "matanIndo": "Sesungguhnya Allah tidak memandang rupa dan harta benda kalian, melainkan Dia memandang hati dan amal perbuatan kalian.",
    "source": "HR. Muslim no. 2564",
    "hikmah": "Kemuliaan seseorang di mata Allah diukur dari kebersihan hatinya, bukan jabatan atau kemewahan fisiknya.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-138",
    "title": "Takwa Kepada Allah di Mana Saja Berada",
    "arabic": "اتَّقِ اللَّهَ حَيْثُمَا كُنْتَ، وَأَتْبِعِ السَّيِّئَةَ الْحَسَنَةَ تَمْحُهَا، وَخَالِقِ النَّاسَ بِخُلُقٍ حَسَنٍ",
    "matanIndo": "Bertakwalah kepada Allah di mana saja engkau berada, iringilah perbuatan buruk dengan perbuatan baik niscaya ia akan menghapusnya, dan pergaulilah manusia dengan akhlak yang baik.",
    "source": "HR. At-Tirmidzi no. 1987 & Ahmad (Hasan Shahih)",
    "hikmah": "Tiga pilar kesuksesan muslim: jujur merasa diawasi Allah, cepat bertaubat berbuat baik, dan santun kepada sesama.",
    "category": "akhlak"
  },
  {
    "id": "hadits-139",
    "title": "Malu adalah Sebagian dari Iman",
    "arabic": "الْحَيَاءُ شُعْبَةٌ مِنَ الْإِيمَانِ",
    "matanIndo": "Iman memiliki lebih dari tujuh puluh cabang, dan rasa malu adalah salah satu cabang yang mulia dari iman.",
    "source": "HR. Bukhari no. 9 & Muslim no. 35",
    "hikmah": "Rasa malu berbuat curang dan menyakiti orang lain menjaga martabat kemanusiaan kita.",
    "category": "akhlak"
  },
  {
    "id": "hadits-140",
    "title": "Malu Tidak Datang Kecuali Membawa Kebaikan",
    "arabic": "الْحَيَاءُ لَا يَأْتِي إِلَّا بِخَيْرٍ",
    "matanIndo": "Sifat malu itu tidak akan pernah mendatangkan sesuatu melainkan seluruhnya kebaikan.",
    "source": "HR. Bukhari no. 6117 & Muslim no. 37",
    "hikmah": "Menjaga rasa malu di hadapan Allah saat sendirian maupun di hadapan manusia melahirkan kehormatan diri.",
    "category": "akhlak"
  },
  {
    "id": "hadits-141",
    "title": "Jadilah Penyeru Kebaikan yang Memudahkan",
    "arabic": "يَسِّرُوا وَلَا تُعَسِّرُوا، وَبَشِّرُوا وَلَا تُنَفِّرُوا",
    "matanIndo": "Mudahkanlah dan jangan mempersulit, berikanlah kabar gembira dan jangan membuat orang lari menjauh.",
    "source": "HR. Bukhari no. 69 & Muslim no. 1734",
    "hikmah": "Dakwah dan nasihat yang disampaikan dengan wajah cerah serta solusi yang lembut lebih cepat menembus hati.",
    "category": "akhlak"
  },
  {
    "id": "hadits-142",
    "title": "Orang yang Menunjukkan Kebaikan Mendapat Pahala Pelakunya",
    "arabic": "مَنْ دَلَّ عَلَى خَيْرٍ فَلَهُ مِثْلُ أَجْرِ فَاعِلِهِ",
    "matanIndo": "Barangsiapa menunjukkan seseorang kepada suatu kebaikan, maka baginya pahala seperti pahala orang yang mengerjakannya.",
    "source": "HR. Muslim no. 1893",
    "hikmah": "Membagikan informasi bermanfaat, mengingatkan waktu sholat, atau mengajak teman berinfak adalah ladang pahala tanpa henti.",
    "category": "sedekah"
  },
  {
    "id": "hadits-143",
    "title": "Berkata Baik atau Diam",
    "arabic": "مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ",
    "matanIndo": "Barangsiapa beriman kepada Allah dan hari akhir, hendaklah ia berkata yang baik atau diam.",
    "source": "HR. Bukhari no. 6018 & Muslim no. 47",
    "hikmah": "Menahan jari dan lisan dari komentar menyakitkan jauh lebih selamat dan lebih mulia daripada berdebat sia-sia.",
    "category": "akhlak"
  },
  {
    "id": "hadits-144",
    "title": "Mukmin yang Kuat Lebih Dicintai Daripada yang Lemah",
    "arabic": "الْمُؤْمِنُ الْقَوِيُّ خَيْرٌ وَأَحَبُّ إِلَى اللَّهِ مِنَ الْمُؤْمِنِ الضَّعِيفِ",
    "matanIndo": "Mukmin yang kuat imannya, tekadnya, dan ikhtiarnya lebih baik dan lebih dicintai Allah daripada mukmin yang lemah, namun pada keduanya tetap ada kebaikan.",
    "source": "HR. Muslim no. 2664",
    "hikmah": "Menjaga kesehatan fisik, kecerdasan akal, dan keteguhan mental adalah bagian dari meraih cinta Allah.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-145",
    "title": "Bersungguh-sungguh pada Hal yang Bermanfaat dan Memohon Tolong Allah",
    "matanIndo": "Bersemangatlah meraih apa yang bermanfaat bagimu, mintalah pertolongan kepada Allah, dan jangan pernah bersikap lemah berputus asa.",
    "source": "HR. Muslim no. 2664",
    "hikmah": "Ikhtiar maksimal yang dipadukan dengan doa tawakal tidak akan pernah berakhir dengan penyesalan.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-146",
    "title": "Jangan Mengucapkan Kalimat Andai Kata Penyesalan",
    "matanIndo": "Jika suatu musibah menimpamu, janganlah engkau berkata: Seandainya aku berbuat begini pasti jadinya begini. Tetapi katakanlah: Qaddarallahu wa ma sya'a fa'al (Allah telah menakdirkan dan apa yang Dia kehendaki pasti terlaksana).",
    "source": "HR. Muslim no. 2664",
    "hikmah": "Berhenti menyesali masa lalu secara berlebihan; terima takdir dengan ridha dan tatap hari esok dengan rencana baru.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-147",
    "title": "Mencintai Saudara Seiman Seperti Mencintai Diri Sendiri",
    "arabic": "لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ",
    "matanIndo": "Tidak sempurna iman salah seorang di antara kalian hingga ia mencintai kebaikan untuk saudaranya sebagaimana ia mencintai hal tersebut untuk dirinya sendiri.",
    "source": "HR. Bukhari no. 13 & Muslim no. 45",
    "hikmah": "Empati tulus menghilangkan iri hati saat melihat saudara lain berhasil dan mendorong kita turut berbahagia.",
    "category": "akhlak"
  },
  {
    "id": "hadits-148",
    "title": "Kelezatan Iman yang Dirasakan Hamba Sejati",
    "matanIndo": "Ada tiga perkara yang barangsiapa memilikinya akan merasakan manisnya iman: Allah dan Rasul-Nya lebih ia cintai dari segala sesuatu, ia mencintai seseorang semata karena Allah, dan ia benci kembali ke kekufuran.",
    "source": "HR. Bukhari no. 16 & Muslim no. 43",
    "hikmah": "Iman bukan sekadar status, ia memiliki cita rasa manis dan damai ketika Allah menjadi prioritas utama hidup kita.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-149",
    "title": "Menuntut Ilmu dengan Niat Ikhlas Bukan Untuk Berbangga",
    "matanIndo": "Janganlah kalian mencari ilmu untuk berdebat dengan orang bodoh, membanggakan diri di hadapan ulama, atau memalingkan wajah manusia kepada kalian.",
    "source": "HR. Ibnu Majah no. 253 & At-Tirmidzi",
    "hikmah": "Tujuan ilmu adalah mengenal Allah, memperbaiki diri sendiri, dan memberi solusi bagi umat.",
    "category": "quran"
  },
  {
    "id": "hadits-150",
    "title": "Cintailah Dunia Sekadarnya dan Jadilah Orang Asing yang Bersiap Pulang",
    "matanIndo": "Jadilah engkau di dunia ini seakan-akan orang asing atau seorang pengembara yang sedang melintas.",
    "source": "HR. Bukhari no. 6416",
    "hikmah": "Kesadaran bahwa dunia hanyalah persinggahan membuat hati tidak terperosok dalam keserakahan dan lebih ringan berbagi.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-151",
    "title": "Tangan di Atas Lebih Baik Daripada Tangan di Bawah",
    "arabic": "الْيَدُ الْعُلْيَا خَيْرٌ مِنَ الْيَدِ السُّفْلَى",
    "matanIndo": "Tangan yang di atas (yang memberi) lebih baik daripada tangan yang di bawah (yang meminta-minta).",
    "source": "HR. Bukhari no. 1429 & Muslim no. 1033",
    "hikmah": "Bekerja keras mencari rezeki halal agar bisa menjadi pemberi manfaat adalah mentalitas mulia dalam Islam.",
    "category": "sedekah"
  },
  {
    "id": "hadits-152",
    "title": "Berlindunglah dari Api Neraka Meski Dengan Separuh Kurma",
    "arabic": "اتَّقُوا النَّارَ وَلَوْ بِشِقِّ تَمْرَةٍ",
    "matanIndo": "Lindungilah diri kalian dari api neraka walaupun hanya dengan bersedekah separuh butir kurma.",
    "source": "HR. Bukhari no. 1417 & Muslim no. 1016",
    "hikmah": "Jangan menunda sedekah karena merasa jumlahnya kecil; di sisi Allah keikhlasan lebih berat timbangannya daripada nominal.",
    "category": "sedekah"
  },
  {
    "id": "hadits-153",
    "title": "Sedekah Memadamkan Murka Allah dan Dosa Seperti Air Memadamkan Api",
    "arabic": "الصَّدَقَةُ تُطْفِئُ الْخَطِيئَةَ كَمَا يُطْفِئُ الْمَاءُ النَّارَ",
    "matanIndo": "Sedekah itu dapat memadamkan kesalahan dan dosa sebagaimana air memadamkan api.",
    "source": "HR. At-Tirmidzi no. 2616 & Ahmad (Shahih)",
    "hikmah": "Jika kita merasa banyak khilaf di hari ini, segera tutupi dengan sedekah tulus kepada orang yang membutuhkan.",
    "category": "sedekah"
  },
  {
    "id": "hadits-154",
    "title": "Naungan Allah di Padang Mahsyar bagi Pemberi Sedekah Sembunyi-sembunyi",
    "matanIndo": "Ada tujuh golongan yang akan dinaungi Allah di bawah naungan-Nya pada hari tiada naungan selain naungan-Nya, di antaranya seseorang yang bersedekah dengan sembunyi-sembunyi hingga tangan kirinya tidak mengetahui apa yang diinfakkan tangan kanannya.",
    "source": "HR. Bukhari no. 660 & Muslim no. 1031",
    "hikmah": "Kebaikan yang dirahasiakan dari sorotan manusia memelihara keikhlasan hati dan membuahkan naungan abadi.",
    "category": "sedekah"
  },
  {
    "id": "hadits-155",
    "title": "Setiap Pagi Dua Malaikat Mendoakan Orang yang Berinfak",
    "matanIndo": "Tidak ada satu hari pun yang dilalui seorang hamba pada pagi harinya kecuali ada dua malaikat yang turun; salah satunya berdoa: Ya Allah berikanlah ganti bagi orang yang berinfak.",
    "source": "HR. Bukhari no. 1442 & Muslim no. 1010",
    "hikmah": "Mengawali pagi dengan menyisihkan sedekah mengundang doa langsung malaikat agar Allah mengganti dengan rezeki lebih berkah.",
    "category": "sedekah"
  },
  {
    "id": "hadits-156",
    "title": "Sedekah Terbaik Adalah Saat Sehat dan Sangat Mencintai Harta",
    "matanIndo": "Sedekah yang paling besar pahalanya adalah engkau bersedekah ketika masih sehat, terasa berat melepasnya, takut miskin, dan berharap kaya.",
    "source": "HR. Bukhari no. 1419 & Muslim no. 1032",
    "hikmah": "Memberi ketika diri sendiri juga memiliki kebutuhan membuktikan bahwa kepercayaan kita kepada janji Allah melampaui rasa takut.",
    "category": "sedekah"
  },
  {
    "id": "hadits-157",
    "title": "Allah Menolong Hamba Selama Hamba Menolong Saudaranya",
    "arabic": "وَاللَّهُ فِي عَوْنِ الْعَبْدِ مَا كَانَ الْعَبْدُ فِي عَوْنِ أَخِيهِ",
    "matanIndo": "Allah senantiasa menolong seorang hamba selama hamba tersebut menolong saudaranya.",
    "source": "HR. Muslim no. 2699",
    "hikmah": "Cara tercepat mengundang pertolongan Allah atas masalah kita sendiri adalah dengan membantu kesulitan orang lain.",
    "category": "sedekah"
  },
  {
    "id": "hadits-158",
    "title": "Melapangkan Kesulitan Duniawi Saudara Mendapat Kelapangan di Akhirat",
    "matanIndo": "Barangsiapa melapangkan satu kesusahan dunia dari seorang mukmin, maka Allah akan melapangkan darinya satu kesusahan di hari kiamat.",
    "source": "HR. Muslim no. 2699",
    "hikmah": "Kemurahan hati menolong orang yang terhimpit utang atau kesusahan menjadi penjamin pertolongan di hari paling genting.",
    "category": "sedekah"
  },
  {
    "id": "hadits-159",
    "title": "Menyembunyikan Aib Saudara Seiman",
    "matanIndo": "Barangsiapa menutupi aib seorang muslim di dunia, niscaya Allah akan menutupi aibnya di dunia dan di akhirat.",
    "source": "HR. Muslim no. 2699",
    "hikmah": "Tidak ikut menyebarkan gosip atau kekurangan orang lain adalah sedekah kehormatan yang menjaga aib kita sendiri.",
    "category": "akhlak"
  },
  {
    "id": "hadits-160",
    "title": "Keutamaan Sedekah Kepada Kerabat Dekat Mendapat Dua Pahala",
    "matanIndo": "Sedekah kepada orang miskin bernilai satu sedekah, sedangkan sedekah kepada kerabat bernilai dua: pahala sedekah dan pahala menyambung silaturahim.",
    "source": "HR. At-Tirmidzi no. 658 & An-Nasa'i no. 2582 (Shahih)",
    "hikmah": "Prioritaskan memperhatikan keluarga dan saudara terdekat yang sedang kesulitan sebelum membantu yang jauh.",
    "category": "sedekah"
  },
  {
    "id": "hadits-161",
    "title": "Menyantuni Anak Yatim Bersama Nabi di Surga",
    "matanIndo": "Aku dan orang yang menanggung anak yatim di dalam surga nanti seperti ini (beliau mengisyaratkan jari telunjuk dan jari tengah serta merenggangkan keduanya sedikit).",
    "source": "HR. Bukhari no. 5304",
    "hikmah": "Menjadi penopang pendidikan, kasih sayang, dan kebutuhan anak yatim membuka kedekatan istimewa bersama Rasulullah SAW.",
    "category": "sedekah"
  },
  {
    "id": "hadits-162",
    "title": "Usaplah Kepala Anak Yatim untuk Melembutkan Hati yang Keras",
    "matanIndo": "Jika engkau ingin hatimu menjadi lembut dan hajatmu tercapai, kasihilah anak yatim, usaplah kepalanya dengan lembut, dan berilah ia makan dari makananmu.",
    "source": "HR. Ahmad no. 7576 & Ath-Thabrani (Hasan)",
    "hikmah": "Kasih sayang kepada anak yatim adalah obat mujarab bagi hati yang terasa kering dan gersang.",
    "category": "sedekah"
  },
  {
    "id": "hadits-163",
    "title": "Penyantun Janda dan Fakir Miskin Seperti Mujahid dan Ahli Tahajud",
    "matanIndo": "Orang yang berusaha menanggung kehidupan para janda dan orang miskin adalah seperti orang yang berjihad di jalan Allah atau seperti orang yang sholat malam terus-menerus tanpa lelah dan berpuasa tanpa berbuka.",
    "source": "HR. Bukhari no. 5353 & Muslim no. 2982",
    "hikmah": "Kepedulian sosial menolong keluarga dhuafa setara dengan puncak ibadah mahdhah yang berat.",
    "category": "sedekah"
  },
  {
    "id": "hadits-164",
    "title": "Nafkah Halal untuk Keluarga Adalah Sedekah Terbaik",
    "matanIndo": "Satu dinar yang engkau infakkan di jalan Allah, satu dinar untuk membebaskan budak, satu dinar untuk orang miskin, dan satu dinar yang engkau nafkahkan untuk keluargamu; yang paling besar pahalanya adalah yang engkau nafkahkan untuk keluargamu.",
    "source": "HR. Muslim no. 995",
    "hikmah": "Keringat ayah dan ibu yang mencari nafkah halal bagi rumah tangga tercatat sebagai sedekah berpahala besar di sisi Allah.",
    "category": "sedekah"
  },
  {
    "id": "hadits-165",
    "title": "Memberi Makan dengan Penuh Ketulusan Adalah Amalan Terbaik dalam Islam",
    "matanIndo": "Seseorang bertanya kepada Nabi SAW: Amalan Islam apakah yang terbaik? Beliau menjawab: Engkau memberi makan orang lain dan mengucapkan salam kepada orang yang engkau kenal maupun tidak engkau kenal.",
    "source": "HR. Bukhari no. 12 & Muslim no. 39",
    "hikmah": "Berbagi hidangan hangat kepada tetangga, rekan kerja, atau musafir melembutkan hati dan menyebarkan kasih sayang.",
    "category": "sedekah"
  },
  {
    "id": "hadits-166",
    "title": "Sedekah Terindah bagi Orang Haus adalah Memberi Air Minum",
    "matanIndo": "Sa'ad bin Ubadah bertanya: Wahai Rasulullah, ibuku telah wafat, sedekah apakah yang paling utama? Beliau menjawab: Air minum.",
    "source": "HR. Abu Dawud no. 1679 & An-Nasa'i no. 3666 (Hasan)",
    "hikmah": "Menyediakan air minum atau ikut membangun sumber air bersih menjadi amal jariyah atas nama orang tua tercinta.",
    "category": "sedekah"
  },
  {
    "id": "hadits-167",
    "title": "Menghilangkan Gangguan di Jalan Termasuk Cabang Iman dan Sedekah",
    "matanIndo": "Menyingkirkan duri atau gangguan dari jalanan umum adalah bagian dari sedekah.",
    "source": "HR. Bukhari no. 2989 & Muslim no. 1009",
    "hikmah": "Merapikan batu, pecahan kaca, atau membuang sampah pada tempatnya demi keselamatan orang lain terhitung ibadah.",
    "category": "sedekah"
  },
  {
    "id": "hadits-168",
    "title": "Kalimat yang Baik Adalah Sedekah",
    "arabic": "وَالْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ",
    "matanIndo": "Perkataan yang baik, santun, dan menyejukkan hati adalah sedekah.",
    "source": "HR. Bukhari no. 2989 & Muslim no. 1009",
    "hikmah": "Meskipun kantong sedang kosong, ucapan terima kasih, pujian tulus, dan semangat kepada sesama tetap berbuah pahala sedekah.",
    "category": "sedekah"
  },
  {
    "id": "hadits-169",
    "title": "Menanam Pohon atau Tanaman yang Dimanfaatkan Makhluk Hidup Adalah Sedekah",
    "matanIndo": "Tidaklah seorang muslim menanam satu pohon atau menabur benih tanaman, lalu dimakan oleh burung, manusia, atau binatang ternak, melainkan semua itu menjadi sedekah baginya.",
    "source": "HR. Bukhari no. 2320 & Muslim no. 1553",
    "hikmah": "Merawat lingkungan dan menanam tumbuhan produktif merupakan amal jariyah ekologis yang dicintai Islam.",
    "category": "sedekah"
  },
  {
    "id": "hadits-170",
    "title": "Menyayangi Hewan Mengundang Ampunan Allah",
    "matanIndo": "Pada setiap makhluk bernyawa yang memiliki hati yang basah terdapat pahala apabila engkau berbuat baik kepadanya.",
    "source": "HR. Bukhari no. 2363 & Muslim no. 2244",
    "hikmah": "Memberi makan dan minum hewan yang kehausan serta tidak menyiksanya mengundang rahmat luas dari Sang Pencipta.",
    "category": "sedekah"
  },
  {
    "id": "hadits-171",
    "title": "Berbuat Baik Walau Hanya dengan Wajah Berseri-seri",
    "arabic": "لَا تَحْقِرَنَّ مِنَ الْمَعْرُوفِ شَيْئًا، وَلَوْ أَنْ تَلْقَى أَخَاكَ بِوَجْهٍ طَلْقٍ",
    "matanIndo": "Jangan sekali-kali engkau meremehkan kebaikan sekecil apa pun, meskipun hanya dengan menemui saudaramu dengan wajah yang berseri-seri.",
    "source": "HR. Muslim no. 2626",
    "hikmah": "Sikap hangat dan senyuman tulus bisa menjadi penguat jiwa bagi seseorang yang sedang memikul beban berat.",
    "category": "akhlak"
  },
  {
    "id": "hadits-172",
    "title": "Sedekah Setiap Hari Dengan Mengucap Tasbih dan Mengajak Kebaikan",
    "matanIndo": "Setiap ruas tulang manusia wajib disedekahi setiap hari: setiap tasbih adalah sedekah, setiap tahmid sedekah, setiap tahlil sedekah, mengajak kebaikan sedekah, dan mencegah kemungkaran adalah sedekah.",
    "source": "HR. Muslim no. 720 & no. 1006",
    "hikmah": "Islam membuka pintu sedekah seluas-luasnya bagi si kaya maupun si miskin setiap hari.",
    "category": "sedekah"
  },
  {
    "id": "hadits-173",
    "title": "Memberi Tangguh atau Mengikhlaskan Hutang Orang yang Kesulitan",
    "matanIndo": "Barangsiapa memberi kelonggaran waktu kepada orang yang kesulitan membayar hutang atau menggugurkan hutangnya, maka Allah akan menaunginya dalam naungan Arsy-Nya pada hari kiamat.",
    "source": "HR. Muslim no. 3006 & At-Tirmidzi no. 1306",
    "hikmah": "Kebaikan kepada peminjam yang jujur namun benar-benar kesulitan adalah akhlak pedagang mulia.",
    "category": "sedekah"
  },
  {
    "id": "hadits-174",
    "title": "Pinjaman Tanpa Riba Bernilai Separuh Sedekah",
    "matanIndo": "Tidaklah seorang muslim memberi pinjaman kepada muslim lainnya sebanyak dua kali melainkan salah satunya bernilai seperti sedekah.",
    "source": "HR. Ibnu Majah no. 2430 & Ibnu Hibban (Hasan)",
    "hikmah": "Membantu modal atau kebutuhan mendesak saudara tanpa mengambil keuntungan tambahan mendatangkan berkah besar.",
    "category": "sedekah"
  },
  {
    "id": "hadits-175",
    "title": "Jangan Takut Miskin Karena Bersedekah: Infakkanlah Niscaya Allah Mengganti",
    "matanIndo": "Allah Ta'ala berfirman: Berinfaklah wahai anak Adam, niscaya Aku akan berinfak (memberi ganti) kepadamu.",
    "source": "HR. Bukhari no. 5352 & Muslim no. 993",
    "hikmah": "Perbendaharaan Allah tidak pernah berkurang; tangan yang rajin berbagi tidak akan pernah dibiarkan kelaparan.",
    "category": "sedekah"
  },
  {
    "id": "hadits-176",
    "title": "Menghindari Sifat Kikir yang Membinasakan Umat",
    "matanIndo": "Jauhilah sifat kikir, karena kekikiran itulah yang membinasakan umat-umat sebelum kalian hingga mendorong mereka menumpahkan darah dan menghalalkan kehormatan.",
    "source": "HR. Muslim no. 2578",
    "hikmah": "Melatih diri rutin memberi adalah terapi penyembuh sifat serakah dan cinta harta berlebihan.",
    "category": "sedekah"
  },
  {
    "id": "hadits-177",
    "title": "Hadiah Saling Menumbuhkan Cinta di Antara Sesama",
    "arabic": "تَهَادُوا تَحَابُّوا",
    "matanIndo": "Saling memberilah hadiah kalian, niscaya kalian akan saling mencintai satu sama lain.",
    "source": "HR. Al-Bukhari dalam Al-Adab Al-Mufrad no. 594 (Hasan)",
    "hikmah": "Bingkisan sederhana kepada tetangga, pasangan, atau sahabat mencairkan kebekuan dan mempererat kasih sayang.",
    "category": "sedekah"
  },
  {
    "id": "hadits-178",
    "title": "Tidak Meremehkan Pemberian Kecil Tetangga",
    "matanIndo": "Wahai para wanita muslimah, janganlah seorang tetangga meremehkan pemberian untuk tetangganya meskipun hanya berupa kikil kambing.",
    "source": "HR. Bukhari no. 2566 & Muslim no. 1030",
    "hikmah": "Nilai sebuah bingkisan bukan terletak pada mahalnya harga, melainkan pada perhatian dan persaudaraan di baliknya.",
    "category": "sedekah"
  },
  {
    "id": "hadits-179",
    "title": "Menyambut Tamu dengan Penuh Kehormatan",
    "matanIndo": "Barangsiapa beriman kepada Allah dan hari akhir, hendaklah ia memuliakan tamunya.",
    "source": "HR. Bukhari no. 6018 & Muslim no. 47",
    "hikmah": "Kehadiran tamu membawa rezeki dan ampunan; sambutlah dengan senyum tulus dan jamuan terbaik semampu kita.",
    "category": "akhlak"
  },
  {
    "id": "hadits-180",
    "title": "Kewajiban Menolong Orang yang Terzalimi dan Mencegah Pelakunya",
    "matanIndo": "Tolonglah saudaramu baik yang berbuat zalim maupun yang dizalimi. Sahabat bertanya: Bagaimana menolong orang yang zalim? Beliau menjawab: Engkau cegah dan halangi ia dari kezalimannya.",
    "source": "HR. Bukhari no. 2444",
    "hikmah": "Cinta sejati kepada teman bukan membiarkannya salah, melainkan mencegahnya sebelum ia terjatuh ke dalam dosa.",
    "category": "akhlak"
  },
  {
    "id": "hadits-181",
    "title": "Mendamaikan Dua Pihak yang Berselisih Lebih Utama dari Puasa Sunnah",
    "matanIndo": "Maukah kalian aku beritahu derajat yang lebih utama daripada derajat puasa, sholat, dan sedekah? Mereka menjawab: Tentu. Beliau bersabda: Mendamaikan dua pihak yang sedang berselisih.",
    "source": "HR. Abu Dawud no. 4919 & At-Tirmidzi no. 2509 (Shahih)",
    "hikmah": "Menjadi jembatan perdamaian dalam keluarga dan masyarakat mencegah perpecahan yang merusak agama.",
    "category": "akhlak"
  },
  {
    "id": "hadits-182",
    "title": "Menghibur Hati Saudara dan Membawa Kegembiraan",
    "matanIndo": "Amalan yang paling dicintai Allah adalah kebahagiaan yang engkau masukkan ke dalam hati seorang muslim, atau engkau hilangkan kesusahannya, atau engkau lunasi hutangnya, atau engkau hilangkan rasa laparnya.",
    "source": "HR. Ath-Thabrani dalam Al-Ausath no. 6026 (Hasan)",
    "hikmah": "Berusaha membuat satu orang tersenyum lega hari ini adalah ibadah sosial bernilai tinggi di sisi Allah.",
    "category": "sedekah"
  },
  {
    "id": "hadits-183",
    "title": "Kekayaan Sejati Adalah Kekayaan Hati yang Qana'ah",
    "arabic": "لَيْسَ الْغِنَى عَنْ كَثْرَةِ الْعَرَضِ، وَلَكِنَّ الْغِنَى غِنَى النَّفْسِ",
    "matanIndo": "Bukanlah kekayaan itu diukur dengan banyaknya harta benda duniawi, akan tetapi kekayaan sejati adalah rasa cukup dan kaya di dalam jiwa.",
    "source": "HR. Bukhari no. 6446 & Muslim no. 1051",
    "hikmah": "Hati yang merasa cukup akan mudah berbagi meski berharta sederhana, sementara hati yang rakus selalu merasa kurang meski bergelimang emas.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-184",
    "title": "Beruntunglah Orang yang Diberi Hidayah Islam dan Rezeki Cukup",
    "matanIndo": "Sungguh beruntung orang yang masuk Islam, diberi rezeki yang cukup, dan Allah menjadikannya merasa puas (qana'ah) dengan apa yang Dia berikan kepadanya.",
    "source": "HR. Muslim no. 1054",
    "hikmah": "Rasa cukup membuat hidup terasa tenang, jauh dari kecemasan, dan penuh rasa terima kasih kepada Allah.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-185",
    "title": "Melihat ke Bawah dalam Urusan Harta, Melihat ke Atas dalam Urusan Ibadah",
    "matanIndo": "Lihatlah kepada orang yang berada di bawah kalian (dalam hal dunia dan rupa) dan jangan melihat kepada orang yang berada di atas kalian, karena hal itu lebih menjaga kalian agar tidak meremehkan nikmat Allah.",
    "source": "HR. Bukhari no. 6490 & Muslim no. 2963",
    "hikmah": "Mengubah sudut pandang ini menyembuhkan keluh kesah seketika dan menumbuhkan syukur yang mendalam.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-186",
    "title": "Harta Sesungguhnya Adalah yang Telah Disumbangkan di Jalan Allah",
    "matanIndo": "Harta anak Adam yang sejati hanyalah tiga: apa yang ia makan lalu habis, apa yang ia pakai lalu usang, dan apa yang ia sedekahkan lalu kekal abadi menjadi tabungan akhiratnya.",
    "source": "HR. Muslim no. 2958",
    "hikmah": "Semua saldo yang tersimpan kelak ditinggalkan untuk ahli waris, kecuali apa yang telah kita kirimkan ke surga lewat sedekah.",
    "category": "sedekah"
  },
  {
    "id": "hadits-187",
    "title": "Keutamaan Membayar Upah Pekerja Sebelum Keringatnya Kering",
    "arabic": "أَعْطُوا الْأَجِيرَ أَجْرَهُ قَبْلَ أَنْ يَجِفَّ عَرَقُهُ",
    "matanIndo": "Berikanlah upah pekerja sebelum keringatnya mengering.",
    "source": "HR. Ibnu Majah no. 2443 (Shahih)",
    "hikmah": "Islam sangat menjunjung keadilan ekonomi dan menghargai jerih payah setiap pekerja tanpa menunda haknya.",
    "category": "akhlak"
  },
  {
    "id": "hadits-188",
    "title": "Menjaga Amanah dalam Jual Beli dengan Kejujuran",
    "matanIndo": "Penjual dan pembeli memiliki hak pilih selama belum berpisah; jika keduanya jujur dan menjelaskan kondisi barang, maka jual beli mereka diberkahi.",
    "source": "HR. Bukhari no. 2079 & Muslim no. 1532",
    "hikmah": "Keberkahan rezeki datang dari transaksi yang transparan, tidak menyembunyikan cacat barang, dan saling ridha.",
    "category": "akhlak"
  },
  {
    "id": "hadits-189",
    "title": "Pedagang yang Jujur dan Amanah Bersama Para Nabi di Surga",
    "matanIndo": "Pedagang yang jujur lagi amanah kelak akan dikumpulkan bersama para nabi, orang-orang shiddiq, dan para syuhada.",
    "source": "HR. At-Tirmidzi no. 1209 (Hasan)",
    "hikmah": "Berbisnis secara jujur di pasar atau kantor adalah jalan pintas menuju derajat spiritual tertinggi.",
    "category": "akhlak"
  },
  {
    "id": "hadits-190",
    "title": "Makanan Paling Berkah adalah Hasil Usaha Tangan Sendiri",
    "matanIndo": "Tidaklah seseorang memakan makanan yang lebih baik daripada makanan yang berasal dari hasil jerih payah tangannya sendiri.",
    "source": "HR. Bukhari no. 2072",
    "hikmah": "Bekerja keras dengan profesi halal apa pun jauh lebih terhormat daripada bergantung pada belas kasihan orang lain.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-191",
    "title": "Zakat Menyucikan Harta dan Tidak Menguranginya",
    "matanIndo": "Tidaklah suatu harta bercampur dengan sedekah atau zakat melainkan zakat itu pasti akan menyucikannya dan mengembangkannya.",
    "source": "HR. Muslim no. 2588 & Al-Baihaqi",
    "hikmah": "Menunaikan zakat mal dan zakat fitrah membersihkan hak fakir miskin yang menempel pada harta kita.",
    "category": "sedekah"
  },
  {
    "id": "hadits-192",
    "title": "Kedermawanan Rasulullah SAW di Bulan Ramadhan Bagai Angin Berhembus",
    "matanIndo": "Rasulullah SAW adalah manusia paling dermawan, dan beliau jauh lebih dermawan lagi ketika memasuki bulan Ramadhan saat Jibril menemui beliau.",
    "source": "HR. Bukhari no. 6 & Muslim no. 2308",
    "hikmah": "Meneladani kedermawanan Nabi dengan memperbanyak berbagi di bulan suci dan di waktu lapang.",
    "category": "sedekah"
  },
  {
    "id": "hadits-193",
    "title": "Menjamu Anak Yatim dan Tetangga dari Masakan Rumah",
    "matanIndo": "Apabila engkau memasak kuah daging, perbanyaklah kuahnya dan perhatikanlah tetanggamu.",
    "source": "HR. Muslim no. 2625",
    "hikmah": "Keharuman masakan rumah kita sebaiknya tidak membuat tetangga di sebelah hanya menelan air liur karena tidak kebagian.",
    "category": "sedekah"
  },
  {
    "id": "hadits-194",
    "title": "Doa Ketika Melihat Orang Tertimpa Musibah",
    "matanIndo": "Segala puji bagi Allah yang telah menyelamatkanku dari musibah yang menimpamu dan melebihkanku atas banyak makhluk-Nya.",
    "source": "HR. At-Tirmidzi no. 3432 (Hasan)",
    "hikmah": "Ucapkan doa ini pelan di dalam hati agar terhindar dari kesombongan dan tetap bersyukur atas nikmat sehat.",
    "category": "dzikir"
  },
  {
    "id": "hadits-195",
    "title": "Mengunjungi Orang Sakit Mengundang 70 Ribu Malaikat Mendoakan",
    "matanIndo": "Tidaklah seorang muslim menjenguk saudaranya yang sakit pada pagi hari kecuali tujuh puluh ribu malaikat bershalawat mendoakannya hingga sore hari.",
    "source": "HR. At-Tirmidzi no. 969 & Abu Dawud no. 3098 (Shahih)",
    "hikmah": "Meluangkan 15 menit menjenguk sahabat atau kerabat yang terbaring sakit meringankan duka mereka sekaligus mengundang doa puluhan ribu malaikat.",
    "category": "sedekah"
  },
  {
    "id": "hadits-196",
    "title": "Mengantar Jenazah hingga Pemakaman Berbuah Pahala Dua Qirath",
    "matanIndo": "Barangsiapa menyaksikan jenazah hingga mensholatkannya maka baginya satu qirath, dan barangsiapa menyaksikannya hingga dimakamkan maka baginya dua qirath sebesar dua gunung besar.",
    "source": "HR. Bukhari no. 1325 & Muslim no. 945",
    "hikmah": "Hadir bertakziah, mensholatkan, dan mengiringi saudara yang wafat adalah wujud empati terakhir sekaligus pengingat kematian.",
    "category": "sedekah"
  },
  {
    "id": "hadits-197",
    "title": "Menjaga Hak-hak Sesama Muslim dalam Pergaulan",
    "matanIndo": "Hak seorang muslim terhadap muslim lainnya ada enam: apabila engkau bertemu ucapkanlah salam, apabila ia mengundang penuhilah, apabila meminta nasihat berilah nasihat, apabila bersin dan memuji Allah doakanlah, apabila sakit jenguklah, dan apabila wafat iringilah.",
    "source": "HR. Muslim no. 2162",
    "hikmah": "Enam adab sosial ini membangun ikatan masyarakat muslim yang hangat, saling peduli, dan penuh cinta.",
    "category": "akhlak"
  },
  {
    "id": "hadits-198",
    "title": "Memberi Makan Saudara yang Lapar dan Mengobati Kesedihannya",
    "matanIndo": "Sesungguhnya Allah Ta'ala berfirman pada hari kiamat: Wahai anak Adam, Aku meminta makan kepadamu namun engkau tidak memberi-Ku makan. Hamba berkata: Bagaimana aku memberi-Mu makan? Allah berfirman: Tidakkah engkau tahu bahwa hamba-Ku fulan kelaparan lalu engkau tidak memberinya makan?",
    "source": "HR. Muslim no. 2569",
    "hikmah": "Membantu kaum dhuafa yang kelaparan dan menengok orang sakit menempatkan kita dekat dengan keridhaan Allah SWT.",
    "category": "sedekah"
  },
  {
    "id": "hadits-199",
    "title": "Sedekah Tersembunyi Menjauhkan Bala dan Kematian Buruk",
    "matanIndo": "Sesungguhnya sedekah yang dilakukan dengan sembunyi-sembunyi memadamkan kemurkaan Rabb.",
    "source": "HR. Ath-Thabrani dalam Al-Kabir no. 8014 (Shahih)",
    "hikmah": "Berbagi tanpa diketahui orang lain menjadi perisai diri dan keluarga dari musibah yang tak terduga.",
    "category": "sedekah"
  },
  {
    "id": "hadits-200",
    "title": "Jangan Menolak Peminta dengan Kata Kasar",
    "matanIndo": "Berilah orang yang meminta walaupun hanya dengan kuku kambing yang terbakar (sesuatu yang kecil), dan janganlah menolaknya dengan ucapan yang menyakitkan.",
    "source": "HR. Ahmad no. 16669 & An-Nasa'i no. 2566 (Shahih)",
    "hikmah": "Jika belum bisa membantu dengan materi, tetaplah memuliakan perasaan orang yang membutuhkan dengan kata-kata santun.",
    "category": "sedekah"
  },
  {
    "id": "hadits-201",
    "title": "Membangun Sumur atau Sumber Air sebagai Wakaf Jariyah",
    "matanIndo": "Siapa yang menggali sumur Raumah, maka baginya surga. Lalu Utsman bin Affan pun membeli dan mewakafkannya untuk kaum muslimin.",
    "source": "HR. Bukhari no. 2778",
    "hikmah": "Wakaf fasilitas umum yang terus dipakai orang banyak menjadi sungai pahala abadi yang tak pernah kering.",
    "category": "sedekah"
  },
  {
    "id": "hadits-202",
    "title": "Keutamaan Memberi Berbuka Orang yang Berpuasa",
    "matanIndo": "Barangsiapa memberi makan berbuka orang yang berpuasa, maka baginya pahala semisal orang yang berpuasa tersebut tanpa mengurangi pahala orang yang berpuasa itu sedikit pun.",
    "source": "HR. At-Tirmidzi no. 807 & Ibnu Majah no. 1746 (Shahih)",
    "hikmah": "Menyediakan sebungkus makanan atau seteguk air manis bagi orang berpuasa menggandakan pahala ibadah kita berlipat-lipat.",
    "category": "sedekah"
  },
  {
    "id": "hadits-203",
    "title": "Harta yang Paling Mulia adalah Harta di Tangan Orang Sholeh",
    "arabic": "نِعْمَ الْمَالُ الصَّالِحُ لِلْمَرْءِ الصَّالِحِ",
    "matanIndo": "Sebaik-baik harta yang baik adalah yang berada di tangan hamba yang sholeh.",
    "source": "HR. Ahmad no. 17763 & Ibnu Hibban (Shahih)",
    "hikmah": "Islam tidak memusuhi kekayaan; harta di tangan orang bertakwa menjadi mesin penyebar manfaat bagi agama dan sesama.",
    "category": "sedekah"
  },
  {
    "id": "hadits-204",
    "title": "Tidak Ada Hari yang Berlalu Tanpa Sedekah Kebaikan",
    "matanIndo": "Atas setiap orang muslim ada kewajiban bersedekah setiap hari. Jika ia tidak punya harta, bekerjalah dengan tangannya lalu memberi manfaat bagi dirinya dan bersedekah; jika tidak mampu, tolonglah orang yang kesusahan; jika tidak bisa, berbuatlah kebaikan dan tahan diri dari keburukan.",
    "source": "HR. Bukhari no. 1445 & Muslim no. 1008",
    "hikmah": "Berbuat baik dan menahan diri agar tidak merugikan siapa pun sudah dihitung sedekah harian oleh Allah.",
    "category": "sedekah"
  },
  {
    "id": "hadits-205",
    "title": "Keutamaan Membela Kehormatan Saudara di Saat Tidak Ada",
    "matanIndo": "Barangsiapa membela kehormatan saudaranya ketika ia tidak hadir di tempat itu, niscaya Allah akan membebaskan wajahnya dari api neraka pada hari kiamat.",
    "source": "HR. At-Tirmidzi no. 1931 & Ahmad (Shahih)",
    "hikmah": "Ketika orang lain menggunjing teman kita, membela nama baiknya dengan santun menjaga persaudaraan sekaligus menyelamatkan diri dari api neraka.",
    "category": "akhlak"
  },
  {
    "id": "hadits-206",
    "title": "Menjaga Persatuan Umat Seperti Satu Bangunan Kokoh",
    "arabic": "الْمُؤْمِنُ لِلْمُؤْمِنِ كَالْبُنْيَانِ يَشُدُّ بَعْضُهُ بَعْضًا",
    "matanIndo": "Orang mukmin bagi mukmin lainnya bagaikan satu bangunan yang bagian-bagiannya saling menguatkan satu sama lain.",
    "source": "HR. Bukhari no. 481 & Muslim no. 2585",
    "hikmah": "Kekuatan umat terletak pada kolaborasi dan saling menopang kelemahan, bukan saling menjatuhkan.",
    "category": "akhlak"
  },
  {
    "id": "hadits-207",
    "title": "Perumpamaan Kasih Sayang Umat Seperti Satu Tubuh",
    "matanIndo": "Perumpamaan kaum mukminin dalam saling mencintai, mengasihi, dan menyayangi adalah seperti satu tubuh; apabila satu anggota tubuh sakit, seluruh tubuh ikut merasakan demam dan tidak bisa tidur.",
    "source": "HR. Bukhari no. 6011 & Muslim no. 2586",
    "hikmah": "Kepedulian terhadap penderitaan saudara di mana pun berada adalah barometer hidupnya nurani keimanan.",
    "category": "akhlak"
  },
  {
    "id": "hadits-208",
    "title": "Jangan Saling Mendengki, Membenci, dan Memutus Hubungan",
    "matanIndo": "Janganlah kalian saling membenci, jangan saling mendengki, jangan saling membelakangi, dan jadilah hamba-hamba Allah yang bersaudara.",
    "source": "HR. Bukhari no. 6065 & Muslim no. 2559",
    "hikmah": "Membersihkan dada dari dengki membuat hidup lebih ringan dan persahabatan lebih awet.",
    "category": "akhlak"
  },
  {
    "id": "hadits-209",
    "title": "Haramnya Mendiamkan Saudara Lebih dari Tiga Hari",
    "matanIndo": "Tidak halal bagi seorang muslim mendiamkan saudaranya lebih dari tiga malam; keduanya bertemu lalu yang satu berpaling dan yang lain berpaling, dan yang terbaik di antara keduanya adalah yang memulai mengucapkan salam.",
    "source": "HR. Bukhari no. 6077 & Muslim no. 2560",
    "hikmah": "Mengambil inisiatif menyapa lebih dulu saat terjadi salah paham bukanlah kelemahan, melainkan kemuliaan jiwa.",
    "category": "akhlak"
  },
  {
    "id": "hadits-210",
    "title": "Memberi Syafaat atau Rekomendasi Baik bagi Saudara",
    "matanIndo": "Berilah pertolongan melalui perantaraan baik kalian kepada sesama, niscaya kalian akan diberi pahala, dan Allah menetapkan lewat lisan Nabi-Nya apa yang Dia kehendaki.",
    "source": "HR. Bukhari no. 1432 & Muslim no. 2627",
    "hikmah": "Menghubungkan teman yang mencari pekerjaan halal dengan pihak yang membutuhkan adalah sedekah jaringan kebaikan.",
    "category": "sedekah"
  },
  {
    "id": "hadits-211",
    "title": "Berbuat Baik Kepada Orang yang Pernah Berbuat Baik Kepadamu",
    "matanIndo": "Barangsiapa berbuat kebaikan kepada kalian maka balaslah ia; jika kalian tidak mendapati sesuatu untuk membalasnya, maka doakanlah ia hingga kalian merasa telah membalasnya.",
    "source": "HR. Abu Dawud no. 1672 & An-Nasa'i no. 2567 (Shahih)",
    "hikmah": "Berterima kasih dan mendoakan kebaikan bagi orang yang menolong kita menjaga kepekaan hati.",
    "category": "akhlak"
  },
  {
    "id": "hadits-212",
    "title": "Tidak Bersyukur kepada Allah Orang yang Tidak Berterima Kasih kepada Manusia",
    "arabic": "لَا يَشْكُرُ اللَّهَ مَنْ لَا يَشْكُرُ النَّاسَ",
    "matanIndo": "Tidaklah dianggap bersyukur kepada Allah orang yang tidak mau berterima kasih kepada sesama manusia.",
    "source": "HR. Abu Dawud no. 4811 & At-Tirmidzi no. 1954 (Shahih)",
    "hikmah": "Biasakan mengucapkan jazakallahu khairan dan terima kasih tulus atas bantuan sekecil apa pun dari keluarga atau pelayan.",
    "category": "akhlak"
  },
  {
    "id": "hadits-213",
    "title": "Memberi Keluasan Tempat Duduk di Majelis",
    "matanIndo": "Janganlah seseorang menyuruh orang lain berdiri dari tempat duduknya lalu ia duduk di situ, akan tetapi berlapang-lapanglah dan perluaslah ruang duduk kalian.",
    "source": "HR. Bukhari no. 6270 & Muslim no. 2177",
    "hikmah": "Menggeser sedikit tempat duduk agar saudara baru bisa ikut bergabung menumbuhkan suasana inklusif dan penuh adab.",
    "category": "akhlak"
  },
  {
    "id": "hadits-214",
    "title": "Menghindari Berbisik Berdua di Depan Orang Ketiga",
    "matanIndo": "Apabila kalian bertiga, maka janganlah dua orang berbisik-bisik tanpa menyertakan orang yang ketiga, karena hal itu dapat membuatnya bersedih.",
    "source": "HR. Bukhari no. 6290 & Muslim no. 2184",
    "hikmah": "Islam sangat menjaga perasaan halus sesama manusia agar tidak timbul prasangka atau rasa tersisih.",
    "category": "akhlak"
  },
  {
    "id": "hadits-215",
    "title": "Menjaga Rahasia Pembicaraan Sebagai Amanah",
    "matanIndo": "Apabila seseorang menceritakan sesuatu kepadamu lalu ia menoleh ke kanan dan kiri (memastikan kerahasiaan), maka pembicaraan itu adalah amanah bagimu.",
    "source": "HR. Abu Dawud no. 4868 & At-Tirmidzi no. 1959 (Hasan)",
    "hikmah": "Menjadi sahabat yang bisa dipercaya menyimpan curahan hati dan rahasia adalah karakter mulia yang langka.",
    "category": "akhlak"
  },
  {
    "id": "hadits-216",
    "title": "Akhlak Mulia adalah Pemberat Terbesar Timbangan Amal",
    "arabic": "مَا مِنْ شَيْءٍ أَثْقَلُ فِي مِيزَانِ الْمُؤْمِنِ يَوْمَ الْقِيَامَةِ مِنْ خُلُقٍ حَسَنٍ",
    "matanIndo": "Tidak ada sesuatu pun yang lebih berat dalam timbangan amal seorang mukmin pada hari kiamat daripada akhlak yang mulia.",
    "source": "HR. At-Tirmidzi no. 2002 & Abu Dawud no. 4799 (Shahih)",
    "hikmah": "Santun bertutur, sabar menghadapi perbedaan, dan lembut sikap melampaui beratnya banyak ibadah sunnah.",
    "category": "akhlak"
  },
  {
    "id": "hadits-217",
    "title": "Manusia Paling Dicintai dan Terdekat Duduknya dengan Nabi SAW",
    "matanIndo": "Sesungguhnya orang yang paling aku cintai di antara kalian dan paling dekat tempat duduknya denganku pada hari kiamat adalah orang yang paling baik akhlaknya di antara kalian.",
    "source": "HR. At-Tirmidzi no. 2018 (Hasan Shahih)",
    "hikmah": "Memperbaiki perangai setiap hari mendekatkan posisi kita dengan Rasulullah SAW di akhirat kelak.",
    "category": "akhlak"
  },
  {
    "id": "hadits-218",
    "title": "Kesempurnaan Iman Ditandai dengan Keindahan Akhlak",
    "arabic": "أَكْمَلُ الْمُؤْمِنِينَ إِيمَانًا أَحْسَنُهُمْ خُلُقًا",
    "matanIndo": "Orang mukmin yang paling sempurna imannya adalah yang paling baik akhlaknya, dan sebaik-baik kalian adalah yang paling baik sikapnya kepada keluarganya.",
    "source": "HR. At-Tirmidzi no. 1162 & Abu Dawud no. 4682 (Shahih)",
    "hikmah": "Ujian sejati baiknya akhlak seseorang terlihat paling jelas dari bagaimana ia memperlakukan pasangan dan anak-anaknya di rumah.",
    "category": "akhlak"
  },
  {
    "id": "hadits-219",
    "title": "Ridha Allah Terletak pada Ridha Kedua Orang Tua",
    "arabic": "رِضَا الرَّبِّ فِي رِضَا الْوَالِدِ، وَسَخَطُ الرَّبِّ فِي سَخَطِ الْوَالِدِ",
    "matanIndo": "Ridha Allah tergantung pada ridha orang tua, dan murka Allah tergantung pada murka orang tua.",
    "source": "HR. At-Tirmidzi no. 1899 & Al-Hakim (Shahih)",
    "hikmah": "Menjaga senyum dan ketenangan hati ayah serta ibu adalah jalur tol meraih keridhaan dan keberkahan dari Allah.",
    "category": "akhlak"
  },
  {
    "id": "hadits-220",
    "title": "Ibu, Ibu, Ibu, Kemudian Ayah: Prioritas Bakti Terbesar",
    "matanIndo": "Seseorang bertanya: Wahai Rasulullah, siapakah manusia yang paling berhak kuperlakukan dengan baik? Beliau bersabda: Ibumu. Lalu siapa? Ibumu. Lalu siapa? Ibumu. Lalu siapa? Kemudian ayahmu.",
    "source": "HR. Bukhari no. 5971 & Muslim no. 2548",
    "hikmah": "Jangan tunda menghubungi, mengunjungi, dan meringankan beban ibu serta ayah selagi keduanya masih bernapas.",
    "category": "akhlak"
  },
  {
    "id": "hadits-221",
    "title": "Surga Berada di Bawah Telapak Kaki Ibu",
    "matanIndo": "Tetaplah engkau berbakti dan melayani ibumu, karena sesungguhnya surga berada di bawah kedua kakinya.",
    "source": "HR. An-Nasa'i no. 3104 & Ahmad no. 15538 (Hasan Shahih)",
    "hikmah": "Rendahkan hati di hadapan ibu; doa restu seorang ibu sanggup menembus langit dan melapangkan jalan hidup anak.",
    "category": "akhlak"
  },
  {
    "id": "hadits-222",
    "title": "Ayah Adalah Pintu Tengah Menuju Surga",
    "arabic": "الْوَالِدُ أَوْسَطُ أَبْوَابِ الْجَنَّةِ",
    "matanIndo": "Orang tua (ayah) adalah pintu tengah di antara pintu-pintu surga; jika engkau mau, jagalah pintu itu atau sia-siakanlah.",
    "source": "HR. At-Tirmidzi no. 1900 & Ibnu Majah no. 3663 (Shahih)",
    "hikmah": "Menghormati, menaati dalam kebaikan, dan menjaga wibawa seorang ayah membuka pintu surga paling utama.",
    "category": "akhlak"
  },
  {
    "id": "hadits-223",
    "title": "Bakti Kepada Orang Tua yang Telah Wafat",
    "matanIndo": "Seseorang bertanya apakah masih ada bakti kepada orang tua setelah keduanya wafat? Nabi SAW menjawab: Ya, mendoakan keduanya, memintakan ampunan untuk keduanya, menunaikan janji keduanya, menyambung silaturahim yang tidak tersambung kecuali melalui keduanya, dan memuliakan sahabat-sahabat keduanya.",
    "source": "HR. Abu Dawud no. 5142 & Ibnu Majah no. 3664 (Hasan)",
    "hikmah": "Cinta seorang anak tidak pernah putus oleh kematian; doa dan sedekah kita terus menjadi hadiah terindah bagi almarhum orang tua.",
    "category": "akhlak"
  },
  {
    "id": "hadits-224",
    "title": "Silaturahim Memanjangkan Umur dan Meluaskan Rezeki",
    "matanIndo": "Barangsiapa ingin diluaskan rezekinya dan dipanjangkan umurnya (diberkahi usianya), maka hendaklah ia menyambung tali silaturahim.",
    "source": "HR. Bukhari no. 5986 & Muslim no. 2557",
    "hikmah": "Menjaga komunikasi hangat dengan keluarga besar bukan sekadar sopan santun, melainkan kunci keberkahan rezeki dan usia.",
    "category": "akhlak"
  },
  {
    "id": "hadits-225",
    "title": "Penyambung Silaturahim Sejati Adalah yang Tetap Menyambung Saat Diputus",
    "matanIndo": "Bukanlah penyambung silaturahim itu orang yang sekadar membalas kunjungan, melainkan penyambung silaturahim sejati adalah orang yang ketika hubungan kekeluargaannya diputus, ia tetap menyambungnya kembali.",
    "source": "HR. Bukhari no. 5991",
    "hikmah": "Tetap bersikap baik kepada kerabat yang bersikap dingin menunjukkan ketangguhan akhlak dan kemuliaan jiwa.",
    "category": "akhlak"
  },
  {
    "id": "hadits-226",
    "title": "Orang Kuat Sejati Adalah yang Mampu Menahan Amarahnya",
    "arabic": "لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ",
    "matanIndo": "Bukanlah orang kuat itu yang menang dalam bergulat, akan tetapi orang kuat sejati adalah orang yang mampu mengendalikan dirinya ketika sedang marah.",
    "source": "HR. Bukhari no. 6114 & Muslim no. 2609",
    "hikmah": "Menarik napas dalam, diam sejenak, atau berwudhu saat amarah memuncak menyelamatkan banyak hubungan dari penyesalan seumur hidup.",
    "category": "akhlak"
  },
  {
    "id": "hadits-227",
    "title": "Wasiat Singkat Nabi SAW: Jangan Marah!",
    "arabic": "لَا تَغْضَبْ",
    "matanIndo": "Seorang lelaki berkata kepada Nabi SAW: Berilah aku wasiat! Beliau bersabda: Jangan marah! Orang itu mengulangi permintaannya berkali-kali, dan beliau tetap bersabda: Jangan marah!",
    "source": "HR. Bukhari no. 6116",
    "hikmah": "Mengelola emosi marah menjaga kejernihan akal, kesehatan jantung, dan keharmonisan rumah tangga serta pekerjaan.",
    "category": "akhlak"
  },
  {
    "id": "hadits-228",
    "title": "Menahan Amarah Berhadiah Bidadari dan Panggilan Istimewa di Hari Kiamat",
    "matanIndo": "Barangsiapa menahan amarah padahal ia mampu melampiaskannya, maka Allah akan memanggilnya di hadapan seluruh makhluk pada hari kiamat dan memilihkan untuknya bidadari mana saja yang ia sukai.",
    "source": "HR. Abu Dawud no. 4777 & At-Tirmidzi no. 2021 (Hasan)",
    "hikmah": "Saat kita punya kuasa untuk membentak atau membalas namun memilih memaafkan demi Allah, ganjarannya tak ternilai.",
    "category": "akhlak"
  },
  {
    "id": "hadits-229",
    "title": "Sifat Lemah Lembut Menghiasi Segala Sesuatu",
    "arabic": "إِنَّ الرِّفْقَ لَا يَكُونُ فِي شَيْءٍ إِلَّا زَانَهُ، وَلَا يُنْزَعُ مِنْ شَيْءٍ إِلَّا شَانَهُ",
    "matanIndo": "Sesungguhnya kelemahlembutan tidaklah berada pada sesuatu melainkan pasti menghiasinya, dan tidaklah dicabut dari sesuatu melainkan pasti memperburuknya.",
    "source": "HR. Muslim no. 2594",
    "hikmah": "Ketegasan yang dibalut kelembutan dalam mendidik anak, memimpin tim, dan menasihati pasangan selalu membuahkan hasil terbaik.",
    "category": "akhlak"
  },
  {
    "id": "hadits-230",
    "title": "Allah Maha Lembut dan Mencintai Kelembutan dalam Segala Urusan",
    "arabic": "إِنَّ اللَّهَ رَفِيقٌ يُحِبُّ الرِّفْقَ فِي الْأَمْرِ كُلِّهِ",
    "matanIndo": "Sesungguhnya Allah Maha Lembut dan mencintai sifat lemah lembut dalam segala urusan.",
    "source": "HR. Bukhari no. 6024 & Muslim no. 2165",
    "hikmah": "Sikap ramah dan tidak kasar membuat hati orang-orang di sekitar kita merasa aman dan nyaman.",
    "category": "akhlak"
  },
  {
    "id": "hadits-231",
    "title": "Kejujuran Membawa ke Kebaikan dan Surga",
    "matanIndo": "Hendaklah kalian senantiasa berlaku jujur, karena sesungguhnya kejujuran itu membimbing kepada kebaikan, dan kebaikan membimbing ke surga.",
    "source": "HR. Bukhari no. 6094 & Muslim no. 2607",
    "hikmah": "Jujur dalam ucapan, janji, dan laporan kerja meski terasa berat pada awalnya selalu menyelamatkan hidup di ujungnya.",
    "category": "akhlak"
  },
  {
    "id": "hadits-232",
    "title": "Jauhilah Dusta Karena Dusta Mengantar kepada Kebinasaan",
    "matanIndo": "Jauhilah oleh kalian sifat dusta, karena dusta itu mengantar kepada perbuatan durhaka, dan kedurhakaan mengantar ke neraka.",
    "source": "HR. Bukhari no. 6094 & Muslim no. 2607",
    "hikmah": "Satu kebohongan kecil sering memaksa lahirnya sepuluh kebohongan baru yang merusak kepercayaan selamanya.",
    "category": "akhlak"
  },
  {
    "id": "hadits-233",
    "title": "Tiga Tanda Orang Munafik yang Wajib Dijauhi",
    "matanIndo": "Tanda orang munafik ada tiga: apabila berbicara ia berdusta, apabila berjanji ia mengingkari, dan apabila diberi amanah ia berkhianat.",
    "source": "HR. Bukhari no. 33 & Muslim no. 59",
    "hikmah": "Integritas seorang muslim diuji oleh tiga hal sederhana: jujur lisannya, tepat janjinya, dan amanah tanggung jawabnya.",
    "category": "akhlak"
  },
  {
    "id": "hadits-234",
    "title": "Kerendahan Hati Mengangkat Derajat Seseorang",
    "arabic": "وَمَا تَوَاضَعَ أَحَدٌ لِلَّهِ إِلَّا رَفَعَهُ اللَّهُ",
    "matanIndo": "Tidaklah seseorang bersikap rendah hati (tawadhu) karena Allah, melainkan Allah pasti mengangkat derajatnya.",
    "source": "HR. Muslim no. 2588",
    "hikmah": "Merendahkan hati tanpa merasa lebih baik dari orang lain justru membuat Allah dan manusia memuliakan kita.",
    "category": "akhlak"
  },
  {
    "id": "hadits-235",
    "title": "Tidak Akan Masuk Surga Orang yang Ada Kesombongan Sebesar Biji Sawi",
    "matanIndo": "Tidak akan masuk surga seseorang yang di dalam hatinya terdapat kesombongan walau hanya sebesar biji sawi. Beliau menjelaskan: Kesombongan adalah menolak kebenaran dan meremehkan manusia lain.",
    "source": "HR. Muslim no. 91",
    "hikmah": "Berpakaian rapi bukanlah kesombongan; kesombongan sejati adalah keras kepala menolak nasihat benar dan memandang rendah orang lain.",
    "category": "akhlak"
  },
  {
    "id": "hadits-236",
    "title": "Menghormati Tetangga Tanda Kesempurnaan Iman",
    "matanIndo": "Barangsiapa beriman kepada Allah dan hari akhir, hendaklah ia memuliakan tetangganya dan tidak menyakitinya.",
    "source": "HR. Bukhari no. 6018 & Muslim no. 47",
    "hikmah": "Menjaga ketenangan suara, parkir rapi, dan menyapa ramah tetangga adalah ibadah harian yang nyata di sekitar rumah.",
    "category": "akhlak"
  },
  {
    "id": "hadits-237",
    "title": "Jibril Terus Berpesan Tentang Hak Tetangga",
    "matanIndo": "Jibril senantiasa berwasiat kepadaku mengenai tetangga hingga aku mengira bahwa tetangga itu akan mendapatkan bagian warisan.",
    "source": "HR. Bukhari no. 6014 & Muslim no. 2624",
    "hikmah": "Tetangga adalah keluarga terdekat saat kita mengalami musibah mendadak; rawatlah hubungan baik dengan mereka.",
    "category": "akhlak"
  },
  {
    "id": "hadits-238",
    "title": "Tidak Termasuk Golongan Kami yang Tidak Mengasihi Anak Kecil dan Menghormati Orang Tua",
    "matanIndo": "Bukanlah termasuk golongan kami orang yang tidak menyayangi anak kecil di antara kami dan tidak menghormati orang tua di antara kami.",
    "source": "HR. At-Tirmidzi no. 1919 & Abu Dawud no. 4943 (Shahih)",
    "hikmah": "Masyarakat Islami dibangun di atas dua pilar adab: kasih sayang lembut kepada generasi muda dan penghormatan kepada para sesepuh.",
    "category": "akhlak"
  },
  {
    "id": "hadits-239",
    "title": "Orang yang Penyayang Akan Disayangi Oleh Allah Yang Maha Penyayang",
    "arabic": "الرَّاحِمُونَ يَرْحَمُهُمُ الرَّحْمَنُ، ارْحَمُوا مَنْ فِي الْأَرْضِ يَرْحَمْكُمْ مَنْ فِي السَّمَاءِ",
    "matanIndo": "Orang-orang yang penyayang akan disayangi oleh Dzat Yang Maha Penyayang. Sayangilah makhluk yang ada di bumi, niscaya Yang di langit akan menyayangi kalian.",
    "source": "HR. Abu Dawud no. 4941 & At-Tirmidzi no. 1924 (Shahih)",
    "hikmah": "Menebarkan empati dan kasih sayang kepada manusia, anak-anak, bahkan binatang membuka pintu rahmat langit bagi hidup kita.",
    "category": "akhlak"
  },
  {
    "id": "hadits-240",
    "title": "Berhati-hati dari Prasangka Buruk (Su'udzhan)",
    "matanIndo": "Jauhilah prasangka buruk, karena prasangka buruk adalah sedusta-dustanya perkataan; dan janganlah kalian mencari-cari kesalahan orang lain.",
    "source": "HR. Bukhari no. 6064 & Muslim no. 2563",
    "hikmah": "Selalu dahulukan husnudzhan (prasangka baik) atas sikap saudara kita sebelum ada bukti jelas, agar hati tetap damai.",
    "category": "akhlak"
  },
  {
    "id": "hadits-241",
    "title": "Larangan Ghibah: Membicarakan Aib Saudara yang Tidak Disukainya",
    "matanIndo": "Tahukah kalian apa itu ghibah? Ghibah adalah engkau menyebut tentang saudaramu sesuatu yang ia benci jika mendengarnya. Walaupun hal itu benar ada pada dirinya, maka engkau telah berghibah.",
    "source": "HR. Muslim no. 2589",
    "hikmah": "Jika kekurangan itu nyata maka ia ghibah, dan jika tidak nyata maka ia fitnah; kedua-duanya wajib kita hindari di obrolan maupun media sosial.",
    "category": "akhlak"
  },
  {
    "id": "hadits-242",
    "title": "Bahaya Namimah (Adu Domba) Bagi Kebersamaan",
    "arabic": "لَا يَدْخُلُ الْجَنَّةَ نَمَّامٌ",
    "matanIndo": "Tidak akan masuk surga orang yang suka mengadu domba di antara manusia.",
    "source": "HR. Bukhari no. 6056 & Muslim no. 105",
    "hikmah": "Jangan memindahkan ucapan negatif dari satu pihak ke pihak lain yang memicu permusuhan dan perpecahan.",
    "category": "akhlak"
  },
  {
    "id": "hadits-243",
    "title": "Menahan Lisan Menjamin Keselamatan Dari Api Neraka",
    "matanIndo": "Barangsiapa yang dapat menjamin bagiku apa yang ada di antara dua rahangnya (lisan) dan apa yang ada di antara dua pahanya (kemaluan), maka aku menjamin surga baginya.",
    "source": "HR. Bukhari no. 6474",
    "hikmah": "Dua kendali kehormatan manusia terletak pada kesucian lisan dan kehormatan dirinya.",
    "category": "akhlak"
  },
  {
    "id": "hadits-244",
    "title": "Satu Ucapan Tanpa Pikir Panjang Bisa Menggelincirkan Manusia",
    "matanIndo": "Sesungguhnya seorang hamba mengucapkan satu kalimat yang mengundang murka Allah tanpa ia sadari, lalu dengannya ia terjatuh ke dalam neraka lebih jauh daripada jarak timur dan barat.",
    "source": "HR. Bukhari no. 6478 & Muslim no. 2988",
    "hikmah": "Saring setiap kata dan ketikan jari sebelum diucapkan atau dikirim, apakah membawa maslahat atau melukai orang lain.",
    "category": "akhlak"
  },
  {
    "id": "hadits-245",
    "title": "Larangan Melaknat, Mencela, dan Berkata Keji",
    "matanIndo": "Bukanlah seorang mukmin itu orang yang suka mencela, suka melaknat, suka berbuat keji, dan suka berkata kotor.",
    "source": "HR. At-Tirmidzi no. 1977 & Ahmad (Shahih)",
    "hikmah": "Kualitas keimanan seseorang tercermin dari kebersihan kosakata yang keluar dari mulutnya saat senang maupun kesal.",
    "category": "akhlak"
  },
  {
    "id": "hadits-246",
    "title": "Sebaik-baik Suami Adalah yang Paling Baik kepada Istrinya",
    "arabic": "خَيْرُكُمْ خَيْرُكُمْ لِأَهْلِهِ وَأَنَا خَيْرُكُمْ لِأَهْلِي",
    "matanIndo": "Sebaik-baik kalian adalah yang paling baik sikapnya kepada keluarganya (istrinya), dan aku adalah orang yang paling baik di antara kalian terhadap keluargaku.",
    "source": "HR. At-Tirmidzi no. 3895 & Ibnu Majah no. 1977 (Shahih)",
    "hikmah": "Menunjukkan kasih sayang, membantu pekerjaan rumah, dan mendengarkan pasangan dengan sabar adalah sunnah agung Rasulullah SAW.",
    "category": "akhlak"
  },
  {
    "id": "hadits-247",
    "title": "Pesan Nabi untuk Memperlakukan Wanita dengan Penuh Kebaikan",
    "matanIndo": "Berwasiatlah kalian kepada para wanita dengan kebaikan.",
    "source": "HR. Bukhari no. 3331 & Muslim no. 1468",
    "hikmah": "Memuliakan ibu, istri, dan anak perempuan dengan kelembutan dan keadilan adalah ukuran ksatria sejati dalam Islam.",
    "category": "akhlak"
  },
  {
    "id": "hadits-248",
    "title": "Suami Tidak Membenci Istri Karena Satu Kekurangan",
    "matanIndo": "Janganlah seorang mukmin membenci seorang mukminah (istrinya); jika ia tidak menyukai satu perangai darinya, tentu ia ridha dengan perangai baik lainnya.",
    "source": "HR. Muslim no. 1469",
    "hikmah": "Melihat sisi kelebihan pasangan jauh lebih menyuburkan sakinah daripada memperbesar satu kekurangan kecil.",
    "category": "akhlak"
  },
  {
    "id": "hadits-249",
    "title": "Suapan Makanan ke Mulut Pasangan Bernilai Sedekah",
    "matanIndo": "Sesungguhnya apa pun nafkah yang engkau keluarkan demi mengharap wajah Allah pasti berpahala, sampai pun sesuap makanan yang engkau suapkan ke mulut istrimu.",
    "source": "HR. Bukhari no. 56 & Muslim no. 1628",
    "hikmah": "Gestur romantis dan perhatian kecil di meja makan rumah tangga dicatat sebagai ibadah di sisi Allah.",
    "category": "akhlak"
  },
  {
    "id": "hadits-250",
    "title": "Mendidik Anak Perempuan dengan Penuh Cinta Sebagai Penghalang Neraka",
    "matanIndo": "Barangsiapa diuji dengan memiliki anak-anak perempuan lalu ia berbuat baik dan mendidik mereka dengan penuh kesabaran, maka anak-anak perempuan itu akan menjadi penghalang baginya dari api neraka.",
    "source": "HR. Bukhari no. 1418 & Muslim no. 2629",
    "hikmah": "Anak perempuan adalah anugerah mulia; didiklah dengan kasih sayang, ilmu agama, dan perlindungan penuh martabat.",
    "category": "akhlak"
  },
  {
    "id": "hadits-251",
    "title": "Berbuat Adil di Antara Anak-anak dalam Pemberian dan Kasih Sayang",
    "matanIndo": "Bertakwalah kalian kepada Allah dan berlakulah adil di antara anak-anak kalian.",
    "source": "HR. Bukhari no. 2587 & Muslim no. 1623",
    "hikmah": "Keadilan orang tua dalam memperlakukan semua anak mencegah kecemburuan yang meretakkan persaudaraan kandung.",
    "category": "akhlak"
  },
  {
    "id": "hadits-252",
    "title": "Setiap Kalian Adalah Pemimpin yang Akan Dimintai Pertanggungjawaban",
    "arabic": "كُلُّكُمْ رَاعٍ وَكُلُّكُمْ مَسْئُولٌ عَنْ رَعِيَّتِهِ",
    "matanIndo": "Setiap kalian adalah pemimpin dan setiap kalian akan dimintai pertanggungjawaban atas apa yang dipimpinnya.",
    "source": "HR. Bukhari no. 893 & Muslim no. 1829",
    "hikmah": "Mulai dari memimpin diri sendiri, rumah tangga, hingga jabatan publik, semuanya akan diaudit oleh Allah SWT.",
    "category": "akhlak"
  },
  {
    "id": "hadits-253",
    "title": "Larangan Memarahi atau Mencaci Waktu",
    "matanIndo": "Allah Ta'ala berfirman: Anak Adam menyakiti-Ku karena ia mencela masa (waktu), padahal Akulah pemilik dan pengatur masa; di tangan-Ku segala urusan, Aku membolak-balikkan malam dan siang.",
    "source": "HR. Bukhari no. 4826 & Muslim no. 2246",
    "hikmah": "Berhenti menyalahkan hari sial atau cuaca; setiap detik waktu diatur oleh kebijaksanaan Allah Yang Maha Baik.",
    "category": "akhlak"
  },
  {
    "id": "hadits-254",
    "title": "Tiga Perkara Kebahagiaan Dunia dan Akhirat",
    "matanIndo": "Di antara tanda kebahagiaan anak Adam ada empat: pasangan sholehah, tempat tinggal yang lapang, tetangga yang baik, dan kendaraan yang nyaman.",
    "source": "HR. Ahmad no. 1445 & Ibnu Hibban (Shahih)",
    "hikmah": "Syukuri kenyamanan keluarga, rumah yang tenteram, dan lingkungan baik sebagai nikmat surga dunia yang patut dijaga.",
    "category": "akhlak"
  },
  {
    "id": "hadits-255",
    "title": "Berdoa Kebaikan untuk Anak Tanpa Mendoakan Keburukan Saat Kesal",
    "matanIndo": "Janganlah kalian mendoakan keburukan atas diri kalian sendiri, atas anak-anak kalian, dan atas harta benda kalian, khawatir bertepatan dengan saat doa dikabulkan oleh Allah.",
    "source": "HR. Muslim no. 3009",
    "hikmah": "Saat lelah atau marah kepada anak, ubah ucapan menjadi doa kebaikan: Ya Allah sholehkan dan lembutkan hatinya.",
    "category": "akhlak"
  },
  {
    "id": "hadits-256",
    "title": "Sifat Pemaaf Tidak Pernah Merendahkan Martabat",
    "matanIndo": "Tidaklah Allah menambah pada seorang hamba yang pemaaf melainkan kemuliaan dan kewibawaan.",
    "source": "HR. Muslim no. 2588",
    "hikmah": "Memaafkan membebaskan hati kita sendiri dari penjara dendam dan mengundang penghormatan dari Allah dan sesama.",
    "category": "akhlak"
  },
  {
    "id": "hadits-257",
    "title": "Merasa Cukup Melihat Sisi Baik Orang Lain dan Memaklumi Kekurangan",
    "matanIndo": "Berikanlah uzur bagi saudaramu dan lapangkan dadamu, niscaya hidupmu tenang.",
    "source": "HR. Al-Baihaqi dalam Syu'abul Iman (Hasan Makna)",
    "hikmah": "Memberi alasan pemaaf tujuh puluh kali bagi kekhilafan saudara menjaga kedamaian hati kita sendiri.",
    "category": "akhlak"
  },
  {
    "id": "hadits-258",
    "title": "Sifat Sombong dalam Berpakaian dan Berjalan Menimbulkan Murka",
    "matanIndo": "Ketika seseorang berjalan dengan penuh kesombongan mengagumi dirinya sendiri, Allah membenamkannya ke dalam bumi dan ia terus terbenam hingga hari kiamat.",
    "source": "HR. Bukhari no. 5789 & Muslim no. 2088",
    "hikmah": "Karunia wajah rupawan, gelar tinggi, atau jabatan hanyalah titipan sementara yang seharusnya menundukkan hati.",
    "category": "akhlak"
  },
  {
    "id": "hadits-259",
    "title": "Berhias Itu Indah Selama Tidak Berlebihan dan Tidak Sombong",
    "matanIndo": "Makanlah, minumlah, berpakaianlah, dan bersedekahlah tanpa berlebih-lebihan (israf) dan tanpa kesombongan.",
    "source": "HR. An-Nasa'i no. 2559 & Ibnu Majah (Hasan)",
    "hikmah": "Gaya hidup seimbang (wasathiyah) melarang pemborosan sekaligus menganjurkan kerapian yang patut disyukuri.",
    "category": "akhlak"
  },
  {
    "id": "hadits-260",
    "title": "Tidak Menyia-nyiakan Makanan dan Bersyukur atas Rezeki Kecil",
    "matanIndo": "Apabila suapan makanan salah seorang di antara kalian terjatuh, ambillah, bersihkan kotorannya lalu makanlah, dan jangan tinggalkan untuk setan; karena kalian tidak tahu di bagian makanan mana letak berkahnya.",
    "source": "HR. Muslim no. 2034",
    "hikmah": "Menghargai setiap butir nasi di piring mencerminkan syukur tinggi dan mencegah pemborosan pangan.",
    "category": "akhlak"
  },
  {
    "id": "hadits-261",
    "title": "Makan dengan Tangan Kanan dan Menyebut Nama Allah",
    "matanIndo": "Wahai anakku, sebutlah nama Allah (Bismillah), makanlah dengan tangan kananmu, dan ambillah makanan yang terdekat darimu.",
    "source": "HR. Bukhari no. 5376 & Muslim no. 2022",
    "hikmah": "Tiga adab makan sederhana yang diajarkan Nabi sejak kanak-kanak ini membawa keberkahan kesehatan dan etika.",
    "category": "akhlak"
  },
  {
    "id": "hadits-262",
    "title": "Tidak Pernah Mencela Makanan yang Dihidangkan",
    "matanIndo": "Rasulullah SAW tidak pernah sama sekali mencela makanan. Jika beliau berselera beliau memakannya, dan jika tidak berselera beliau meninggalkannya tanpa mencela.",
    "source": "HR. Bukhari no. 5409 & Muslim no. 2064",
    "hikmah": "Menghormati jerih payah orang yang memasak di dapur dengan tidak mengomentari buruk rasa hidangan.",
    "category": "akhlak"
  },
  {
    "id": "hadits-263",
    "title": "Proporsi Ideal Mengisi Perut ala Rasulullah SAW",
    "matanIndo": "Tidaklah anak Adam memenuhi wadah yang lebih buruk daripada perutnya. Cukuplah bagi anak Adam beberapa suapan untuk menegakkan tulang punggungnya; jika terpaksa, maka sepertiga untuk makanan, sepertiga untuk minuman, dan sepertiga untuk napasnya.",
    "source": "HR. At-Tirmidzi no. 2380 & Ibnu Majah no. 3349 (Shahih)",
    "hikmah": "Pola makan terukur menjaga tubuh tetap ringan untuk sholat, berpikir jernih, dan jauh dari penyakit.",
    "category": "akhlak"
  },
  {
    "id": "hadits-264",
    "title": "Memulai Pekerjaan dan Langkah Kebaikan dengan Bagian Kanan",
    "matanIndo": "Rasulullah SAW amat menyukai mendahulukan bagian kanan dalam bersuci, menyisir rambut, memakai sandal, dan dalam segala urusan baiknya.",
    "source": "HR. Bukhari no. 168 & Muslim no. 268",
    "hikmah": "Mendahulukan sisi kanan saat kebaikan dan sisi kiri saat hal kurang bersih melatih kesadaran adab dalam detail terkecil.",
    "category": "akhlak"
  },
  {
    "id": "hadits-265",
    "title": "Membiasakan Salam Saat Masuk Rumah Sendiri",
    "matanIndo": "Apabila seseorang masuk ke rumahnya lalu ia menyebut nama Allah (mengucap salam) saat masuk dan saat makan, setan berkata kepada pasukannya: Kalian tidak mendapat tempat bermalam dan tidak mendapat makan malam di sini.",
    "source": "HR. Muslim no. 2018",
    "hikmah": "Salam di depan pintu rumah meski rumah sedang sepi menghadirkan ketenteraman dan mengusir energi negatif.",
    "category": "akhlak"
  },
  {
    "id": "hadits-266",
    "title": "Doa Ketika Bercermin Memohon Keindahan Akhlak",
    "matanIndo": "Ya Allah, sebagaimana Engkau telah memperindah penciptaanku (rupaku), maka perindahlah pula akhlakku.",
    "source": "HR. Ahmad no. 3823 & Ibnu Hibban (Shahih)",
    "hikmah": "Merapikan penampilan di depan cermin sebaiknya diiringi doa agar keelokan batin sebanding dengan kerapian lahiriah.",
    "category": "dzikir"
  },
  {
    "id": "hadits-267",
    "title": "Menjauhkan Diri dari Sikap Iri Hati yang Memakan Kebaikan",
    "matanIndo": "Jauhilah hasad (iri dengki), karena sesungguhnya hasad itu memakan amal-amal kebaikan sebagaimana api melahap kayu bakar.",
    "source": "HR. Abu Dawud no. 4903 (Hasan)",
    "hikmah": "Jangan biarkan keberhasilan orang lain membakar ketenangan jiwa dan pahala amal kita; doakan mereka agar diberkahi.",
    "category": "akhlak"
  },
  {
    "id": "hadits-268",
    "title": "Sifat Sabar dan Santun yang Dicintai Allah",
    "matanIndo": "Sesungguhnya pada dirimu terdapat dua sifat yang dicintai Allah dan Rasul-Nya: sifat penyabar dan tidak tergesa-gesa (ketenangan sikap).",
    "source": "HR. Muslim no. 17",
    "hikmah": "Mengambil keputusan dengan kepala dingin tanpa tergesa-gesa menghindarkan kita dari kesalahan fatal.",
    "category": "akhlak"
  },
  {
    "id": "hadits-269",
    "title": "Menjaga Kebersihan Diri Bagian dari Fitrah Manusia",
    "matanIndo": "Lima perkara termasuk fitrah: khitan, mencukur bulu kemaluan, memotong kumis, memotong kuku, dan mencabut bulu ketiak.",
    "source": "HR. Bukhari no. 5889 & Muslim no. 257",
    "hikmah": "Kebersihan pribadi yang terawat rutin setiap pekan mencerminkan kehormatan dan kesehatan seorang muslim.",
    "category": "akhlak"
  },
  {
    "id": "hadits-270",
    "title": "Menghindari Berlebihan dalam Bercanda Hingga Berdusta",
    "matanIndo": "Celakalah orang yang berbicara lalu berdusta semata-mata untuk membuat orang lain tertawa; celakalah ia, celakalah ia.",
    "source": "HR. Abu Dawud no. 4990 & At-Tirmidzi no. 2315 (Hasan)",
    "hikmah": "Candaan segar dalam Islam selalu berpegang pada kejujuran, kehangatan, dan tidak merendahkan fisik atau martabat siapa pun.",
    "category": "akhlak"
  },
  {
    "id": "hadits-271",
    "title": "Adab Bersin: Menutup Mulut dan Mengucap Alhamdulillah",
    "matanIndo": "Apabila Nabi SAW bersin, beliau meletakkan tangan atau bajunya di mulutnya dan merendahkan suaranya.",
    "source": "HR. Abu Dawud no. 5029 & At-Tirmidzi no. 2745 (Shahih)",
    "hikmah": "Etika kesehatan yang diajarkan Nabi 14 abad silam ini mencegah penularan penyakit sekaligus menjaga sopan santun.",
    "category": "akhlak"
  },
  {
    "id": "hadits-272",
    "title": "Saling Mendoakan Ketika Bersin Menguatkan Persaudaraan",
    "matanIndo": "Apabila salah seorang di antara kalian bersin hendaklah mengucap Alhamdulillah, dan saudaranya mengucapkan Yarhamukallah, lalu ia membalas Yahdikumullah wa yushlih balakum.",
    "source": "HR. Bukhari no. 6224",
    "hikmah": "Interaksi doa singkat ini mengingatkan bahwa setiap tarikan napas dan kesehatan tubuh berada dalam rahmat Allah.",
    "category": "akhlak"
  },
  {
    "id": "hadits-273",
    "title": "Berbuat Baik Kepada Sahabat Kedua Orang Tua",
    "matanIndo": "Sesungguhnya bakti terbaik seseorang setelah wafatnya ayah adalah menyambung kasih sayang dengan sahabat-sahabat terdekat ayahnya.",
    "source": "HR. Muslim no. 2552",
    "hikmah": "Menyapa dan memberi hadiah kepada teman lama orang tua membuat kenangan kebaikan mereka terus hidup.",
    "category": "akhlak"
  },
  {
    "id": "hadits-274",
    "title": "Mempermudah Urusan Manusia di Dunia Dimudahkan Allah di Akhirat",
    "matanIndo": "Barangsiapa memudahkan urusan orang yang sedang kesulitan, maka Allah akan memudahkan urusannya di dunia dan di akhirat.",
    "source": "HR. Muslim no. 2699",
    "hikmah": "Jangan mempersulit layanan, birokrasi, atau kerja sama jika kita mampu memudahkannya secara halal.",
    "category": "akhlak"
  },
  {
    "id": "hadits-275",
    "title": "Kasih Sayang Seorang Pemimpin yang Melahirkan Doa Rakyat",
    "matanIndo": "Ya Allah, barangsiapa mengurus satu urusan umatku lalu ia mempersulit mereka, maka persulitlah ia; dan barangsiapa mengurus urusan umatku lalu ia bersikap lembut kepada mereka, maka berlemah-lembutlah kepadanya.",
    "source": "HR. Muslim no. 1828",
    "hikmah": "Setiap amanah kepemimpinan sekecil apa pun akan berbalas perlakuan serupa dari Allah SWT.",
    "category": "akhlak"
  },
  {
    "id": "hadits-276",
    "title": "Larangan Mengambil Hak Orang Lain Walau Sejengkal Tanah",
    "matanIndo": "Barangsiapa mengambil sejengkal tanah secara zalim, niscaya pada hari kiamat akan dikalungkan kepadanya tujuh lapis bumi.",
    "source": "HR. Bukhari no. 2452 & Muslim no. 1610",
    "hikmah": "Kehati-hatian terhadap batas hak milik orang lain menyelamatkan kehormatan keluarga dan ketenangan akhirat.",
    "category": "akhlak"
  },
  {
    "id": "hadits-277",
    "title": "Mengembalikan Barang Titipan dan Pinjaman dalam Keadaan Baik",
    "matanIndo": "Tunaikanlah amanah kepada orang yang mempercayaimu, dan janganlah engkau mengkhianati orang yang mengkhianatimu.",
    "source": "HR. Abu Dawud no. 3535 & At-Tirmidzi no. 1264 (Shahih)",
    "hikmah": "Prinsip akhlak muslim tidak membalas pengkhianatan dengan khianat; standar moral kita ditentukan oleh ketaatan kepada Allah.",
    "category": "akhlak"
  },
  {
    "id": "hadits-278",
    "title": "Berhati-hati Saat Memberi Kesaksian dengan Kebenaran",
    "matanIndo": "Maukah kalian aku beritahu dosa besar yang paling besar? Menyengutukan Allah, durhaka kepada kedua orang tua, dan perkataan dusta serta kesaksian palsu.",
    "source": "HR. Bukhari no. 2654 & Muslim no. 87",
    "hikmah": "Jangan pernah memutarbalikkan fakta dalam perselisihan demi membela teman atau kepentingan materi.",
    "category": "akhlak"
  },
  {
    "id": "hadits-279",
    "title": "Mencari Rezeki Halal dan Meninggalkan Hal Syubhat",
    "matanIndo": "Sesungguhnya yang halal itu jelas dan yang haram itu jelas, dan di antara keduanya terdapat perkara-perkara syubhat (samar). Barangsiapa menjaga diri dari hal syubhat, ia telah menyelamatkan agama dan kehormatannya.",
    "source": "HR. Bukhari no. 52 & Muslim no. 1599",
    "hikmah": "Hati nurani mukmin selalu berhati-hati memilih sumber penghasilan yang bersih dan membawa ketenangan bagi keluarga.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-280",
    "title": "Menjaga Segumpal Daging Bernama Hati",
    "matanIndo": "Ketahuilah bahwa di dalam jasad terdapat segumpal daging; jika ia baik maka baiklah seluruh jasad, dan jika ia rusak maka rusaklah seluruh jasad. Ketahuilah, ia adalah hati.",
    "source": "HR. Bukhari no. 52 & Muslim no. 1599",
    "hikmah": "Merawat hati dengan dzikir, taubat, dan Al-Qur'an memperbaiki ucapan, tatapan mata, dan langkah kaki kita.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-281",
    "title": "Sifat Zuhud Membuat Dicintai Allah dan Dicintai Manusia",
    "matanIndo": "Berlaku zuhudlah terhadap dunia niscaya Allah mencintaimu, dan janganlah tamak terhadap apa yang dimiliki manusia niscaya manusia pun mencintaimu.",
    "source": "HR. Ibnu Majah no. 4102 (Hasan)",
    "hikmah": "Tidak bergantung dan tidak iri pada kepemilikan orang lain menciptakan wibawa diri dan kedamaian sosial.",
    "category": "akhlak"
  },
  {
    "id": "hadits-282",
    "title": "Hakikat Orang Kaya dan Derajat Mulia di Mata Allah",
    "matanIndo": "Ketika seorang kaya berpenampilan mentereng lewat, dan seorang miskin namun bertakwa lewat, Nabi bersabda: Orang miskin yang bertakwa ini lebih baik daripada sepenuh bumi orang seperti yang pertama.",
    "source": "HR. Bukhari no. 5091",
    "hikmah": "Nilai manusia di sisi Allah tidak diukur dari merek pakaian atau saldo rekening, melainkan dari ketulusan takwa.",
    "category": "akhlak"
  },
  {
    "id": "hadits-283",
    "title": "Jangan Menghina Seseorang Karena Masa Lalunya atau Kekurangannya",
    "matanIndo": "Barangsiapa mencela saudaranya karena suatu dosa yang telah ia taubati, ia tidak akan mati sampai ia sendiri melakukan dosa tersebut.",
    "source": "HR. At-Tirmidzi no. 2505 (Hasan)",
    "hikmah": "Berikan ruang bagi setiap orang untuk berhijrah menjadi lebih baik tanpa mengungkit luka masa lalunya.",
    "category": "akhlak"
  },
  {
    "id": "hadits-284",
    "title": "Berkumpul dan Berpisah Semata Karena Allah",
    "matanIndo": "Ada dua orang yang saling mencintai karena Allah, mereka berkumpul karena-Nya dan berpisah karena-Nya; keduanya termasuk golongan yang dinaungi Allah pada hari kiamat.",
    "source": "HR. Bukhari no. 660 & Muslim no. 1031",
    "hikmah": "Persahabatan tulus yang saling mengingatkan kepada sholat dan kebaikan adalah persahabatan sejati hingga surga.",
    "category": "akhlak"
  },
  {
    "id": "hadits-285",
    "title": "Mengucapkan Aku Mencintaimu Karena Allah kepada Sahabat Sholeh",
    "matanIndo": "Apabila seseorang mencintai saudaranya karena Allah, maka hendaklah ia memberitahukannya bahwa ia mencintainya karena Allah.",
    "source": "HR. Abu Dawud no. 5124 & At-Tirmidzi no. 2392 (Shahih)",
    "hikmah": "Mengungkapkan apresiasi tulus dan kasih sayang ukhuwah memperkokoh ikatan hati sesama muslim.",
    "category": "akhlak"
  },
  {
    "id": "hadits-286",
    "title": "Perumpamaan Orang yang Berdzikir dan Tidak Berdzikir Seperti Hidup dan Mati",
    "arabic": "مَثَلُ الَّذِي يَذْكُرُ رَبَّهُ وَالَّذِي لَا يَذْكُرُ رَبَّهُ مَثَلُ الْحَيِّ وَالْمَيِّتِ",
    "matanIndo": "Perumpamaan orang yang berdzikir mengingat Rabb-nya dan orang yang tidak berdzikir mengingat Rabb-nya adalah seperti orang hidup dan orang mati.",
    "source": "HR. Bukhari no. 6407 & Muslim no. 779",
    "hikmah": "Dzikir menjaga detak kehidupan spiritual hati agar tidak mengeras di tengah kesibukan rutinitas.",
    "category": "dzikir"
  },
  {
    "id": "hadits-287",
    "title": "Allah Mengingat Hamba yang Mengingat-Nya",
    "arabic": "أَنَا عِنْدَ ظَنِّ عَبْدِي بِي، وَأَنَا مَعَهُ إِذَا ذَكَرَنِي",
    "matanIndo": "Allah Ta'ala berfirman: Aku sesuai dengan prasangka hamba-Ku kepada-Ku, dan Aku bersamanya ketika ia mengingat-Ku. Jika ia mengingat-Ku dalam dirinya, Aku mengingatnya dalam diri-Ku.",
    "source": "HR. Bukhari no. 7405 & Muslim no. 2675",
    "hikmah": "Berbaik sangka kepada kasih sayang Allah dan membiasakan dzikir batin menghadirkan kebersamaan Ilahi setiap saat.",
    "category": "dzikir"
  },
  {
    "id": "hadits-288",
    "title": "Kalimat Tahlil 100 Kali Sehari Sebagai Benteng Penuh",
    "matanIndo": "Barangsiapa membaca La ilaha illallahu wahdahu la syarikalah, lahul mulku wa lahul hamdu wa huwa 'ala kulli syai'in qadir seratus kali dalam sehari, baginya pahala memerdekakan sepuluh budak, ditulis seratus kebaikan, dihapus seratus keburukan, dan menjadi penjagaan dari setan sepanjang hari.",
    "source": "HR. Bukhari no. 3293 & Muslim no. 2691",
    "hikmah": "Bacaan tauhid ini dapat diamalkan perlahan di pagi hari atau perjalanan kerja sebagai perisai spiritual sehari penuh.",
    "category": "dzikir"
  },
  {
    "id": "hadits-289",
    "title": "Sayyidul Istighfar: Penghulu Segala Doa Ampunan",
    "matanIndo": "Penghulu istighfar adalah ucapan: Allahumma anta rabbi la ilaha illa anta khalaqtani wa ana 'abduka... Barangsiapa membacanya di pagi hari dengan yakin lalu wafat sebelum sore, ia masuk surga; dan di sore hari lalu wafat sebelum pagi, ia masuk surga.",
    "source": "HR. Bukhari no. 6306",
    "hikmah": "Hafalkan dan biasakan membaca Sayyidul Istighfar setiap pagi dan petang sebagai ikrar penghambaan murni.",
    "category": "dzikir"
  },
  {
    "id": "hadits-290",
    "title": "Seratus Kali Subhanallahi Wa Bihamdihi Menghapus Dosa Sebanyak Buih Laut",
    "matanIndo": "Barangsiapa mengucapkan Subhanallahi wa bihamdihi dalam sehari seratus kali, maka dihapuskan dosa-dosanya walaupun sebanyak buih di lautan.",
    "source": "HR. Bukhari no. 6405 & Muslim no. 2691",
    "hikmah": "Tiga kata tasbih ringan ini membasuh kesalahan sehari-hari jika dibaca rutin pagi dan sore.",
    "category": "dzikir"
  },
  {
    "id": "hadits-291",
    "title": "Dzikir Paling Utama adalah La Ilaha Illallah, Doa Terbaik adalah Alhamdulillah",
    "arabic": "أَفْضَلُ الذِّكْرِ لَا إِلَهَ إِلَّا اللَّهُ، وَأَفْضَلُ الدُّعَاءِ الْحَمْدُ لِلَّهِ",
    "matanIndo": "Dzikir yang paling utama adalah La ilaha illallah, dan doa yang paling utama adalah Alhamdulillah.",
    "source": "HR. At-Tirmidzi no. 3383 & Ibnu Majah no. 3800 (Hasan)",
    "hikmah": "Mengakui keesaan Allah dan selalu bersyukur atas nikmat-Nya adalah puncak kepuasan jiwa.",
    "category": "dzikir"
  },
  {
    "id": "hadits-292",
    "title": "Harta Karun dari Bawah Arsy: La Haula Wa La Quwwata Illa Billah",
    "arabic": "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ كَنْزٌ مِنْ كُنُوزِ الْجَنَّةِ",
    "matanIndo": "Ucapkanlah La haula wa la quwwata illa billah (tiada daya dan upaya melainkan dengan pertolongan Allah), karena ia merupakan salah satu harta karun dari perbendaharaan surga.",
    "source": "HR. Bukhari no. 4205 & Muslim no. 2704",
    "hikmah": "Saat menghadapi beban berat atau rasa tidak berdaya, serahkan kekuatan sepenuhnya kepada Allah lewat kalimat hauqalah.",
    "category": "dzikir"
  },
  {
    "id": "hadits-293",
    "title": "Satu Shalawat Kepada Nabi Dibalas Sepuluh Rahmat Allah",
    "arabic": "مَنْ صَلَّى عَلَيَّ وَاحِدَةً صَلَّى اللَّهُ عَلَيْهِ عَشْرًا",
    "matanIndo": "Barangsiapa bershalawat kepadaku satu kali, maka Allah akan bershalawat (melimpahkan rahmat) kepadanya sebanyak sepuluh kali.",
    "source": "HR. Muslim no. 408",
    "hikmah": "Memperbanyak shalawat melunakkan hati, mencukupi kegelisahan, dan mendekatkan diri kepada syafaat Rasulullah SAW.",
    "category": "dzikir"
  },
  {
    "id": "hadits-294",
    "title": "Perbanyak Shalawat pada Hari Jumat",
    "matanIndo": "Sesungguhnya di antara hari-hari terbaik kalian adalah hari Jumat; maka perbanyaklah bershalawat kepadaku pada hari itu, karena shalawat kalian diperlihatkan kepadaku.",
    "source": "HR. Abu Dawud no. 1047 & An-Nasa'i no. 1374 (Shahih)",
    "hikmah": "Jadikan hari Jumat penuh lantunan shalawat sebagai bukti rindu dan cinta kepada baginda Nabi Muhammad SAW.",
    "category": "dzikir"
  },
  {
    "id": "hadits-295",
    "title": "Doa Sapu Jagat Kebaikan Dunia dan Akhirat",
    "arabic": "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
    "matanIndo": "Doa yang paling sering dipanjatkan oleh Nabi SAW adalah: Rabbana atina fid-dunya hasanah wa fil-akhirati hasanah wa qina 'adzaban-nar.",
    "source": "HR. Bukhari no. 6389 & Muslim no. 2690",
    "hikmah": "Doa ringkas nan lengkap yang memohon keseimbangan kebahagiaan dunia, keselamatan akhirat, dan perlindungan dari neraka.",
    "category": "dzikir"
  },
  {
    "id": "hadits-296",
    "title": "Doa Memohon Keteguhan Hati di Atas Agama",
    "arabic": "يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ",
    "matanIndo": "Doa yang paling sering diucapkan Rasulullah SAW adalah: Ya Muqallibal qulub tsabbit qalbi 'ala dinik (Wahai Dzat yang membolak-balikkan hati, teguhkanlah hatiku di atas agama-Mu).",
    "source": "HR. At-Tirmidzi no. 2140 & Ahmad (Shahih)",
    "hikmah": "Hati manusia mudah berubah oleh ujian dan godaan; mintalah selalu keteguhan iman hingga akhir hayat.",
    "category": "dzikir"
  },
  {
    "id": "hadits-297",
    "title": "Doa Meminta Petunjuk, Ketakwaan, Kehormatan Diri, dan Kecukupan",
    "matanIndo": "Nabi SAW biasa berdoa: Allahumma inni as'alukal huda wat-tuqa wal-'afafa wal-ghina (Ya Allah, aku memohon kepada-Mu petunjuk, ketakwaan, terjaganya kehormatan, dan kekayaan hati).",
    "source": "HR. Muslim no. 2721",
    "hikmah": "Empat permohonan inti bagi seorang mukmin agar hidup terarah, suci, bermartabat, dan merasa cukup.",
    "category": "dzikir"
  },
  {
    "id": "hadits-298",
    "title": "Doa Nabi Yunus di Dalam Perut Ikan untuk Jalan Keluar Masalah",
    "arabic": "لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ",
    "matanIndo": "Doa Dzun-Nun (Nabi Yunus AS) ketika berada di perut ikan: La ilaha illa anta subhanaka inni kuntu minazh-zhalimin. Tidaklah seorang muslim berdoa dengannya dalam urusan apa pun melainkan Allah kabulkan.",
    "source": "HR. At-Tirmidzi no. 3505 & Ahmad (Shahih)",
    "hikmah": "Mengakui kesucian Allah dan kealfaan diri dengan tulus membuka jalan keluar dari himpitan masalah tersulit sekalipun.",
    "category": "dzikir"
  },
  {
    "id": "hadits-299",
    "title": "Doa adalah Inti dan Otak Ibadah",
    "arabic": "الدُّعَاءُ هُوَ الْعِبَادَةُ",
    "matanIndo": "Doa itu sendiri adalah ibadah.",
    "source": "HR. Abu Dawud no. 1479 & At-Tirmidzi no. 3372 (Shahih)",
    "hikmah": "Berdoa bukan hanya saat terdesak, melainkan bukti paling jujur bahwa kita hamba yang selalu membutuhkan Allah.",
    "category": "dzikir"
  },
  {
    "id": "hadits-300",
    "title": "Allah Malu Membiarkan Tangan Hamba yang Terangkat Kembali Hampa",
    "matanIndo": "Sesungguhnya Rabb kalian Maha Pemalu lagi Maha Mulia; Dia malu kepada hamba-Nya apabila hamba itu menengadahkan kedua tangannya kepada-Nya lalu Dia membiarkannya kembali dalam keadaan hampa.",
    "source": "HR. Abu Dawud no. 1488 & At-Tirmidzi no. 3556 (Shahih)",
    "hikmah": "Jangan pernah meragukan nilai tangan yang terangkat berdoa; setiap permohonan selalu dijawab dengan yang terbaik.",
    "category": "dzikir"
  },
  {
    "id": "hadits-301",
    "title": "Tiga Cara Allah Mengabulkan Doa Hamba-Nya",
    "matanIndo": "Tidaklah seorang muslim berdoa dengan doa yang tidak mengandung dosa dan memutus silaturahim, melainkan Allah memberinya satu dari tiga hal: disegerakan pengabulannya di dunia, disimpan sebagai tabungan pahala di akhirat, atau dipalingkan darinya keburukan yang setara.",
    "source": "HR. Ahmad no. 11133 & Al-Hakim (Shahih)",
    "hikmah": "Tidak ada doa tulus yang sia-sia; jika belum terwujud persis seperti keinginan kita, pasti sedang menjadi perisai atau tabungan surga.",
    "category": "dzikir"
  },
  {
    "id": "hadits-302",
    "title": "Jangan Tergesa-gesa Mengeluh Doa Belum Dikabulkan",
    "matanIndo": "Doa salah seorang di antara kalian pasti dikabulkan selama ia tidak tergesa-gesa dengan berkata: Aku sudah berdoa namun belum juga dikabulkan.",
    "source": "HR. Bukhari no. 6340 & Muslim no. 2735",
    "hikmah": "Kesabaran dalam mengetuk pintu langit adalah bukti keimanan pada waktu terbaik yang telah Allah tetapkan.",
    "category": "dzikir"
  },
  {
    "id": "hadits-303",
    "title": "Doa yang Paling Mudah Diijabah di Tengah Malam dan Usai Sholat Wajib",
    "matanIndo": "Nabi SAW ditanya: Doa manakah yang paling didengar? Beliau menjawab: Di tengah malam yang akhir dan setelah sholat-sholat fardhu.",
    "source": "HR. At-Tirmidzi no. 3499 (Hasan)",
    "hikmah": "Dua waktu utama ini adalah momen emas berdialog langsung dengan Pemilik takdir semesta.",
    "category": "dzikir"
  },
  {
    "id": "hadits-304",
    "title": "Tiga Doa Mustajab Tanpa Keraguan",
    "matanIndo": "Ada tiga doa yang mustajab dan tidak ada keraguan di dalamnya: doa orang tua untuk anaknya, doa musafir, dan doa orang yang terzalimi.",
    "source": "HR. Abu Dawud no. 1536 & At-Tirmidzi no. 1905 (Hasan)",
    "hikmah": "Mintalah doa restu orang tua sebelum merantau, manfaatkan safar untuk berdoa, dan jangan pernah menzalimi siapa pun.",
    "category": "dzikir"
  },
  {
    "id": "hadits-305",
    "title": "Dzikir Pagi dan Petang Perlindungan dari Segala Bahaya",
    "matanIndo": "Barangsiapa membaca Bismillahilladzi la yadhurru ma'asmihi syai'un fil ardhi wa la fis sama'i wa huwas sami'ul 'alim tiga kali pada pagi dan sore hari, tidak ada sesuatu pun yang membahayakannya.",
    "source": "HR. Abu Dawud no. 5088 & At-Tirmidzi no. 3388 (Shahih)",
    "hikmah": "Tiga kali dzikir perlindungan ini di pagi dan petang menjadi tameng kokoh atas izin Allah SWT.",
    "category": "dzikir"
  },
  {
    "id": "hadits-306",
    "title": "Doa Ridha Kepada Allah, Islam, dan Nabi Muhammad SAW",
    "matanIndo": "Barangsiapa membaca pada pagi dan sore hari: Radhitu billahi rabba wa bil-islami dina wa bi Muhammadin nabiyya, pasti menjadi kewajiban atas Allah untuk membuatnya ridha (bahagia) pada hari kiamat.",
    "source": "HR. Abu Dawud no. 5072 & Ahmad (Hasan)",
    "hikmah": "Ikrar keridhaan harian ini menegaskan identitas tauhid dan membawa ketenteraman menerima ketetapan Allah.",
    "category": "dzikir"
  },
  {
    "id": "hadits-307",
    "title": "Doa Memohon Keringanan dalam Membayar Hutang dan Menjauhi Malas",
    "matanIndo": "Ya Allah, aku berlindung kepada-Mu dari rasa sedih dan gelisah, dari rasa lemah dan malas, dari sifat pengecut dan kikir, serta dari lilitan hutang dan penindasan orang.",
    "source": "HR. Bukhari no. 6369",
    "hikmah": "Rasulullah SAW mengajarkan doa komprehensif ini untuk membebaskan jiwa dari beban mental, kemalasan, dan tekanan finansial.",
    "category": "dzikir"
  },
  {
    "id": "hadits-308",
    "title": "Doa Berlindung dari Ilmu yang Tidak Bermanfaat dan Hati yang Tidak Khusyu'",
    "matanIndo": "Ya Allah, aku berlindung kepada-Mu dari ilmu yang tidak bermanfaat, hati yang tidak khusyu', jiwa yang tidak pernah puas, dan doa yang tidak dikabulkan.",
    "source": "HR. Muslim no. 2722",
    "hikmah": "Empat perlindungan ini menjaga orientasi hidup agar ilmu, hati, syukur, dan munajat tetap murni dan sehat.",
    "category": "dzikir"
  },
  {
    "id": "hadits-309",
    "title": "Membaca Istighfar Lebih dari Tujuh Puluh Kali Setiap Hari",
    "matanIndo": "Demi Allah, sesungguhnya aku memohon ampun kepada Allah dan bertaubat kepada-Nya dalam sehari lebih dari tujuh puluh kali.",
    "source": "HR. Bukhari no. 6307",
    "hikmah": "Jika Nabi yang terjaga dari dosa saja beristighfar puluhan kali setiap hari, apalagi kita hamba biasa yang penuh khilaf.",
    "category": "dzikir"
  },
  {
    "id": "hadits-310",
    "title": "Allah Lebih Gembira Atas Taubat Hamba-Nya Daripada Pengembara yang Menemukan Untanya",
    "matanIndo": "Sungguh Allah lebih gembira dengan taubat hamba-Nya ketika bertaubat kepada-Nya daripada seseorang di padang pasir yang kehilangan unta beserta bekalnya lalu tiba-tiba menemukannya kembali.",
    "source": "HR. Bukhari no. 6309 & Muslim no. 2747",
    "hikmah": "Jangan pernah merasa terlalu kotor untuk kembali kepada Allah; pintu pelukan kasih sayang-Nya selalu terbuka.",
    "category": "dzikir"
  },
  {
    "id": "hadits-311",
    "title": "Pintu Taubat Terbuka Siang dan Malam Sebelum Matahari Terbit dari Barat",
    "matanIndo": "Sesungguhnya Allah membentangkan tangan-Nya pada malam hari untuk menerima taubat pelaku dosa di siang hari, dan membentangkan tangan-Nya pada siang hari untuk menerima taubat pelaku dosa di malam hari.",
    "source": "HR. Muslim no. 2759",
    "hikmah": "Selagi nyawa belum di kerongkongan, segeralah bertaubat dan perbaiki diri tanpa menunda hingga besok.",
    "category": "dzikir"
  },
  {
    "id": "hadits-312",
    "title": "Dzikir Ketika Terbangun di Malam Hari yang Mengundang Ijabah",
    "matanIndo": "Barangsiapa terbangun di malam hari lalu membaca La ilaha illallahu wahdahu la syarikalah... Alhamdulillah wa subhanallah wa la ilaha illallah wallahu akbar wa la haula wa la quwwata illa billah, lalu berucap Allahummaghfirli atau berdoa, niscaya dikabulkan.",
    "source": "HR. Bukhari no. 1154",
    "hikmah": "Jika tiba-tiba terjaga di tengah malam, jadikan detik pertama kesadaran kita untuk mengingat Allah dan memohon ampun.",
    "category": "dzikir"
  },
  {
    "id": "hadits-313",
    "title": "Doa Sebelum Tidur Menyerahkan Jiwa Raga Kepada Allah",
    "matanIndo": "Bismika Allahumma amutu wa ahya (Dengan nama-Mu ya Allah aku mati dan aku hidup).",
    "source": "HR. Bukhari no. 6324",
    "hikmah": "Tidur adalah kematian kecil; mengakhirinya dengan nama Allah membuat istirahat kita tenang dalam perlindungan-Nya.",
    "category": "dzikir"
  },
  {
    "id": "hadits-314",
    "title": "Dzikir 33 Tasbih, 33 Tahmid, 34 Takbir Sebelum Tidur Lebih Baik dari Pembantu",
    "matanIndo": "Nabi SAW bersabda kepada Fatimah dan Ali: Maukah aku tunjukkan sesuatu yang lebih baik daripada seorang pembantu? Apabila kalian hendak beranjak ke pembaringan, bertasbihlah 33 kali, bertahmidlah 33 kali, dan bertakbirlah 34 kali.",
    "source": "HR. Bukhari no. 6318 & Muslim no. 2727",
    "hikmah": "Wirid tidur dari Nabi untuk putri tercintanya ini menghadirkan kekuatan tubuh dan ketenangan batin esok pagi.",
    "category": "dzikir"
  },
  {
    "id": "hadits-315",
    "title": "Doa Bangun Tidur Mensyukuri Kesempatan Hidup Baru",
    "matanIndo": "Alhamdulillahilladzi ahyana ba'da ma amatana wa ilaihin-nusyur (Segala puji bagi Allah yang menghidupkan kami kembali setelah mematikan kami, dan kepada-Nya kami kembali).",
    "source": "HR. Bukhari no. 6312",
    "hikmah": "Mengawali pagi dengan syukur atas nyawa yang dikembalikan menumbuhkan semangat mengisi hari dengan ketaatan.",
    "category": "dzikir"
  },
  {
    "id": "hadits-316",
    "title": "Kalimat Tasbih Berlipat Ganda yang Menyaingi Dzikir Berjam-jam",
    "matanIndo": "Subhanallahi wa bihamdihi 'adada khalqihi, wa ridha nafsihi, wa zinata 'arsyihi, wa midada kalimatihi (dibaca tiga kali di pagi hari).",
    "source": "HR. Muslim no. 2726",
    "hikmah": "Empat kalimat pujian agung yang mencakup seluruh ciptaan, keridhaan Allah, berat Arsy, dan luasnya kalimat-Nya.",
    "category": "dzikir"
  },
  {
    "id": "hadits-317",
    "title": "Doa Ketika Melihat Sesuatu yang Menyenangkan dan yang Tidak Disukai",
    "matanIndo": "Ketika melihat hal yang menyenangkan Nabi bersabda: Alhamdulillahilladzi bini'matihi tatimmush-shalihat. Dan ketika melihat hal yang tidak disukai beliau bersabda: Alhamdulillahi 'ala kulli hal.",
    "source": "HR. Ibnu Majah no. 3803 & Al-Hakim (Hasan)",
    "hikmah": "Lidah seorang mukmin selalu basah oleh syukur dalam suasana gembira maupun saat menghadapi ujian.",
    "category": "dzikir"
  },
  {
    "id": "hadits-318",
    "title": "Majelis yang Tidak Diisi Dzikir dan Shalawat Akan Menjadi Penyesalan",
    "matanIndo": "Tidaklah suatu kaum duduk di suatu majelis tanpa berdzikir kepada Allah dan tanpa bershalawat kepada Nabi mereka di dalamnya, melainkan mereka akan mendapat penyesalan pada hari kiamat.",
    "source": "HR. At-Tirmidzi no. 3380 & Ahmad (Shahih)",
    "hikmah": "Biasakan menutup pertemuan, rapat, atau obrolan keluarga dengan istighfar, shalawat, dan doa Kafaratul Majelis.",
    "category": "dzikir"
  },
  {
    "id": "hadits-319",
    "title": "Doa Kafaratul Majelis Pembersih Khilaf Percakapan",
    "matanIndo": "Barangsiapa duduk di suatu majelis lalu banyak canda atau kata-kata siasia di dalamnya, kemudian sebelum berdiri ia membaca: Subhanakallahumma wa bihamdika asyhadu alla ilaha illa anta astaghfiruka wa atubu ilaik, maka diampuni dosanya selama di majelis itu.",
    "source": "HR. At-Tirmidzi no. 3433 & Abu Dawud no. 4857 (Shahih)",
    "hikmah": "Tutup setiap diskusi atau perbincangan dengan doa pendek ini agar lisan kita dibersihkan dari kekhilafan.",
    "category": "dzikir"
  },
  {
    "id": "hadits-320",
    "title": "Doa Memohon Ampunan dan Keselamatan ('Afiyah) Dunia Akhirat",
    "matanIndo": "Mintalah kepada Allah Al-'Afiyah (keselamatan dan kesehatan lahir batin), karena tidak ada karunia yang diberikan kepada seseorang setelah keyakinan (iman) yang lebih baik daripada kesehatan/keselamatan ('afiyah).",
    "source": "HR. At-Tirmidzi no. 3558 & Ibnu Majah no. 3849 (Shahih)",
    "hikmah": "Kesehatan jiwa, fisik, dan keselamatan iman adalah anugerah termahal yang patut selalu kita pinta tiap pagi dan petang.",
    "category": "dzikir"
  },
  {
    "id": "hadits-321",
    "title": "Menanam Pohon Kurma di Surga dengan Dzikir",
    "matanIndo": "Barangsiapa mengucapkan Subhanallahil 'azhim wa bihamdihi, maka ditanamkan baginya satu pohon kurma di surga.",
    "source": "HR. At-Tirmidzi no. 3464 (Shahih)",
    "hikmah": "Setiap detik luang menunggu lampu merah atau antrean dapat diubah menjadi kebun indah di surga lewat dzikir singkat.",
    "category": "dzikir"
  },
  {
    "id": "hadits-322",
    "title": "Empat Kalimat Dzikir Kesukaan Rasulullah SAW",
    "matanIndo": "Sungguh aku mengucapkan Subhanallah walhamdulillah wa la ilaha illallah wallahu akbar lebih aku cintai daripada segala sesuatu yang disinari matahari.",
    "source": "HR. Muslim no. 2695",
    "hikmah": "Kekayaan dunia yang terhampar di bawah matahari tidak sebanding dengan nilai empat kalimat tasbih yang diucapkan ikhlas.",
    "category": "dzikir"
  },
  {
    "id": "hadits-323",
    "title": "Berdoa untuk Kebaikan Negeri, Keluarga, dan Pemimpin yang Adil",
    "matanIndo": "Doa yang dipanjatkan di belakang punggung sesama muslim (untuk kebaikan saudara dan masyarakat) mengundang ucapan Amin dari malaikat.",
    "source": "HR. Muslim no. 2733",
    "hikmah": "Mengganti keluhan atas kondisi sekitar dengan doa kebaikan menumbuhkan harapan dan semangat kontribusi positif.",
    "category": "dzikir"
  },
  {
    "id": "hadits-324",
    "title": "Dzikir Ketika Turun Hujan yang Membawa Berkah",
    "matanIndo": "Ketika hujan turun, Rasulullah SAW biasa berdoa: Allahumma shayyiban nafi'an (Ya Allah, turunkanlah hujan yang bermanfaat).",
    "source": "HR. Bukhari no. 1032",
    "hikmah": "Menyambut rintik hujan dengan syukur dan doa mendatangkan keberkahan alam dan terhindar dari bencana.",
    "category": "dzikir"
  },
  {
    "id": "hadits-325",
    "title": "Doa Melihat Bulan Sabit Awal Bulan Hijriah",
    "matanIndo": "Ketika melihat hilal awal bulan, Nabi SAW berdoa: Allahumma ahillahu 'alaina bil-amni wal-iman was-salamati wal-islam, rabbi wa rabbukallah.",
    "source": "HR. At-Tirmidzi no. 3451 & Ahmad (Shahih)",
    "hikmah": "Pergantian bulan Hijriah disambut dengan doa keamanan, keteguhan iman, keselamatan, dan ketaatan.",
    "category": "dzikir"
  },
  {
    "id": "hadits-326",
    "title": "Doa Ketika Memakai Pakaian Baru Penuh Syukur",
    "matanIndo": "Segala puji bagi Allah yang telah memakaikan pakaian ini kepadaku dan mengaruniakannya kepadaku tanpa daya dan kekuatanku.",
    "source": "HR. Abu Dawud no. 4023 & At-Tirmidzi no. 3458 (Hasan)",
    "hikmah": "Mengakui rezeki sekecil pakaian baru berasal dari karunia Allah menjaga hati dari rasa sombong dan diampuni dosa masa lalu.",
    "category": "dzikir"
  },
  {
    "id": "hadits-327",
    "title": "Doa Berbuka Puasa yang Menggugurkan Dahaga",
    "matanIndo": "Dzahabazh-zhama'u wabtallatil-'uruqu wa tsabatal-ajru insya Allah (Telah hilang rasa haus, urat-urat telah basah, dan pahala telah tetap insya Allah).",
    "source": "HR. Abu Dawud no. 2357 (Hasan)",
    "hikmah": "Rasa syukur di saat berbuka adalah salah satu kebahagiaan paling murni yang dirasakan hamba yang berpuasa.",
    "category": "dzikir"
  },
  {
    "id": "hadits-328",
    "title": "Dzikir Tawakal Ketika Menghadapi Rasa Takut atau Masalah Besar",
    "matanIndo": "Hasbunallahu wa ni'mal wakil adalah ucapan Nabi Ibrahim AS ketika dilempar ke dalam api dan ucapan Nabi Muhammad SAW ketika dikepung musuh.",
    "source": "HR. Bukhari no. 4563",
    "hikmah": "Cukuplah Allah menjadi penolong dan sebaik-baik pelindung di saat segala perhitungan manusia terlihat buntu.",
    "category": "dzikir"
  },
  {
    "id": "hadits-329",
    "title": "Doa Pengobat Kesedihan dan Duka Mendalam",
    "matanIndo": "Tidaklah seorang hamba tertimpa duka dan sedih lalu berdoa: Allahumma inni 'abduka ibnu 'abdika... as'aluka an taj'alal Qur'ana rabi'a qalbi wa nura shadri, melainkan Allah hilangkan sedihnya dan menggantinya dengan kelapangan.",
    "source": "HR. Ahmad no. 3712 & Ibnu Hibban (Shahih)",
    "hikmah": "Menjadikan Al-Qur'an sebagai musim semi penyejuk hati dan cahaya dada melenyapkan mendung kesedihan.",
    "category": "dzikir"
  },
  {
    "id": "hadits-330",
    "title": "Memuji Allah dalam Segala Keadaan Mengundang Tambahan Nikmat",
    "matanIndo": "Sesungguhnya Allah sangat ridha kepada seorang hamba yang apabila makan satu suapan ia memuji Allah atasnya, dan apabila minum satu tegukan ia memuji Allah atasnya.",
    "source": "HR. Muslim no. 2734",
    "hikmah": "Mengucap Alhamdulillah atas segelas air putih dan sepiring makanan sederhana langsung menghadirkan ridha Ilahi.",
    "category": "dzikir"
  },
  {
    "id": "hadits-331",
    "title": "Beribadahlah Sesuai Kemampuan Secara Kontinu Tanpa Memaksa Diri Hingga Jenuh",
    "matanIndo": "Kerjakanlah amal ibadah yang kalian sanggupi secara terus-menerus; karena sesungguhnya Allah tidak akan bosan memberi pahala hingga kalian sendiri yang bosan beramal.",
    "source": "HR. Bukhari no. 43 & Muslim no. 785",
    "hikmah": "Ritme ibadah harian yang terukur dan konsisten jauh lebih awet bertahun-tahun daripada semangat sesaat yang mudah padam.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-332",
    "title": "Katakanlah Aku Beriman Kepada Allah Kemudian Istiqomahlah",
    "arabic": "قُلْ آمَنْتُ بِاللَّهِ ثُمَّ اسْتَقِمْ",
    "matanIndo": "Sufyan bin Abdullah meminta wasiat ringkas mencakup seluruh Islam. Nabi SAW bersabda: Katakanlah aku beriman kepada Allah, kemudian istiqomahlah!",
    "source": "HR. Muslim no. 38",
    "hikmah": "Dua kalimat padat inti kehidupan muslim: iman yang kokoh di dada dan konsistensi amal sholeh dalam tindakan.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-333",
    "title": "Tawakal Sejati Seperti Burung yang Terbang Pagi dan Pulang Kenyang",
    "matanIndo": "Seandainya kalian bertawakal kepada Allah dengan sebenar-benarnya tawakal, niscaya Dia akan memberi rezeki kepada kalian sebagaimana Dia memberi rezeki kepada burung: berangkat pagi hari dalam keadaan lapar dan pulang sore hari dalam keadaan kenyang.",
    "source": "HR. At-Tirmidzi no. 2344 & Ibnu Majah no. 4164 (Shahih)",
    "hikmah": "Burung tidak diam di sarang menunggu makanan jatuh; ia mengepakkan sayap berusaha sejak pagi sambil berserah penuh pada Allah.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-334",
    "title": "Puasa Adalah Perisai Diri dari Api Neraka dan Hawa Nafsu",
    "arabic": "الصِّيَامُ جُنَّةٌ",
    "matanIndo": "Puasa adalah perisai yang membentengi seorang hamba dari kemaksiatan dan api neraka.",
    "source": "HR. Bukhari no. 1894 & Muslim no. 1151",
    "hikmah": "Berpuasa melatih kendali diri terhadap amarah, lisan, dan syahwat di era serba mudah saat ini.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-335",
    "title": "Sehari Puasa di Jalan Allah Menjauhkan Wajah dari Neraka Sejauh 70 Tahun",
    "matanIndo": "Barangsiapa berpuasa satu hari di jalan Allah, maka Allah akan menjauhkan wajahnya dari api neraka sejauh perjalanan tujuh puluh tahun.",
    "source": "HR. Bukhari no. 2840 & Muslim no. 1153",
    "hikmah": "Satu hari puasa sunnah Senin-Kamis atau Ayyamul Bidh menjadi investasi keselamatan akhirat yang luar biasa.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-336",
    "title": "Pintu Surga Ar-Rayyan Khusus Bagi Ahli Puasa",
    "matanIndo": "Sesungguhnya di surga terdapat satu pintu bernama Ar-Rayyan yang kelak pada hari kiamat hanya dimasuki oleh orang-orang yang gemar berpuasa.",
    "source": "HR. Bukhari no. 1896 & Muslim no. 1152",
    "hikmah": "Rasa haus yang ditahan ikhlas di siang hari akan dibalas dengan kesegaran abadi di pintu khusus surga.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-337",
    "title": "Keutamaan Puasa Enam Hari di Bulan Syawal",
    "matanIndo": "Barangsiapa berpuasa Ramadhan kemudian mengikutinya dengan enam hari di bulan Syawal, maka ia seakan telah berpuasa sepanjang tahun penuh.",
    "source": "HR. Muslim no. 1164",
    "hikmah": "Menjaga tradisi enam hari Syawal menyempurnakan latihan ruhani Ramadhan ke dalam sebelas bulan berikutnya.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-338",
    "title": "Puasa Hari Arafah Menghapus Dosa Dua Tahun",
    "matanIndo": "Puasa hari Arafah (9 Dzulhijjah), aku berharap kepada Allah agar dapat menghapus dosa setahun yang lalu dan setahun yang akan datang.",
    "source": "HR. Muslim no. 1162",
    "hikmah": "Bagi yang tidak berhaji, puasa 9 Dzulhijjah merupakan anugerah ampunan dua tahun yang sayang untuk dilewatkan.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-339",
    "title": "Puasa Hari Asyura Menghapus Dosa Setahun yang Lalu",
    "matanIndo": "Puasa hari Asyura (10 Muharram), aku berharap kepada Allah agar dapat menghapus dosa setahun yang telah lalu.",
    "source": "HR. Muslim no. 1162",
    "hikmah": "Menghidupkan 9-10 Muharram dengan puasa meneladani kesyukuran Nabi Musa AS atas pertolongan Allah.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-340",
    "title": "Puasa Senin dan Kamis: Hari Diangkatnya Catatan Amal",
    "matanIndo": "Amal-amal manusia diperiksa dan diangkat pada hari Senin dan Kamis, maka aku suka apabila amalku diangkat dalam keadaan aku sedang berpuasa.",
    "source": "HR. At-Tirmidzi no. 747 & An-Nasa'i no. 2358 (Shahih)",
    "hikmah": "Menyambut laporan amal mingguan kepada Allah dengan berpuasa menumbuhkan ketulusan dan disiplin diri.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-341",
    "title": "Puasa Tiga Hari Setiap Bulan (Ayyamul Bidh) Seperti Puasa Sepanjang Tahun",
    "matanIndo": "Berpuasa tiga hari setiap bulan (tanggal 13, 14, 15 Hijriah) pahalanya menyamai puasa sepanjang tahun.",
    "source": "HR. Bukhari no. 1979 & Muslim no. 1159",
    "hikmah": "Satu kebaikan dibalas sepuluh kali lipat; tiga hari setiap bulan bernilai tiga puluh hari ibadah penuh.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-342",
    "title": "Bersahurlah Karena di Dalam Sahur Ada Keberkahan",
    "arabic": "تَسَحَّرُوا فَإِنَّ فِي السَّحُورِ بَرَكَةً",
    "matanIndo": "Bersahurlah kalian, karena sesungguhnya di dalam makan sahur terdapat keberkahan.",
    "source": "HR. Bukhari no. 1923 & Muslim no. 1095",
    "hikmah": "Bangun sebelum fajar untuk makan sahur meski seteguk air melatih kekuatan fisik sekaligus meraih waktu istighfar.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-343",
    "title": "Menyegerakan Berbuka Saat Matahari Benar-benar Terbenam",
    "matanIndo": "Manusia senantiasa berada dalam kebaikan selama mereka menyegerakan berbuka puasa ketika waktunya tiba.",
    "source": "HR. Bukhari no. 1957 & Muslim no. 1098",
    "hikmah": "Kepatuhan pada batas waktu syariat tanpa menunda saat Maghrib tiba adalah tanda kemudahan dan sunnah Islam.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-344",
    "title": "Kesabaran Sejati Terlihat Pada Pukulan Pertama Musibah",
    "arabic": "إِنَّمَا الصَّبْرُ عِنْدَ الصَّدْمَةِ الْأُولَى",
    "matanIndo": "Sesungguhnya kesabaran yang hakiki adalah pada saat guncangan pertama kali musibah menimpa.",
    "source": "HR. Bukhari no. 1283 & Muslim no. 926",
    "hikmah": "Mengucapkan Inna lillahi wa inna ilaihi raji'un tepat di detik pertama menerima kabar duka menunjukkan kedewasaan iman.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-345",
    "title": "Doa Saat Tertimpa Musibah Agar Diganti yang Lebih Baik",
    "matanIndo": "Tidaklah seorang hamba tertimpa musibah lalu mengucapkan Inna lillahi wa inna ilaihi raji'un, Allahumma'jurni fi mushibati wa akhlif li khairan minha, melainkan Allah memberinya pahala dan mengganti dengan yang lebih baik.",
    "source": "HR. Muslim no. 918",
    "hikmah": "Setiap kehilangan yang diserahkan kepada Allah berpotensi digantikan dengan karunia yang jauh lebih indah.",
    "category": "dzikir"
  },
  {
    "id": "hadits-346",
    "title": "Besarnya Pahala Sejalan Dengan Besarnya Ujian Hidup",
    "matanIndo": "Sesungguhnya besarnya pahala tergantung pada besarnya ujian. Apabila Allah mencintai suatu kaum, Dia akan menguji mereka; barangsiapa ridha maka baginya keridhaan Allah.",
    "source": "HR. At-Tirmidzi no. 2396 & Ibnu Majah no. 4031 (Hasan)",
    "hikmah": "Ujian bukan tanda kebencian Allah, melainkan cara-Nya menaikkan kelas dan menggugurkan dosa hamba yang dicintai-Nya.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-347",
    "title": "Ujian Terus Menyertai Mukmin Hingga Ia Berjalan Tanpa Dosa",
    "matanIndo": "Ujian senantiasa menimpa orang mukmin pada diri, anak, dan hartanya hingga ia berjumpa dengan Allah dalam keadaan tidak membawa dosa sedikit pun.",
    "source": "HR. At-Tirmidzi no. 2399 & Ahmad (Shahih)",
    "hikmah": "Kesabaran menghadapi lika-liku ujian membersihkan catatan amal sehingga kelak bertemu Allah dengan lembaran bersih.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-348",
    "title": "Jangan Berharap Kematian Saat Ditimpa Kesulitan Dunia",
    "matanIndo": "Janganlah sekali-kali salah seorang di antara kalian mengharapkan kematian karena suatu bahaya yang menimpanya.",
    "source": "HR. Bukhari no. 5671 & Muslim no. 2680",
    "hikmah": "Setiap tambahan hari kehidupan adalah kesempatan berharga menambah taubat, amal sholeh, dan syukur.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-349",
    "title": "Sebaik-baik Manusia Adalah yang Panjang Umurnya dan Baik Amalnya",
    "matanIndo": "Sebaik-baik manusia adalah yang panjang umurnya dan baik pula amal perbuatannya.",
    "source": "HR. At-Tirmidzi no. 2330 & Ahmad (Shahih)",
    "hikmah": "Usia bukan sekadar angka ulang tahun, melainkan kualitas amal kebajikan yang ditinggalkan sepanjang hidup.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-350",
    "title": "Amal Bergantung pada Bagian Penutupnya (Husnul Khatimah)",
    "arabic": "إِنَّمَا الْأَعْمَالُ بِالْخَوَاتِيمِ",
    "matanIndo": "Sesungguhnya setiap amal perbuatan itu ditentukan pada bagian akhirnya (penutup hidupnya).",
    "source": "HR. Bukhari no. 6607",
    "hikmah": "Jangan pernah sombong dengan masa lalu ibadah kita, dan jangan putus asa memperbaiki diri menjelang ujung usia.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-351",
    "title": "Perbanyaklah Mengingat Pemutus Segala Kenikmatan (Kematian)",
    "arabic": "أَكْثِرُوا ذِكْرَ هَاذِمِ اللَّذَّاتِ: الْمَوْتِ",
    "matanIndo": "Perbanyaklah kalian mengingat pemutus segala kelezatan duniawi, yaitu kematian.",
    "source": "HR. At-Tirmidzi no. 2307 & Ibnu Majah no. 4258 (Hasan Shahih)",
    "hikmah": "Mengingat kematian tidak membuat kita malas berkarya, justru mencegah sifat zalim dan memacu berbuat manfaat hari ini.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-352",
    "title": "Orang Cerdas Adalah yang Mempersiapkan Bekal Sesudah Mati",
    "arabic": "الْكَيِّسُ مَنْ دَانَ نَفْسَهُ وَعَمِلَ لِمَا بَعْدَ الْمَوْتِ",
    "matanIndo": "Orang yang cerdas adalah orang yang mampu mengendalikan hawa nafsunya dan beramal untuk kehidupan setelah kematian.",
    "source": "HR. At-Tirmidzi no. 2459 & Ibnu Majah no. 4260 (Hasan)",
    "hikmah": "Kecerdasan sejati terlihat pada manajemen waktu hari ini untuk keselamatan abadi setelah nyawa berpisah dari raga.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-353",
    "title": "Tiga Perkara yang Mengikuti Jenazah dan Hanya Satu yang Kekal Menemani",
    "matanIndo": "Ada tiga hal yang mengikuti mayit: keluarganya, hartanya, dan amalnya. Dua hal kembali pulang (keluarga dan harta), dan hanya satu yang tetap menemaninya: amal perbuatannya.",
    "source": "HR. Bukhari no. 6514 & Muslim no. 2960",
    "hikmah": "Hanya ibadah tulus, sedekah, dan kebaikan akhlak yang setia menemani kita masuk ke ruang sunyi alam kubur.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-354",
    "title": "Jangan Menunda Pekerjaan Hari Ini Hingga Sore atau Besok",
    "matanIndo": "Apabila engkau berada di waktu sore, janganlah menunggu datangnya pagi; dan apabila engkau berada di waktu pagi, janganlah menunggu datangnya sore.",
    "source": "HR. Bukhari no. 6416",
    "hikmah": "Sholatlah di waktunya, ucapkan maaf hari ini, bersedekahlah sekarang, sebelum kesempatan berlalu tanpa permisi.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-355",
    "title": "Menjaga Konsistensi Kebaikan di Masa Penuh Godaan Seperti Menggenggam Bara Api",
    "matanIndo": "Akan datang kepada manusia suatu zaman di mana orang yang bersabar memegang teguh agamanya seperti orang yang menggenggam bara api.",
    "source": "HR. At-Tirmidzi no. 2260 (Shahih)",
    "hikmah": "Keteguhan menjaga sholat, kejujuran, dan kehormatan di era modern memiliki pahala kesabaran yang sangat besar.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-356",
    "title": "Islam Datang Sebagai Sesuatu yang Asing dan Beruntunglah Orang yang Teguh",
    "matanIndo": "Islam bermula dalam keadaan asing dan akan kembali asing sebagaimana awalnya, maka beruntunglah (Thuba) bagi orang-orang yang terasing (yang istiqomah memperbaiki diri).",
    "source": "HR. Muslim no. 145",
    "hikmah": "Jangan takut berbeda ketika tetap menjaga kejujuran dan aturan Allah di lingkungan yang permisif.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-357",
    "title": "Cinta Karena Allah dan Benci Karena Allah Menyempurnakan Iman",
    "matanIndo": "Barangsiapa mencintai karena Allah, membenci karena Allah, memberi karena Allah, dan menahan pemberian karena Allah, maka sungguh telah sempurna keimanannya.",
    "source": "HR. Abu Dawud no. 4681 (Shahih)",
    "hikmah": "Menempatkan keridhaan Allah di atas selera pribadi meluruskan seluruh relasi dan keputusan hidup kita.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-358",
    "title": "Menjauhi Riba dan Harta Haram demi Terkabulnya Doa",
    "matanIndo": "Sesungguhnya Allah Maha Baik dan tidak menerima kecuali yang baik. Lalu Nabi menceritakan seorang musafir yang berdoa 'Ya Rabb, Ya Rabb' namun makanannya haram, minumannya haram, dan pakaiannya haram, maka bagaimana mungkin doanya dikabulkan?",
    "source": "HR. Muslim no. 1015",
    "hikmah": "Menjaga kehalalan nafkah keluarga adalah syarat utama agar doa-doa kita menembus pintu langit.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-359",
    "title": "Berhati-hati Terhadap Fitnah Harta yang Membutakan Mata Hati",
    "matanIndo": "Sesungguhnya setiap umat memiliki ujian (fitnah), dan fitnah terbesar bagi umatku adalah harta benda.",
    "source": "HR. At-Tirmidzi no. 2336 & Ahmad (Shahih)",
    "hikmah": "Kelola uang sebagai alat ibadah dan pelayanan, jangan biarkan uang menjadi tuan yang memperbudak hati kita.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-360",
    "title": "Bekerja Keras Mencari Nafkah Hingga Tangan Melepuh Dicintai Allah",
    "matanIndo": "Ketika melihat tangan seorang sahabat yang kasar dan melepuh karena bekerja keras menafkahi keluarga, Rasulullah SAW menciumnya dan berkata: Inilah tangan yang dicintai oleh Allah dan Rasul-Nya.",
    "source": "HR. Ath-Thabrani & As-Sarakhsi (Hasan Makna)",
    "hikmah": "Setiap peluh halal yang menetes demi menjaga kehormatan keluarga adalah pengabdian mulia di hadapan Allah.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-361",
    "title": "Menjaga Kedamaian Hati dengan Merasa Cukup Terhadap Ketetapan Allah",
    "matanIndo": "Jadilah orang yang wara' (berhati-hati) niscaya engkau menjadi manusia paling ahli ibadah; jadilah orang yang qana'ah niscaya engkau menjadi manusia paling bersyukur.",
    "source": "HR. Ibnu Majah no. 4217 (Shahih)",
    "hikmah": "Hati yang qana'ah selalu menemukan alasan tersenyum meski hidup dalam kesederhanaan.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-362",
    "title": "Bersegera Melakukan Amal Sholeh Sebelum Datangnya Tujuh Penghalang",
    "matanIndo": "Bersegeralah kalian beramal sholeh sebelum datangnya fitnah bagaikan potongan malam gelap gulita.",
    "source": "HR. Muslim no. 118",
    "hikmah": "Jangan menunda taubat dan amal kebaikan sebelum usia tua, sakit, atau kesibukan mengikat langkah kita.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-363",
    "title": "Allah Menyiapkan di Surga Apa yang Tak Pernah Terlihat Mata",
    "matanIndo": "Allah Ta'ala berfirman: Aku telah menyiapkan bagi hamba-hamba-Ku yang sholeh sesuatu yang belum pernah dilihat oleh mata, belum pernah didengar oleh telinga, dan belum pernah terlintas di hati manusia.",
    "source": "HR. Bukhari no. 3244 & Muslim no. 2824",
    "hikmah": "Rasa lelah menjaga ketaatan di dunia ini hanyalah sebentar, sedangkan balasan keindahan surga kekal selamanya.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-364",
    "title": "Hamba Akan Dikumpulkan Bersama Orang yang Dicintainya",
    "arabic": "الْمَرْءُ مَعَ مَنْ أَحَبَّ",
    "matanIndo": "Seorang lelaki bertanya tentang hari kiamat dan berkata ia tidak punya banyak amal, hanya mencintai Allah dan Rasul-Nya. Nabi SAW bersabda: Seseorang akan bersama dengan orang yang dicintainya.",
    "source": "HR. Bukhari no. 6171 & Muslim no. 2639",
    "hikmah": "Kecintaan tulus kepada Nabi SAW, para sahabat, dan ulama sholeh yang dibuktikan dengan meneladani mereka menjadi harapan terbesar menuju surga.",
    "category": "istiqomah"
  },
  {
    "id": "hadits-365",
    "title": "Meraih Cinta Allah Melalui Amalan Sunnah Setelah Fardhu",
    "matanIndo": "Allah Ta'ala berfirman: Tidaklah hamba-Ku mendekatkan diri kepada-Ku dengan sesuatu yang lebih Aku cintai daripada apa yang Aku wajibkan kepadanya, dan hamba-Ku senantiasa mendekatkan diri kepada-Ku dengan amalan-amalan sunnah hingga Aku mencintainya.",
    "source": "HR. Bukhari no. 6502",
    "hikmah": "Menjaga kewajiban lima waktu lalu menghiasinya dengan sunnah harian menjadikan pendengaran, penglihatan, dan langkah kita dibimbing langsung oleh cinta Allah.",
    "category": "istiqomah"
  },
];

/**
 * Returns deterministic daily Hadits based on the current date
 * Database contains 365 authentic daily Hadits; only 1 Hadits is displayed per day and changes automatically every day.
 */
export function getDailyHadits(date: Date = new Date()): HaditsKisahItem {
  const startOfYear = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - startOfYear.getTime();
  const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));

  const index = Math.max(0, dayOfYear - 1) % DAILY_HADITS_COLLECTION.length;
  return DAILY_HADITS_COLLECTION[index];
}
