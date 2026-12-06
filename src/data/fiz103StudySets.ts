import { FIZ103StudySet } from '../types/fiz103';
import { R2_BASE_URL } from '../utils/pdfLoader';

export const FIZ103_STUDY_SETS: FIZ103StudySet[] = [
  {
    id: 'baskent-quiz-1',
    title: {
      tr: 'Başkent Üni. Quiz-I · Vektörler & 2D Kinematik (Çözümlü)',
      en: 'Başkent Univ. Quiz-I · Vectors & 2D Kinematics (Solved)',
    },
    badge: {
      tr: '4 Klasik Soru · Tam Çözüm',
      en: '4 Classical Problems · Full Key',
    },
    subtitle: {
      tr: '3D skaler/vektörel çarpım, küresel koordinatlar, zamana bağlı konum türevi ve buluşmalı eğik atış problemleri.',
      en: '3D dot/cross product, spherical coordinates, time-dependent position derivatives, and rendezvous projectile motion.',
    },
    moduleRange: 'Ch. 1–4',
    pdfFile: 'Ba_kent-Quiz-1-__z_mler_e7e6c231.pdf',
    pdfUrl: `${R2_BASE_URL}/Ba_kent-Quiz-1-__z_mler_e7e6c231.pdf`,
    pdfLabel: 'Başkent Genel Fizik I Quiz-I Çözümler',
    questions: [
      {
        id: 'bq1',
        num: 1,
        topicTag: { tr: '3D Vektörler · Çarpım & Küresel Koordinat', en: '3D Vectors · Dot, Cross & Spherical' },
        title: {
          tr: 'İki 3D Vektörün Açısı, Vektörel Çarpımı ve Küresel Gösterimi',
          en: 'Angle Between 3D Vectors, Cross Product & Spherical Coordinates',
        },
        questionPage: 1,
        pdfFile: 'Ba_kent-Quiz-1-__z_mler_e7e6c231.pdf',
        pdfLabel: 'Başkent Quiz-I',
        overviewLatex: {
          tr: 'Üç boyutlu kartezyen koordinat sisteminde $\\vec{A} = 2\\hat{i} - \\hat{j} + 2\\hat{k}$ ve $\\vec{B} = \\hat{i} + 2\\hat{j} - 2\\hat{k}$ vektörleri verilmiştir.',
          en: 'In 3D Cartesian coordinates, vectors $\\vec{A} = 2\\hat{i} - \\hat{j} + 2\\hat{k}$ and $\\vec{B} = \\hat{i} + 2\\hat{j} - 2\\hat{k}$ are given.',
        },
        parts: [
          {
            label: 'a)',
            promptLatex: {
              tr: '$\\vec{A}$ ve $\\vec{B}$ vektörleri arasındaki $\\alpha$ açısını bulunuz.',
              en: 'Find the angle $\\alpha$ between $\\vec{A}$ and $\\vec{B}$.',
            },
            finalAnswerLatex: {
              tr: '$\\alpha = \\arccos(-4/9) \\approx 116.4^\\circ$',
              en: '$\\alpha = \\arccos(-4/9) \\approx 116.4^\\circ$',
            },
            steps: [
              {
                tr: '**1. Skaler Çarpım:** $\\vec{A}\\cdot\\vec{B} = 2(1) + (-1)(2) + 2(-2) = 2 - 2 - 4 = -4$.',
                en: '**1. Dot Product:** $\\vec{A}\\cdot\\vec{B} = 2(1) + (-1)(2) + 2(-2) = -4$.',
              },
              {
                tr: '**2. Büyüklükler:** $|\\vec{A}| = \\sqrt{4+1+4} = 3$, $|\\vec{B}| = \\sqrt{1+4+4} = 3$.',
                en: '**2. Magnitudes:** $|\\vec{A}| = |\\vec{B}| = 3$.',
              },
              {
                tr: '**3. Açı:** $\\cos\\alpha = \\dfrac{-4}{3\\times 3} = -\\dfrac{4}{9} \\implies \\alpha \\approx 116.4^\\circ$.',
                en: '**3. Angle:** $\\alpha = \\arccos(-4/9) \\approx 116.4^\\circ$.',
              },
            ],
          },
          {
            label: 'b–c)',
            promptLatex: {
              tr: '$\\vec{C} = \\vec{A}\\times\\vec{B}$ vektörünü hesaplayın ve hem $\\vec{A}$’ya hem $\\vec{B}$’ye dik olduğunu gösterin.',
              en: 'Compute $\\vec{C} = \\vec{A}\\times\\vec{B}$ and prove it is perpendicular to both $\\vec{A}$ and $\\vec{B}$.',
            },
            finalAnswerLatex: {
              tr: '$\\vec{C} = -2\\hat{i} + 6\\hat{j} + 5\\hat{k}$; $\\vec{A}\\cdot\\vec{C}=0,\\; \\vec{B}\\cdot\\vec{C}=0$',
              en: '$\\vec{C} = -2\\hat{i} + 6\\hat{j} + 5\\hat{k}$; $\\vec{A}\\cdot\\vec{C}=0,\\; \\vec{B}\\cdot\\vec{C}=0$',
            },
            steps: [
              {
                tr: '**1. Determinant Açılımı:** $\\vec{C} = ((-1)(-2) - 2(2))\\hat{i} + (2(1) - 2(-2))\\hat{j} + (2(2) - (-1)(1))\\hat{k} = -2\\hat{i} + 6\\hat{j} + 5\\hat{k}$.',
                en: '**1. Cross Product:** $\\vec{C} = (2-4)\\hat{i} + (2+4)\\hat{j} + (4+1)\\hat{k} = -2\\hat{i} + 6\\hat{j} + 5\\hat{k}$.',
              },
              {
                tr: '**2. Diklik Kontrolü:** $\\vec{A}\\cdot\\vec{C} = -4 - 6 + 10 = 0$ ve $\\vec{B}\\cdot\\vec{C} = -2 + 12 - 10 = 0$.',
                en: '**2. Orthogonality:** $\\vec{A}\\cdot\\vec{C} = 0$ and $\\vec{B}\\cdot\\vec{C} = 0$.',
              },
            ],
          },
          {
            label: 'd)',
            promptLatex: {
              tr: '$\\vec{C}$ vektörünü küresel koordinatlarda $(r, \\theta, \\varphi)$ ifade ediniz.',
              en: 'Express $\\vec{C}$ in spherical coordinates $(r, \\theta, \\varphi)$.',
            },
            finalAnswerLatex: {
              tr: '$(r, \\theta, \\varphi) = (\\sqrt{65},\\; 108.4^\\circ,\\; 51.7^\\circ)$',
              en: '$(r, \\theta, \\varphi) = (\\sqrt{65},\\; 108.4^\\circ,\\; 51.7^\\circ)$',
            },
            steps: [
              {
                tr: '**1. Büyüklük & Kutup Açısı:** $r = \\sqrt{(-2)^2+6^2+5^2} = \\sqrt{65}$; $\\varphi = \\arccos(5/\\sqrt{65}) \\approx 51.7^\\circ$.',
                en: '**1. Radius & Polar Angle:** $r = \\sqrt{65}$, $\\varphi = \\arccos(5/\\sqrt{65}) \\approx 51.7^\\circ$.',
              },
              {
                tr: '**2. Azimut Açısı ($xy$ izdüşümü II. bölge):** $x=-2<0, y=6>0 \\implies \\theta = 180^\\circ - \\arctan(6/2) = 108.4^\\circ$.',
                en: '**2. Azimuth (Quadrant II):** $\\theta = 180^\\circ - \\arctan(3) \\approx 108.4^\\circ$.',
              },
            ],
          },
        ],
        keyTakeaway: {
          tr: '3D küresel koordinatlarda $x<0$ iken azimut açısı $\\theta$ için mutlaka bölge düzeltmesi ($180^\\circ - \\arctan|y/x|$) yapılır.',
          en: 'Always apply Quadrant II correction ($180^\\circ - \\arctan|y/x|$) when $x<0, y>0$.',
        },
      },
      {
        id: 'bq2',
        num: 2,
        topicTag: { tr: '3D Zamana Bağlı Konum Türevleri', en: '3D Position Derivatives r(t)' },
        title: {
          tr: 'Katsayıların Fiziksel Anlamı ve Anlık Hız / İvme Vektörleri',
          en: 'Physical Meaning of Coefficients & Instantaneous Velocity/Acceleration',
        },
        questionPage: 2,
        pdfFile: 'Ba_kent-Quiz-1-__z_mler_e7e6c231.pdf',
        pdfLabel: 'Başkent Quiz-I',
        overviewLatex: {
          tr: 'Bir parçacığın konum vektörü $\\vec{r}(t) = (9.60t\\hat{i} + 6.45\\hat{j} - 1.50t^2\\hat{k})\\text{ m}$ ($t$ saniye) olarak verilmiştir.',
          en: 'A particle moves with $\\vec{r}(t) = (9.60t\\hat{i} + 6.45\\hat{j} - 1.50t^2\\hat{k})\\text{ m}$ ($t$ in seconds).',
        },
        parts: [
          {
            label: 'a)',
            promptLatex: {
              tr: '$9.60$, $6.45$ ve $1.50$ katsayılarının fiziksel anlamlarını ve SI birimlerini yazınız.',
              en: 'State the physical meaning and SI units of $9.60$, $6.45$, and $1.50$.',
            },
            finalAnswerLatex: {
              tr: '$v_x=9.60\\text{ m/s}$, $y_0=6.45\\text{ m}$, $|a_z|/2=1.50\\text{ m/s}^2 \\; (a_z=-3.00\\text{ m/s}^2)$',
              en: '$v_x=9.60\\text{ m/s}$, $y_0=6.45\\text{ m}$, $|a_z|/2=1.50\\text{ m/s}^2 \\; (a_z=-3.00\\text{ m/s}^2)$',
            },
            steps: [
              {
                tr: '**1. Katsayı Eşleştirme:** $x(t)=v_x t$ için $9.60\\text{ m/s}$ sabit $x$-hızıdır; $y(t)=6.45\\text{ m}$ sabit $y$-konumudur; $z(t)=\\frac{1}{2}a_z t^2$ için $-1.50 = a_z/2 \\implies a_z = -3.00\\text{ m/s}^2$.',
                en: '**1. Matching Terms:** $9.60\\text{ m/s}$ is constant $v_x$; $6.45\\text{ m}$ is fixed $y$; $-1.50\\text{ m/s}^2 = a_z/2$.',
              },
            ],
          },
          {
            label: 'b–d)',
            promptLatex: {
              tr: '$\\vec{v}(t)$, $\\vec{a}(t)$ ifadelerini ve $t = 3.00\\text{ s}$ anındaki değerlerini bulunuz.',
              en: 'Find $\\vec{v}(t)$, $\\vec{a}(t)$, and evaluate at $t = 3.00\\text{ s}$.',
            },
            finalAnswerLatex: {
              tr: '$\\vec{v}(3)=(9.60\\hat{i}-9.00\\hat{k})\\text{ m/s},\\; \\vec{a}(3)=-3.00\\hat{k}\\text{ m/s}^2$',
              en: '$\\vec{v}(3)=(9.60\\hat{i}-9.00\\hat{k})\\text{ m/s},\\; \\vec{a}(3)=-3.00\\hat{k}\\text{ m/s}^2$',
            },
            steps: [
              {
                tr: '**1. Türevler:** $\\vec{v}(t) = d\\vec{r}/dt = (9.60\\hat{i} - 3.00t\\hat{k})\\text{ m/s}$ ve $\\vec{a}(t) = d\\vec{v}/dt = -3.00\\hat{k}\\text{ m/s}^2$.',
                en: '**1. Derivatives:** $\\vec{v}(t) = 9.60\\hat{i} - 3.00t\\hat{k}$, $\\vec{a}(t) = -3.00\\hat{k}$.',
              },
              {
                tr: '**2. $t=3.00\\text{ s}$:** $\\vec{v}(3) = (9.60\\hat{i} - 9.00\\hat{k})\\text{ m/s}$.',
                en: '**2. Substitution:** $\\vec{v}(3) = (9.60\\hat{i} - 9.00\\hat{k})\\text{ m/s}$.',
              },
            ],
          },
        ],
        keyTakeaway: {
          tr: '$\\hat{j}$ bileşeni sabit olduğu için $\\vec{v}$ ve $\\vec{a}$ vektörlerinde $\\hat{j}$ sıfır olur.',
          en: 'Because $y$ is constant, $\\hat{j}$ vanishes in both $\\vec{v}$ and $\\vec{a}$.',
        },
      },
      {
        id: 'bq3',
        num: 3,
        topicTag: { tr: 'Gecikmeli Düşey + 45° Eğik Atış Buluşması', en: 'Delayed Vertical & 45° Projectile Rendezvous' },
        title: {
          tr: 'T Süre Farkıyla Atılan A ve B Cisimlerinin Tepe Noktasında Karşılaşması',
          en: 'Collision at Peak Height with Launch Delay T',
        },
        questionPage: 3,
        pdfFile: 'Ba_kent-Quiz-1-__z_mler_e7e6c231.pdf',
        pdfLabel: 'Başkent Quiz-I',
        overviewLatex: {
          tr: 'A cismi yerden yukarı $u$ ilk süratiyle atılır. Yatayda $d$ kadar soldaki $B$ cismi, $A$’dan $T$ süre sonra ($t=0$ anında) $45^\\circ$ açıyla $v_0$ ilk süratiyle atılıyor ve $B$ tam tepe noktasındayken çarpışıyorlar.',
          en: 'Ball $A$ is thrown vertically at speed $u$. A distance $d$ to the left, ball $B$ is launched $T$ seconds later ($t=0$) at $45^\\circ$ with $v_0$, colliding at $B$’s peak.',
        },
        parts: [
          {
            label: 'a–b)',
            promptLatex: {
              tr: '$\\vec{r}_A(t)$, $\\vec{r}_B(t)$ konum vektörlerini yazın ve $v_0$’ı $d, g$ cinsinden bulun.',
              en: 'Write $\\vec{r}_A(t)$, $\\vec{r}_B(t)$ and solve for $v_0$ in terms of $d, g$.',
            },
            finalAnswerLatex: {
              tr: '$v_0 = \\sqrt{2gd}$, tepe anı $t^* = \\sqrt{d/g}$, yükseklik $h = d/2$',
              en: '$v_0 = \\sqrt{2gd}$, peak time $t^* = \\sqrt{d/g}$, height $h = d/2$',
            },
            steps: [
              {
                tr: '**1. Konum Denklemleri:** $\\vec{r}_B(t) = \\frac{v_0 t}{\\sqrt{2}}\\hat{i} + \\left(\\frac{v_0 t}{\\sqrt{2}} - \\frac{1}{2}gt^2\\right)\\hat{j}$; $\\vec{r}_A(t) = d\\hat{i} + \\left(u(t+T) - \\frac{1}{2}g(t+T)^2\\right)\\hat{j}$.',
                en: '**1. Position Vectors:** Write $\\vec{r}_B(t)$ from $t=0$ and $\\vec{r}_A(t)$ elapsed by $t+T$.',
              },
              {
                tr: '**2. B’nin Tepe Noktası:** $v_{By}=0 \\implies t^* = \\dfrac{v_0}{\\sqrt{2}g}$. Yatay yol $d = \\dfrac{v_0}{\\sqrt{2}}t^* = \\dfrac{v_0^2}{2g} \\implies v_0 = \\sqrt{2gd}$.',
                en: '**2. Peak Condition:** $t^* = v_0/(\\sqrt{2}g)$ and $d = v_0^2/(2g) \\implies v_0 = \\sqrt{2gd}$.',
              },
            ],
          },
          {
            label: 'c)',
            promptLatex: {
              tr: 'Atılma anları arasındaki $T$ süresini $d, u, g$ cinsinden bulunuz.',
              en: 'Find the delay $T$ in terms of $d, u, g$.',
            },
            finalAnswerLatex: {
              tr: '$T = \\dfrac{u + \\sqrt{u^2 - gd}}{g} - \\sqrt{\\dfrac{d}{g}}$',
              en: '$T = \\dfrac{u + \\sqrt{u^2 - gd}}{g} - \\sqrt{\\dfrac{d}{g}}$',
            },
            steps: [
              {
                tr: '**1. A’nın Yüksekliği ($\\tau = t^*+T$):** $u\\tau - \\frac{1}{2}g\\tau^2 = d/2 \\implies \\tau = \\dfrac{u \\pm \\sqrt{u^2 - gd}}{g}$.',
                en: '**1. Equal Height ($\\tau = t^*+T$):** $u\\tau - \\frac{1}{2}g\\tau^2 = d/2$.',
              },
              {
                tr: '**2. Fiziksel Kök:** $T > 0$ olması için iniş kökü ($+$) seçilir: $T = \\tau - t^* = \\dfrac{u + \\sqrt{u^2-gd}}{g} - \\sqrt{\\dfrac{d}{g}}$.',
                en: '**2. Physical Root:** Take $+$ root so $T > 0$: $T = \\tau - \\sqrt{d/g}$.',
              },
            ],
          },
        ],
        keyTakeaway: {
          tr: 'İkinci cisim atıldığında birinci cisim zaten $T$ saniyedir havadadır; saat olarak $(t+T)$ kullanılır.',
          en: 'Use shifted time $(t+T)$ for the earlier-launched object.',
        },
      },
      {
        id: 'bq4',
        num: 4,
        topicTag: { tr: 'Duvarda Maksimum Yükseklik Optimizasyonu', en: 'Max Impact Height on Vertical Wall' },
        title: {
          tr: 'x = L Duvarına Çarpan Eğik Atışın En Yüksek Noktasını Bulma',
          en: 'Maximizing Projectile Height at a Fixed Wall Distance L',
        },
        questionPage: 4,
        pdfFile: 'Ba_kent-Quiz-1-__z_mler_e7e6c231.pdf',
        pdfLabel: 'Başkent Quiz-I',
        overviewLatex: {
          tr: 'Orijinden $v_0$ ilk sürati ve $\\theta$ açısıyla atılan cisim $x = L$ konumundaki düşey duvara $h$ yüksekliğinde çarpmaktadır.',
          en: 'A projectile launched at $(v_0, \\theta)$ from the origin hits a vertical wall at $x = L$ at height $h$.',
        },
        parts: [
          {
            label: 'a–b)',
            promptLatex: {
              tr: '$h(\\theta)$ ifadesini çıkarın ve $v_0 = 5\\text{ m/s}, L = 2\\text{ m}, g = 10\\text{ m/s}^2$ için $h_{\\max}$ ve $\\theta$ değerlerini bulun.',
              en: 'Derive $h(\\theta)$ and maximize it for $v_0 = 5\\text{ m/s}, L = 2\\text{ m}, g = 10\\text{ m/s}^2$.',
            },
            finalAnswerLatex: {
              tr: '$\\tan\\theta = 1.25 \\; (\\theta \\approx 51.3^\\circ),\\quad h_{\\max} = 0.45\\text{ m}$',
              en: '$\\tan\\theta = 1.25 \\; (\\theta \\approx 51.3^\\circ),\\quad h_{\\max} = 0.45\\text{ m}$',
            },
            steps: [
              {
                tr: '**1. Yörünge Denklemi:** $t_{\\text{duvar}} = \\dfrac{L}{v_0\\cos\\theta} \\implies h(\\theta) = L\\tan\\theta - \\dfrac{gL^2}{2v_0^2\\cos^2\\theta}$.',
                en: '**1. Trajectory:** $h(\\theta) = L\\tan\\theta - \\dfrac{gL^2}{2v_0^2}(1+\\tan^2\\theta)$.',
              },
              {
                tr: '**2. Tam Kareyle Maksimizasyon ($q=\\tan\\theta$):** $h(q) = 2q - 0.8(1+q^2) = -0.8(q - 1.25)^2 + 0.45 \\implies q = 1.25,\\; h_{\\max} = 0.45\\text{ m}$.',
                en: '**2. Completing the Square:** $h(q) = -0.8(q - 1.25)^2 + 0.45 \\implies \\theta \\approx 51.3^\\circ,\\; h_{\\max} = 0.45\\text{ m}$.',
              },
            ],
          },
        ],
        keyTakeaway: {
          tr: '$1/\\cos^2\\theta = 1 + \\tan^2\\theta$ özdeşliği trigonometrik optimizasyonu basit bir parabole dönüştürür.',
          en: 'Substituting $1/\\cos^2\\theta = 1 + \\tan^2\\theta$ turns the optimization into a quadratic.',
        },
      },
    ],
  },
  {
    id: 'serway-ch1-4-classics',
    title: {
      tr: 'Serway Ch. 1–4 Klasik Sınav Problemleri (Gazi Arşivi)',
      en: 'Serway Ch. 1–4 Classical Exam Problems (Gazi Archive)',
    },
    badge: {
      tr: '4 Klasik Problem · Kinematik & Vektör',
      en: '4 Classical Problems · Kinematics & Vectors',
    },
    subtitle: {
      tr: 'Gazi PHYS103 Ocak 2024 ve Klasik Arşiv (2003–2005) sınavlarından kovalama, 2D çarpışma, teğetsel/merkezcil ivme ve kaleci-şut soruları.',
      en: 'Chase motion, 2D intercept, tangential/radial acceleration, and soccer-kick interception from Gazi PHYS103 classical exam sheets.',
    },
    moduleRange: 'Ch. 1–4',
    pdfFile: 'rvqfdf1benqlbk4jr13brzpdfa5bfcab6a7b431bb91db2d4a8b5055doemesaj_c314c8e2.pdf',
    pdfUrl: `${R2_BASE_URL}/rvqfdf1benqlbk4jr13brzpdfa5bfcab6a7b431bb91db2d4a8b5055doemesaj_c314c8e2.pdf`,
    pdfLabel: 'Gazi PHYS103 Klasik Sınav Çözümleri',
    questions: [
      {
        id: 'sc14-1',
        num: 1,
        topicTag: { tr: '2D Çarpışma Açısı (Gazi 15/01/2024 Q1)', en: '2D Intercept Angle (Gazi Jan 2024 Q1)' },
        title: {
          tr: 'Sabit Hızlı Parçacık A ile Sabit İvmeli Parçacık B’nin Çarpışması',
          en: 'Collision Between Constant-Velocity A and Accelerating B',
        },
        questionPage: 1,
        pdfFile: 'rvqfdf1benqlbk4jr13brzpdfa5bfcab6a7b431bb91db2d4a8b5055doemesaj_c314c8e2.pdf',
        pdfLabel: 'Gazi PHYS103 15/01/2024',
        overviewLatex: {
          tr: '$A$ parçacığı $y = 30\\text{ m}$ doğrusu boyunca sabit $v = 3.0\\text{ m/s}$ hızla giderken $y$ eksenini geçtiği anda $B$ orijinden durgun halden $a = 0.40\\text{ m/s}^2$ ivmeyle $+y$ ile $\\theta$ açısı yapacak şekilde yola çıkıyor. Çarpışma için $\\theta$ ne olmalıdır?',
          en: 'Particle $A$ moves along $y = 30\\text{ m}$ at $3.0\\text{ m/s}$. As $A$ crosses the $y$-axis, $B$ starts from rest at the origin with $a = 0.40\\text{ m/s}^2$ at angle $\\theta$ to $+y$. Find $\\theta$ for collision.',
        },
        parts: [
          {
            label: 'Çözüm',
            promptLatex: {
              tr: '$x_A(t)=x_B(t)$ ve $y_B(t)=30\\text{ m}$ koşullarından $\\theta$ açısını bulunuz.',
              en: 'Solve $x_A(t)=x_B(t)$ and $y_B(t)=30\\text{ m}$ for $\\theta$.',
            },
            finalAnswerLatex: {
              tr: '$\\cos\\theta = \\dfrac{1}{2} \\implies \\theta = 60^\\circ$',
              en: '$\\cos\\theta = \\dfrac{1}{2} \\implies \\theta = 60^\\circ$',
            },
            steps: [
              {
                tr: '**1. Yatay Eşitlik:** $3.0t = \\frac{1}{2}(0.40\\sin\\theta)t^2 \\implies t = \\dfrac{15}{\\sin\\theta}$.',
                en: '**1. Horizontal Match:** $3t = 0.2\\sin\\theta\\,t^2 \\implies t = 15/\\sin\\theta$.',
              },
              {
                tr: '**2. Düşey Konum & İkinci Derece:** $30 = 0.2\\cos\\theta\\left(\\dfrac{15}{\\sin\\theta}\\right)^2 \\implies 1 - \\cos^2\\theta = 1.5\\cos\\theta \\implies \\cos^2\\theta + 1.5\\cos\\theta - 1 = 0$.',
                en: '**2. Quadratic:** $\\cos^2\\theta + 1.5\\cos\\theta - 1 = 0$.',
              },
              {
                tr: '**3. Pozitif Kök:** $\\cos\\theta = \\dfrac{-1.5 + 2.5}{2} = 0.5 \\implies \\theta = 60^\\circ$.',
                en: '**3. Root:** $\\cos\\theta = 0.5 \\implies \\theta = 60^\\circ$.',
              },
            ],
          },
        ],
        keyTakeaway: {
          tr: 'Açı $+y$ eksenine göre verildiği için $a_x = a\\sin\\theta$, $a_y = a\\cos\\theta$ yazıldığına dikkat edin!',
          en: 'Because $\\theta$ is measured from $+y$, $a_x = a\\sin\\theta$ and $a_y = a\\cos\\theta$.',
        },
      },
      {
        id: 'sc14-2',
        num: 2,
        topicTag: { tr: 'Gecikmeli Takip (Gazi 8 Kasım 2003 Q1)', en: 'Delayed Police Chase (Gazi 2003 Q1)' },
        title: {
          tr: '45 m/s Sabit Hızlı Aracı 1 s Gecikmeyle Kovalayan Polis',
          en: 'Police Car Chasing a 45 m/s Speeder After 1 s Delay',
        },
        questionPage: 32,
        pdfFile: 'FIZ103_PAST_EXAMS__1__534ca3c6.pdf',
        pdfLabel: 'Gazi FIZ103 Arşivi (s.32)',
        overviewLatex: {
          tr: '$45\\text{ m/s}$ sabit hızla giden araba trafik polisini geçiyor. Bundan $1\\text{ s}$ sonra polis durgun halden $3\\text{ m/s}^2$ sabit ivmeyle takibe başlıyor.',
          en: 'A car at $45\\text{ m/s}$ passes a stationary police car, which starts chasing $1\\text{ s}$ later from rest at $3\\text{ m/s}^2$.',
        },
        parts: [
          {
            label: 'b)',
            promptLatex: {
              tr: 'Polis aracı ne kadar sürede ve hangi mesafede yakalar?',
              en: 'Find the catch-up time and distance.',
            },
            finalAnswerLatex: {
              tr: '$t_{\\text{polis}} \\approx 31.0\\text{ s}$ (toplam $32.0\\text{ s}$), $x \\approx 1440\\text{ m}$',
              en: '$t_{\\text{police}} \\approx 31.0\\text{ s}$ (total $32.0\\text{ s}$), $x \\approx 1440\\text{ m}$',
            },
            steps: [
              {
                tr: '**1. Denklemler (Polis hareketiyle $t=0$):** $x_{\\text{araba}} = 45(t + 1)$, $x_{\\text{polis}} = \\frac{1}{2}(3)t^2 = 1.5t^2$.',
                en: '**1. Positions:** $x_{\\text{car}} = 45(t+1)$, $x_{\\text{police}} = 1.5t^2$.',
              },
              {
                tr: '**2. Çözüm:** $1.5t^2 - 45t - 45 = 0 \\implies t^2 - 30t - 30 = 0 \\implies t = 15 + \\sqrt{255} \\approx 30.97\\text{ s}$, $x = 45(31.97) \\approx 1439\\text{ m}$.',
                en: '**2. Solve:** $t^2 - 30t - 30 = 0 \\implies t \\approx 31.0\\text{ s}$, $x \\approx 1440\\text{ m}$.',
              },
            ],
          },
        ],
        keyTakeaway: {
          tr: 'Kovalamada polisin $1\\text{ s}$ gecikmesini arabanın $45\\text{ m}$’lik avansı olarak yazın.',
          en: 'Account for the $1\\text{ s}$ delay as a $45\\text{ m}$ head start for the car.',
        },
      },
      {
        id: 'sc14-3',
        num: 3,
        topicTag: { tr: 'Toplam İvmeden Hız & Teğetsel İvme (s.32 & s.35)', en: 'Tangential & Centripetal from Total a' },
        title: {
          tr: '2 m Yarıçapta Yarıçapla 30° Yapan 15 m/s² Toplam İvme',
          en: 'Particle on r = 2 m Circle with 15 m/s² Total Acceleration at 30°',
        },
        questionPage: 32,
        pdfFile: 'FIZ103_PAST_EXAMS__1__534ca3c6.pdf',
        pdfLabel: 'Gazi FIZ103 Arşivi (s.32 & 35)',
        overviewLatex: {
          tr: '$r = 2\\text{ m}$ yarıçaplı dairede saat yönünde dönen parçacığın toplam ivmesi $a = 15\\text{ m/s}^2$ olup yarıçap doğrultusuyla $30^\\circ$ açı yapmaktadır.',
          en: 'A particle moves clockwise on a $2\\text{ m}$ circle with total acceleration $15\\text{ m/s}^2$ directed $30^\\circ$ from the radius.',
        },
        parts: [
          {
            label: 'b–d)',
            promptLatex: {
              tr: 'Merkezcil ivmeyi ($a_c$), çizgisel hızını ($v$) ve teğetsel ivmeyi ($a_t$) bulunuz.',
              en: 'Find centripetal acceleration $a_c$, speed $v$, and tangential acceleration $a_t$.',
            },
            finalAnswerLatex: {
              tr: '$a_c = 13.0\\text{ m/s}^2,\\quad v = 5.10\\text{ m/s},\\quad a_t = 7.50\\text{ m/s}^2$',
              en: '$a_c = 13.0\\text{ m/s}^2,\\quad v = 5.10\\text{ m/s},\\quad a_t = 7.50\\text{ m/s}^2$',
            },
            steps: [
              {
                tr: '**1. İvme Bileşenleri:** $a_c = 15\\cos 30^\\circ = 12.99\\text{ m/s}^2$; $a_t = 15\\sin 30^\\circ = 7.50\\text{ m/s}^2$.',
                en: '**1. Components:** $a_c = 15\\cos 30^\\circ = 13.0\\text{ m/s}^2$, $a_t = 15\\sin 30^\\circ = 7.50\\text{ m/s}^2$.',
              },
              {
                tr: '**2. Hız:** $v = \\sqrt{a_c r} = \\sqrt{13.0 \\times 2} = 5.10\\text{ m/s}$.',
                en: '**2. Speed:** $v = \\sqrt{26} = 5.10\\text{ m/s}$.',
              },
            ],
          },
        ],
        keyTakeaway: {
          tr: 'Yarıçapla verilen açının kosinüsü $a_c$’yi, sinüsü ise $a_t$’yi verir.',
          en: 'Projection along the radius gives $a_c = a\\cos 30^\\circ$; tangent gives $a_t = a\\sin 30^\\circ$.',
        },
      },
      {
        id: 'sc14-4',
        num: 4,
        topicTag: { tr: 'Kaleci & Futbol Topu (Gazi 9 Kasım 2005 Q4)', en: 'Soccer Shot & Goalkeeper (2005 Q4)' },
        title: {
          tr: '20 m/s Şut Çekilen Topu Kalecinin Yakalaması İçin Sabit Koşu Hızı',
          en: 'Constant Speed for Goalkeeper to Catch a 30° Soccer Shot',
        },
        questionPage: 35,
        pdfFile: 'FIZ103_PAST_EXAMS__1__534ca3c6.pdf',
        pdfLabel: 'Gazi FIZ103 Arşivi (s.35)',
        overviewLatex: {
          tr: 'Futbolcu yatayla $30^\\circ$ açı ve $20\\text{ m/s}$ ilk hızla şut çekiyor. Kaleci başlangıçta $20\\text{ m}$ uzaktadır. Topu aynı seviyede yakalamak için kaleci hangi sabit hızla koşmalıdır? ($g=10\\text{ m/s}^2$)',
          en: 'A player kicks a ball at $20\\text{ m/s}$ and $30^\\circ$ toward a goalkeeper initially $20\\text{ m}$ away. At what constant speed must the keeper run to catch it at launch level?',
        },
        parts: [
          {
            label: 'Çözüm',
            promptLatex: {
              tr: 'Uçuş süresini ve menzili bularak kalecinin hızını hesaplayın.',
              en: 'Find flight time, range, and the goalkeeper’s required speed.',
            },
            finalAnswerLatex: {
              tr: '$t_{\\text{uçuş}} = 2.0\\text{ s}$, $R = 34.6\\text{ m} \\implies v_{\\text{kaleci}} = 7.32\\text{ m/s}$ (uzaklaşarak)',
              en: '$t_{\\text{flight}} = 2.0\\text{ s}$, $R = 34.6\\text{ m} \\implies v_{\\text{keeper}} = 7.32\\text{ m/s}$ (away)',
            },
            steps: [
              {
                tr: '**1. Uçuş Süresi & Menzil:** $t = \\dfrac{2(20)\\sin 30^\\circ}{10} = 2.0\\text{ s}$; $R = 20\\cos 30^\\circ (2.0) = 34.64\\text{ m}$.',
                en: '**1. Time & Range:** $t = 2.0\\text{ s}$; $R = 34.64\\text{ m}$.',
              },
              {
                tr: '**2. Kalecinin Koşusu:** Kaleci $34.64 - 20 = 14.64\\text{ m}$ geriye koşmalı: $v_k = 14.64 / 2.0 = 7.32\\text{ m/s}$.',
                en: '**2. Keeper Speed:** Must run $34.64 - 20 = 14.64\\text{ m}$ in $2.0\\text{ s}$: $7.32\\text{ m/s}$.',
              },
            ],
          },
        ],
        keyTakeaway: {
          tr: 'Menzil $20\\text{ m}$’den büyük çıktığı için kaleci oyuncudan uzağa doğru koşmalıdır.',
          en: 'Since range exceeds $20\\text{ m}$, the keeper runs backward away from the kicker.',
        },
      },
    ],
  },
  {
    id: 'serway-ch5-7-work-energy',
    title: {
      tr: 'Serway Ch. 5–8 Kuvvet, Dairesel Hareket & İş–Enerji Problemleri',
      en: 'Serway Ch. 5–8 Forces, Circular Motion & Work–Energy Classics',
    },
    badge: {
      tr: '4 Klasik Problem · Dinamik & Enerji',
      en: '4 Classical Problems · Dynamics & Energy',
    },
    subtitle: {
      tr: 'Eğimli viraj (banked curve), yay-eğik düzlem-sürtünme sistemi, ipli üst üste bloklar ve düşey döngüde gerilme farkı ($6mg$).',
      en: 'Banked highway curve, inclined spring-mass with friction, tethered stacked blocks, and $6mg$ loop tension difference.',
    },
    moduleRange: 'Ch. 5–8',
    pdfFile: 'rvqfdf1benqlbk4jr13brzpdfa5bfcab6a7b431bb91db2d4a8b5055doemesaj_c314c8e2.pdf',
    pdfUrl: `${R2_BASE_URL}/rvqfdf1benqlbk4jr13brzpdfa5bfcab6a7b431bb91db2d4a8b5055doemesaj_c314c8e2.pdf`,
    pdfLabel: 'Gazi PHYS103 Dinamik & Enerji Çözümleri',
    questions: [
      {
        id: 'sc58-1',
        num: 1,
        topicTag: { tr: 'Eğimli Viraj (Banked Curve · Gazi 15/01/2024 Q2)', en: 'Banked Curve (Gazi Jan 2024 Q2)' },
        title: {
          tr: 'Sürtünmeden Bağımsız Güvenli Eğimli Viraj Açısı',
          en: 'Frictionless Banking Angle for Safe Circular Turn',
        },
        questionPage: 2,
        pdfFile: 'rvqfdf1benqlbk4jr13brzpdfa5bfcab6a7b431bb91db2d4a8b5055doemesaj_c314c8e2.pdf',
        pdfLabel: 'Gazi PHYS103 15/01/2024',
        overviewLatex: {
          tr: '$1250\\text{ kg}$ araç $R = 125\\text{ m}$ yarıçaplı viraja giriyor. Lastik durumundan bağımsız olarak $25.0\\text{ m/s}$ hızla güvenle dönebilmesi için viraj hangi $\\alpha$ açısıyla eğimlendirilmelidir? ($g = 9.8\\text{ m/s}^2$)',
          en: 'A $1250\\text{ kg}$ car rounds a $125\\text{ m}$-radius curve at $25.0\\text{ m/s}$. At what banking angle $\\alpha$ is turning safe regardless of friction?',
        },
        parts: [
          {
            label: 'Çözüm',
            promptLatex: {
              tr: '$N\\sin\\alpha = mv^2/R$ ve $N\\cos\\alpha = mg$ denklemlerinden $\\alpha$’yı bulunuz.',
              en: 'Eliminate $N$ from radial and vertical equilibrium to find $\\alpha$.',
            },
            finalAnswerLatex: {
              tr: '$\\alpha = \\arctan\\!\\left(\\dfrac{v^2}{gR}\\right) = 27.0^\\circ$',
              en: '$\\alpha = \\arctan\\!\\left(\\dfrac{v^2}{gR}\\right) = 27.0^\\circ$',
            },
            steps: [
              {
                tr: '**1. Oranlama:** $\\tan\\alpha = \\dfrac{v^2}{gR} = \\dfrac{25.0^2}{9.8 \\times 125} = \\dfrac{625}{1225} = 0.5102$.',
                en: '**1. Tangent Ratio:** $\\tan\\alpha = 625 / 1225 = 0.5102$.',
              },
              {
                tr: '**2. Açı:** $\\alpha = \\arctan(0.5102) = 27.0^\\circ$.',
                en: '**2. Angle:** $\\alpha = 27.0^\\circ$.',
              },
            ],
          },
        ],
        keyTakeaway: {
          tr: 'Eğimli virajda araç ağırlık merkezi aynı yükseklikte kaldığından düşey eksen $N\\cos\\alpha = mg$ şeklinde alınır.',
          en: 'Resolve along horizontal ($a_r$) and vertical ($0$), not along the slope.',
        },
      },
      {
        id: 'sc58-2',
        num: 2,
        topicTag: { tr: 'Yay + Eğik Düzlem + Sarkıtılan Kütle (Gazi 15/01/2024 Q3)', en: 'Incline Spring + Hanging Block Energy' },
        title: {
          tr: 'Sürtünmeli Eğik Düzlemde Yaylı Sistemin Kayma Mesafesi & Yay İşi',
          en: 'Stopping Distance & Spring Work in Coupled Ramp System',
        },
        questionPage: 2,
        pdfFile: 'rvqfdf1benqlbk4jr13brzpdfa5bfcab6a7b431bb91db2d4a8b5055doemesaj_c314c8e2.pdf',
        pdfLabel: 'Gazi PHYS103 15/01/2024',
        overviewLatex: {
          tr: 'Eşit kütleli ($m = 20\\text{ kg}$) iki bloktan biri $\\mu_k = 0.1$ sürtünmeli eğik düzlemde ($\\sin\\theta=0.6, \\cos\\theta=0.8$) gevşek yaya ($k=250\\text{ N/m}$) bağlıdır, diğeri makarayla düşey sarkmaktadır. Durgun halden bırakılıp $d$ yolu sonunda duruyorlar.',
          en: 'Two $20\\text{ kg}$ blocks are rope-connected: one tied to an unstretched spring ($k=250\\text{ N/m}$) on a rough incline ($\\mu_k=0.1, \\sin\\theta=0.6, \\cos\\theta=0.8$), the other hanging vertically. Released from rest, they stop after distance $d$.',
        },
        parts: [
          {
            label: 'a)',
            promptLatex: {
              tr: 'Cisimlerin aldığı $d$ mesafesini bulunuz.',
              en: 'Find the distance $d$ traveled before stopping.',
            },
            finalAnswerLatex: {
              tr: '$d = 0.50\\text{ m}$',
              en: '$d = 0.50\\text{ m}$',
            },
            steps: [
              {
                tr: '**1. Sürtünme:** $N = mg\\cos\\theta \\implies f_k = \\mu_k mg\\cos\\theta$.',
                en: '**1. Friction:** $f_k = \\mu_k mg\\cos\\theta$.',
              },
              {
                tr: '**2. Sistem Enerjisi ($\\Delta K = 0$):** $\\frac{1}{2}kd^2 + mgd\\sin\\theta - mgd + \\mu_k mgd\\cos\\theta = 0$.',
                en: '**2. Energy Balance:** $\\frac{1}{2}kd^2 = mgd(1 - \\sin\\theta - \\mu_k\\cos\\theta)$.',
              },
              {
                tr: '**3. Mesafe:** $d = \\dfrac{2(20)(9.8)}{250}(1 - 0.6 - 0.08) = 1.568(0.32) = 0.50\\text{ m}$.',
                en: '**3. Distance:** $d = \\dfrac{392}{250}(0.32) = 0.50\\text{ m}$.',
              },
            ],
          },
          {
            label: 'b)',
            promptLatex: {
              tr: 'Yay kuvvetinin bu yol boyunca yaptığı işi bulunuz.',
              en: 'Find the work done by the spring force over $d$.',
            },
            finalAnswerLatex: {
              tr: '$W_{\\text{yay}} = -\\dfrac{1}{2}kd^2 = -31.25\\text{ J}$ (PDF’de $k=500$ yazılıp $-62.5\\text{ J}$ basılmış)',
              en: '$W_{\\text{spring}} = -\\dfrac{1}{2}kd^2 = -31.25\\text{ J}$ (PDF typo used $k=500\\to -62.5\\text{ J}$)',
            },
            note: {
              tr: 'Orijinal Gazi 15/01/2024 PDF çözümünde a şıkkında $k=250\\text{ N/m}$ ile $d=0.5\\text{ m}$ bulunmuş, b şıkkında $k$ sehven $500$ yazılarak $-62.5\\text{ J}$ çıkarılmıştır; gerçek değer $-31.25\\text{ J}$’dur.',
              en: 'Note: The official key solved part (a) with $k=250\\text{ N/m}$ ($d=0.5\\text{ m}$) then accidentally plugged $500$ in (b) ($-62.5\\text{ J}$); exact value for $k=250$ is $-31.25\\text{ J}$.',
            },
            steps: [
              {
                tr: '**1. Yay İşi:** $W_{\\text{yay}} = -\\Delta U_{\\text{yay}} = -\\frac{1}{2}(250)(0.5)^2 = -31.25\\text{ J}$.',
                en: '**1. Spring Work:** $W_{\\text{spring}} = -\\frac{1}{2}(250)(0.5)^2 = -31.25\\text{ J}$.',
              },
            ],
          },
        ],
        keyTakeaway: {
          tr: 'Hareket yönünde alçalan sarkıtılan blok $-mgd$ kaybederken eğik düzlemdeki blok $+mgd\\sin\\theta$ kazanır.',
          en: 'Hanging block drops $-mgd$ while incline block rises $+mgd\\sin\\theta$.',
        },
      },
      {
        id: 'sc58-3',
        num: 3,
        topicTag: { tr: 'Duvara Bağlı Üst Üste Bloklar (Gazi 8 Kasım 2003 Q4)', en: 'Tethered Stacked Blocks (Gazi 2003 Q4)' },
        title: {
          tr: 'İpli Üst Blok (5 kg) Altından Çekilen Alt Bloğun (10 kg) İvmesi',
          en: 'Tension & Acceleration When Pulling Bottom Block Under Tethered Top',
        },
        questionPage: 32,
        pdfFile: 'FIZ103_PAST_EXAMS__1__534ca3c6.pdf',
        pdfLabel: 'Gazi FIZ103 Arşivi (s.32)',
        overviewLatex: {
          tr: '$m_1 = 5\\text{ kg}$ blok duvara yatay bir iple bağlı biçimde $m_2 = 10\\text{ kg}$ bloğun üzerinde durmaktadır. $m_2$’ye $F = 45\\text{ N}$ yatay kuvvet etkiyor. Tüm hareketli yüzeylerde $\\mu_k = 0.2$’dir ($g = 9.8\\text{ m/s}^2$).',
          en: '$m_1 = 5\\text{ kg}$ is tied horizontally to a wall atop $m_2 = 10\\text{ kg}$, which is pulled by $F = 45\\text{ N}$ ($\\mu_k = 0.2$ on all sliding surfaces).',
        },
        parts: [
          {
            label: 'b–c)',
            promptLatex: {
              tr: 'İpteki gerilmeyi ($T$) ve $m_2$ bloğunun ivmesini bulunuz.',
              en: 'Find rope tension $T$ and the acceleration of $m_2$.',
            },
            finalAnswerLatex: {
              tr: '$T = 9.80\\text{ N},\\quad a_2 = 0.58\\text{ m/s}^2$',
              en: '$T = 9.80\\text{ N},\\quad a_2 = 0.58\\text{ m/s}^2$',
            },
            steps: [
              {
                tr: '**1. Üst Blok ($m_1$ sabit):** $n_1 = m_1 g = 49.0\\text{ N} \\implies f_1 = 0.2(49.0) = 9.80\\text{ N}$. İp dengesi: $T = f_1 = 9.80\\text{ N}$.',
                en: '**1. Top Block ($m_1$ static):** $T = f_1 = \\mu_k m_1 g = 9.80\\text{ N}$.',
              },
              {
                tr: '**2. Alt Blok ($m_2$):** Zemin tepkisi $n_2 = 15(9.8) = 147\\text{ N} \\implies f_2 = 0.2(147) = 29.4\\text{ N}$. $a_2 = \\dfrac{45 - 9.80 - 29.40}{10} = 0.58\\text{ m/s}^2$.',
                en: '**2. Bottom Block ($m_2$):** $f_2 = 29.4\\text{ N} \\implies a_2 = (45 - 9.80 - 29.40)/10 = 0.58\\text{ m/s}^2$.',
              },
            ],
          },
        ],
        keyTakeaway: {
          tr: 'Etki–tepki nedeniyle üst yüzey sürtünmesi $m_1$’i sağa, $m_2$’yi ise sola çeker.',
          en: 'Interface friction pulls $m_1$ forward (balanced by $T$) and opposes $m_2$.',
        },
      },
      {
        id: 'sc58-4',
        num: 4,
        topicTag: { tr: 'Düşey Döngüde Gerilme Farkı 6mg (Gazi 13 Aralık 2003 Q3)', en: 'Vertical Loop Tension Difference 6mg' },
        title: {
          tr: 'Enerjisi Korunan Düşey Çemberde Alt ve Üst Gerilme Farkının 6mg İspatı',
          en: 'Proof That Bottom–Top Tension Difference Is 6mg',
        },
        questionPage: 33,
        pdfFile: 'FIZ103_PAST_EXAMS__1__534ca3c6.pdf',
        pdfLabel: 'Gazi FIZ103 Arşivi (s.33)',
        overviewLatex: {
          tr: 'İpin ucundaki $m$ kütleli top düşey $R$ yarıçaplı dairede toplam mekanik enerjisi korunarak dönmektedir.',
          en: 'A ball of mass $m$ swings in a vertical circle of radius $R$ with conserved mechanical energy.',
        },
        parts: [
          {
            label: 'İspat',
            promptLatex: {
              tr: 'En alt noktadaki gerilmenin en üst noktadaki gerilmeden $6mg$ daha büyük olduğunu ($T_{\\text{alt}} - T_{\\text{üst}} = 6mg$) gösteriniz.',
              en: 'Prove that $T_{\\text{bottom}} - T_{\\text{top}} = 6mg$.',
            },
            finalAnswerLatex: {
              tr: '$T_{\\text{alt}} - T_{\\text{üst}} = 6mg$',
              en: '$T_{\\text{bottom}} - T_{\\text{top}} = 6mg$',
            },
            steps: [
              {
                tr: '**1. Radyal Kuvvetler:** En altta $T_{\\text{alt}} = mg + \\frac{mv_{\\text{alt}}^2}{R}$; en üstte $T_{\\text{üst}} = \\frac{mv_{\\text{üst}}^2}{R} - mg$.',
                en: '**1. Radial Forces:** $T_{\\text{bot}} = mv_{\\text{bot}}^2/R + mg$, $T_{\\text{top}} = mv_{\\text{top}}^2/R - mg$.',
              },
              {
                tr: '**2. Enerji Korunumu ($\\Delta h = 2R$):** $\\frac{1}{2}mv_{\\text{alt}}^2 = \\frac{1}{2}mv_{\\text{üst}}^2 + mg(2R) \\implies \\dfrac{m(v_{\\text{alt}}^2 - v_{\\text{üst}}^2)}{R} = 4mg$.',
                en: '**2. Energy ($\\Delta h=2R$):** $m(v_{\\text{bot}}^2 - v_{\\text{top}}^2)/R = 4mg$.',
              },
              {
                tr: '**3. Fark:** $T_{\\text{alt}} - T_{\\text{üst}} = 4mg + mg - (-mg) = 6mg$.',
                en: '**3. Subtract:** $T_{\\text{bot}} - T_{\\text{top}} = 4mg + 2mg = 6mg$.',
              },
            ],
          },
        ],
        keyTakeaway: {
          tr: 'Kinetik enerji farkından $4mg$, ağırlığın en alt ve en üstteki zıt işaret katkısından $2mg$ gelir; toplam fark her hızda $6mg$’dir.',
          en: 'Speed change contributes $4mg$ and gravity reversal adds $2mg$, totaling $6mg$ always.',
        },
      },
    ],
  },
];
