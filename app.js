/* ==========================================================================
   26 — Radira (Rama) · The Man I'm Trying to Be
   Bilingual Controller, Original Lyrics Modal & Interactive PDF Book Reader
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- 1. Book Editions & Chapter Page Maps ---------- */
  const BOOK_FILES = {
    'id-landscape': {
      url: 'books/The_Man_Im_Trying_to_Be_ID_Landscape.pdf',
      filename: 'The_Man_Im_Trying_to_Be_ID_Landscape.pdf',
      chapterPages: { 1: 4, 2: 7, 3: 10, 4: 13, 5: 16 },
      unit: { id: 'Spread', en: 'Spread' }
    },
    'en-landscape': {
      url: 'books/The_Man_Im_Trying_to_Be_EN_Landscape.pdf',
      filename: 'The_Man_Im_Trying_to_Be_EN_Landscape.pdf',
      chapterPages: { 1: 4, 2: 7, 3: 10, 4: 13, 5: 16 },
      unit: { id: 'Spread', en: 'Spread' }
    },
    'id-portrait': {
      url: 'books/The_Man_Im_Trying_to_Be_ID_Portrait.pdf',
      filename: 'The_Man_Im_Trying_to_Be_ID_Portrait.pdf',
      chapterPages: { 1: 6, 2: 12, 3: 18, 4: 24, 5: 30 },
      unit: { id: 'Halaman', en: 'Page' }
    },
    'en-portrait': {
      url: 'books/The_Man_Im_Trying_to_Be_EN_Portrait.pdf',
      filename: 'The_Man_Im_Trying_to_Be_EN_Portrait.pdf',
      chapterPages: { 1: 6, 2: 12, 3: 17, 4: 22, 5: 27 },
      unit: { id: 'Halaman', en: 'Page' }
    }
  };

  /* ---------- 2. Verbatim Original English Song Lyrics ---------- */
  const TRACK_LYRICS = {
    1: {
      number: '01',
      title: 'Grew Up Before Recess',
      genre: 'Pop Jazz · Rama',
      theme: 'dark',
      stanzas: [
        {
          tag: '[Verse 1]',
          lines: [
            'Thirteen',
            'But you talk like you’re thirty',
            'Lunch tray',
            'Cold fries',
            'Hands still dirty',
            'Homework',
            'In a folder with your blood tests',
            'Child seat',
            'In a room where you confess',
            '',
            'You knew',
            'What the grown-ups tried to hide',
            'Big words',
            'On a paper you signed',
            'Bruises',
            'Where the story used to end',
            'Hospitals instead of hanging with your friends'
          ]
        },
        {
          tag: '[Chorus]',
          lines: [
            'You grew up before recess',
            'Skipped the games',
            'Learned the pain first',
            'Carried secrets in your backpack',
            'Wore the shame like it was your shirt',
            'But you’re stronger than that sadness',
            'You’re the fire in the rain',
            'You looked your fear dead in the face',
            'And said',
            '“You don’t get to say my name”'
          ]
        },
        {
          tag: '[Verse 2]',
          lines: [
            'Pills laid out',
            'Like tiny little soldiers',
            'Chart on the wall',
            'Numbers getting bolder',
            'You stared down',
            'Everything they warned you of',
            'Thought you were unworthy',
            'Till you learned to call it love',
            '',
            'Mirror talk',
            '“I’m still here',
            'I’m still breathing” (yeah)',
            'Every scar',
            'Is a story that’s still bleeding',
            'But now you trace it',
            'Like a map out of the dark',
            '“Maybe I was broken',
            'But I never lost my heart”'
          ]
        },
        {
          tag: '[Chorus]',
          lines: [
            'You grew up before recess',
            'Skipped the games',
            'Learned the pain first',
            'Carried secrets in your backpack',
            'Wore the shame like it was your shirt',
            'But you’re stronger than that sadness',
            'You’re the fire in the rain',
            'You looked your fear dead in the face',
            'And said',
            '“You don’t get to say my name”'
          ]
        },
        {
          tag: '[Bridge]',
          lines: [
            'You’re not a label',
            'You’re not a number',
            'You’re not the nights',
            'You cried under the covers',
            'You’re every time',
            'You stood up anyway (anyway)',
            'You’re every dawn',
            'That dragged you through the grey'
          ]
        },
        {
          tag: '[Chorus]',
          lines: [
            'You grew up before recess',
            'Skipped the games',
            'Learned the pain first',
            'Carried secrets in your backpack',
            'Wore the shame like it was your shirt',
            'But you’re stronger than that sadness',
            'You’re the fire in the rain',
            'You looked your fear dead in the face',
            'And said',
            '“I’m more than all this pain” (yeah)',
            '“I’m still here',
            'And I’m the one who stays”'
          ]
        }
      ]
    },
    2: {
      number: '02',
      title: '26',
      genre: 'Acoustic Pop · Rama',
      theme: 'dark',
      stanzas: [
        {
          tag: 'Verse 1',
          lines: [
            'I turn twenty-six, a quarter of a century',
            'Look strong on the outside, but broken’s what’s left of me',
            'Walked through the fire, thought I knew everything',
            'Now I feel the weight of every choice I made'
          ]
        },
        {
          tag: 'Pre-Chorus',
          lines: [
            'I took the wrong roads just to feel alive',
            'Didn’t see the cost buried deep inside'
          ]
        },
        {
          tag: 'Chorus',
          lines: [
            'I’ve been through storms nobody ever sees',
            'Fighting quiet battles underneath my skin',
            'Every step I took comes back to me',
            'Echoes of the past I’m living in',
            '',
            'I’ve been through storms, but I still breathe',
            'Found a little hope inside of me',
            'Every scar won’t define my name',
            'I’m not the past, I’m who I change'
          ]
        },
        {
          tag: 'Verse 2',
          lines: [
            'There’s a shadow I carried I can’t outrun',
            'A silent reminder of what I’ve become',
            'But in the dark, I saw a light',
            'A whisper telling me I could still rewrite'
          ]
        },
        {
          tag: 'Bridge',
          lines: [
            'I can’t erase all the wrong I’ve done',
            'But I can choose who I’ll become',
            'Piece by piece, I’m learning how',
            'To stand back up and face it now'
          ]
        },
        {
          tag: 'Chorus',
          lines: [
            'I’ve been through storms nobody ever sees',
            'Fighting quiet battles underneath my skin',
            'Every step I took comes back to me',
            'Echoes of the past I’m living in',
            '',
            'I’ve been through storms, but I still breathe',
            'Found a little hope inside of me',
            'Every scar won’t define my name',
            'I’m not the past, I’m who I change'
          ]
        },
        {
          tag: 'Outro',
          lines: [
            'I turn twenty-six, still healing day by day',
            'Not broken anymore—I’m finding my way'
          ]
        }
      ]
    },
    3: {
      number: '03',
      title: 'Not That Boy',
      genre: 'Acoustic Pop · Rama',
      theme: 'dark',
      stanzas: [
        {
          tag: 'Verse 1',
          lines: [
            'I was just a child, didn’t understand',
            'Why the world felt colder in a stranger’s hands',
            'Silence wrapped around everything I knew',
            'Carried all the shame I never chose to choose',
            'Grew up way too fast, learned to hide the pain',
            'Built a different life just to numb the rain',
            'Took the darkest roads just to feel control',
            'But every step I took only broke my soul'
          ]
        },
        {
          tag: 'Pre-Chorus',
          lines: [
            'I tried to bury every memory',
            'But it kept on finding me'
          ]
        },
        {
          tag: 'Chorus',
          lines: [
            'I’m not that boy I was before',
            'Broken on that bedroom floor',
            'I’ve walked through hell, I’ve closed that door',
            'I won’t be him anymore',
            'They come back without a sound',
            'All those nights still drag me down',
            'But I won’t let it define my soul',
            'I’m not that boy… not that boy'
          ]
        },
        {
          tag: 'Verse 2',
          lines: [
            'There’s a ghost inside that still calls my name',
            'Pulls me to the edge of who I became',
            'Every scar reminds me where I’ve been',
            'But I’m fighting hard not to fall again',
            'I found a light I can’t deny',
            'Even when it’s hard to see why',
            'I’m still here, I’m still alive',
            'Learning how to heal what’s left inside'
          ]
        },
        {
          tag: 'Pre-Chorus',
          lines: [
            'I can’t erase what’s done to me',
            'But it’s not my identity'
          ]
        },
        {
          tag: 'Chorus',
          lines: [
            'I’m not that boy I was before',
            'Broken on that bedroom floor',
            'I’ve walked through hell, I’ve closed that door',
            'I won’t be him anymore',
            'They come back without a sound',
            'All those nights still drag me down',
            'But I won’t let it define my soul',
            'I’m not that boy… not that boy'
          ]
        },
        {
          tag: 'Bridge',
          lines: [
            'I didn’t choose the pain I hold',
            'But I can choose to let it go',
            'Piece by piece, I’m taking back',
            'Every part they tried to crack',
            'I might shake, I might bend',
            'But I won’t be that boy again'
          ]
        },
        {
          tag: 'Final Chorus (Lifted)',
          lines: [
            'I’m not that boy I was before',
            'Not the fear I carried sore',
            'I’ve found a strength I can’t ignore',
            'I’m standing stronger than before',
            'Even when it all comes back',
            'I won’t fade into the black',
            'I am more than what they stole',
            'I’m not that boy… I’m not that boy'
          ]
        },
        {
          tag: 'Outro',
          lines: [
            'I was just a child back then',
            'But I’m not that boy again'
          ]
        }
      ]
    },
    4: {
      number: '04',
      title: 'New Man, New Me',
      genre: 'Acoustic Pop Ballad · Rama',
      theme: 'light',
      stanzas: [
        {
          tag: 'Verse 1',
          lines: [
            'I don’t hide from yesterday',
            'All the nights I lost my way',
            'Every wound, every mistake',
            'Led me here, the man I’ve made',
            '',
            'I don’t flinch at who I was',
            'I don’t carry all that hurt',
            'It’s a story, nothing more',
            'I don’t live there anymore'
          ]
        },
        {
          tag: 'Pre-Chorus',
          lines: [
            'I stopped running from the truth',
            'Found forgiveness in the ruins'
          ]
        },
        {
          tag: 'Chorus',
          lines: [
            'I’m a new man, new me',
            'Not the chains that once held me',
            'All the scars I used to fear',
            'Now they’re just the proof I’m here',
            '',
            'I made peace with everything',
            'Every loss and every sting',
            'I don’t need to disagree',
            'I’m a new man, new me'
          ]
        },
        {
          tag: 'Verse 2',
          lines: [
            'There was pain I didn’t choose',
            'There were things I couldn’t lose',
            'But I learned to let them go',
            'They don’t own me anymore',
            '',
            'I don’t hate the child I was',
            'He was fighting just because',
            'He was trying to survive',
            'Now I thank him I’m alive'
          ]
        },
        {
          tag: 'Pre-Chorus',
          lines: [
            'All the shadows lost their hold',
            'When I chose to let them go'
          ]
        },
        {
          tag: 'Chorus',
          lines: [
            'I’m a new man, new me',
            'Not the chains that once held me',
            'All the scars I used to fear',
            'Now they’re just the proof I’m here',
            '',
            'I made peace with everything',
            'Every loss and every sting',
            'I don’t need to disagree',
            'I’m a new man, new me'
          ]
        },
        {
          tag: 'Bridge',
          lines: [
            'I won’t erase the past I’ve known',
            'It built the strength I call my own',
            'Every broken part of me',
            'Found a way to finally breathe',
            '',
            'I’m not running, I’m not scared',
            'Of the weight I used to bear',
            'I can stand and let it be',
            'It’s not who I have to be'
          ]
        },
        {
          tag: 'Final Chorus (Lifted)',
          lines: [
            'I’m a new man, new me',
            'Standing where I’m meant to be',
            'All the pain that shaped my name',
            'Doesn’t get to choose my fate',
            '',
            'I made peace with everything',
            'Now I hear my spirit sing',
            'I am more than history',
            'I’m a new man, new me'
          ]
        },
        {
          tag: 'Outro',
          lines: [
            'I don’t fight it anymore',
            'I found something worth living for',
            'Every step has set me free',
            'I’m a new man… new me'
          ]
        }
      ]
    },
    5: {
      number: '05',
      title: 'The Man I’m Trying to Be',
      genre: 'Jazz-Pop · Rama',
      theme: 'light',
      stanzas: [
        {
          tag: '[Verse 1]',
          lines: [
            'I was too young',
            'Didn’t know what it meant',
            'Thought it was love',
            'But it never made sense',
            'He took my trust',
            'Before I had a choice',
            'Left me learning love',
            'Through a broken voice',
            '',
            'I carried it forward',
            'Like it was normal to feel',
            'That love meant giving up',
            'Every part of me that’s real'
          ]
        },
        {
          tag: '[Chorus]',
          lines: [
            'I can\'t describe about this feeling',
            'As something I had to give',
            'I didn’t know how to be wanted',
            'Just how to let someone in',
            'But I’m trying to change the meaning',
            'Of what I was taught to believe',
            'I want to learn how to love her',
            'Without losing all of me'
          ]
        },
        {
          tag: '[Verse 2]',
          lines: [
            'Now I’m older',
            'And I understand',
            'What happened to me',
            'Was never in my hands',
            'I’ve said the words',
            'I’ve faced the truth',
            'But my skin still reacts',
            'Like I’m back in that room',
            '',
            'She reaches for me',
            'And I want to stay',
            'But part of me runs',
            'In a different way'
          ]
        },
        {
          tag: '[Chorus]',
          lines: [
            'I can\'t describe about this feeling',
            'As something I had to give',
            'I didn’t know how to be present',
            'Just how to relive it again',
            'But I’m trying to change the meaning',
            'Of what I was taught to believe',
            'I want to learn how to love her',
            'Without losing all of me'
          ]
        },
        {
          tag: '[Bridge]',
          lines: [
            'I want a future',
            'That isn’t built on fear',
            'I want to hold her',
            'And really be here',
            'Not just a memory',
            'Not just a past',
            'But someone who’s learning',
            'A love that can last'
          ]
        },
        {
          tag: '[Final Chorus]',
          lines: [
            'I’m learning love isn’t pressure',
            'It’s patient, steady, and true',
            'I’m learning I can be different',
            'From what I’ve been through',
            'I’m not just made of my history',
            'It doesn’t decide who I’ll be',
            'I’m learning how to love her',
            'And finally be free'
          ]
        }
      ]
    }
  };

  /* ---------- 3. Bilingual Translations (ID & EN) ---------- */
  const TRANSLATIONS = {
    id: {
      'nav.home': 'Beranda',
      'nav.platforms': 'Dengarkan',
      'nav.story': 'Kisah 5 Bab',
      'nav.book': 'Baca Buku',
      'hero.kicker': 'Album "26" & Buku Cerita · Radira (Rama)',
      'hero.title': 'The Man I’m Trying to Be',
      'hero.albumTag': 'Sebuah kisah dalam lima lagu — dari bayangan menuju terang.',
      'hero.desc': 'Berawal dari anak tiga belas tahun di lorong rumah sakit berhujan, melewati badai sunyi usia dua puluh enam, keberanian menutup pintu masa lalu, hingga belajar mencintai dengan utuh tanpa kehilangan jati diri.',
      'hero.ctaBook': 'Baca Buku PDF',
      'hero.ctaListen': 'Dengarkan Album "26"',
      'hero.metaArtistLabel': 'Karya',
      'hero.metaArtistVal': 'Radira (Rama)',
      'hero.metaReleaseLabel': 'Tanggal Rilis',
      'hero.metaReleaseVal': '22 Mei 2026',
      'hero.metaFormatLabel': 'Edisi',
      'hero.metaFormatVal': '5 Lagu · Buku ID & EN',
      'hero.coverBadge': 'ALBUM 26 · BUKU KISAH',
      'hero.spectrum': 'Dari Gelap Menuju Terang',

      'platforms.kicker': 'Platform Streaming Resmi',
      'platforms.title': 'Dengarkan Album “26”',
      'platforms.subtitle': 'Nikmati kelima lagu secara berurutan di platform musik pilihan Anda.',
      'platforms.open': 'Buka',

      'story.kicker': 'Perjalanan Lima Lagu',
      'story.title': 'Kisah di Balik Album 26',
      'story.subtitle': 'Gulir ke bawah untuk menyusuri transisi cerita—dari hujan kelabu hingga cahaya pagi.',

      'ch1.meta': 'Bab I · Lagu 01 · Pop Jazz',
      'ch1.subtitle': 'Dewasa Sebelum Bel Istirahat',
      'ch1.body': 'Pada usia tiga belas, orang dewasa berkata cara bicaraku seperti orang berumur tiga puluh. Di dalam ransel sekolah, buku PR terselip di sebelah map hasil tes darah. Namun di depan cermin kamar mandi malam itu, aku menelusuri setiap luka bukan lagi sebagai aib—melainkan peta untuk keluar dari gelap.',

      'ch2.meta': 'Bab II · Lagu 02 · Acoustic Pop',
      'ch2.subtitle': 'Seperempat Abad dan Badai Tanpa Suara',
      'ch2.body': 'Genap berusia dua puluh enam. Di luar tampak kuat dan tenang, sementara badai tanpa suara masih bergemuruh di bawah kulit. Aku tak bisa menghapus jalan keliru yang pernah kupilih, tetapi di bawah awan senja pasca-badai, seberkas cahaya emas di cakrawala berbisik bahwa bab berikutnya masih bisa kutulis ulang.',

      'ch3.meta': 'Bab III · Lagu 03 · Acoustic Pop',
      'ch3.subtitle': 'Menutup Pintu Kamar Lama',
      'ch3.body': 'Ingatan yang dikubur hidup-hidup selalu menemukan jalannya kembali tanpa suara. Namun sore itu, di antara bayangan dingin dan seberkas cahaya hangat di lantai kayu, aku berdiri tegak dan menutup pintu kamar lama itu dari sisi luar. Apa yang terjadi padaku bukanlah identitasku—aku bukan anak itu lagi.',

      'ch4.meta': 'Bab IV · Lagu 04 · Acoustic Pop Ballad',
      'ch4.subtitle': 'Menemukan Ampunan di Antara Reruntuhan',
      'ch4.body': 'Orang yang paling sulit kumaafkan ternyata diriku sendiri. Di tangga kayu bercahaya sore berwarna madu, aku akhirnya berhenti membenci anak kecil di masa laluku. Ia tidak lemah—ia hanya sedang berjuang bertahan hidup agar aku bisa berdiri di sini hari ini. Sekarang aku berterima kasih padanya.',

      'ch5.meta': 'Bab V · Lagu 05 · Jazz-Pop',
      'ch5.subtitle': 'Belajar Mencintai Tanpa Kehilangan Diri',
      'ch5.body': 'Ketika pelajaran pertama tentang cinta datang melalui suara yang rusak, butuh keberanian besar untuk tinggal saat seseorang mengulurkan tangannya dengan tulus. Di bawah cahaya pagi yang hangat, aku pelan-pelan mengerti: cinta sejati bukanlah tekanan—ia sabar, tenang, konsisten, dan akhirnya membebaskanku.',

      'btn.lyrics': 'Lirik Asli',
      'btn.readChapter': 'Baca Bab Ini di Buku',

      'book.kicker': 'Edisi Buku Berilustrasi (PDF)',
      'book.title': 'Baca Buku Lengkapnya di Sini',
      'book.subtitle': 'Tersedia dalam Bahasa Indonesia dan Bahasa Inggris—dengan lirik lagu asli tetap dipertahankan utuh.',
      'book.langId': 'Indonesia',
      'book.langEn': 'English',
      'book.fmtLandscape': 'Landscape 2 Sisi',
      'book.fmtPortrait': 'Portrait A5',
      'book.prev': 'Sebelumnya',
      'book.next': 'Berikutnya',
      'book.fullscreen': 'Layar Penuh',
      'book.openTab': 'Buka PDF',
      'book.download': 'Unduh PDF',
      'book.loading': 'Memuat halaman buku...',
      'book.hint': 'Gunakan tombol panah ← / → di keyboard untuk membalik halaman.',
      'book.ed1Badge': 'Indonesia · Buku Terbuka',
      'book.ed1Title': 'Landscape 2 Sisi (ID)',
      'book.ed1Meta': '20 Spread · 40 Halaman · Ilustrasi Cerita',
      'book.ed2Badge': 'English · Open Book',
      'book.ed2Title': 'Landscape 2 Sisi (EN)',
      'book.ed2Meta': '20 Spreads · 40 Pages · Illustrated',
      'book.ed3Badge': 'Indonesia · Cetak / Ponsel',
      'book.ed3Title': 'Portrait A5 (ID)',
      'book.ed3Meta': '38 Halaman · Nyaman di Ponsel',
      'book.ed4Badge': 'English · Print / Mobile',
      'book.ed4Title': 'Portrait A5 (EN)',
      'book.ed4Meta': '34 Pages · Mobile & Print Ready',
      'book.edPreview': 'Baca',
      'book.edDownload': 'Unduh',

      'closing.quote': '“I’m not just made of my history. It doesn’t decide who I’ll be. I’m learning how to love her—and finally be free.”',
      'closing.text': 'Album “26” dan buku ini mengingatkan kita bahwa hujan tidak turun selamanya. Dari ketakutan masa kecil hingga fajar yang tenang, setiap bekas luka adalah bukti betapa gigih hati kita memilih untuk tetap bertahan.',
      'footer.copy': '© 2026 Radira (Rama) · Album “26” & Buku The Man I’m Trying to Be.'
    },
    en: {
      'nav.home': 'Home',
      'nav.platforms': 'Listen',
      'nav.story': 'Five Chapters',
      'nav.book': 'Read Book',
      'hero.kicker': 'Album "26" & Illustrated Book · Radira (Rama)',
      'hero.title': 'The Man I’m Trying to Be',
      'hero.albumTag': 'A story in five songs — from shadow to light.',
      'hero.desc': 'Beginning with a thirteen-year-old sitting alone in a rain-streaked hospital corridor, walking through the unseen storms of twenty-six, closing the door on old wounds, and learning a love that is patient, steady, and free.',
      'hero.ctaBook': 'Read the Book (PDF)',
      'hero.ctaListen': 'Listen to Album "26"',
      'hero.metaArtistLabel': 'Artist & Author',
      'hero.metaArtistVal': 'Radira (Rama)',
      'hero.metaReleaseLabel': 'Release Date',
      'hero.metaReleaseVal': '22 May 2026',
      'hero.metaFormatLabel': 'Editions',
      'hero.metaFormatVal': '5 Tracks · EN & ID Books',
      'hero.coverBadge': 'ALBUM 26 · STORY BOOK',
      'hero.spectrum': 'From Shadow to Light',

      'platforms.kicker': 'Official Streaming Platforms',
      'platforms.title': 'Listen to Album “26”',
      'platforms.subtitle': 'Experience all five tracks in sequence on your preferred music platform.',
      'platforms.open': 'Listen',

      'story.kicker': 'A Journey in Five Tracks',
      'story.title': 'The Story Behind Album 26',
      'story.subtitle': 'Scroll down to walk the visual transition—from cold rain into morning sunlight.',

      'ch1.meta': 'Chapter I · Track 01 · Pop Jazz',
      'ch1.subtitle': 'Too Old at Thirteen',
      'ch1.body': 'At thirteen, adults said I spoke like I was thirty. Inside a faded school backpack, homework sat tucked right beside blood test folders. Yet standing before a fogged mirror one night, I traced every scar not as shame—but as a map leading out of the dark.',

      'ch2.meta': 'Chapter II · Track 02 · Acoustic Pop',
      'ch2.subtitle': 'A Quarter of a Century and Quiet Storms',
      'ch2.body': 'Turning twenty-six. Strong on the outside while unseen battles raged beneath the skin. I cannot erase the wrong roads I walked just to feel alive, yet beneath storm clouds at dusk, a narrow amber horizon whispered that I could still rewrite what comes next.',

      'ch3.meta': 'Chapter III · Track 03 · Acoustic Pop',
      'ch3.subtitle': 'Closing the Bedroom Door',
      'ch3.body': 'Memories buried alive always find their way back without a sound. Yet one afternoon, where blue wall shadows met a sharp beam of golden sunlight across the wooden floor, I stood upright and pulled that door shut from the outside. What happened to me is not my identity—I am not that boy.',

      'ch4.meta': 'Chapter IV · Track 04 · Acoustic Pop Ballad',
      'ch4.subtitle': 'Forgiveness in the Ruins',
      'ch4.body': 'The hardest person to forgive turned out to be myself. On sunlit wooden stairs bathed in honey-gold light, I finally stopped resenting the child I used to be. He was never weak—he was simply trying to survive so I could stand here breathing today. Now I thank him I’m alive.',

      'ch5.meta': 'Chapter V · Track 05 · Jazz-Pop',
      'ch5.subtitle': 'Learning a Love That Doesn’t Cost Myself',
      'ch5.body': 'When your earliest lesson about love arrived through a broken voice, staying present when someone reaches for you tenderly takes quiet courage. In the warm morning sunlight, I am learning that real love isn’t pressure—it is patient, steady, true, and finally sets me free.',

      'btn.lyrics': 'Original Lyrics',
      'btn.readChapter': 'Read Chapter in Book',

      'book.kicker': 'Illustrated Book Edition (PDF)',
      'book.title': 'Read the Complete Book Here',
      'book.subtitle': 'Available in English and Indonesian—preserving every original song lyric untouched.',
      'book.langId': 'Indonesian',
      'book.langEn': 'English',
      'book.fmtLandscape': '2-Page Spread',
      'book.fmtPortrait': 'Portrait A5',
      'book.prev': 'Previous',
      'book.next': 'Next',
      'book.fullscreen': 'Fullscreen',
      'book.openTab': 'Open PDF',
      'book.download': 'Download PDF',
      'book.loading': 'Loading book spread...',
      'book.hint': 'Use ← / → arrow keys on your keyboard to turn pages.',
      'book.ed1Badge': 'Indonesian · Open Book',
      'book.ed1Title': '2-Page Spread (ID)',
      'book.ed1Meta': '20 Spreads · 40 Pages · Illustrated',
      'book.ed2Badge': 'English · Open Book',
      'book.ed2Title': '2-Page Spread (EN)',
      'book.ed2Meta': '20 Spreads · 40 Pages · Illustrated',
      'book.ed3Badge': 'Indonesian · Print / Mobile',
      'book.ed3Title': 'Portrait A5 (ID)',
      'book.ed3Meta': '38 Pages · Mobile & Print Ready',
      'book.ed4Badge': 'English · Print / Mobile',
      'book.ed4Title': 'Portrait A5 (EN)',
      'book.ed4Meta': '34 Pages · Mobile & Print Ready',
      'book.edPreview': 'Read',
      'book.edDownload': 'Download',

      'closing.quote': '“I’m not just made of my history. It doesn’t decide who I’ll be. I’m learning how to love her—and finally be free.”',
      'closing.text': 'Album “26” and its companion book remind us that the rain does not fall forever. From childhood shadows to an unhurried dawn, every scar is honest proof of how fiercely a heart endured.',
      'footer.copy': '© 2026 Radira (Rama) · Album “26” & The Man I’m Trying to Be.'
    }
  };

  /* ---------- 4. State ---------- */
  let currentLang = localStorage.getItem('album26_lang') || 'id';
  if (!TRANSLATIONS[currentLang]) currentLang = 'id';

  let bookLang = currentLang;
  let bookFormat = 'landscape'; // 'landscape' | 'portrait'
  let pdfDoc = null;
  let currentPage = 1;
  let totalPages = 20;
  let isRendering = false;
  let pendingPage = null;
  let usingFallback = false;

  /* ---------- 5. Language Controller ---------- */
  function applyLanguage(lang, syncBook = false) {
    currentLang = lang;
    localStorage.setItem('album26_lang', lang);
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
        el.textContent = TRANSLATIONS[lang][key];
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    if (syncBook && bookLang !== lang) {
      selectBook(lang, bookFormat, 1);
    } else {
      updatePageIndicator();
    }
  }

  /* ---------- 6. Interactive PDF.js Book Reader (with Native Iframe Fallback) ---------- */
  const canvas = document.getElementById('pdfCanvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  const fallbackFrame = document.getElementById('pdfFallbackFrame');
  const loaderEl = document.getElementById('readerLoader');
  const pageIndicatorEl = document.getElementById('pageIndicator');
  const prevBtn = document.getElementById('btnPrevPage');
  const nextBtn = document.getElementById('btnNextPage');
  const downloadBtn = document.getElementById('btnDownloadCurrent');
  const openTabBtn = document.getElementById('btnOpenTabCurrent');
  const readerShell = document.getElementById('readerShell');

  function getBookKey() {
    return `${bookLang}-${bookFormat}`;
  }

  function showLoader(show) {
    if (!loaderEl) return;
    loaderEl.classList.toggle('visible', show);
    if (canvas) canvas.classList.toggle('loading', show);
  }

  function updateBookToolbarUI() {
    const info = BOOK_FILES[getBookKey()];
    document.querySelectorAll('[data-book-lang]').forEach((b) => {
      b.classList.toggle('active', b.dataset.bookLang === bookLang);
    });
    document.querySelectorAll('[data-book-format]').forEach((b) => {
      b.classList.toggle('active', b.dataset.bookFormat === bookFormat);
    });
    if (downloadBtn) {
      downloadBtn.href = info.url;
      downloadBtn.setAttribute('download', info.filename);
    }
    if (openTabBtn) {
      openTabBtn.href = info.url;
    }
  }

  function updatePageIndicator() {
    if (!pageIndicatorEl) return;
    const info = BOOK_FILES[getBookKey()];
    const unitLabel = info.unit[currentLang] || 'Page';
    if (usingFallback) {
      pageIndicatorEl.textContent = bookFormat === 'landscape' ? `${unitLabel} 1–20` : `${unitLabel}`;
      if (prevBtn) prevBtn.disabled = true;
      if (nextBtn) nextBtn.disabled = true;
      return;
    }
    pageIndicatorEl.textContent = `${unitLabel} ${currentPage} / ${totalPages}`;
    if (prevBtn) prevBtn.disabled = currentPage <= 1;
    if (nextBtn) nextBtn.disabled = currentPage >= totalPages;
  }

  function enableIframeFallback(url, targetPage) {
    usingFallback = true;
    showLoader(false);
    if (canvas) canvas.style.display = 'none';
    if (fallbackFrame) {
      fallbackFrame.style.display = 'block';
      fallbackFrame.src = `${url}#page=${targetPage}&view=FitH`;
    }
    updatePageIndicator();
  }

  function renderPage(num) {
    if (!pdfDoc || !canvas || !ctx) return;
    isRendering = true;
    showLoader(true);

    pdfDoc.getPage(num).then((page) => {
      const stageWidth = Math.max(300, (canvas.parentElement.clientWidth || 860) - 8);
      const baseViewport = page.getViewport({ scale: 1 });
      const maxWidth = bookFormat === 'landscape' ? Math.min(stageWidth, 980) : Math.min(stageWidth, 540);
      const cssScale = maxWidth / baseViewport.width;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const viewport = page.getViewport({ scale: cssScale * dpr });

      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      canvas.style.width = `${Math.floor(baseViewport.width * cssScale)}px`;
      canvas.style.height = `${Math.floor(baseViewport.height * cssScale)}px`;

      const renderTask = page.render({ canvasContext: ctx, viewport });
      return renderTask.promise;
    }).then(() => {
      isRendering = false;
      showLoader(false);
      updatePageIndicator();
      if (pendingPage !== null) {
        const next = pendingPage;
        pendingPage = null;
        renderPage(next);
      }
    }).catch(() => {
      isRendering = false;
      const info = BOOK_FILES[getBookKey()];
      enableIframeFallback(info.url, num);
    });
  }

  function queueRenderPage(num) {
    if (num < 1 || num > totalPages) return;
    currentPage = num;
    if (isRendering) {
      pendingPage = num;
    } else {
      renderPage(num);
    }
  }

  function loadBookPdf(targetPage = 1) {
    const info = BOOK_FILES[getBookKey()];
    updateBookToolbarUI();

    if (typeof window.pdfjsLib === 'undefined') {
      enableIframeFallback(info.url, targetPage);
      return;
    }

    usingFallback = false;
    if (fallbackFrame) fallbackFrame.style.display = 'none';
    if (canvas) canvas.style.display = 'block';
    showLoader(true);

    window.pdfjsLib.GlobalWorkerOptions.workerSrc =
      'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

    window.pdfjsLib.getDocument(info.url).promise.then((doc) => {
      pdfDoc = doc;
      totalPages = doc.numPages;
      currentPage = Math.min(Math.max(1, targetPage), totalPages);
      renderPage(currentPage);
    }).catch(() => {
      enableIframeFallback(info.url, targetPage);
    });
  }

  function selectBook(lang, format, targetPage = 1) {
    bookLang = lang;
    bookFormat = format;
    loadBookPdf(targetPage);
  }

  function jumpToChapterInBook(chapterNum) {
    const info = BOOK_FILES[getBookKey()];
    const page = (info.chapterPages && info.chapterPages[chapterNum]) || 1;
    const bookSection = document.getElementById('book');
    if (bookSection) {
      bookSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (usingFallback) {
      enableIframeFallback(info.url, page);
    } else if (pdfDoc) {
      queueRenderPage(page);
    } else {
      loadBookPdf(page);
    }
  }

  /* ---------- 7. Original Lyrics Modal ---------- */
  const lyricsModal = document.getElementById('lyricsModal');
  const lyricsDialog = document.getElementById('lyricsDialog');
  const lyricsModalKicker = document.getElementById('lyricsModalKicker');
  const lyricsModalTitle = document.getElementById('lyricsModalTitle');
  const lyricsModalBody = document.getElementById('lyricsModalBody');

  function openLyricsModal(trackNum) {
    const track = TRACK_LYRICS[trackNum];
    if (!track || !lyricsModal) return;

    lyricsDialog.classList.remove('theme-dark', 'theme-light');
    lyricsDialog.classList.add(track.theme === 'light' ? 'theme-light' : 'theme-dark');

    const label = currentLang === 'id' ? `Lirik Asli · Lagu ${track.number}` : `Original Lyrics · Track ${track.number}`;
    lyricsModalKicker.textContent = `${label} · ${track.genre}`;
    lyricsModalTitle.textContent = track.title;

    lyricsModalBody.innerHTML = '';
    track.stanzas.forEach((stanza) => {
      const wrap = document.createElement('div');
      wrap.className = 'modal-stanza';

      const tag = document.createElement('div');
      tag.className = 'modal-stanza-tag';
      tag.textContent = stanza.tag;
      wrap.appendChild(tag);

      stanza.lines.forEach((ln) => {
        const div = document.createElement('div');
        if (ln === '') {
          div.className = 'modal-lyric-gap';
        } else {
          div.className = 'modal-lyric-line';
          div.textContent = ln;
        }
        wrap.appendChild(div);
      });

      lyricsModalBody.appendChild(wrap);
    });

    lyricsModal.classList.add('open');
    lyricsModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLyricsModal() {
    if (!lyricsModal) return;
    lyricsModal.classList.remove('open');
    lyricsModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  /* ---------- 8. Adaptive Header & Scroll Progress ---------- */
  const header = document.getElementById('siteHeader');
  const progressBar = document.getElementById('scrollProgress');
  const lightThresholdEl = document.getElementById('chapter-5');

  function handleScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docHeight > 0) {
      progressBar.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
    }

    if (header && lightThresholdEl) {
      const rect = lightThresholdEl.getBoundingClientRect();
      header.classList.toggle('header-light', rect.top <= 76);
    }
  }

  /* ---------- 9. Event Wiring & Initialization ---------- */
  function init() {
    // Language switch buttons
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => applyLanguage(btn.dataset.lang, true));
    });

    // Mobile drawer
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const mobileClose = document.getElementById('mobileDrawerClose');

    const toggleMobile = (open) => {
      if (!mobileDrawer) return;
      mobileDrawer.classList.toggle('open', open);
      mobileDrawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      document.body.style.overflow = open ? 'hidden' : '';
    };

    if (mobileBtn) mobileBtn.addEventListener('click', () => toggleMobile(true));
    if (mobileClose) mobileClose.addEventListener('click', () => toggleMobile(false));
    if (mobileDrawer) {
      mobileDrawer.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => toggleMobile(false));
      });
    }

    // Chapter lyrics buttons & Read-in-book buttons
    document.querySelectorAll('[data-open-lyrics]').forEach((btn) => {
      btn.addEventListener('click', () => openLyricsModal(Number(btn.dataset.openLyrics)));
    });
    document.querySelectorAll('[data-jump-chapter]').forEach((btn) => {
      btn.addEventListener('click', () => jumpToChapterInBook(Number(btn.dataset.jumpChapter)));
    });

    // Lyrics modal close
    const closeLyricsBtn = document.getElementById('lyricsCloseBtn');
    if (closeLyricsBtn) closeLyricsBtn.addEventListener('click', closeLyricsModal);
    if (lyricsModal) {
      lyricsModal.addEventListener('click', (e) => {
        if (e.target === lyricsModal) closeLyricsModal();
      });
    }

    // Book Reader toolbar controls
    document.querySelectorAll('[data-book-lang]').forEach((btn) => {
      btn.addEventListener('click', () => selectBook(btn.dataset.bookLang, bookFormat, 1));
    });
    document.querySelectorAll('[data-book-format]').forEach((btn) => {
      btn.addEventListener('click', () => selectBook(bookLang, btn.dataset.bookFormat, 1));
    });
    document.querySelectorAll('[data-select-edition]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [l, f] = btn.dataset.selectEdition.split('-');
        selectBook(l, f, 1);
        const reader = document.getElementById('readerShell');
        if (reader) reader.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });

    if (prevBtn) prevBtn.addEventListener('click', () => queueRenderPage(currentPage - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => queueRenderPage(currentPage + 1));

    const fsBtn = document.getElementById('btnFullscreenReader');
    if (fsBtn && readerShell) {
      fsBtn.addEventListener('click', () => {
        if (!document.fullscreenElement) {
          if (readerShell.requestFullscreen) readerShell.requestFullscreen();
        } else {
          if (document.exitFullscreen) document.exitFullscreen();
        }
      });
    }

    // Keyboard shortcuts (Escape closes modal; Left/Right turns book page when book visible)
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeLyricsModal();
        toggleMobile(false);
        return;
      }
      if (lyricsModal && lyricsModal.classList.contains('open')) return;
      const bookEl = document.getElementById('book');
      if (!bookEl || usingFallback || !pdfDoc) return;
      const rect = bookEl.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.75 && rect.bottom > window.innerHeight * 0.25;
      if (!inView) return;
      if (e.key === 'ArrowLeft') queueRenderPage(currentPage - 1);
      if (e.key === 'ArrowRight') queueRenderPage(currentPage + 1);
    });

    // Resize re-render for crisp canvas
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (pdfDoc && !usingFallback) renderPage(currentPage);
      }, 220);
    });

    // Scroll listeners
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // IntersectionObserver scroll reveal
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('visible'));
    }

    // Initialize UI & load initial PDF
    applyLanguage(currentLang, false);
    loadBookPdf(1);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
