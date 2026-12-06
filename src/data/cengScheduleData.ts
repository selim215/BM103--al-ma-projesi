import {
  AcademicCalendarEvent,
  DataAuditNote,
  GaziDailyMenu,
  MidtermExamInfo,
  ScheduleDataPayload,
  UsefulLinkItem,
  WeekDay,
} from '../types/scheduler';

export const SCHEDULER_DAYS: WeekDay[] = [
  'Pazartesi',
  'Salı',
  'Çarşamba',
  'Perşembe',
  'Cuma',
];

export const SCHEDULER_DAY_SHORT: Record<WeekDay, string> = {
  Pazartesi: 'Pzt',
  Salı: 'Sal',
  Çarşamba: 'Çar',
  Perşembe: 'Per',
  Cuma: 'Cum',
};

export const TIME_SLOTS = [
  '08:30',
  '09:30',
  '10:30',
  '11:30',
  '12:30',
  '13:30',
  '14:30',
  '15:30',
  '16:30',
  '17:30',
  '18:30',
  '19:30',
] as const;

export const SLOT_LABELS = [
  '08:30–09:20',
  '09:30–10:20',
  '10:30–11:20',
  '11:30–12:20',
  '12:30–13:20',
  '13:30–14:20',
  '14:30–15:20',
  '15:30–16:20',
  '16:30–17:20',
  '17:30–18:20',
  '18:30–19:20',
  '19:30–20:20',
] as const;

export const DEFAULT_CENG_COURSES_DATA: ScheduleDataPayload = {
  courses: [
    {
      code: 'BM101',
      name: 'Bilgisayar Programlama I',
      type: 'departmental',
      akts: 5,
      lang: 'Türkçe',
      components: [
        {
          component: 'theory',
          sections: [
            {
              section: 1,
              instructor: 'Dr. Öğr. Üyesi Hüseyin Temuçin',
              room: 'MÜH-BİL-402',
              slots: [{ day: 'Perşembe', start: '14:30', end: '16:20' }],
            },
            {
              section: 2,
              instructor: 'Dr. Öğr. Üyesi Hüseyin Temuçin',
              room: 'MÜH-BİL-416',
              slots: [{ day: 'Perşembe', start: '12:30', end: '14:20' }],
            },
          ],
        },
        {
          component: 'lab',
          sections: [
            {
              section: 1,
              instructor: 'Arş. Gör. Kevser Özdem Karaca',
              room: 'MÜH-BİL-400',
              slots: [{ day: 'Pazartesi', start: '10:30', end: '12:20' }],
            },
            {
              section: 2,
              instructor: 'Arş. Gör. Kevser Özdem Karaca',
              room: 'MÜH-BİL-400',
              slots: [{ day: 'Pazartesi', start: '13:30', end: '15:20' }],
            },
          ],
        },
      ],
    },
    {
      code: 'BM103',
      name: 'Bilgisayar Mühendisliğinin Temelleri',
      type: 'departmental',
      akts: 4,
      lang: 'Türkçe',
      components: [
        {
          component: 'theory',
          sections: [
            {
              section: 1,
              instructor: 'Doç. Dr. Feyza Yıldırım Okay',
              room: 'MÜH-BİL-402',
              slots: [{ day: 'Çarşamba', start: '10:30', end: '13:20' }],
            },
          ],
        },
      ],
    },
    {
      code: 'MAT199',
      name: 'Lineer Cebir',
      type: 'common',
      akts: 4,
      lang: 'Türkçe',
      components: [
        {
          component: 'theory',
          sections: [
            {
              section: 1,
              instructor: 'Prof. Dr. Şerife Büyükköse',
              room: 'MÜH-BİL-418',
              slots: [{ day: 'Salı', start: '09:30', end: '12:20' }],
            },
            {
              section: 2,
              instructor: 'Prof. Dr. Şerife Büyükköse',
              room: 'MÜH-BİL-418',
              slots: [{ day: 'Salı', start: '13:30', end: '16:20' }],
            },
          ],
        },
      ],
    },
    {
      code: 'FIZ103',
      name: 'Fizik I',
      type: 'common',
      akts: 6,
      lang: 'Türkçe',
      components: [
        {
          component: 'theory',
          sections: [
            {
              section: 1,
              instructor: 'Doç. Dr. Esra Erbilen Tanrıkulu',
              room: 'MÜH-ORT-DERS-119',
              slots: [
                { day: 'Pazartesi', start: '13:30', end: '15:20' },
                { day: 'Çarşamba', start: '08:30', end: '10:20' },
              ],
            },
            {
              section: 2,
              instructor: 'Doç. Dr. Hilal Küçük',
              room: 'MÜH-ORT-DERS-117',
              slots: [
                { day: 'Pazartesi', start: '13:30', end: '15:20' },
                { day: 'Çarşamba', start: '08:30', end: '10:20' },
              ],
            },
            {
              section: 3,
              instructor: 'Doç. Dr. Esra Erbilen Tanrıkulu',
              room: 'MÜH-ORT-DERS-119',
              slots: [
                { day: 'Pazartesi', start: '15:30', end: '17:20' },
                { day: 'Çarşamba', start: '10:30', end: '12:20' },
              ],
            },
            {
              section: 4,
              instructor: 'Doç. Dr. Hilal Küçük',
              room: 'MÜH-ORT-DERS-117',
              slots: [
                { day: 'Pazartesi', start: '15:30', end: '17:20' },
                { day: 'Çarşamba', start: '10:30', end: '12:20' },
              ],
            },
            {
              section: 5,
              instructor: 'Prof. Dr. Yunus Özen',
              room: 'MÜH-ORT-DERS-119',
              slots: [
                { day: 'Salı', start: '08:30', end: '10:20' },
                { day: 'Perşembe', start: '13:30', end: '15:20' },
              ],
            },
            {
              section: 6,
              instructor: 'Dr. Öğr. Üyesi Kıvanç Uyanık',
              room: 'MÜH-ORT-DERS-117',
              slots: [
                { day: 'Salı', start: '08:30', end: '10:20' },
                { day: 'Perşembe', start: '13:30', end: '15:20' },
              ],
            },
            {
              section: 7,
              instructor: 'Prof. Dr. Yunus Özen',
              room: 'MÜH-ORT-DERS-119',
              slots: [
                { day: 'Salı', start: '10:30', end: '12:20' },
                { day: 'Perşembe', start: '15:30', end: '17:20' },
              ],
            },
            {
              section: 8,
              instructor: 'Dr. Öğr. Üyesi Kıvanç Uyanık',
              room: 'MÜH-ORT-DERS-117',
              slots: [
                { day: 'Salı', start: '10:30', end: '12:20' },
                { day: 'Perşembe', start: '15:30', end: '17:20' },
              ],
            },
            {
              section: 9,
              instructor: 'Doç. Dr. Ali Emre Genç',
              room: 'MÜH-ORT-DERS-117',
              slots: [
                { day: 'Çarşamba', start: '13:30', end: '15:20' },
                { day: 'Cuma', start: '08:30', end: '10:20' },
              ],
            },
            {
              section: 10,
              instructor: 'Doç. Dr. Aycan Özkan',
              room: 'MÜH-ORT-DERS-119',
              slots: [
                { day: 'Salı', start: '13:30', end: '15:20' },
                { day: 'Perşembe', start: '08:30', end: '10:20' },
              ],
            },
            {
              section: 11,
              instructor: 'Doç. Dr. Ali Emre Genç',
              room: 'MÜH-ORT-DERS-117',
              slots: [
                { day: 'Çarşamba', start: '15:30', end: '17:20' },
                { day: 'Cuma', start: '10:30', end: '12:20' },
              ],
            },
            {
              section: 12,
              instructor: 'Doç. Dr. Aycan Özkan',
              room: 'MÜH-ORT-DERS-119',
              slots: [
                { day: 'Salı', start: '15:30', end: '17:20' },
                { day: 'Perşembe', start: '10:30', end: '12:20' },
              ],
            },
            {
              section: 13,
              instructor: 'Doç. Dr. Aycan Özkan',
              room: 'MÜH-ORT-DERS-224',
              slots: [
                { day: 'Çarşamba', start: '08:30', end: '10:20' },
                { day: 'Cuma', start: '13:30', end: '15:20' },
              ],
            },
            {
              section: 14,
              instructor: 'Doç. Dr. Aycan Özkan',
              room: 'MÜH-ORT-DERS-224',
              slots: [
                { day: 'Çarşamba', start: '10:30', end: '12:20' },
                { day: 'Cuma', start: '15:30', end: '17:20' },
              ],
            },
            {
              section: 15,
              instructor: 'Dr. Öğr. Üyesi Mahmut Bucurgat',
              room: 'MÜH-ORT-DERS-119',
              slots: [
                { day: 'Çarşamba', start: '13:30', end: '15:20' },
                { day: 'Cuma', start: '08:30', end: '10:20' },
              ],
            },
            {
              section: 16,
              instructor: 'Dr. Öğr. Üyesi Mahmut Bucurgat',
              room: 'MÜH-ORT-DERS-119',
              slots: [
                { day: 'Çarşamba', start: '15:30', end: '17:20' },
                { day: 'Cuma', start: '10:30', end: '12:20' },
              ],
            },
          ],
        },
      ],
    },
    {
      code: 'MATH101',
      name: 'Mathematics I',
      type: 'common',
      akts: 6,
      lang: 'İngilizce',
      components: [
        {
          component: 'theory',
          sections: [
            {
              section: 1,
              instructor: 'Arş. Gör. Dr. Rümeysa Sacide Altınkaya',
              room: 'MÜH-ORT-DERS-122',
              slots: [
                { day: 'Pazartesi', start: '10:30', end: '12:20' },
                { day: 'Çarşamba', start: '10:30', end: '12:20' },
              ],
            },
            {
              section: 2,
              instructor: 'Doç. Dr. Anıl Altınkaya',
              room: 'MÜH-ORT-DERS-410',
              slots: [
                { day: 'Pazartesi', start: '10:30', end: '12:20' },
                { day: 'Çarşamba', start: '13:30', end: '15:20' },
              ],
            },
            {
              section: 3,
              instructor: 'Arş. Gör. Dr. Rümeysa Sacide Altınkaya',
              room: 'MÜH-ORT-DERS-122',
              slots: [
                { day: 'Pazartesi', start: '13:30', end: '15:20' },
                { day: 'Çarşamba', start: '15:30', end: '17:20' },
              ],
            },
            {
              section: 4,
              instructor: 'Doç. Dr. Anıl Altınkaya',
              room: 'MÜH-ORT-DERS-410',
              slots: [
                { day: 'Pazartesi', start: '13:30', end: '15:20' },
                { day: 'Çarşamba', start: '15:30', end: '17:20' },
              ],
            },
            {
              section: 5,
              instructor: 'Arş. Gör. Dr. Rümeysa Sacide Altınkaya',
              room: 'MÜH-ORT-DERS-122',
              slots: [
                { day: 'Pazartesi', start: '15:30', end: '17:20' },
                { day: 'Çarşamba', start: '13:30', end: '15:20' },
              ],
            },
            {
              section: 6,
              instructor: 'Dr. Öğr. Üyesi Çetin Cemal Özken',
              room: 'MÜH-ORT-DERS-122',
              slots: [
                { day: 'Salı', start: '08:30', end: '10:20' },
                { day: 'Perşembe', start: '13:30', end: '15:20' },
              ],
            },
            {
              section: 7,
              instructor: 'Dr. Öğr. Üyesi Sezin Çit',
              room: 'MÜH-ORT-DERS-410',
              slots: [
                { day: 'Salı', start: '08:30', end: '10:20' },
                { day: 'Perşembe', start: '13:30', end: '15:20' },
              ],
            },
            {
              section: 8,
              instructor: 'Dr. Öğr. Üyesi Çetin Cemal Özken',
              room: 'MÜH-ORT-DERS-122',
              slots: [
                { day: 'Salı', start: '10:30', end: '12:20' },
                { day: 'Perşembe', start: '10:30', end: '12:20' },
              ],
            },
            {
              section: 9,
              instructor: 'Dr. Öğr. Üyesi Sezin Çit',
              room: 'MÜH-ORT-DERS-410',
              slots: [
                { day: 'Salı', start: '10:30', end: '12:20' },
                { day: 'Perşembe', start: '15:30', end: '17:20' },
              ],
            },
            {
              section: 10,
              instructor: 'Dr. Öğr. Üyesi Çetin Cemal Özken',
              room: 'MÜH-ORT-DERS-122',
              slots: [
                { day: 'Salı', start: '13:30', end: '15:20' },
                { day: 'Perşembe', start: '08:30', end: '10:20' },
              ],
            },
            {
              section: 11,
              instructor: 'Doç. Mustafa Aslantaş',
              room: 'MÜH-ORT-DERS-410',
              slots: [
                { day: 'Salı', start: '13:30', end: '15:20' },
                { day: 'Perşembe', start: '08:30', end: '10:20' },
              ],
            },
            {
              section: 12,
              instructor: 'Arş. Gör. Dr. Bilge Zehra Sergi Yılmaz',
              room: 'MÜH-ORT-DERS-115',
              slots: [
                { day: 'Salı', start: '13:30', end: '15:20' },
                { day: 'Cuma', start: '13:30', end: '15:20' },
              ],
            },
            {
              section: 13,
              instructor: 'Doç. Mustafa Aslantaş',
              room: 'MÜH-ORT-DERS-410',
              slots: [
                { day: 'Salı', start: '15:30', end: '17:20' },
                { day: 'Perşembe', start: '10:30', end: '12:20' },
              ],
            },
            {
              section: 14,
              instructor: 'Dr. Öğr. Üyesi Emre Sevgi',
              room: 'MÜH-ORT-DERS-410',
              slots: [
                { day: 'Çarşamba', start: '10:30', end: '12:20' },
                { day: 'Cuma', start: '13:30', end: '15:20' },
              ],
            },
            {
              section: 15,
              instructor: 'Dr. Öğr. Üyesi Emre Sevgi',
              room: 'MÜH-ORT-DERS-209',
              slots: [
                { day: 'Çarşamba', start: '13:30', end: '15:20' },
                { day: 'Cuma', start: '10:30', end: '12:20' },
              ],
            },
          ],
        },
      ],
    },
    {
      code: 'ENG103',
      name: 'English I',
      type: 'common',
      akts: 3,
      lang: 'İngilizce',
      components: [
        {
          component: 'theory',
          sections: [
            {
              section: 1,
              instructor: 'Öğr. Gör. Aslı Islıkaye',
              room: 'MÜH-ORT-DERS-117',
              slots: [{ day: 'Pazartesi', start: '09:30', end: '12:20' }],
            },
            {
              section: 2,
              instructor: 'Öğr. Gör. Mehmet Değirmenci',
              room: 'MÜH-ORT-DERS-210',
              slots: [{ day: 'Pazartesi', start: '09:30', end: '12:20' }],
            },
            {
              section: 3,
              instructor: 'Öğr. Gör. Aslı Islıkaye',
              room: 'MÜH-ORT-DERS-211',
              slots: [{ day: 'Pazartesi', start: '13:30', end: '16:20' }],
            },
            {
              section: 4,
              instructor: 'Öğr. Gör. Mehmet Değirmenci',
              room: 'MÜH-ORT-DERS-210',
              slots: [{ day: 'Pazartesi', start: '13:30', end: '16:20' }],
            },
            {
              section: 5,
              instructor: 'Öğr. Gör. Aslı Islıkaye',
              room: 'MÜH-ORT-DERS-224',
              slots: [{ day: 'Salı', start: '09:30', end: '12:20' }],
            },
            {
              section: 6,
              instructor: 'Öğr. Gör. Mehmet Değirmenci',
              room: 'MÜH-ORT-DERS-210',
              slots: [{ day: 'Salı', start: '09:30', end: '12:20' }],
            },
            {
              section: 7,
              instructor: 'Öğr. Gör. Aslı Islıkaye',
              room: 'MÜH-ORT-DERS-224',
              slots: [{ day: 'Salı', start: '13:30', end: '16:20' }],
            },
            {
              section: 8,
              instructor: 'Öğr. Gör. Mehmet Değirmenci',
              room: 'MÜH-ORT-DERS-210',
              slots: [{ day: 'Salı', start: '13:30', end: '16:20' }],
            },
            {
              section: 9,
              instructor: 'Öğr. Gör. Aslı Islıkaye',
              room: 'MÜH-ORT-DERS-224',
              slots: [{ day: 'Çarşamba', start: '13:30', end: '16:20' }],
            },
            {
              section: 10,
              instructor: 'Öğr. Gör. Mehmet Değirmenci',
              room: 'MÜH-ORT-DERS-210',
              slots: [{ day: 'Çarşamba', start: '13:30', end: '16:20' }],
            },
            {
              section: 11,
              instructor: 'Öğr. Gör. Aslı Islıkaye',
              room: 'MÜH-ORT-DERS-224',
              slots: [{ day: 'Perşembe', start: '09:30', end: '12:20' }],
            },
            {
              section: 12,
              instructor: 'Öğr. Gör. Aslı Islıkaye',
              room: 'MÜH-ORT-DERS-224',
              slots: [{ day: 'Perşembe', start: '13:30', end: '16:20' }],
            },
            {
              section: 13,
              instructor: 'Öğr. Gör. Mehmet Değirmenci',
              room: 'MÜH-ORT-DERS-115',
              slots: [{ day: 'Cuma', start: '09:30', end: '12:20' }],
            },
            {
              section: 14,
              instructor: 'Öğr. Gör. Mehmet Değirmenci',
              room: 'MÜH-ORT-DERS-115',
              slots: [{ day: 'Cuma', start: '14:30', end: '17:20' }],
            },
          ],
        },
      ],
    },
    {
      code: 'TAR101',
      name: 'Atatürk İlkeleri ve İnkılap Tarihi I',
      type: 'common',
      akts: 2,
      lang: 'Türkçe',
      components: [
        {
          component: 'theory',
          sections: [
            {
              section: 3,
              instructor: 'Dr. Serpil Asar',
              room: 'UZAKTAN',
              slots: [{ day: 'Çarşamba', start: '17:30', end: '19:20' }],
            },
            {
              section: 4,
              instructor: 'Dr. Serpil Asar',
              room: 'UZAKTAN',
              slots: [{ day: 'Çarşamba', start: '19:30', end: '21:20' }],
            },
            {
              section: 5,
              instructor: 'Dr. Serpil Asar',
              room: 'UZAKTAN',
              slots: [{ day: 'Perşembe', start: '17:30', end: '19:20' }],
            },
            {
              section: 6,
              instructor: 'Öğr. Gör. Mehmet Akif Bal',
              room: 'UZAKTAN',
              slots: [{ day: 'Perşembe', start: '17:30', end: '19:20' }],
            },
            {
              section: 7,
              instructor: 'Öğr. Gör. Mehmet Akif Bal',
              room: 'UZAKTAN',
              slots: [{ day: 'Perşembe', start: '19:30', end: '21:20' }],
            },
            {
              section: 8,
              instructor: 'Öğr. Gör. Mehmet Akif Bal',
              room: 'UZAKTAN',
              slots: [{ day: 'Cuma', start: '17:30', end: '19:20' }],
            },
          ],
        },
      ],
    },
  ],
};

export const FIRST_YEAR_MIDTERM_DATES: MidtermExamInfo[] = [
  {
    courseCode: 'TAR101',
    courseName: 'Atatürk İlkeleri ve İnkılap Tarihi I',
    date: '11.11.2026',
    time: '14:00',
    rooms: 'Şb. 3: 107 · Şb. 4: 109 · Şb. 5: 128 · Şb. 6: 111 · Şb. 7–8: 114',
    source: 'Ortak Dersler Duyurusu',
  },
  {
    courseCode: 'MAT199',
    courseName: 'Lineer Cebir',
    date: '16.11.2026',
    time: '15:00',
    rooms: '400 – 416 – 418',
    source: 'Bölüm Ara Sınav Programı',
  },
  {
    courseCode: 'BM103',
    courseName: 'Bilgisayar Mühendisliğinin Temelleri',
    date: '17.11.2026',
    time: '09:00',
    rooms: '402 – 416 – 418',
    source: 'Bölüm Ara Sınav Programı',
  },
  {
    courseCode: 'BM101',
    courseName: 'Bilgisayar Programlama I',
    date: '18.11.2026',
    time: '13:00',
    rooms: '402 – 416 – 418',
    source: 'Bölüm Ara Sınav Programı',
  },
  {
    courseCode: 'ENG103',
    courseName: 'English I',
    date: '18.11.2026',
    time: '17:00',
    rooms: 'Şubeye göre Ortak Derslik (107–409)',
    source: 'Ortak Dersler Duyurusu',
  },
  {
    courseCode: 'MATH101',
    courseName: 'Mathematics I',
    date: '20.11.2026',
    time: '17:00',
    rooms: 'Şubeye göre Ortak Derslik (107–414)',
    source: 'Ortak Dersler Duyurusu',
  },
  {
    courseCode: 'FIZ103',
    courseName: 'Fizik I',
    date: '23.11.2026',
    time: '17:00',
    rooms: 'Şubeye göre Ortak Derslik (116–409)',
    source: 'Ortak Dersler Duyurusu',
  },
];

export const GAZI_ACADEMIC_CALENDAR_2026_2027: AcademicCalendarEvent[] = [
  { date: '24–28 Ağustos 2026', title: 'İlk Kayıtlar (Elektronik: 24–26 Ağustos)', term: 'Güz', highlight: true },
  { date: '25 Ağustos–4 Eylül 2026', title: 'Önceden Kazanılmış Yeterlilik Tanıma Başvuruları', term: 'Güz' },
  { date: '1–4 Eylül 2026', title: 'Uluslararası Öğrenci Kayıtları', term: 'Güz' },
  { date: '7 Eylül 2026', title: 'Yabancı Dil Yeterlik Sınavı I. Oturum (YDYO)', term: 'Güz' },
  { date: '8 Eylül 2026', title: 'Zorunlu İngilizce Dersleri Seviye Tespit Sınavı (YDYO)', term: 'Güz' },
  { date: '9 Eylül 2026', title: 'Yabancı Dil Yeterlik II. Oturum & TÖMER Türkçe Yeterlik', term: 'Güz' },
  { date: '10 Eylül 2026', title: 'Hazırlık Eğitimi Seviye Tespit Sınavı', term: 'Güz' },
  { date: '10–14 Eylül 2026', title: 'Güz Yarıyılı Ders Kayıtları (OBS)', term: 'Güz', highlight: true },
  { date: '16–17 Eylül 2026', title: 'Etkileşimli Danışman Onayları', term: 'Güz', highlight: true },
  { date: '21 Eylül 2026', title: 'Güz Yarıyılı Derslerinin Başlaması', term: 'Güz', highlight: true },
  { date: '21–23 Eylül 2026', title: 'Yeni Kayıtlı Öğrenciler İçin Uyum Etkinlikleri', term: 'Güz' },
  { date: '28 Eylül 2026', title: 'Haklı ve Geçerli Nedenlerle Ders Kaydı Başvuru Son Günü', term: 'Güz' },
  { date: '1–2 Ekim 2026', title: 'Ders Ekleme-Bırakma (Öğrenci–Danışman Etkileşimli)', term: 'Güz', highlight: true },
  { date: '5–6 Ekim 2026', title: 'Haklı ve Geçerli Nedenlerle Etkileşimli Ders Kayıtları', term: 'Güz' },
  { date: '16 Ekim 2026', title: 'Ara Sınav Tarihlerinin İlan Edilmesinin Son Günü', term: 'Güz' },
  { date: '29 Ekim 2026', title: 'Cumhuriyet Bayramı (Resmi Tatil)', term: 'Resmi Tatil' },
  { date: '9–13 Kasım 2026', title: 'Ortak ve Seçmeli Derslerin Ara Sınavları [5(ı) ve Alan Dışı]', term: 'Güz' },
  { date: '10 Kasım 2026', title: 'Atatürk’ü Anma Günü', term: 'Resmi Tatil' },
  { date: '23 Kasım 2026', title: 'Danışman Onayıyla Dersten Çekilme (W) Son Günü', term: 'Güz' },
  { date: '4 Aralık 2026', title: 'Mazeret / Haklı Nedenli Ara Sınav Tarihlerinin İlanı', term: 'Güz' },
  { date: '7–11 Aralık 2026', title: 'Dönem Sonu (Final) Sınav Programlarının İlanı', term: 'Güz' },
  { date: '30–31 Aralık 2026', title: 'Dönem İçi Değerlendirme ve Devam Durumlarının İlanı', term: 'Güz' },
  { date: '31 Aralık 2026', title: 'Güz Yarıyılı Derslerinin Son Günü', term: 'Güz', highlight: true },
  { date: '1 Ocak 2027', title: 'Yılbaşı Tatili (Resmi Tatil)', term: 'Resmi Tatil' },
  { date: '2–13 Ocak 2027', title: 'Güz Yarıyılı Dönem Sonu (Final) Sınavları', term: 'Güz', highlight: true },
  { date: '15 Ocak 2027', title: 'Dönem Sonu Sınav Notlarının Girilmesinin Son Günü', term: 'Güz' },
  { date: '20–26 Ocak 2027', title: 'Güz Yarıyılı Bütünleme Sınavları', term: 'Güz', highlight: true },
  { date: '28 Ocak 2027', title: 'Bütünleme Sınav Notlarının Girilmesinin Son Günü', term: 'Güz' },
  { date: '1–2 Şubat 2027', title: 'Üç Ders Sınavı & Yeterlilik Tanıma Başvuruları', term: 'Bahar' },
  { date: '1–3 Şubat 2027', title: 'Bahar Yarıyılı Ders Kayıtları (OBS)', term: 'Bahar', highlight: true },
  { date: '4–5 Şubat 2027', title: 'Bahar Yarıyılı Etkileşimli Danışman Onayları', term: 'Bahar' },
  { date: '8 Şubat 2027', title: 'Bahar Yarıyılı Derslerinin Başlaması', term: 'Bahar', highlight: true },
  { date: '8–9 Şubat 2027', title: 'Üç Ders Sınavları (Not Giriş Son Günü: 12 Şubat 2027)', term: 'Bahar' },
  { date: '16–17 Şubat 2027', title: 'Tek Ders Sınavı Başvuruları', term: 'Bahar' },
  { date: '18–19 Şubat 2027', title: 'Bahar Ders Ekleme-Bırakma (Etkileşimli)', term: 'Bahar', highlight: true },
  { date: '19 Şubat 2027', title: 'Tek Ders Sınavı (Not Giriş Son Günü: 22 Şubat 2027)', term: 'Bahar' },
  { date: '5 Mart 2027', title: 'Bahar Ara Sınav Tarihlerinin İlan Edilmesinin Son Günü', term: 'Bahar' },
  { date: '9–11 Mart 2027', title: 'Ramazan Bayramı (Resmi Tatil)', term: 'Resmi Tatil' },
  { date: '5–9 Nisan 2027', title: 'Bahar Ortak ve Seçmeli Derslerin Ara Sınavları [5(ı) ve Alan Dışı]', term: 'Bahar' },
  { date: '16 Nisan 2027', title: 'Bahar Yarıyılı Danışman Onayıyla Dersten Çekilme Son Günü', term: 'Bahar' },
  { date: '23 Nisan 2027', title: 'Ulusal Egemenlik ve Çocuk Bayramı (Resmi Tatil)', term: 'Resmi Tatil' },
  { date: '26–30 Nisan 2027', title: 'Bahar Dönem Sonu (Final) Sınav Programlarının İlanı', term: 'Bahar' },
  { date: '1 Mayıs 2027', title: 'Emek ve Dayanışma Günü (Resmi Tatil)', term: 'Resmi Tatil' },
  { date: '16–19 Mayıs 2027', title: 'Kurban Bayramı (Resmi Tatil)', term: 'Resmi Tatil' },
  { date: '19 Mayıs 2027', title: 'Atatürk’ü Anma, Gençlik ve Spor Bayramı (Resmi Tatil)', term: 'Resmi Tatil' },
  { date: '27–28 Mayıs 2027', title: 'Bahar Dönem İçi Değerlendirme ve Devam Durumlarının İlanı', term: 'Bahar' },
  { date: '28 Mayıs 2027', title: 'Bahar Yarıyılı Derslerinin Son Günü', term: 'Bahar', highlight: true },
  { date: '31 Mayıs–13 Haziran 2027', title: 'Bahar Dönem Sonu (Final) Sınavları (Not Son: 16 Haziran)', term: 'Bahar', highlight: true },
  { date: '21–27 Haziran 2027', title: 'Bahar Yarıyılı Bütünleme Sınavları (Not Son: 30 Haziran)', term: 'Bahar', highlight: true },
  { date: '2 Temmuz 2027', title: 'Yatay Geçiş, ÇAP ve Yandal Kontenjanlarının İlanı', term: 'Bahar' },
  { date: '12–14 Temmuz 2027', title: 'Çift Ana Dal / Yan Dal Başvuruları', term: 'Bahar' },
  { date: '15 Temmuz 2027', title: 'Demokrasi ve Millî Birlik Günü (Resmi Tatil)', term: 'Resmi Tatil' },
  { date: '6 Ağustos 2027', title: 'Çift Ana Dal ve Yan Dal Yerleştirme Sonuçlarının İlanı', term: 'Bahar' },
  { date: '25–26 Ağustos 2027', title: '2027–2028 Güz Öncesi Üç Ders Sınavları', term: 'Bahar' },
  { date: '30 Ağustos 2027', title: 'Zafer Bayramı (Resmi Tatil)', term: 'Resmi Tatil' },
  { date: '10 Eylül 2027', title: 'Tek Ders Sınavı', term: 'Bahar' },
];

export const GAZI_USEFUL_LINKS: UsefulLinkItem[] = [
  {
    id: 'obs',
    title: 'OBS',
    subtitle: 'Öğrenci Bilgi Sistemi',
    url: 'https://obs.gazi.edu.tr/',
    category: 'sistem',
  },
  {
    id: 'guzem',
    title: 'GUZEM',
    subtitle: 'Uzaktan Eğitim Merkezi',
    url: 'https://guzem.gazi.edu.tr/',
    category: 'sistem',
  },
  {
    id: 'bys',
    title: 'BYS Giriş',
    subtitle: 'Bilgi Yönetim Sistemi',
    url: 'https://bys.gazi.edu.tr/login',
    category: 'sistem',
  },
  {
    id: 'mf-bm',
    title: 'Bilgisayar Müh.',
    subtitle: 'Bölüm Duyuru & Programlar',
    url: 'https://mf-bm.gazi.edu.tr/',
    category: 'akademik',
  },
  {
    id: 'mf',
    title: 'Mühendislik Fak.',
    subtitle: 'Fakülte & Ortak Dersler',
    url: 'https://mf.gazi.edu.tr/',
    category: 'akademik',
  },
  {
    id: 'gazi',
    title: 'Gazi Üniversitesi',
    subtitle: 'Ana Sayfa & Takvim',
    url: 'https://gazi.edu.tr/',
    category: 'akademik',
  },
  {
    id: 'mediko',
    title: 'Mediko (SKS)',
    subtitle: 'Sağlık, Kültür ve Spor',
    url: 'https://mediko.gazi.edu.tr/',
    category: 'kampus',
  },
  {
    id: 'yemek',
    title: 'Yemek Listesi',
    subtitle: 'Aylık Mediko Menüsü',
    url: 'https://mediko.gazi.edu.tr/view/page/20412/yemek-listesi',
    category: 'kampus',
  },
];

export const FALLBACK_GAZI_MENUS: GaziDailyMenu[] = [
  {
    dateIso: '2026-11-23',
    displayDate: '23 Kasım 2026 Pazartesi',
    soup: 'Mercimek Çorbası',
    mainDish: 'Kıymalı Ispanak - Yoğurt',
    vegetarianDish: 'Etsiz Ispanak Yemeği',
    sideDish: 'Erişte',
    extraItem: 'Meyve',
    calories: '1100 kcal',
  },
  {
    dateIso: '2026-11-24',
    displayDate: '24 Kasım 2026 Salı',
    soup: 'Kafkas Çorbası',
    mainDish: 'Özbek Pilavı',
    vegetarianDish: 'Soslu Makarna',
    sideDish: 'Nohut Salatası',
    extraItem: 'Kuru Cacık',
    calories: '1150 kcal',
  },
  {
    dateIso: '2026-11-25',
    displayDate: '25 Kasım 2026 Çarşamba',
    soup: 'Ezogelin Çorbası',
    mainDish: 'Mantar Soslu Sahan Köfte',
    vegetarianDish: 'Mantar Sote',
    sideDish: 'Bulgur Pilavı',
    extraItem: 'Trileçe',
    calories: '1250 kcal',
  },
  {
    dateIso: '2026-11-26',
    displayDate: '26 Kasım 2026 Perşembe',
    soup: 'Şehriye Çorbası',
    mainDish: 'Tavuk Külbastı - Sebze Garn.',
    vegetarianDish: 'Etsiz Kabak Yemeği',
    sideDish: 'Pirinç Pilavı',
    extraItem: 'Meyve',
    calories: '1200 kcal',
  },
  {
    dateIso: '2026-11-27',
    displayDate: '27 Kasım 2026 Cuma',
    soup: 'Peskütan Çorbası',
    mainDish: 'Püreli Kebap',
    vegetarianDish: 'Soslu Makarna',
    sideDish: 'Ayvalı Portakallı Kereviz',
    extraItem: 'İrmik Helvası',
    calories: '1250 kcal',
  },
  {
    dateIso: '2026-11-30',
    displayDate: '30 Kasım 2026 Pazartesi',
    soup: 'Ezogelin Çorbası',
    mainDish: 'Etsiz Bezelye',
    vegetarianDish: 'Patatesli Kol Böreği',
    sideDish: 'Kıymalı Kol Böreği',
    extraItem: 'Ayran',
    calories: '1100 kcal',
  },
  {
    dateIso: '2026-12-01',
    displayDate: '1 Aralık 2026 Salı',
    soup: 'Hanımağa Çorbası',
    mainDish: 'Tavuk Baget - Sebze Garn.',
    vegetarianDish: 'Etsiz Taze Fasülye',
    sideDish: 'Pirinç Pilavı',
    extraItem: 'Vişneli Kup',
    calories: '1250 kcal',
  },
  {
    dateIso: '2026-12-02',
    displayDate: '2 Aralık 2026 Çarşamba',
    soup: 'Mercimek Çorbası',
    mainDish: 'Çiftlik Köfte',
    vegetarianDish: 'Etsiz Kabak Yemeği',
    sideDish: 'Soslu Makarna',
    extraItem: 'Yoğurt',
    calories: '1200 kcal',
  },
  {
    dateIso: '2026-12-03',
    displayDate: '3 Aralık 2026 Perşembe',
    soup: 'Mantar Çorbası',
    mainDish: 'Pilavüstü Et Kavurması',
    vegetarianDish: 'Etsiz Nohut Yemeği',
    sideDish: 'Zeytinyağlı Pırasa',
    extraItem: 'Meyve',
    calories: '1200 kcal',
  },
  {
    dateIso: '2026-12-04',
    displayDate: '4 Aralık 2026 Cuma',
    soup: 'Tarhana Çorbası',
    mainDish: 'Beşamel Soslu Kıymalı Karnabahar',
    vegetarianDish: 'Beşamelli Karnabahar',
    sideDish: 'Bulgur Pilavı',
    extraItem: 'Meyve',
    calories: '1200 kcal',
  },
];

export const OBS_REGISTRATION_STEPS = [
  'https://obs.gazi.edu.tr üzerinden kimlik/e-Devlet şifresi ile Öğrenci Bilgi Sistemi’ne giriş yapın.',
  '“Ders ve Dönem İşlemleri → Ders Kayıt” sekmesinden alınacak dersler listesini (Bölüm A) açın.',
  'Bu araçta seçtiğiniz sıfır çakışmalı şubeyi referans alarak her dersin solundaki “+” simgesi ile ilgili şubeyi Bölüm B’ye ekleyin.',
  'Varsa alttan/tekrarlı dersler otomatik atanmaz; yönetmelik gereği öncelikle başarısız dersleri seçin.',
  'Tüm seçimler bittiğinde mutlaka önce “Kontrol Et”, ardından “Kesinleştir / Onayla” butonuna basın (Kesinleştirilmeyen kayıt danışman onayına düşmez).',
];

export const DATA_AUDIT_NOTES: DataAuditNote[] = [
  {
    courseCode: 'TAR101',
    severity: 'warning',
    title: 'Şube 1 ve 2 JSON Verisinde Eksik',
    detail:
      'Ortak Dersler Vize Yerleri duyurusunda TAR101 için Şube 1–8 yer almaktadır (Şb. 1–2: Öğr. Gör. Mehmet Akif Bal). Paylaşılan courses.json yalnızca Şube 3–8’i içermektedir.',
  },
  {
    courseCode: 'FIZ103',
    severity: 'warning',
    title: 'Derslik ve Vize Öğretim Elemanı Farkı',
    detail:
      'FIZ103 web tablosunda Şb. 9 Cuma 09:30–10:20 saatinde (115), Şb. 13–14 ise Çarşamba (224) / Cuma (119) olarak görünürken JSON tek derslik tutmaktadır. Ortak vize salon listesinde Şb. 5 Mahmut Bucurgat, Şb. 13–14 ise Doç. Dr. Esra Uyar adına açılmıştır.',
  },
  {
    courseCode: 'MATH101',
    severity: 'info',
    title: 'Cuma Derslik Farklılıkları (Şb. 12, 14, 15)',
    detail:
      'Web ders programında Şb. 12 Cuma (410), Şb. 14 Cuma (122) ve Şb. 15 Cuma (122) dersliklerinde işlenmektedir; JSON bölümünde tek derslik alanı tutulmuştur.',
  },
  {
    courseCode: 'BM101',
    severity: 'info',
    title: 'Teori Şube 1 Derslik Notu (402 vs 416)',
    detail:
      'lisans_2627guz_v8.pdf bölüm programında BM101 Şb. 1 ve Şb. 2 her ikisi de 416 nolu derslikte görünürken, OBS/JSON verisinde Şb. 1 için MÜH-BİL-402 kayıtlıdır.',
  },
];
