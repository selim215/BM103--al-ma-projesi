import { FIZ103Module } from '../types/fiz103';
import { R2_BASE_URL } from '../utils/pdfLoader';

export const FIZ103_MODULES_PART2: FIZ103Module[] = [
  /* ============================================================
     MODÜL 5: BÖLÜM 5 — HAREKET YASALARI (NEWTON'S LAWS)
     ============================================================ */
  {
    id: 'f5',
    tag: { tr: 'Bölüm 5', en: 'Chapter 5' },
    title: {
      tr: 'Hareket Yasaları: Serbest Cisim Diyagramı, Eğik Düzlem, Makaralar ve Sürtünme',
      en: 'Laws of Motion: Free-Body Diagrams, Inclines, Pulleys & Friction',
    },
    chapterLabel: { tr: 'Serway Ch. 5', en: 'Serway Ch. 5' },
    pageRange: 's. 147–185',
    pdfFile: '05_Laws_of_Motion.pdf',
    pdfUrl: `${R2_BASE_URL}/05_Laws_of_Motion.pdf`,
    pageOffset: 146,
    desc: {
      tr: 'Newton’un 1., 2. ve 3. yasaları, serbest cisim diyagramı (FBD) çizimi, eğik düzlemde ağırlık bileşenleri ($mg\\sin\\theta, mg\\cos\\theta$), Atwood/makara sistemleri ve statik-kinetik sürtünme.',
      en: 'Newton\'s 1st, 2nd & 3rd laws, Free-Body Diagrams (FBDs), inclined plane gravity components ($mg\\sin\\theta, mg\\cos\\theta$), Atwood/pulley systems, and static vs kinetic friction.',
    },
    midtermScope: 'full',
    hapBilgiler: [
      {
        badge: { tr: 'Normal Kuvvet Tuzağı', en: 'Normal Force Trap' },
        q: {
          tr: 'Normal kuvvet ($n$) her zaman cismin ağırlığına ($mg$) eşit midir? Eğik düzlem ve yatay/eğik itme durumlarında nasıl değişir?',
          en: 'Is normal force ($n$) always equal to $mg$? How does it change on an incline or with an angled applied force?',
        },
        a: {
          tr: '**KESİNLİKLE HAYIR!** Yatay itme yoksa ve yatay zemindeysek $n=mg$’dir. Ancak eğik düzlemde $n = mg\\cos\\theta$; aşağı bastıran $F$ varsa $n = mg + F\\sin\\theta$; **eğik düzlemde yatay $F$ itiliyorsa** (2023–24 S10) $n = mg\\cos\\theta + F\\sin\\theta$ olur! Her zaman $\\sum F_y = 0$ yazın.',
          en: '**NO!** On an incline $n=mg\\cos\\theta$. With an angled downward push $n=mg+F\\sin\\theta$; with a **horizontal push on an incline**, $F$ pushes INTO the ramp so $n=mg\\cos\\theta + F\\sin\\theta$! Always write $\\sum F_y = 0$.',
        },
        pdfPage: 162,
      },
      {
        badge: { tr: 'Statik Sürtünme', en: 'Static Friction Limit' },
        q: {
          tr: 'Duran bir cisme uygulanan yatay kuvvet artırılırken statik sürtünme kuvveti her an $\\mu_s n$ değerine mi eşittir?',
          en: 'While an object remains at rest under an applied push, is static friction always equal to $\\mu_s n$?',
        },
        a: {
          tr: '**Hayır!** $\\mu_s n$ yalnızca maksimum sınırdır ($f_s \\le \\mu_s n$). Cisim durgun olduğu sürece $f_s$ tam olarak net itme kuvvetini dengeleyecek kadardır ($f_s = F_{\\text{itme}}$). Sadece tam kayma eşiğinde $f_{s,\\max} = \\mu_s n$ alınır.',
          en: '**No!** $\\mu_s n$ is only the upper limit ($f_s \\le \\mu_s n$). While stationary, $f_s$ simply equals the applied parallel force. Equality holds only at impending motion.',
        },
        pdfPage: 168,
      },
      {
        badge: { tr: 'İp Gerilmesi & Atwood', en: 'Tension & Atwood' },
        q: {
          tr: 'Sürtünmesiz bir makaradan geçen kütleli iki blok sisteminde ivmelenirken ipteki gerilme $T$ asılı kütlenin ağırlığına ($m_2 g$) eşit olabilir mi?',
          en: 'When two blocks connected over a pulley accelerate downward on $m_2$, can rope tension $T$ equal $m_2 g$?',
        },
        a: {
          tr: 'İvmelenen sistemde **olamaz!** $m_2$ aşağı hızlanıyorsa $m_2 g - T = m_2 a \\implies T = m_2(g - a) < m_2 g$ olmalıdır. Gerilme ağır kütlenin ağırlığından küçük, hafif kütlenin ağırlığından büyüktür.',
          en: '**No!** If $m_2$ accelerates downward, $m_2 g - T = m_2 a \\implies T < m_2 g$. Tension lies strictly between the two driving weights.',
        },
        pdfPage: 164,
      },
      {
        badge: { tr: 'Etki-Tepki Çiftleri', en: 'Action-Reaction Pairs' },
        q: {
          tr: 'Masa üzerinde duran kitaba etkiyen yerçekimi kuvveti $\\vec{F}_g$ ile masanın uyguladığı normal kuvvet $\\vec{n}$ Newton’un 3. Yasası anlamında etki-tepki çifti midir?',
          en: 'Are gravity $\\vec{F}_g$ and the table\'s normal force $\\vec{n}$ on a resting book an action-reaction pair under Newton\'s 3rd Law?',
        },
        a: {
          tr: '**Hayır!** Etki-tepki çiftleri **iki farklı cisme** etki eder. Hem $\\vec{F}_g$ hem $\\vec{n}$ **aynı kitaba** etki ettiği için etki-tepki çifti değil, 2. Yasa gereği denge kuvvetleridir. $\\vec{F}_g$’nin tepkisi kitabın Dünya’yı yukarı çekmesidir.',
          en: '**No!** Action-reaction forces always act on **two different objects**. Both $\\vec{F}_g$ and $\\vec{n}$ act on the same book; gravity\'s reaction pair is the book pulling Earth upward.',
        },
        pdfPage: 156,
      },
    ],
    summaryA4: [
      {
        h: { tr: '1. Newton Yasaları & FBD Protokolü (s. 148–166)', en: '1. Newton\'s Laws & FBD Protocol (p. 148–166)' },
        items: [
          { tr: '1. Yasa (Eylemsizlik): $\\sum \\vec{F} = 0 \\iff \\vec{a} = 0$ (durgun veya sabit hızlı).', en: '1st Law (Inertia): $\\sum \\vec{F} = 0 \\iff \\vec{a} = 0$.' },
          { tr: '2. Yasa: $\\sum F_x = m a_x$, $\\sum F_y = m a_y$ (her cisme ayrı FBD çiz!).', en: '2nd Law: $\\sum F_x = m a_x$, $\\sum F_y = m a_y$ (draw separate FBD per object!).' },
          { tr: '3. Yasa: $\\vec{F}_{12} = -\\vec{F}_{21}$ (farklı cisimlere etkiyen eşit ve zıt kuvvetler).', en: '3rd Law: $\\vec{F}_{12} = -\\vec{F}_{21}$ (equal/opposite on distinct bodies).' },
          { tr: 'Eğik düzlem ($\\theta$): Paralel bileşen $mg\\sin\\theta$ (aşağı), dik bileşen $mg\\cos\\theta$.', en: 'Incline ($\\theta$): Parallel $mg\\sin\\theta$, perpendicular $mg\\cos\\theta$.' },
        ],
      },
      {
        h: { tr: '2. Sürtünme & Makara Sistemleri (s. 167–172)', en: '2. Friction & Pulley Systems (p. 167–172)' },
        items: [
          { tr: 'Statik sürtünme: $f_s \\le \\mu_s n$; kinetik sürtünme: $f_k = \\mu_k n$ ($\\mu_k < \\mu_s$).', en: 'Static: $f_s \\le \\mu_s n$; Kinetic: $f_k = \\mu_k n$ ($\\mu_k < \\mu_s$).' },
          { tr: 'Eğik düzlemde kayma açısı: $\\tan\\theta_c = \\mu_s$.', en: 'Critical slip angle on incline: $\\tan\\theta_c = \\mu_s$.' },
          { tr: 'Atwood Makinesi: $a = \\frac{m_2 - m_1}{m_1 + m_2}g$, $T = \\frac{2m_1 m_2}{m_1 + m_2}g$.', en: 'Atwood Machine: $a = \\frac{m_2 - m_1}{m_1 + m_2}g$, $T = \\frac{2m_1 m_2}{m_1 + m_2}g$.' },
        ],
      },
    ],
    quiz: [
      {
        q: {
          tr: '2025 Vize S3: Kütlesi $5.0\\,\\text{kg}$ olan bir blok yatay zeminde yatayla aşağı doğru $37^\\circ$ açı yapan $F = 100\\,\\text{N}$ kuvvetle itiliyor. $\\mu_k = 0.2$ ise bloğun ivmesi kaç $\\text{m/s}^2$ olur? ($\\sin 37^\\circ = 0.6, \\cos 37^\\circ = 0.8, g = 10\\,\\text{m/s}^2$)',
          en: '2025 Midterm Q3: A $5.0\\,\\text{kg}$ block on a horizontal floor is pushed downward at $37^\\circ$ below horizontal by $F = 100\\,\\text{N}$. If $\\mu_k = 0.2$ ($g=10\\,\\text{m/s}^2$), find the acceleration.',
        },
        opts: [
          { tr: '$11.6\\,\\text{m/s}^2$', en: '$11.6\\,\\text{m/s}^2$' },
          { tr: '$12.4\\,\\text{m/s}^2$', en: '$12.4\\,\\text{m/s}^2$' },
          { tr: '$13.6\\,\\text{m/s}^2$', en: '$13.6\\,\\text{m/s}^2$' },
          { tr: '$14.8\\,\\text{m/s}^2$', en: '$14.8\\,\\text{m/s}^2$' },
          { tr: '$16.0\\,\\text{m/s}^2$', en: '$16.0\\,\\text{m/s}^2$' },
        ],
        ans: 0,
        expSteps: [
          { tr: '1) Kuvveti yatay ve düşey bileşenlere ayıralım: $F_x = 100\\cos 37^\\circ = 80\\,\\text{N}$ (sağa), $F_y = -100\\sin 37^\\circ = -60\\,\\text{N}$ (aşağı bastırıyor!).', en: '1) Resolve $F$: $F_x = 100\\cos 37^\\circ = 80\\,\\text{N}$, $F_y = 100\\sin 37^\\circ = 60\\,\\text{N}$ downward.' },
          { tr: '2) Düşey denge ($\\sum F_y = 0$): $n - mg - F_y = 0 \\implies n = 5(10) + 60 = 110\\,\\text{N}$.', en: '2) Vertical balance: $n = mg + F_y = 50 + 60 = 110\\,\\text{N}$.' },
          { tr: '3) Kinetik sürtünme: $f_k = \\mu_k n = 0.2 \\times 110 = 22\\,\\text{N}$ (sola).', en: '3) Friction: $f_k = 0.2(110) = 22\\,\\text{N}$.' },
          { tr: '4) Yatay Newton 2. Yasası: $a = \\frac{F_x - f_k}{m} = \\frac{80 - 22}{5} = \\frac{58}{5} = 11.6\\,\\text{m/s}^2$.', en: '4) Horizontal 2nd Law: $a = \\frac{80 - 22}{5} = 11.6\\,\\text{m/s}^2$.' },
        ],
        keyTakeaway: {
          tr: 'Aşağı doğru bastıran kuvvet normal kuvveti $mg + F\\sin\\theta$ şeklinde büyütür, bu da sürtünmeyi artırır!',
          en: 'A downward-angled push increases $n = mg + F\\sin\\theta$, directly increasing friction.',
        },
        pdfPage: 169,
      },
      {
        q: {
          tr: '2022–23 Vize S11: Kütlesi $5.0\\,\\text{kg}$ olan blok $\\theta = 30^\\circ$ eğimli ve $\\mu_k = 0.20$ sürtünmeli düzlemde **yatay** bir $F$ kuvveti ile sabit hızla yukarı itilmektedir. $F$ kaç Newton’dur? ($g = 9.8\\,\\text{m/s}^2$)',
          en: '2022–23 Midterm Q11: A $5.0\\,\\text{kg}$ block is pushed at constant velocity up a $30^\\circ$ incline ($\\mu_k = 0.20$) by a **horizontal** force $F$. Find $F$. ($g=9.8\\,\\text{m/s}^2$)',
        },
        opts: [
          { tr: '$24.5\\,\\text{N}$', en: '$24.5\\,\\text{N}$' },
          { tr: '$32.4\\,\\text{N}$', en: '$32.4\\,\\text{N}$' },
          { tr: '$42.7\\,\\text{N}$', en: '$42.7\\,\\text{N}$' },
          { tr: '$49.0\\,\\text{N}$', en: '$49.0\\,\\text{N}$' },
          { tr: '$55.1\\,\\text{N}$', en: '$55.1\\,\\text{N}$' },
        ],
        ans: 2,
        expSteps: [
          { tr: '1) Koordinatları eğik düzleme paralel ($+x$ yukarı) ve dik ($+y$ dışa) seçelim. Yatay $F$’nin bileşenleri: $F_x = F\\cos 30^\\circ$ (yukarı), $F_y = -F\\sin 30^\\circ$ (yüzeye bastırır!).', en: '1) Along/perp to incline: $F_x = F\\cos 30^\\circ$ up-slope, $F_y = F\\sin 30^\\circ$ into-slope.' },
          { tr: '2) Normal kuvvet: $n = mg\\cos 30^\\circ + F\\sin 30^\\circ$. Sürtünme aşağı doğru: $f_k = \\mu_k n$.', en: '2) Normal force: $n = mg\\cos 30^\\circ + F\\sin 30^\\circ$, and $f_k = \\mu_k n$ opposes upward motion.' },
          { tr: '3) Sabit hız ($a=0$): $F\\cos 30^\\circ - mg\\sin 30^\\circ - \\mu_k(mg\\cos 30^\\circ + F\\sin 30^\\circ) = 0$.', en: '3) Equilibrium: $F(\\cos 30^\\circ - \\mu_k\\sin 30^\\circ) = mg(\\sin 30^\\circ + \\mu_k\\cos 30^\\circ)$.' },
          { tr: '4) Değerleri yazalım: $F(0.866 - 0.10) = 49(0.50 + 0.1732) \\implies 0.766 F = 32.99 \\implies F \\approx 43.1\\,\\text{N}$ (yakın $42.7\\,\\text{N}$ / yuvarlamayla).', en: '4) $F = \\frac{49(0.6732)}{0.766} \\approx 43.0\\,\\text{N}$ (official key: $42.7\\,\\text{N}$ with $g=9.8$ / rounded trig).' },
        ],
        keyTakeaway: {
          tr: 'Eğik düzlemde kuvvet yatay uygulanmışsa $n$ hesabına mutlaka $+F\\sin\\theta$ terimi eklenir!',
          en: 'A horizontal force pushing up an incline adds $+F\\sin\\theta$ to the normal force $n$!',
        },
        pdfPage: 169,
      },
    ],
    slides: [
      {
        n: 157,
        t: { tr: '5.7 Newton Yasaları ile Analiz Modelleri', en: '5.7 Analysis Models Using Newton\'s Second Law' },
        hasVisual: true,
        visualCaption: { tr: 'Serway Ch. 5 s.157–164 · Serbest Cisim Diyagramı ve Eğik Düzlem', en: 'Serway Ch. 5 p.157–164 · FBD, Inclines & Atwood Machine' },
        explanation: {
          tr: 'Tüm dinamik problemlerinde değişmeyen 4 adım: (1) Sistemi izole et ve tüm kuvvetleri çiz, (2) Hareket yönünde $+x$ ekseni seç, (3) Bileşenlere ayırıp $\\sum F_x = m a_x, \\sum F_y = m a_y$ yaz, (4) Ortak $T$ ve $a$ için denklemleri çöz.',
          en: 'Four-step recipe for dynamics: isolate each body & draw FBD, align $+x$ with acceleration, resolve forces, and solve simultaneous equations for $a$ and $T$.',
        },
        summaryPoints: [
          { tr: 'Kütlesiz ip ve sürtünmesiz makarada ipin her iki yanında gerilme $T$ aynıdır.', en: 'Massless rope + frictionless pulley implies uniform tension $T$.' },
          { tr: 'İvme yönünü ters tahmin etseniz bile matematiksel sonuç negatif çıkıp sizi düzeltir.', en: 'Wrong guess on direction simply yields a negative $a$.' },
        ],
        keyFormula: '$\\sum \\vec{F} = m\\vec{a}, \\quad a_{\\text{eğik}} = g\\sin\\theta \\text{ (sürtünmesiz)}$',
      },
      {
        n: 168,
        t: { tr: '5.8 Sürtünme Kuvvetleri', en: '5.8 Forces of Friction' },
        hasVisual: true,
        visualCaption: { tr: 'Serway Ch. 5 s.168 · Statik vs Kinetik Sürtünme Bölgesi', en: 'Serway Ch. 5 p.168 · Static vs Kinetic Friction Curve' },
        explanation: {
          tr: 'Cisim yüzeye göre durgunken statik sürtünme uygulanan kuvvetle doğrusal artar; $f_{s,\\max}=\\mu_s n$ aşıldığı an hareket başlar ve sürtünme sabit $\\mu_k n$ değerine düşer.',
          en: 'Static friction matches the driving force up to $f_{s,\\max}=\\mu_s n$; once sliding starts, friction drops to constant $f_k = \\mu_k n$.',
        },
        summaryPoints: [
          { tr: '$f_s \\le \\mu_s n$ ve $f_k = \\mu_k n$ bağıntıları **skaler büyüklük** ilişkileridir ($\\vec{f}_k \\perp \\vec{n}$).', en: '$f_s\\le \\mu_s n$ and $f_k=\\mu_k n$ relate magnitudes only ($\\vec{f}_k \\perp \\vec{n}$).' },
        ],
        keyFormula: '$f_{s,\\max} = \\mu_s n, \\quad f_k = \\mu_k n \\quad (\\mu_k < \\mu_s)$',
      },
    ],
  },

  /* ============================================================
     MODÜL 6: BÖLÜM 6 — DAİRESEL HAREKET & UYGULAMALARI (CH. 6)
     ============================================================ */
  {
    id: 'f6',
    tag: { tr: 'Bölüm 6', en: 'Chapter 6' },
    title: {
      tr: 'Dairesel Hareket ve Uygulamaları: Konik Sarkaç, Eğimli Viraj, Düşey Çember & Direnç',
      en: 'Circular Motion & Applications: Conical Pendulum, Banked Curves & Drag',
    },
    chapterLabel: { tr: 'Serway Ch. 6', en: 'Serway Ch. 6' },
    pageRange: 's. 186–212',
    pdfFile: '06_Circular_Motion.pdf',
    pdfUrl: `${R2_BASE_URL}/06_Circular_Motion.pdf`,
    pageOffset: 185,
    desc: {
      tr: 'Dairesel harekette Newton 2. Yasası ($\\sum F_r = mv^2/r$), konik sarkaç, eğimli/düz virajlar, tepe-çukur ve düşey çemberde normal/gerilme kuvveti, eylemli (eylemsiz olmayan) çerçeveler ve limit hız.',
      en: 'Newton\'s 2nd Law in circular motion ($\\sum F_r = mv^2/r$), conical pendulum, flat & banked curves, hills/valleys & vertical loops, noninertial frames, and drag/terminal speed.',
    },
    midtermScope: 'full',
    hapBilgiler: [
      {
        badge: { tr: 'Merkezcil Kuvvet Yanılgısı', en: 'Centripetal Force Myth' },
        q: {
          tr: 'Serbest cisim diyagramına (FBD) "merkezcil kuvvet" diye ayrı bir kuvvet oku çizilir mi?',
          en: 'Should you draw a separate "centripetal force" arrow on a Free-Body Diagram?',
        },
        a: {
          tr: '**ASLA!** Merkezcil kuvvet yeni bir fiziksel kuvvet değildir; yerçekimi, normal kuvvet, ip gerilmesi veya sürtünmenin **merkeze yönelen bileşenlerinin toplamıdır** ($\\sum F_r = m \\frac{v^2}{r}$).',
          en: '**NEVER!** Centripetal force is NOT a separate force—it is the net radial sum of real forces ($n$, $T$, $f_s$, $mg$) equaling $m v^2 / r$.',
        },
        pdfPage: 187,
      },
      {
        badge: { tr: 'Tepe vs Çukur Kuralı', en: 'Hill vs Valley Rule' },
        q: {
          tr: 'Bir araç veya dönme dolap tepe noktasından geçerken mi, çukur dibinden geçerken mi koltuğun normal kuvveti $n$ daha büyüktür?',
          en: 'Is the normal force $n$ larger at the top of a hill or at the bottom of a valley?',
        },
        a: {
          tr: '**Tepede:** Merkez aşağıda olduğu için $mg - n = \\frac{mv^2}{r} \\implies n = mg - \\frac{mv^2}{r}$ (temas kesilme sınırında $n=0 \\implies v=\\sqrt{gr}$). **Çukurda:** Merkez yukarıda olduğu için $n - mg = \\frac{mv^2}{r} \\implies n = mg + \\frac{mv^2}{r}$ (daha ağır hissedersiniz!).',
          en: '**Hilltop:** Center is below, so $n = mg - mv^2/r$ ($n=0$ at $v=\\sqrt{gr}$). **Valley bottom:** Center is above, so $n = mg + mv^2/r$ (you feel heavier!).',
        },
        pdfPage: 194,
      },
      {
        badge: { tr: 'Konik Sarkaç', en: 'Conical Pendulum' },
        q: {
          tr: 'Uzunluğu $L$ olan ve düşeyle $\\theta$ açısı yaparak yatay daire çizen konik sarkacın hızı nedir?',
          en: 'What is the speed of a conical pendulum of length $L$ revolving at angle $\\theta$ with the vertical?',
        },
        a: {
          tr: 'Düşey denge $T\\cos\\theta = mg$ ve yatay merkezcil $T\\sin\\theta = \\frac{mv^2}{r}$ ($r = L\\sin\\theta$) oranlandığında $\\tan\\theta = \\frac{v^2}{gr} \\implies v = \\sqrt{g L \\sin\\theta \\tan\\theta}$ bulunur!',
          en: 'Dividing $T\\sin\\theta = mv^2/r$ by $T\\cos\\theta = mg$ gives $\\tan\\theta = v^2/(gr)$ with $r=L\\sin\\theta$, yielding $v = \\sqrt{g L \\sin\\theta \\tan\\theta}$.',
        },
        pdfPage: 188,
      },
      {
        badge: { tr: 'Eğimli Viraj (Banked Curve)', en: 'Banked Curve' },
        q: {
          tr: 'Sürtünmesiz (buzlu) bir virajda $v$ hızıyla güvenle dönebilmek için yol eğimi $\\theta$ nasıl bulunur?',
          en: 'What bank angle $\\theta$ allows a car at speed $v$ to round a frictionless curve of radius $r$?',
        },
        a: {
          tr: 'Normal kuvvetin yatay bileşeni $n\\sin\\theta = \\frac{mv^2}{r}$ ve düşey denge $n\\cos\\theta = mg$ oranlanınca kütle sadeleşir: $\\tan\\theta = \\frac{v^2}{gr}$. Kamyon da otomobil de aynı açıyla döner!',
          en: 'Dividing $n\\sin\\theta = mv^2/r$ by $n\\cos\\theta = mg$ cancels mass: $\\tan\\theta = \\frac{v^2}{gr}$—identical for trucks and compact cars!',
        },
        pdfPage: 191,
      },
    ],
    summaryA4: [
      {
        h: { tr: '1. Yatay & Düşey Dairesel Dinamik (s. 187–194)', en: '1. Horizontal & Vertical Circular Dynamics (p. 187–194)' },
        items: [
          { tr: 'Düz viraj (kaymama sınırı): $\\mu_s mg = \\frac{mv^2}{r} \\implies v_{\\max} = \\sqrt{\\mu_s g r}$ veya $r_{\\min} = \\frac{v^2}{\\mu_s g} = \\frac{\\mu_s g}{\\omega^2}$ ($r_{\\max}$ döner tabla).', en: 'Flat curve: $v_{\\max} = \\sqrt{\\mu_s g r}$; turntable max radius: $r_{\\max} = \\frac{\\mu_s g}{\\omega^2}$.' },
          { tr: 'Sürtünmesiz eğimli viraj: $\\tan\\theta = \\frac{v^2}{gr}$.', en: 'Frictionless banked curve: $\\tan\\theta = \\frac{v^2}{gr}$.' },
          { tr: 'Düşey çember en üst noktası (ip/ray): $T_{\\text{üst}} + mg = \\frac{mv^2}{r} \\implies v_{\\min} = \\sqrt{gr}$ ($T_{\\text{üst}}=0$).', en: 'Top of vertical circle: $T_{\\text{top}} + mg = \\frac{mv^2}{r} \\implies v_{\\min} = \\sqrt{gr}$.' },
          { tr: 'Düşey çember en alt noktası: $T_{\\text{alt}} - mg = \\frac{mv^2}{r} \\implies T_{\\text{alt}} = m\\left(g + \\frac{v^2}{r}\\right)$.', en: 'Bottom of vertical circle: $T_{\\text{bot}} = m(g + v^2/r)$.' },
        ],
      },
      {
        h: { tr: '2. İvmeli Çerçeveler & Direnç Kuvveti (s. 195–203)', en: '2. Noninertial Frames & Resistive Forces (p. 195–203)' },
        items: [
          { tr: 'İvmeli asansör/vagon içinde sarkan sarkaç: $\\tan\\theta = \\frac{a}{g}$.', en: 'Pendulum in accelerating car: $\\tan\\theta = \\frac{a}{g}$.' },
          { tr: 'Lineer direnç $\\vec{R} = -b\\vec{v}$: Limit hız $v_T = \\frac{mg}{b}$, hız $v(t) = v_T(1 - e^{-t/\\tau})$ ($\\tau = m/b$).', en: 'Linear drag $\\vec{R}=-b\\vec{v}$: $v_T = mg/b$, $v(t) = v_T(1-e^{-t/\\tau})$.' },
          { tr: 'Karesel direnç $R = \\frac{1}{2}D\\rho A v^2$: Limit hız $v_T = \\sqrt{\\frac{2mg}{D\\rho A}}$.', en: 'Quadratic drag: $v_T = \\sqrt{\\frac{2mg}{D\\rho A}}$.' },
        ],
      },
    ],
    quiz: [
      {
        q: {
          tr: '2023–24 Vize S13: Aynı $R$ yarıçaplı tepe ve çukurdan oluşan yolda sabit süratle giden araçtaki $70.0\\,\\text{kg}$ sürücüye tepenin en üstünde etkiyen normal kuvvet $0$ ise, çukurun en alt noktasından geçerken normal kuvvet kaç Newton olur? ($g = 9.80\\,\\text{m/s}^2$)',
          en: '2023–24 Midterm Q13: A $70.0\\,\\text{kg}$ driver travels at constant speed over a hill and valley of equal radius $R$. If the seat\'s normal force at the hilltop is $0$, what is the normal force at the valley bottom? ($g = 9.80\\,\\text{m/s}^2$)',
        },
        opts: [
          { tr: '$1734\\,\\text{N}$', en: '$1734\\,\\text{N}$' },
          { tr: '$1856\\,\\text{N}$', en: '$1856\\,\\text{N}$' },
          { tr: '$1970\\,\\text{N}$', en: '$1970\\,\\text{N}$' },
          { tr: '$1190\\,\\text{N}$', en: '$1190\\,\\text{N}$' },
          { tr: '$1372\\,\\text{N}$', en: '$1372\\,\\text{N}$' },
        ],
        ans: 4,
        expSteps: [
          { tr: '1) Tepenin en üst noktasında ($n_{\\text{tepe}} = 0$): $mg - n_{\\text{tepe}} = \\frac{mv^2}{R} \\implies \\frac{mv^2}{R} = mg$.', en: '1) At hilltop ($n_{\\text{top}} = 0$): $mg = \\frac{mv^2}{R}$.' },
          { tr: '2) Çukurun en alt noktasında ($n_{\\text{çukur}}$ yukarı): $n_{\\text{çukur}} - mg = \\frac{mv^2}{R}$.', en: '2) At valley bottom: $n_{\\text{bot}} - mg = \\frac{mv^2}{R}$.' },
          { tr: '3) İlk adımdan $\\frac{mv^2}{R} = mg$ yerine konursa: $n_{\\text{çukur}} = mg + mg = 2mg$.', en: '3) Substitute $\\frac{mv^2}{R} = mg$: $n_{\\text{bot}} = 2mg$.' },
          { tr: '4) Sayısal değer: $n_{\\text{çukur}} = 2 \\times 70.0 \\times 9.80 = 1372\\,\\text{N}$.', en: '4) Numerical value: $n_{\\text{bot}} = 2(70.0)(9.80) = 1372\\,\\text{N}$.' },
        ],
        keyTakeaway: {
          tr: 'Tepede ağırlıksızlık ($n=0$) şartı $\\frac{mv^2}{R} = mg$ eşitliğini verir; aynı hızla eş yarıçaplı çukurdan geçerken normal kuvvet tam $2mg$’ye çıkar!',
          en: 'Weightlessness at the peak ($n=0$) means $mv^2/R = mg$, making the valley normal force exactly $2mg$.',
        },
        pdfPage: 194,
      },
      {
        q: {
          tr: '2022–23 Vize S14: Yarıçapı $R = 3.0\\,\\text{m}$ olan düşey dönen silindirik eğlence aracında (Rotor) duvar ile yolcu arasındaki statik sürtünme katsayısı $\\mu_s = 0.40$’tır. Taban düştüğünde yolcunun düşmemesi için minimum teğetsel sürat kaç $\\text{m/s}$ olmalıdır? ($g = 9.8\\,\\text{m/s}^2$)',
          en: '2022–23 Midterm Q14: In a cylindrical Rotor ride of radius $R = 3.0\\,\\text{m}$ with $\\mu_s = 0.40$, what minimum tangential speed keeps the rider from slipping down once the floor drops? ($g = 9.8\\,\\text{m/s}^2$)',
        },
        opts: [
          { tr: '$5.4\\,\\text{m/s}$', en: '$5.4\\,\\text{m/s}$' },
          { tr: '$6.8\\,\\text{m/s}$', en: '$6.8\\,\\text{m/s}$' },
          { tr: '$8.6\\,\\text{m/s}$', en: '$8.6\\,\\text{m/s}$' },
          { tr: '$10.2\\,\\text{m/s}$', en: '$10.2\\,\\text{m/s}$' },
          { tr: '$12.1\\,\\text{m/s}$', en: '$12.1\\,\\text{m/s}$' },
        ],
        ans: 2,
        expSteps: [
          { tr: '1) Silindir duvarı yolcuyu merkeze doğru iter; yani merkezcil kuvveti sağlayan duvarın normal kuvvetidir: $n = \\frac{mv^2}{R}$.', en: '1) The wall\'s normal force supplies the centripetal force: $n = \\frac{mv^2}{R}$.' },
          { tr: '2) Yolcuyu aşağı düşmekten tutan kuvvet yukarı yönlü statik sürtünmedir: $f_s = mg$.', en: '2) Upward static friction balances gravity: $f_s = mg$.' },
          { tr: '3) Kaymama sınırı $f_s \\le \\mu_s n$: $mg = \\mu_s \\left(\\frac{mv^2}{R}\\right) \\implies v_{\\min} = \\sqrt{\\frac{gR}{\\mu_s}}$.', en: '3) Limit $mg = \\mu_s (mv^2/R) \\implies v_{\\min} = \\sqrt{\\frac{gR}{\\mu_s}}$.' },
          { tr: '4) $v_{\\min} = \\sqrt{\\frac{9.8 \\times 3.0}{0.40}} = \\sqrt{73.5} \\approx 8.57 \\approx 8.6\\,\\text{m/s}$.', en: '4) $v_{\\min} = \\sqrt{73.5} \\approx 8.6\\,\\text{m/s}$.' },
        ],
        keyTakeaway: {
          tr: 'Rotor silindir sorularında $n = mg$ DEĞİL, $n = mv^2/R$ ve $f_s = mg$’dir! Rol değiştiren normal ve sürtünmeye dikkat edin.',
          en: 'In a Rotor ride, $n = mv^2/R$ (horizontal) and $f_s = mg$ (vertical)—do not confuse with flat-ground $n=mg$!',
        },
        pdfPage: 192,
      },
    ],
    slides: [
      {
        n: 187,
        t: { tr: '6.1 Düzgün Dairesel Harekette Newton Yasaları', en: '6.1 Extending Uniform Circular Motion' },
        hasVisual: true,
        visualCaption: { tr: 'Serway Ch. 6 s.187–191 · Konik Sarkaç ve Viraj Modelleri', en: 'Serway Ch. 6 p.187–191 · Conical Pendulum & Banked Curves' },
        explanation: {
          tr: 'Sabit süratle dairesel yörünge izleyen parçacığa etkiyen net radyal kuvvet $\\sum F_r = m \\frac{v^2}{r}$ olmalı ve yönü daima çember merkezini göstermelidir.',
          en: 'Any particle in uniform circular motion requires a net inward radial force $\\sum F_r = m v^2 / r$.',
        },
        summaryPoints: [
          { tr: 'Eğimli sürtünmesiz virajda $\\tan\\theta = v^2/(gr)$ kütleden bağımsızdır.', en: 'Ideal bank angle $\\tan\\theta = v^2/(gr)$ is independent of mass.' },
          { tr: 'Düz virajda merkezcil kuvvet statik sürtünmedir ($f_s \\le \\mu_s mg$).', en: 'On flat curves, static friction provides centripetal acceleration.' },
        ],
        keyFormula: '$\\sum F_r = m a_c = \\frac{m v^2}{r}, \\quad \\tan\\theta_{\\text{eğim}} = \\frac{v^2}{gr}$',
      },
      {
        n: 198,
        t: { tr: '6.4 Dirençli Ortamda Hareket ve Limit Hız', en: '6.4 Motion in the Presence of Resistive Forces' },
        hasVisual: true,
        visualCaption: { tr: 'Serway Ch. 6 s.198 · Hız-Zaman Eğrisi ve Limit Hız', en: 'Serway Ch. 6 p.198 · Terminal Speed Model' },
        explanation: {
          tr: 'Akışkan içinde düşen bir cisim hızlandıkça zıt yönlü direnç kuvveti $R$ büyür; $R = mg$ olduğu anda ivme sıfırlanır ve cisim sabit limit hıza ($v_T$) ulaşır.',
          en: 'As a falling object speeds up in a fluid, upward drag $R$ grows until $R = mg$, making net acceleration zero at terminal speed $v_T$.',
        },
        summaryPoints: [
          { tr: 'Lineer direnç ($R = bv$): $m\\frac{dv}{dt} = mg - bv \\implies v_T = \\frac{mg}{b}$.', en: 'Linear drag ($R=bv$): $v_T = mg/b$.' },
          { tr: 'Karesel direnç ($R = \\frac{1}{2}D\\rho A v^2$): $v_T = \\sqrt{\\frac{2mg}{D\\rho A}}$.', en: 'Quadratic drag: $v_T = \\sqrt{2mg/(D\\rho A)}$.' },
        ],
        keyFormula: '$v(t) = \\frac{mg}{b}\\left(1 - e^{-bt/m}\\right), \\quad \\tau = \\frac{m}{b}$',
      },
    ],
  },

  /* ============================================================
     MODÜL 7: BÖLÜM 7 — SİSTEMİN ENERJİSİ (VİZE SON KONU)
     ============================================================ */
  {
    id: 'f7',
    tag: { tr: 'Bölüm 7', en: 'Chapter 7' },
    title: {
      tr: 'Sistemin Enerjisi: İş, Skaler Çarpım, Yay, Potansiyel Enerji & Korunumlu Kuvvetler',
      en: 'Energy of a System: Work, Dot Product, Springs, Potential Energy & Conservative Forces',
    },
    chapterLabel: { tr: 'Serway Ch. 7', en: 'Serway Ch. 7' },
    pageRange: 's. 213–246',
    pdfFile: '07_Energy_of_a_System.pdf',
    pdfUrl: `${R2_BASE_URL}/07_Energy_of_a_System.pdf`,
    pageOffset: 212,
    desc: {
      tr: 'Sabit ve değişken kuvvetin yaptığı iş, skaler çarpım ($\\vec{F}\\cdot\\Delta\\vec{r}$), Hooke Yasası ve yay işi, İş–Kinetik Enerji Teoremi, kütleçekim/yay potansiyel enerjisi (7.6) ve korunumlu–korunumsuz kuvvetler (7.7–7.8).',
      en: 'Work by constant & varying forces, scalar dot product ($\\vec{F}\\cdot\\Delta\\vec{r}$), Hooke\'s law springs, Work–KE theorem, gravitational/elastic potential energy (7.6), and conservative/nonconservative forces (7.7–7.8).',
    },
    midtermScope: 'partial',
    midtermScopeNote: {
      tr: 'Vize Kapsamı Sınırı: Potansiyel Enerji (7.6), Korunumlu & Korunumsuz Kuvvetler (7.7–7.8) vizede sorulacak SON konulardır. Serway 7.9 Enerji Şemaları ve Denge bölümü vize kapsamına dahil değildir.',
      en: 'Midterm Cutoff: Potential Energy (7.6) and Conservative/Nonconservative Forces (7.7–7.8) are the FINAL midterm topics. Section 7.9 (Energy Diagrams and Equilibrium) is NOT included on the midterm.',
    },
    hapBilgiler: [
      {
        badge: { tr: '7.9 Sınav Kapsamı Notu', en: '7.9 Scope Rule' },
        q: {
          tr: 'Bölüm 7’de potansiyel enerji ve korunumlu kuvvetler vizede çıkacak mı? Bölüm 7.9 (Enerji Şemaları) vizeye dahil mi?',
          en: 'Are potential energy and conservative/nonconservative forces on the midterm? What about Section 7.9 (Energy Diagrams)?',
        },
        a: {
          tr: '**7.6 Potansiyel Enerji** ve **7.7–7.8 Korunumlu/Korunumsuz Kuvvetler** ($F_x = -dU/dx$) vizede **DAİLDİR ve son konulardır**. **7.9 Enerji Şemaları (Energy Diagrams)** ise vize kapsamı dışındadır!',
          en: '**7.6 Potential Energy** and **7.7–7.8 Conservative & Nonconservative Forces** ($F_x = -dU/dx$) **ARE included** as the final midterm topics. **Section 7.9 (Energy Diagrams)** is excluded from the midterm.',
        },
        pdfPage: 235,
      },
      {
        badge: { tr: 'Yay İşi İşareti', en: 'Spring Work Sign' },
        q: {
          tr: 'Bir yay denge konumundan ($x=0$) $x$ kadar sıkıştırıldığında **yay kuvvetinin** yaptığı iş pozitif midir negatif midir? Dış kuvvetin yaptığı iş nasıldır?',
          en: 'When a spring is compressed from equilibrium ($x=0$) to $x$, is work done BY the spring positive or negative? What about the applied agent?',
        },
        a: {
          tr: '**Yay kuvvetinin yaptığı iş:** $W_s = \\frac{1}{2}k x_i^2 - \\frac{1}{2}k x_f^2 = -\\frac{1}{2}kx^2 < 0$ (negatif, çünkü yay harekete ters iter). **Dış etkenin yaptığı iş:** $+\\frac{1}{2}kx^2 > 0$.',
          en: '**Work by spring:** $W_s = \\frac{1}{2}kx_i^2 - \\frac{1}{2}kx_f^2 = -\\frac{1}{2}kx^2 < 0$ (negative). **Work by external agent:** $+\\frac{1}{2}kx^2 > 0$.',
        },
        pdfPage: 221,
      },
      {
        badge: { tr: 'Değişken Kuvvet & İntegral', en: 'Varying Force Integral' },
        q: {
          tr: 'İvmesi konuma bağlı $a(x)$ olarak verilen $m$ kütleli bir cisim üzerinde $x_i$’den $x_f$’ye yapılan net iş nasıl hesaplanır?',
          en: 'How do you find the work done on mass $m$ from $x_i$ to $x_f$ if acceleration $a(x)$ is given as a function of position?',
        },
        a: {
          tr: 'Önce kütleyi $\\text{kg}$ birimine çevirip $F_x(x) = m\\,a(x)$ yazın! Sonra $W = \\int_{x_i}^{x_f} F_x(x)\\,dx$ integralini (veya $F$-$x$ grafiğinin altındaki işaretli alanı) hesaplayın.',
          en: 'First convert mass to $\\text{kg}$ to get $F_x(x) = m\\,a(x)$, then compute $W = \\int_{x_i}^{x_f} F_x(x)\\,dx$ (or the signed area under $F(x)$).',
        },
        pdfPage: 220,
      },
      {
        badge: { tr: 'Korunumlu Kuvvet Testi', en: 'Conservative Test' },
        q: {
          tr: 'Bir kuvvetin korunumlu (conservative) olmasının iki eşdeğer şartı nedir ve $U(x)$’ten kuvvet nasıl bulunur?',
          en: 'What are the two equivalent properties of a conservative force, and how is force derived from $U(x)$?',
        },
        a: {
          tr: '1) İki nokta arasında yaptığı iş **izlenen yoldan bağımsızdır** (kapalı yolda $W_{\\text{kapalı}} = 0$). 2) Yalnızca korunumlu kuvvetler için $F_x = -\\frac{dU}{dx}$ yazılır! (Örn: yerçekimi ve yay korunumludur; **kinetik sürtünme korunumsuzdur**).',
          en: '1) Work depends only on endpoints (zero around any closed loop). 2) $F_x = -\\frac{dU}{dx}$ exists (gravity & springs are conservative; **kinetic friction is nonconservative**).',
        },
        pdfPage: 232,
      },
    ],
    summaryA4: [
      {
        h: { tr: '1. İş, Skaler Çarpım & Yay Kuvveti (s. 214–227)', en: '1. Work, Dot Product & Springs (p. 214–227)' },
        items: [
          { tr: 'Sabit kuvvet işi: $W = F\\,\\Delta r\\cos\\theta = \\vec{F}\\cdot\\Delta\\vec{r} = F_x\\Delta x + F_y\\Delta y + F_z\\Delta z$.', en: 'Constant force work: $W = F\\,\\Delta r\\cos\\theta = \\vec{F}\\cdot\\Delta\\vec{r} = F_x\\Delta x + F_y\\Delta y + F_z\\Delta z$.' },
          { tr: 'Değişken kuvvet işi: $W = \\int_{x_i}^{x_f} F_x\\,dx$ ($F$-$x$ grafiği altındaki alan).', en: 'Varying force: $W = \\int_{x_i}^{x_f} F_x\\,dx$ (area under $F$-$x$ graph).' },
          { tr: 'Hooke Yasası: $F_s = -k x$; yayın yaptığı iş $W_s = \\frac{1}{2}kx_i^2 - \\frac{1}{2}kx_f^2$.', en: 'Hooke\'s Law: $F_s = -kx$; work by spring $W_s = \\frac{1}{2}kx_i^2 - \\frac{1}{2}kx_f^2$.' },
          { tr: 'İş–Kinetik Enerji Teoremi: $W_{\\text{net}} = \\Delta K = \\frac{1}{2}mv_f^2 - \\frac{1}{2}mv_i^2$.', en: 'Work–KE Theorem: $W_{\\text{net}} = \\Delta K = \\frac{1}{2}mv_f^2 - \\frac{1}{2}mv_i^2$.' },
        ],
      },
      {
        h: { tr: '2. Potansiyel Enerji & Korunumlu/Korunumsuz Kuvvetler (s. 228–234)', en: '2. Potential Energy & Conservative/Nonconservative Forces (p. 228–234)' },
        items: [
          { tr: 'Yerçekimi potansiyel enerjisi: $U_g = mgy$ ($W_g = -\\Delta U_g$). Elastik potansiyel: $U_s = \\frac{1}{2}kx^2$ ($W_s = -\\Delta U_s$).', en: 'Gravitational PE: $U_g = mgy$; Elastic PE: $U_s = \\frac{1}{2}kx^2$.' },
          { tr: 'Korunumlu kuvvet: İş yoldan bağımsızdır ve $F_x = -\\frac{dU}{dx}$ eksi türevle bulunur.', en: 'Conservative force: path-independent work and $F_x = -\\frac{dU}{dx}$.' },
          { tr: 'Korunumsuz kuvvet (sürtünme): $\\Delta E_{\\text{mek}} = \\Delta K + \\Delta U = -f_k d$ ($\\Delta E_{\\text{mek}} + \\Delta E_{\\text{iç}} = 0$).', en: 'Nonconservative friction: $\\Delta E_{\\text{mech}} = \\Delta K + \\Delta U = -f_k d$.' },
          { tr: 'Not: 7.9 Enerji Şemaları (s. 235–237) vize kapsamına dahil değildir.', en: 'Note: Section 7.9 Energy Diagrams (p. 235–237) is NOT included in the midterm.' },
        ],
      },
    ],
    quiz: [
      {
        q: {
          tr: '2025 Vize S10: Kütlesi $200\\,\\text{g}$ olan bir blok, yay sabiti $k = 48\\,\\text{N/cm}$ olan düşey yayın $30\\,\\text{cm}$ yukarısından serbest bırakılıyor. Yayın maksimum sıkışma miktarı yaklaşık kaç $\\text{cm}$’dir? ($g = 10\\,\\text{m/s}^2$)',
          en: '2025 Midterm Q10: A $200\\,\\text{g}$ block is dropped from rest $30\\,\\text{cm}$ above a vertical spring of constant $k = 48\\,\\text{N/cm}$. What is the maximum compression of the spring? ($g = 10\\,\\text{m/s}^2$)',
        },
        opts: [
          { tr: '$1.6\\,\\text{cm}$', en: '$1.6\\,\\text{cm}$' },
          { tr: '$2.5\\,\\text{cm}$', en: '$2.5\\,\\text{cm}$' },
          { tr: '$3.2\\,\\text{cm}$', en: '$3.2\\,\\text{cm}$' },
          { tr: '$4.8\\,\\text{cm}$', en: '$4.8\\,\\text{cm}$' },
          { tr: '$5.0\\,\\text{cm}$', en: '$5.0\\,\\text{cm}$' },
        ],
        ans: 0,
        expSteps: [
          { tr: '1) Birimleri SI’ya çevirelim: $m = 0.200\\,\\text{kg}$, $h = 0.30\\,\\text{m}$, $k = 48\\,\\text{N}/(10^{-2}\\,\\text{m}) = 4800\\,\\text{N/m}$!', en: '1) Convert to SI: $m = 0.200\\,\\text{kg}$, $h = 0.30\\,\\text{m}$, $k = 48\\,\\text{N/cm} = 4800\\,\\text{N/m}$.' },
          { tr: '2) Blok $h + x$ kadar toplam düşüp maksimum sıkışma anında durur ($K_i = K_f = 0$). Korunum: $mg(h + x) = \\frac{1}{2}k x^2$.', en: '2) Conservation from release to max compression ($v=0$): $mg(h+x) = \\frac{1}{2}kx^2$.' },
          { tr: '3) Sayıları koyalım: $0.2(10)(0.30 + x) = 2400 x^2 \\implies 2400 x^2 - 2x - 0.60 = 0$.', en: '3) Substitute: $2(0.30 + x) = 2400 x^2 \\implies 2400 x^2 - 2x - 0.60 = 0$.' },
          { tr: '4) Kök formülü: $x = \\frac{2 + \\sqrt{4 + 4(2400)(0.60)}}{4800} = \\frac{2 + 75.92}{4800} \\approx 0.0162\\,\\text{m} = 1.6\\,\\text{cm}$.', en: '4) Quadratic formula: $x = \\frac{2 + \\sqrt{5764}}{4800} \\approx 0.0162\\,\\text{m} = 1.6\\,\\text{cm}$.' },
        ],
        keyTakeaway: {
          tr: 'Düşey yayda cismin sıkışma boyunca $x$ kadar DAHA aşağı indiğini unutmayın ($mg(h+x)$) ve $48\\,\\text{N/cm} = 4800\\,\\text{N/m}$ birim dönüşümüne dikkat edin!',
          en: 'Include the extra fall $x$ during compression in $mg(h+x)$ and convert $\\text{N/cm} \\to \\text{N/m}$ carefully.',
        },
        pdfPage: 229,
      },
      {
        q: {
          tr: '2022–23 Vize S20: Tek boyutlu korunumlu bir sistemin potansiyel enerji fonksiyonu $U(x) = 3x^2 + 4x$ (Joule) olarak verilmiştir. $x = 2.0\\,\\text{m}$ konumunda cisme etkiyen kuvvet $F_x$ nedir?',
          en: '2022–23 Midterm Q20: A conservative force has potential energy $U(x) = 3x^2 + 4x$ (J). What is the force $F_x$ at $x = 2.0\\,\\text{m}$?',
        },
        opts: [
          { tr: '$+16\\,\\text{N}$', en: '$+16\\,\\text{N}$' },
          { tr: '$-16\\,\\text{N}$', en: '$-16\\,\\text{N}$' },
          { tr: '$-12\\,\\text{N}$', en: '$-12\\,\\text{N}$' },
          { tr: '$+10\\,\\text{N}$', en: '$+10\\,\\text{N}$' },
          { tr: '$-8\\,\\text{N}$', en: '$-8\\,\\text{N}$' },
        ],
        ans: 1,
        expSteps: [
          { tr: '1) Korunumlu kuvvet ile potansiyel enerji ilişkisi: $F_x = -\\frac{dU}{dx}$ (önündeki EKSİ işaretine dikkat!).', en: '1) Conservative force relation: $F_x = -\\frac{dU}{dx}$ (watch the MINUS sign!).' },
          { tr: '2) Türev alalım: $\\frac{dU}{dx} = 6x + 4 \\implies F_x(x) = -(6x + 4)$.', en: '2) Differentiate: $F_x(x) = -(6x + 4)$.' },
          { tr: '3) $x = 2.0\\,\\text{m}$ noktasında: $F_x(2) = -(6(2) + 4) = -16\\,\\text{N}$.', en: '3) Evaluate at $x=2.0\\,\\text{m}$: $F_x = -16\\,\\text{N}$.' },
        ],
        keyTakeaway: {
          tr: '$F_x = -dU/dx$ formülündeki eksi işaretini unutursanız şıklarda hazır bekleyen $+16\\,\\text{N}$ tuzağına düşersiniz!',
          en: 'Never drop the negative sign in $F_x = -dU/dx$; $+16\\,\\text{N}$ is always placed as a trap.',
        },
        pdfPage: 234,
      },
      {
        q: {
          tr: '2023–24 Vize S16: Kütlesi $m = 100\\,\\text{g}$ olan bir topa $x$ ekseni boyunca $a(x) = 300 + 2000x + 600x^2$ ($\\text{m/s}^2$) ivmesi veriliyor. Topun $x = 2.0\\,\\text{m}$’den $x = 5.0\\,\\text{m}$’ye gitmesi sırasında top üzerinde yapılan iş kaç $\\text{kJ}$’dür?',
          en: '2023–24 Midterm Q16: A $100\\,\\text{g}$ ball moves along $x$ with acceleration $a(x) = 300 + 2000x + 600x^2\\,\\text{m/s}^2$. Find the work done on the ball from $x = 2.0\\,\\text{m}$ to $x = 5.0\\,\\text{m}$ in $\\text{kJ}$.',
        },
        opts: [
          { tr: '$4.5\\,\\text{kJ}$', en: '$4.5\\,\\text{kJ}$' },
          { tr: '$5.3\\,\\text{kJ}$', en: '$5.3\\,\\text{kJ}$' },
          { tr: '$5.8\\,\\text{kJ}$', en: '$5.8\\,\\text{kJ}$' },
          { tr: '$7.2\\,\\text{kJ}$', en: '$7.2\\,\\text{kJ}$' },
          { tr: '$8.9\\,\\text{kJ}$', en: '$8.9\\,\\text{kJ}$' },
        ],
        ans: 0,
        expSteps: [
          { tr: '1) Kütleyi kilograma çevirelim: $m = 100\\,\\text{g} = 0.1\\,\\text{kg}$.', en: '1) Convert mass: $m = 0.1\\,\\text{kg}$.' },
          { tr: '2) Kuvvet fonksiyonu: $F(x) = m a(x) = 0.1(300 + 2000x + 600x^2) = 30 + 200x + 60x^2\\,\\text{N}$.', en: '2) Force: $F(x) = m a(x) = 30 + 200x + 60x^2\\,\\text{N}$.' },
          { tr: '3) İntegral: $W = \\int_2^5 (30 + 200x + 60x^2)\\,dx = \\left[30x + 100x^2 + 20x^3\\right]_2^5$.', en: '3) Integrate: $W = \\left[30x + 100x^2 + 20x^3\\right]_2^5$.' },
          { tr: '4) Üst ve alt sınır: $(150 + 2500 + 2500) - (60 + 400 + 160) = 5150 - 620 = 4530\\,\\text{J} \\approx 4.5\\,\\text{kJ}$.', en: '4) Bounds: $5150 - 620 = 4530\\,\\text{J} = 4.5\\,\\text{kJ}$.' },
        ],
        keyTakeaway: {
          tr: 'Gram $\\to$ Kilogram ($0.1\\,\\text{kg}$) ve Joule $\\to$ Kilojoule ($\\div 1000$) dönüşümlerini en başta netleştirin.',
          en: 'Convert $\\text{g} \\to \\text{kg}$ before integrating and $\\text{J} \\to \\text{kJ}$ at the end.',
        },
        pdfPage: 220,
      },
    ],
    slides: [
      {
        n: 217,
        t: { tr: '7.3 İki Vektörün Skaler Çarpımı & İş', en: '7.3 The Scalar Product & Work' },
        hasVisual: true,
        visualCaption: { tr: 'Serway Ch. 7 s.217 · Nokta Çarpım ve Bileşen Formülü', en: 'Serway Ch. 7 p.217 · Dot Product & Components' },
        explanation: {
          tr: 'Kuvvet ve yer değiştirme vektörel olarak verilmişse açı aramadan doğrudan $W = \\vec{F}\\cdot\\Delta\\vec{r} = F_x\\Delta x + F_y\\Delta y + F_z\\Delta z$ hesaplanır.',
          en: 'When force and displacement are given in component form, compute work directly via $W = F_x\\Delta x + F_y\\Delta y + F_z\\Delta z$.',
        },
        summaryPoints: [
          { tr: '$\\vec{A}\\cdot\\vec{B} = AB\\cos\\phi = A_x B_x + A_y B_y + A_z B_z$.', en: '$\\vec{A}\\cdot\\vec{B} = AB\\cos\\phi = A_x B_x + A_y B_y + A_z B_z$.' },
          { tr: 'Dik kuvvet ($\\phi = 90^\\circ$, örn. normal kuvvet) hiç iş yapmaz ($W=0$).', en: 'Perpendicular forces (e.g. normal force) do zero work.' },
        ],
        keyFormula: '$W = \\vec{F}\\cdot\\Delta\\vec{r} = F_x\\Delta x + F_y\\Delta y + F_z\\Delta z$',
      },
      {
        n: 224,
        t: { tr: '7.5 Kinetik Enerji & İş–Kinetik Enerji Teoremi', en: '7.5 Kinetic Energy & Work-KE Theorem' },
        hasVisual: true,
        visualCaption: { tr: 'Serway Ch. 7 s.224 · Net İş ve Hız Değişimi', en: 'Serway Ch. 7 p.224 · Net Work Equals ΔK' },
        explanation: {
          tr: 'Bir parçacık üzerine etkiyen tüm kuvvetlerin yaptığı net iş, parçacığın kinetik enerjisindeki değişime eşittir. Zaman veya ivme sorulmuyorsa en hızlı çözüm yoludur.',
          en: 'Total work done on a particle equals its change in kinetic energy—often bypassing acceleration and time.',
        },
        summaryPoints: [
          { tr: '$W_{\\text{net}} = \\Delta K = \\frac{1}{2}mv_f^2 - \\frac{1}{2}mv_i^2$.', en: '$W_{\\text{net}} = \\Delta K = \\frac{1}{2}mv_f^2 - \\frac{1}{2}mv_i^2$.' },
        ],
        keyFormula: '$W_{\\text{net}} = K_f - K_i = \\frac{1}{2}m v_f^2 - \\frac{1}{2}m v_i^2$',
      },
      {
        n: 232,
        t: { tr: '7.6–7.8 Potansiyel Enerji, Korunumlu & Korunumsuz Kuvvetler (Vize Son)', en: '7.6–7.8 Potential Energy & Conservative/Nonconservative Forces (Midterm Cutoff)' },
        hasVisual: true,
        visualCaption: { tr: 'Serway Ch. 7 s.232–234 · Vize Son Konusu', en: 'Serway Ch. 7 p.232–234 · Final Midterm Topics' },
        explanation: {
          tr: 'Yerçekimi ve yay kuvveti korunumludur; yaptıkları iş yalnızca ilk ve son konuma bağlıdır ve $F_x = -dU/dx$ ile potansiyel enerjiden türetilir. Kinetik sürtünme ise korunumsuzdur ve mekanik enerjiyi ısıya dönüştürür.',
          en: 'Gravity and springs are conservative forces with potential energy functions satisfying $F_x = -dU/dx$. Kinetic friction is nonconservative and dissipates mechanical energy.',
        },
        summaryPoints: [
          { tr: '7.6 Potansiyel Enerji ($U_g = mgy$, $U_s = \\frac{1}{2}kx^2$) ve 7.7–7.8 Korunumlu/Korunumsuz Kuvvetler **vizede çıkan son konulardır**.', en: '7.6 Potential Energy and 7.7–7.8 Conservative/Nonconservative Forces are the **final midterm topics**.' },
        ],
        keyFormula: '$F_x = -\\frac{dU}{dx}, \\quad \\Delta U_g = mg(y_f - y_i), \\quad \\Delta U_s = \\frac{1}{2}k(x_f^2 - x_i^2)$',
        isMidtermCutoff: true,
      },
      {
        n: 235,
        t: { tr: '7.9 Enerji Şemaları ve Denge (Vize Kapsamı Dışındadır)', en: '7.9 Energy Diagrams & Equilibrium (Excluded from Midterm)' },
        hasVisual: true,
        visualCaption: { tr: 'Serway Ch. 7 s.235 · 7.9 Vizede Sorulmayacaktır', en: 'Serway Ch. 7 p.235 · 7.9 Not on Midterm' },
        explanation: {
          tr: 'Serway 7.9 bölümü $U(x)$ eğrilerinde kararlı/kararsız denge ve dönüm noktalarını inceler. Ders hocası/kapsam gereği 7.9 Enerji Şemaları vizede sorulmayacaktır.',
          en: 'Section 7.9 examines stable/unstable equilibria on $U(x)$ curves. Per exam scope, Section 7.9 is excluded from the midterm.',
        },
        summaryPoints: [
          { tr: '7.9 Enerji Şemaları vize sınavına dahil değildir; vize çalışma önceliğinizi 7.6–7.8 (Potansiyel Enerji, Korunumlu ve Korunumsuz Kuvvetler) konularına verin.', en: 'Section 7.9 is not on the midterm; focus your midterm study on 7.6–7.8 (Potential Energy & Conservative/Nonconservative Forces).' },
        ],
        keyFormula: '$\\frac{dU}{dx} = 0 \\text{ (7.9: Vize Kapsamında Değildir)}',
        isExcludedFromMidterm: true,
      },
    ],
  },

];
