import { MAT101StudySet } from '../types/mat101';
import { R2_BASE_URL } from '../utils/pdfLoader';

export const EXERCISE_1_SET: MAT101StudySet = {
  id: 'exercise-1',
  title: 'Exercises 1 (El Yazısı Alıştırma Föyü)',
  badge: '14 Ana Soru · 8 Sayfa',
  subtitle:
    'Tanım kümesi (kök, logaritma, tam değer, ters trig), bileşke fonksiyon, mutlak değer & tam değer eşitsizlikleri, tek/çift, birebir/örten ve ters fonksiyon alıştırmalarının eksiksiz adım adım çözümleri.',
  moduleRange: 'Modül 1–3 · Fonksiyonlar & Eşitsizlikler',
  pdfFile: 'Exercise_1_58f59e55.pdf',
  pdfUrl: `${R2_BASE_URL}/Exercise_1_58f59e55.pdf`,
  pdfLabel: 'Exercises 1 (El Yazısı Föy + Çözümler)',
  questions: [
    {
      id: 'ex1-q1',
      num: 1,
      topicTag: 'Tanım Kümesi (Kök, Tam Değer, Log & Ters Trig)',
      title: '12 Farklı Fonksiyonun Tanım Kümesini Bulma',
      questionPage: 1,
      overviewLatex: 'Verilen $f(x)$ fonksiyonlarının gerçek sayılardaki en geniş tanım kümesi $D(f)$\'i bulunuz (a–l şıkları).',
      parts: [
        {
          label: 'a)',
          promptLatex: '$f(x) = \\sqrt{|x| + 2}$',
          finalAnswerLatex: '$D(f) = \\mathbb{R}$',
          steps: [
            '1. Çift dereceli kök içi negatif olamaz: $|x| + 2 \\ge 0$.',
            '2. Her $x \\in \\mathbb{R}$ için $|x| \\ge 0$ olduğundan $|x| + 2 \\ge 2 > 0$ daima sağlanır.',
            '3. Dolayısıyla kısıtlama yoktur: $D(f) = \\mathbb{R}$.',
          ],
        },
        {
          label: 'b)',
          promptLatex: '$f(x) = \\sqrt{1 - \\lfloor x \\rfloor}$',
          finalAnswerLatex: '$D(f) = (-\\infty, 2)$',
          steps: [
            '1. Kök içi şartı: $1 - \\lfloor x \\rfloor \\ge 0 \\implies \\lfloor x \\rfloor \\le 1$.',
            '2. Tam değer kuralı: $\\lfloor x \\rfloor \\le n \\iff x < n + 1$ ($n \\in \\mathbb{Z}$).',
            '3. $n = 1$ için $x < 2$ elde edilir. Yani $D(f) = (-\\infty, 2)$.',
          ],
        },
        {
          label: 'c)',
          promptLatex: '$f(x) = \\frac{\\sqrt{3 - x}}{1 + \\lfloor x \\rfloor}$',
          finalAnswerLatex: '$D(f) = (-\\infty, 3] \\setminus [-1, 0)$',
          steps: [
            '1. Paydaki kök içi: $3 - x \\ge 0 \\implies x \\le 3$.',
            '2. Payda sıfır olamaz: $1 + \\lfloor x \\rfloor \\neq 0 \\implies \\lfloor x \\rfloor \\neq -1$.',
            '3. $\\lfloor x \\rfloor = -1 \\iff -1 \\le x < 0$ olduğundan $[-1, 0)$ aralığı tanım kümesinden atılır.',
            '4. İki şartın kesişimi: $D(f) = (-\\infty, 3] \\setminus [-1, 0)$.',
          ],
        },
        {
          label: 'd)',
          promptLatex: '$f(x) = \\sqrt{-1 - |x|}$',
          finalAnswerLatex: '$D(f) = \\emptyset$',
          steps: [
            '1. Kök içi şartı: $-1 - |x| \\ge 0 \\implies |x| \\le -1$.',
            '2. Her $x \\in \\mathbb{R}$ için $|x| \\ge 0$ olduğundan $|x| \\le -1$ eşitsizliğini sağlayan gerçek sayı yoktur.',
            '3. Bu nedenle $D(f) = \\emptyset$.',
          ],
        },
        {
          label: 'e)',
          promptLatex: '$f(x) = \\frac{1}{\\sqrt{1 - |x|}}$',
          finalAnswerLatex: '$D(f) = (-1, 1)$',
          steps: [
            '1. Paydada kök olduğu için içi kesin pozitif olmalıdır: $1 - |x| > 0$.',
            '2. $|x| < 1 \\iff -1 < x < 1$.',
            '3. Sonuç: $D(f) = (-1, 1)$.',
          ],
        },
        {
          label: 'f)',
          promptLatex: '$f(x) = \\ln(1 - \\lfloor x \\rfloor)$',
          finalAnswerLatex: '$D(f) = (-\\infty, 1)$',
          steps: [
            '1. Logaritma argümanı kesin pozitif olmalıdır: $1 - \\lfloor x \\rfloor > 0 \\implies \\lfloor x \\rfloor < 1$.',
            '2. $\\lfloor x \\rfloor$ bir tam sayı olduğu için $\\lfloor x \\rfloor < 1 \\iff \\lfloor x \\rfloor \\le 0$.',
            '3. $\\lfloor x \\rfloor \\le 0 \\iff x < 1$ olduğundan $D(f) = (-\\infty, 1)$.',
          ],
        },
        {
          label: 'g)',
          promptLatex: '$f(x) = \\arcsin(\\sqrt{x})$',
          finalAnswerLatex: '$D(f) = [0, 1]$',
          steps: [
            '1. $\\arcsin$ fonksiyonu için argüman $[-1, 1]$ aralığında olmalıdır: $-1 \\le \\sqrt{x} \\le 1$.',
            '2. Ayrıca $\\sqrt{x}$ tanımı için $x \\ge 0$ ve $\\sqrt{x} \\ge 0$ sağlanır.',
            '3. $0 \\le \\sqrt{x} \\le 1 \\implies 0 \\le x \\le 1$. Böylece $D(f) = [0, 1]$.',
          ],
        },
        {
          label: 'h)',
          promptLatex: '$f(x) = \\arcsin(\\ln(2x))$',
          finalAnswerLatex: '$D(f) = \\left[\\frac{1}{2e}, \\frac{e}{2}\\right]$',
          steps: [
            '1. $\\ln(2x)$ tanımlı olması için $2x > 0 \\implies x > 0$.',
            '2. $\\arcsin$ tanım aralığı: $-1 \\le \\ln(2x) \\le 1$.',
            '3. $e^x$ artan fonksiyon olduğu için her tarafa $e^{(\\cdot)}$ uygularsak: $e^{-1} \\le 2x \\le e^1 \\implies \\frac{1}{e} \\le 2x \\le e$.',
            '4. 2\'ye bölersek $D(f) = \\left[\\frac{1}{2e}, \\frac{e}{2}\\right]$ (Föy s.2).',
          ],
        },
        {
          label: 'i)',
          promptLatex: '$f(x) = \\sqrt{\\frac{4 - x^2}{x}}$',
          finalAnswerLatex: '$D(f) = (-\\infty, -2] \\cup (0, 2]$',
          steps: [
            '1. Şartlar: $\\frac{4 - x^2}{x} \\ge 0$ ve $x \\neq 0$.',
            '2. Kökler: pay $4 - x^2 = (2 - x)(2 + x) = 0 \\implies x = -2, 2$ (dahil); payda $x = 0$ (hariç).',
            '3. İşaret tablosu ($x < -2$ için $+$, $(-2, 0)$ için $-$, $(0, 2)$ için $+$, $x > 2$ için $-$).',
            '4. Pozitif veya sıfır olduğu aralık: $D(f) = (-\\infty, -2] \\cup (0, 2]$.',
          ],
        },
        {
          label: 'j)',
          promptLatex: '$f(x) = \\frac{x}{\\lfloor x \\rfloor}$',
          finalAnswerLatex: '$D(f) = \\mathbb{R} \\setminus [0, 1)$',
          steps: [
            '1. Tek kısıtlama paydanın sıfır olmamasıdır: $\\lfloor x \\rfloor \\neq 0$.',
            '2. $\\lfloor x \\rfloor = 0 \\iff 0 \\le x < 1$.',
            '3. Dolayısıyla $D(f) = \\mathbb{R} \\setminus [0, 1)$.',
          ],
        },
        {
          label: 'k)',
          promptLatex: '$f(x) = \\log\\big(1 - \\log(x^2 - 5x + 16)\\big)$',
          finalAnswerLatex: '$D(f) = (2, 3)$',
          steps: [
            '1. İçteki logaritma: $x^2 - 5x + 16 > 0$. Diskriminant $\\Delta = 25 - 64 = -39 < 0$ ve baş katsayı $> 0$ olduğundan her $x \\in \\mathbb{R}$ için pozitiftir.',
            '2. Dıştaki logaritma: $1 - \\log(x^2 - 5x + 16) > 0 \\implies \\log_{10}(x^2 - 5x + 16) < 1$.',
            '3. Taban $10 > 1$ olduğundan $x^2 - 5x + 16 < 10^1 = 10 \\implies x^2 - 5x + 6 < 0$.',
            '4. $(x - 2)(x - 3) < 0 \\implies x \\in (2, 3)$. Yani $D(f) = (2, 3)$.',
          ],
        },
        {
          label: 'l)',
          promptLatex: '$f(x) = \\arcsin(1 - x) + \\log_2(\\log_2 x)$',
          finalAnswerLatex: '$D(f) = (1, 2]$',
          steps: [
            '1. İlk terim: $-1 \\le 1 - x \\le 1 \\implies -2 \\le -x \\le 0 \\implies 0 \\le x \\le 2$.',
            '2. İkinci terim: $x > 0$ ve $\\log_2 x > 0 \\implies x > 2^0 = 1$.',
            '3. Kesişim $[0, 2] \\cap (1, \\infty) = (1, 2]$ (Föy s.3).',
          ],
        },
      ],
      keyTakeaway:
        'Tam değer eşitsizliklerinde $\\lfloor x \\rfloor \\le n \\iff x < n+1$ ve $\\lfloor x \\rfloor < n \\iff x < n$ sınır ayrımını karıştırmayın; $\\arcsin(u)$ için $-1 \\le u \\le 1$ şartını unutmayın.',
    },
    {
      id: 'ex1-q2',
      num: 2,
      topicTag: 'Bileşke Fonksiyon & Tanım Kümesi',
      title: 'f(x) = √(x − 1) ve g(x) = x² İçin f ∘ g ve g ∘ f Analizi',
      questionPage: 3,
      overviewLatex: '$f(x) = \\sqrt{x - 1}$ ve $g(x) = x^2$ veriliyor. $f \\circ g$ ile $g \\circ f$ fonksiyonlarının tanım kümelerini ve kurallarını bulunuz.',
      parts: [
        {
          label: 'a) f ∘ g',
          promptLatex: '$D(f \\circ g)$ ve $(f \\circ g)(x)$',
          finalAnswerLatex: '$D(f \\circ g) = (-\\infty, -1] \\cup [1, \\infty),\\quad (f \\circ g)(x) = \\sqrt{x^2 - 1}$',
          steps: [
            '1. $D(f) = [1, \\infty)$ ve $D(g) = \\mathbb{R}$.',
            '2. $D(f \\circ g) = \\{x \\in D(g) : g(x) \\in D(f)\\} = \\{x \\in \\mathbb{R} : x^2 \\ge 1\\}$.',
            '3. $x^2 - 1 \\ge 0 \\implies (-\\infty, -1] \\cup [1, \\infty)$.',
            '4. Kural: $(f \\circ g)(x) = f(g(x)) = f(x^2) = \\sqrt{x^2 - 1}$.',
          ],
        },
        {
          label: 'b) g ∘ f',
          promptLatex: '$D(g \\circ f)$ ve $(g \\circ f)(x)$',
          finalAnswerLatex: '$D(g \\circ f) = [1, \\infty),\\quad (g \\circ f)(x) = x - 1$',
          steps: [
            '1. $D(g \\circ f) = \\{x \\in D(f) : f(x) \\in D(g)\\} = \\{x \\in [1, \\infty) : \\sqrt{x - 1} \\in \\mathbb{R}\\} = [1, \\infty)$.',
            '2. Kural: $(g \\circ f)(x) = g(\\sqrt{x - 1}) = (\\sqrt{x - 1})^2 = x - 1$.',
          ],
          note: 'El yazısı föy s.3\'te $|x - 1|$ yazılmıştır; $x \\in [1, \\infty)$ tanım kümesi üzerinde $x - 1 \\ge 0$ olduğundan $|x - 1| = x - 1$ olarak sadeleşir.',
        },
      ],
      keyTakeaway:
        'Bileşke fonksiyonun tanım kümesi sadeleşmiş son formülden DEĞİL, her zaman iç fonksiyonun ve dış fonksiyonun özgün tanım kümelerinin kesişiminden bulunur.',
    },
    {
      id: 'ex1-q3',
      num: 3,
      topicTag: 'Tam Değer Denklemi',
      title: '⌊(x − 1)/3⌋ = 2 Denklemini Çözme',
      questionPage: 4,
      parts: [
        {
          label: 'Çözüm',
          promptLatex: '$\\left\\lfloor \\frac{x - 1}{3} \\right\\rfloor = 2$ denkleminin çözüm kümesini bulunuz.',
          finalAnswerLatex: '$[7, 10)$',
          steps: [
            '1. $\\lfloor u \\rfloor = 2 \\iff 2 \\le u < 3$ temel tam değer tanımını uygulayalım.',
            '2. $2 \\le \\frac{x - 1}{3} < 3$.',
            '3. Her tarafı $3$ ile çarparsak: $6 \\le x - 1 < 9$.',
            '4. Her tarafa $1$ eklersek: $7 \\le x < 10 \\implies$ Çözüm kümesi $[7, 10)$.',
          ],
        },
      ],
      keyTakeaway:
        'Her tam sayı $n$ için $\\lfloor u \\rfloor = n \\iff n \\le u < n + 1$ çift taraflı eşitsizliği tek adımda sonuca götürür.',
    },
    {
      id: 'ex1-q4',
      num: 4,
      topicTag: 'Tam Değer Eşitsizliği',
      title: '⌊(1 − x)/x⌋ > 2 Eşitsizliğini Çözme',
      questionPage: 4,
      parts: [
        {
          label: 'Çözüm',
          promptLatex: '$\\left\\lfloor \\frac{1 - x}{x} \\right\\rfloor > 2$ eşitsizliğinin çözüm kümesini bulunuz.',
          finalAnswerLatex: '$(0, \\frac{1}{4}]$',
          steps: [
            '1. $\\lfloor u \\rfloor$ yalnızca tam sayı değerler alabildiği için $\\lfloor u \\rfloor > 2 \\iff \\lfloor u \\rfloor \\ge 3 \\iff u \\ge 3$.',
            '2. Yani $\\frac{1 - x}{x} \\ge 3 \\implies \\frac{1 - x}{x} - 3 \\ge 0 \\implies \\frac{1 - 4x}{x} \\ge 0$.',
            '3. Kökler: pay $1 - 4x = 0 \\implies x = \\frac{1}{4}$ (dahil), payda $x = 0$ (hariç).',
            '4. İşaret tablosu: $(0, \\frac{1}{4}]$ aralığında $\\frac{1 - 4x}{x} \\ge 0$ sağlanır. Çözüm kümesi $(0, \\frac{1}{4}]$.',
          ],
        },
      ],
      keyTakeaway:
        'Kesirli eşitsizliklerde içler dışlar çarpımı yapılmaz! Tüm terimleri tek tarafa toplayıp payda eşitleyerek işaret tablosu kurun.',
    },
    {
      id: 'ex1-q5',
      num: 5,
      topicTag: 'Mutlak Değer Eşitsizliği',
      title: '|x² − 5x| > |x²| − |5x| Eşitsizliğini Çözme',
      questionPage: 4,
      parts: [
        {
          label: 'Çözüm',
          promptLatex: '$|x^2 - 5x| > |x^2| - |5x|$ eşitsizliğini sağlayan $x$ değerlerini bulunuz.',
          finalAnswerLatex: '$(-\\infty, 5) \\setminus \\{0\\}$',
          steps: [
            '1. Her $x \\in \\mathbb{R}$ için $|x^2| = x^2$ olduğundan eşitsizlik $|x(x - 5)| > x^2 - |5x|$ şeklindedir. Kritik noktalar $0$ ve $5$\'tir.',
            '2. Durum (i) $x < 0$: $x(x - 5) > 0$ ve $|5x| = -5x$. Eşitsizlik $x^2 - 5x > x^2 - (-5x) \\implies -5x > 5x \\implies 0 > 10x \\implies x < 0$ (hepsi sağlar).',
            '3. Durum (ii) $0 \\le x \\le 5$: $x(x - 5) \\le 0 \\implies |x(x - 5)| = -x^2 + 5x$. Sağ taraf $x^2 - 5x$. Eşitsizlik: $-x^2 + 5x > x^2 - 5x \\implies 2x^2 - 10x < 0 \\implies x(x - 5) < 0 \\implies 0 < x < 5$.',
            '4. Durum (iii) $x > 5$: $x^2 - 5x > x^2 - 5x \\implies 0 > 0$ (çelişki, çözüm yok).',
            '5. Tüm durumların birleşimi: $(-\\infty, 0) \\cup (0, 5) = (-\\infty, 5) \\setminus \\{0\\}$.',
          ],
        },
      ],
      keyTakeaway:
        'Birden fazla mutlak değer içeren eşitsizliklerde işaret tablosu bölgelerine ($x < 0$, $0 \\le x \\le 5$, $x > 5$) ayırıp her bölgenin sonucunu o bölgeyle kesiştirmelisiniz.',
    },
    {
      id: 'ex1-q6',
      num: 6,
      topicTag: 'Bileşke Fonksiyon & Değişme Özelliği',
      title: 'Doğrusal Fonksiyonlarda f ∘ g = g ∘ f Şartı',
      questionPage: 5,
      parts: [
        {
          label: 'Çözüm',
          promptLatex: '$f(x) = ax + b$ ve $g(x) = cx + d$ veriliyor. $f \\circ g = g \\circ f$ ise $a, b, c, d$ arasındaki bağıntıyı bulunuz.',
          finalAnswerLatex: '$ad + b = cb + d$',
          steps: [
            '1. $(f \\circ g)(x) = f(g(x)) = a(cx + d) + b = acx + ad + b$.',
            '2. $(g \\circ f)(x) = g(f(x)) = c(ax + b) + d = cax + cb + d$.',
            '3. $f \\circ g = g \\circ f$ olması için tüm $x \\in \\mathbb{R}$ için eşitlik sağlanmalıdır: $acx + ad + b = cax + cb + d$.',
            '4. $acx$ terimleri sadeleşir ve sabit terimler eşitlenir: $ad + b = cb + d$.',
          ],
        },
      ],
      keyTakeaway:
        'İki polinom fonksiyonun her $x$ için eşit olması aynı dereceli terimlerin katsayılarının eşit olmasıyla mümkündür.',
    },
    {
      id: 'ex1-q7',
      num: 7,
      topicTag: 'Çift Fonksiyon İspatı',
      title: 'İki Çift Fonksiyonun Toplamının Çift Olduğunu Gösterme',
      questionPage: 5,
      parts: [
        {
          label: 'İspat',
          promptLatex: '$D(f) = D(g)$ olmak üzere $f$ ve $g$ çift fonksiyonlar ise $f + g$ fonksiyonunun da çift olduğunu gösteriniz.',
          finalAnswerLatex: '$(f+g)(-x) = (f+g)(x)$ (İspatlandı)',
          steps: [
            '1. $f$ ve $g$ çift olduğundan tanım kümelerindeki her $x$ için $-x$ de tanım kümesindedir ve $f(-x) = f(x)$, $g(-x) = g(x)$ sağlanır.',
            '2. Her $x \\in D(f) = D(g)$ için toplamı hesaplayalım: $(f + g)(-x) = f(-x) + g(-x)$.',
            '3. Çiftlik özelliklerini yerine yazalım: $= f(x) + g(x) = (f + g)(x)$.',
            '4. Dolayısıyla $f + g$ fonksiyonu çifttir.',
          ],
        },
      ],
      keyTakeaway:
        'Tek/çift ispatında önce tanım kümesinin simetrikliği, ardından $(-x)$ değerinin $f(x)$ veya $-f(x)$ cinsinden yazılması gerekir.',
    },
    {
      id: 'ex1-q8',
      num: 8,
      topicTag: 'Tek Fonksiyonların Çarpımı',
      title: 'İki Tek Fonksiyonun Çarpımının Paritesi',
      questionPage: 5,
      parts: [
        {
          label: 'Çözüm',
          promptLatex: '$D(f) = D(g) = D$ üzerinde $f$ ve $g$ tek fonksiyonlar olsun. $f \\cdot g$ çift midir?',
          finalAnswerLatex: 'Evet, $f \\cdot g$ çift fonksiyondur.',
          steps: [
            '1. $f$ ve $g$ tek olduğundan her $x \\in D$ için $f(-x) = -f(x)$ ve $g(-x) = -g(x)$ geçerlidir.',
            '2. Çarpımda $-x$ koyalım: $(f \\cdot g)(-x) = f(-x) \\cdot g(-x) = (-f(x))(-g(x))$.',
            '3. İki eksinin çarpımı artı olur: $= f(x)g(x) = (f \\cdot g)(x)$ (tüm $x \\in D$ için).',
            '4. Bu nedenle $f \\cdot g$ çift fonksiyondur.',
          ],
        },
      ],
      keyTakeaway:
        'Çift $\\times$ Çift $=$ Çift, Tek $\\times$ Tek $=$ Çift, Tek $\\times$ Çift $=$ Tek kuralı her zaman geçerlidir.',
    },
    {
      id: 'ex1-q9',
      num: 9,
      topicTag: 'Birebir & Örten Fonksiyon Analizi',
      title: 'f, g: ℕ → ℕ İçin Birebirlik ve Örtenlik İncelemesi',
      questionPage: 5,
      overviewLatex: '$f:\\mathbb{N}\\to\\mathbb{N}$, $f(n) = \\begin{cases} 1, & n \\text{ tek} \\\\ n, & n \\text{ çift} \\end{cases}$ ve $g:\\mathbb{N}\\to\\mathbb{N}$, $g(n) = 2n$ veriliyor. İfadelerin doğruluğunu inceleyiniz.',
      parts: [
        {
          label: 'a)',
          promptLatex: '$f$ örten (onto) midir?',
          finalAnswerLatex: 'Yanlış (Örten değil)',
          steps: [
            '1. Değer kümesindeki tek sayılardan örneğin $3 \\in \\mathbb{N}$ ele alalım.',
            '2. $n$ tekse $f(n)=1 \\neq 3$; $n$ çiftse $f(n)=n \\neq 3$.',
            '3. Hiçbir $n \\in \\mathbb{N}$ için $f(n)=3$ olmadığından $f$ örten değildir.',
          ],
        },
        {
          label: 'b)',
          promptLatex: '$f$ birebir (one-to-one) midir?',
          finalAnswerLatex: 'Yanlış (Birebir değil)',
          steps: [
            '1. İki farklı tek sayı alalım: $1 \\neq 3$.',
            '2. $f(1) = 1$ ve $f(3) = 1$ olduğundan farklı girdiler aynı çıktıya gider.',
            '3. Dolayısıyla $f$ birebir değildir.',
          ],
        },
        {
          label: 'c)',
          promptLatex: '$g$ örten midir?',
          finalAnswerLatex: 'Yanlış (Örten değil)',
          steps: [
            '1. $g(n) = 2n$ yalnızca pozitif çift sayıları üretir.',
            '2. Örneğin $3 \\in \\mathbb{N}$ için $2n = 3$ sağlayan $n \\in \\mathbb{N}$ yoktur. Örten değildir.',
          ],
        },
        {
          label: 'd)',
          promptLatex: '$g$ birebir midir?',
          finalAnswerLatex: 'Doğru (Birebir)',
          steps: [
            '1. $n, m \\in \\mathbb{N}$ için $g(n) = g(m) \\implies 2n = 2m \\implies n = m$.',
            '2. Dolayısıyla $g$ birebirdir.',
          ],
        },
        {
          label: 'e)',
          promptLatex: '$f \\circ g$ birebir midir?',
          finalAnswerLatex: 'Doğru (Birebir)',
          steps: [
            '1. $D(f \\circ g) = \\{n \\in \\mathbb{N} : 2n \\in \\mathbb{N}\\} = \\mathbb{N}$.',
            '2. $2n$ her $n \\in \\mathbb{N}$ için çifttir; dolayısıyla $(f \\circ g)(n) = f(2n) = 2n$.',
            '3. $(f \\circ g)(n) = (f \\circ g)(m) \\implies 2n = 2m \\implies n = m$. Böylece $f \\circ g$ birebirdir!',
          ],
        },
      ],
      keyTakeaway:
        '$f$ birebir olmasa bile $g$ görüntüsünü $f$\'nin birebir olduğu alt kümeye (çift sayılara) düşürdüğü için $f \\circ g$ birebir olabilir!',
    },
    {
      id: 'ex1-q10',
      num: 10,
      topicTag: 'Tam Değer Fonksiyon Grafiği',
      title: 'f(x) = ⌊x²⌋ (x ∈ [−2, 2]) Grafiği Çizimi',
      questionPage: 6,
      parts: [
        {
          label: 'Çözüm',
          promptLatex: '$[-2, 2]$ aralığında $f(x) = \\lfloor x^2 \\rfloor$ fonksiyonunun grafiğini çiziniz.',
          finalAnswerLatex: 'Çift fonksiyon; $[0,1)\\to 0$, $[1,\\sqrt{2})\\to 1$, $[\\sqrt{2},\\sqrt{3})\\to 2$, $[\\sqrt{3},2)\\to 3$, $x=2\\to 4$',
          steps: [
            '1. Simetri kontrolü: $f(-x) = \\lfloor (-x)^2 \\rfloor = \\lfloor x^2 \\rfloor = f(x) \\implies f$ çifttir. Yalnızca $0 \\le x \\le 2$ aralığını inceleyip $y$-eksenine göre simetriğini almak yeterlidir.',
            '2. $0 \\le x < 1 \\implies 0 \\le x^2 < 1 \\implies \\lfloor x^2 \\rfloor = 0$.',
            '3. $1 \\le x < \\sqrt{2} \\implies 1 \\le x^2 < 2 \\implies \\lfloor x^2 \\rfloor = 1$.',
            '4. $\\sqrt{2} \\le x < \\sqrt{3} \\implies 2 \\le x^2 < 3 \\implies \\lfloor x^2 \\rfloor = 2$.',
            '5. $\\sqrt{3} \\le x < 2 \\implies 3 \\le x^2 < 4 \\implies \\lfloor x^2 \\rfloor = 3$.',
            '6. $x = 2 \\implies x^2 = 4 \\implies \\lfloor x^2 \\rfloor = 4$. (Sol tarafta $(-1,1)$ arası $0$, $(-\\sqrt{2},-1]$ arası $1$ vb. simetrik basamaklar oluşur).',
          ],
        },
      ],
      keyTakeaway:
        '$\\lfloor g(x) \\rfloor$ fonksiyonunda kırılma noktaları $g(x)$\'in tam sayı olduğu yerlerdir ($x^2 = 0, 1, 2, 3, 4$).',
    },
    {
      id: 'ex1-q11',
      num: 11,
      topicTag: 'Signum & Tam Değer Grafiği',
      title: 'f(x) = sgn(⌊x⌋ / x) Grafiği Çizimi',
      questionPage: 6,
      parts: [
        {
          label: 'Çözüm',
          promptLatex: '$f(x) = \\operatorname{sgn}\\left(\\frac{\\lfloor x \\rfloor}{x}\\right)$ fonksiyonunun parçalı yapısını çıkarıp grafiğini çiziniz.',
          finalAnswerLatex: '$f(x) = \\begin{cases} 1, & x < 0 \\text{ veya } x \\ge 1 \\\\ 0, & 0 < x < 1 \\end{cases}$ ($x=0$ tanımsız)',
          steps: [
            '1. Tanım kümesi: Payda $x \\neq 0$ olmalıdır.',
            '2. (i) $\\frac{\\lfloor x \\rfloor}{x} < 0$ durumu: $x > 0$ iken $\\lfloor x \\rfloor \\ge 0$; $x < 0$ iken $\\lfloor x \\rfloor \\le x < 0$ olduğundan pay ve payda daima aynı işaretlidir! Yani $\\frac{\\lfloor x \\rfloor}{x} < 0$ sağlayan hiçbir $x$ yoktur (boş küme).',
            '3. (ii) $\\frac{\\lfloor x \\rfloor}{x} > 0$ durumu: $x > 0$ ve $\\lfloor x \\rfloor > 0 \\implies x \\ge 1$; veya $x < 0$ ve $\\lfloor x \\rfloor < 0 \\implies x < 0$. Yani $x \\in (-\\infty, 0) \\cup [1, \\infty)$ için $f(x) = 1$.',
            '4. (iii) $\\frac{\\lfloor x \\rfloor}{x} = 0$ durumu: $\\lfloor x \\rfloor = 0$ ve $x \\neq 0 \\implies 0 < x < 1$. Bu aralıkta $f(x) = 0$.',
            '5. Grafikte $(0,0)$ noktası boş (tanımsız), $(0,1)$ açık daire, $[1, \\infty)$ için $y=1$ dolu ışın ve $(-\\infty, 0)$ için $y=1$ ışını çizilir.',
          ],
          note: 'Föy s.7\'de $\\frac{\\lfloor x \\rfloor}{x} = 0$ aralığı yazılırken $(0,1)$ açık olarak gösterilmiş (grafikte $x=0$ eksende açık/boş bırakılmıştır, çünkü $x=0$\'da payda sıfırdır).',
        },
      ],
      keyTakeaway:
        'Her $x \\neq 0$ için $\\lfloor x \\rfloor$ ile $x$ ya aynı işarettedir ya da $0 < x < 1$ iken $\\lfloor x \\rfloor = 0$ olur; asla ters işaretli olmazlar.',
    },
    {
      id: 'ex1-q12',
      num: 12,
      topicTag: 'Tanım Kümesi (Alıştırmalar)',
      title: '6 Fonksiyonun Tanım Kümesi (a Çözümü + b–f Tam Çözümler)',
      questionPage: 7,
      overviewLatex: 'El yazısı föyde a şıkkı çözülüp b–f alıştırma olarak bırakılmıştır; burada tüm şıkların adım adım çözümü verilmiştir.',
      parts: [
        {
          label: 'a)',
          promptLatex: '$f(x) = \\operatorname{sgn}\\left(\\frac{x - 2}{\\lfloor x^2 \\rfloor - 9}\\right)$',
          finalAnswerLatex: 'Genel tanım: $\\mathbb{R} \\setminus ((-\\sqrt{10}, -3] \\cup [3, \\sqrt{10}))$ · (Föydeki $>0$ kabulü ile: $(-\\infty, -\\sqrt{10}] \\cup [\\sqrt{10}, \\infty)$)',
          steps: [
            '1. Kesirli ifadede paydanın sıfır olmaması gerekir: $\\lfloor x^2 \\rfloor - 9 \\neq 0 \\implies \\lfloor x^2 \\rfloor \\neq 9$.',
            '2. $\\lfloor x^2 \\rfloor = 9 \\iff 9 \\le x^2 < 10 \\iff x \\in (-\\sqrt{10}, -3] \\cup [3, \\sqrt{10})$ olduğundan gerçek tanım kümesi $\\mathbb{R} \\setminus ((-\\sqrt{10}, -3] \\cup [3, \\sqrt{10}))$ olur.',
            '3. (Föy s.7 Notu) El yazısı çözümde $\\lfloor x^2 \\rfloor - 9 > 0$ koşulu incelenerek $\\lfloor x^2 \\rfloor > 9 \\implies x^2 \\ge 10 \\implies (-\\infty, -\\sqrt{10}] \\cup [\\sqrt{10}, \\infty)$ bulunmuştur.',
          ],
        },
        {
          label: 'b)',
          promptLatex: '$f(x) = \\log(\\sin x)$',
          finalAnswerLatex: '$D(f) = \\bigcup_{k \\in \\mathbb{Z}} (2k\\pi, (2k+1)\\pi)$',
          steps: [
            '1. Logaritma içi kesin pozitif olmalıdır: $\\sin x > 0$.',
            '2. Birim çemberde sinüsün pozitif olduğu bölge $I.$ ve $II.$ bölgelerdir: $(0, \\pi)$.',
            '3. $2\\pi$ periyodu ile tüm aralıkların birleşimi: $\\bigcup_{k \\in \\mathbb{Z}} (2k\\pi, (2k+1)\\pi)$.',
          ],
        },
        {
          label: 'c)',
          promptLatex: '$f(x) = \\arccos(\\log_5 x)$',
          finalAnswerLatex: '$D(f) = \\left[\\frac{1}{5}, 5\\right]$',
          steps: [
            '1. $\\log_5 x$ için $x > 0$ ve $\\arccos$ için $-1 \\le \\log_5 x \\le 1$.',
            '2. Taban $5 > 1$ olduğundan $5^{-1} \\le x \\le 5^1 \\implies \\frac{1}{5} \\le x \\le 5$.',
            '3. Dolayısıyla $D(f) = [1/5, 5]$.',
          ],
        },
        {
          label: 'd)',
          promptLatex: '$f(x) = \\log|1 - x^2|$',
          finalAnswerLatex: '$D(f) = \\mathbb{R} \\setminus \\{-1, 1\\}$',
          steps: [
            '1. Logaritma içi pozitif olmalıdır: $|1 - x^2| > 0$.',
            '2. Mutlak değer daima $\\ge 0$ olduğundan yalnızca sıfır yapan değerleri atmak yeterlidir: $1 - x^2 \\neq 0 \\implies x \\neq \\pm 1$.',
            '3. Sonuç: $D(f) = \\mathbb{R} \\setminus \\{-1, 1\\}$.',
          ],
        },
        {
          label: 'e)',
          promptLatex: '$f(x) = \\sqrt{\\arcsin(\\log_2 x)}$',
          finalAnswerLatex: '$D(f) = [1, 2]$',
          steps: [
            '1. Kök içi $\\ge 0$ olmalı: $\\arcsin(\\log_2 x) \\ge 0 \\implies \\log_2 x \\ge 0$.',
            '2. $\\arcsin$ tanımı gereği $-1 \\le \\log_2 x \\le 1$ ve $x > 0$.',
            '3. Kesişim: $0 \\le \\log_2 x \\le 1 \\implies 2^0 \\le x \\le 2^1 \\implies D(f) = [1, 2]$.',
          ],
        },
        {
          label: 'f)',
          promptLatex: '$f(x) = \\log_3(\\log_4(\\log_5 x))$',
          finalAnswerLatex: '$D(f) = (5, \\infty)$',
          steps: [
            '1. En içten dışa doğru şartları yazalım: (i) $x > 0$, (ii) $\\log_5 x > 0 \\implies x > 1$.',
            '2. (iii) $\\log_4(\\log_5 x) > 0 \\implies \\log_5 x > 4^0 = 1 \\implies x > 5^1 = 5$.',
            '3. Tüm şartların kesişimi: $D(f) = (5, \\infty)$.',
          ],
        },
      ],
      keyTakeaway:
        'İç içe logaritmalarda ($\\log_a(\\log_b(\\log_c x))$) en dıştaki logaritmadan başlayıp içerideki logaritmayı $> 1$ yapmak en hızlı yoldur.',
    },
    {
      id: 'ex1-q13',
      num: 13,
      topicTag: 'Ters Fonksiyon & Hiperbolik',
      title: 'f(x) = ln(x + √(x² + 1)) Fonksiyonunun Tersini Bulma',
      questionPage: 8,
      parts: [
        {
          label: 'Çözüm',
          promptLatex: '$f(x) = \\ln\\left(x + \\sqrt{x^2 + 1}\\right)$ fonksiyonunun tersi $f^{-1}(x)$\'i bulunuz.',
          finalAnswerLatex: '$f^{-1}(x) = \\sinh x = \\frac{e^x - e^{-x}}{2}$',
          steps: [
            '1. $y = \\ln(x + \\sqrt{x^2 + 1}) \\implies e^y = x + \\sqrt{x^2 + 1}$.',
            '2. $x$\'i yalnız bırakmak için kökü tek tarafa çekip kare alalım: $e^y - x = \\sqrt{x^2 + 1} \\implies (e^y - x)^2 = x^2 + 1$.',
            '3. Açılım: $e^{2y} - 2xe^y + x^2 = x^2 + 1 \\implies e^{2y} - 1 = 2xe^y$.',
            '4. $x = \\frac{e^{2y} - 1}{2e^y} = \\frac{e^y - e^{-y}}{2} = \\sinh y$.',
            '5. $x$ ve $y$\'yi yer değiştirirsek: $f^{-1}(x) = \\sinh x$. (Yani $f(x) = \\operatorname{arcsinh} x$\'in kendisidir!)',
          ],
        },
      ],
      keyTakeaway:
        '$\\operatorname{arcsinh} x = \\ln(x + \\sqrt{x^2 + 1})$ özdeşliği 2022–2023 vizesinde de doğrudan sorulmuştur.',
    },
    {
      id: 'ex1-q14',
      num: 14,
      topicTag: 'Tersin Varlığı & Birebirlik',
      title: 'f: ℝ → ℝ, f(x) = x² − 1 Fonksiyonunun Tersi Var mıdır?',
      questionPage: 8,
      parts: [
        {
          label: 'Çözüm',
          promptLatex: '$f:\\mathbb{R} \\to \\mathbb{R},\\; f(x) = x^2 - 1$ fonksiyonunun tersi var mıdır?',
          finalAnswerLatex: 'Hayır, birebir olmadığı için tersi yoktur.',
          steps: [
            '1. $x_1, x_2 \\in \\mathbb{R}$ için $f(x_1) = f(x_2)$ alalım: $x_1^2 - 1 = x_2^2 - 1 \\implies x_1^2 = x_2^2$.',
            '2. Buradan $x_1 = x_2$ veya $x_1 = -x_2$ çıkar (örneğin $f(-1) = f(1) = 0$).',
            '3. $f$ birebir (one-to-one) olmadığı için $\\mathbb{R}$ üzerinde tersi yoktur.',
          ],
        },
      ],
      keyTakeaway:
        'Bir fonksiyonun tersinin var olabilmesi için hem birebir hem örten (bijective) olması gerekir.',
    },
  ],
};

export const PROBLEM_SET_1: MAT101StudySet = {
  id: 'problem-set-1',
  title: 'Problem Set 1 (Fonksiyonlar & Trigonometri)',
  badge: '15 Ana Soru · 3 Sayfa',
  subtitle:
    'Grafik öteleme/yansıtma, tam değer grafikleri, 10 karmaşık tanım kümesi ($f_1$–$f_{10}$ karşılaştırmaları), görüntü kümesi, birebirlik/örtenlik, trigonometrik grafikler, ters trigonometrik hesaplamalar/ispatlar ve trigonometrik denklemler.',
  moduleRange: 'Modül 1–3 · Fonksiyonlar & Trigonometri',
  pdfFile: 'Problem_Set_1_64ce7809.pdf',
  pdfUrl: `${R2_BASE_URL}/Problem_Set_1_64ce7809.pdf`,
  pdfLabel: 'MATH101 Problem Set 1',
  questions: [
    {
      id: 'ps1-q1',
      num: 1,
      topicTag: 'Grafik Dönüşümleri (Parabol)',
      title: 'f(x) = x² − x − 6 Grafiğinden Yeni Grafikler Çizme',
      questionPage: 1,
      overviewLatex: '$f:\\mathbb{R}\\to\\mathbb{R},\\; f(x) = x^2 - x - 6 = (x - \\frac{1}{2})^2 - \\frac{25}{4}$ parabolünün kökleri $x=-2$ ve $x=3$, tepe noktası $T(\\frac{1}{2}, -\\frac{25}{4})$ ve $y$-kesimi $(0,-6)$\'dır.',
      parts: [
        {
          label: 'a)',
          promptLatex: '$y = |4 - f(x)|$',
          finalAnswerLatex: '$f(x) - 4$ çizilip $x$-ekseni altı yukarı katlanır (kırılma kökleri $x=\\frac{1\\pm\\sqrt{41}}{2}$)',
          steps: [
            '1. $|4 - f(x)| = |f(x) - 4|$ olduğundan önce $g(x) = f(x) - 4 = x^2 - x - 10$ grafiğini elde etmek için $f$ grafiğini $4$ birim aşağı öteleriz (tepe noktası $(\\frac{1}{2}, -\\frac{41}{4})$ olur).',
            '2. Ardından $x$-ekseninin altında kalan ($g(x) < 0$) parçayı $x$-eksenine göre yukarı simetrik katlarız; yeni tepe noktası $(\\frac{1}{2}, \\frac{41}{4})$ olur.',
          ],
        },
        {
          label: 'b)',
          promptLatex: '$y = 2 - |f(-x)|$',
          finalAnswerLatex: '$y$-ekseni yansıması $\\to$ $|\\cdot|$ ile yukarı katlama $\\to$ $x$-eksenine simetri $\\to$ $+2$ yukarı öteleme',
          steps: [
            '1. $f(-x) = x^2 + x - 6$: $f$\'nin $y$-eksenine göre simetriğidir (kökler $-3$ ve $2$, tepe $(-\\frac{1}{2}, -\\frac{25}{4})$).',
            '2. $|f(-x)|$: $x$-ekseni altındaki $(-3, 2)$ parçasını yukarı katlar (tepe $(-\\frac{1}{2}, \\frac{25}{4})$).',
            '3. $-|f(-x)|$: Grafiği $x$-eksenine göre ters çevirir ($y \\le 0$ olur).',
            '4. $+2$: Tüm grafiği $2$ birim yukarı öteler. Tepe değeri $-\\frac{17}{4}$, maksimumları $(-3, 2)$ ve $(2, 2)$ olur.',
          ],
        },
        {
          label: 'c)',
          promptLatex: '$|y| = f(x) - 3$',
          finalAnswerLatex: '$f(x) - 3 \\ge 0$ olan parça alınır ve $x$-eksenine göre simetriği de eklenir',
          steps: [
            '1. Önce $h(x) = f(x) - 3 = x^2 - x - 9$ grafiğini çizeriz ($3$ birim aşağı).',
            '2. $|y| = h(x)$ denkleminin çözümü olması için $h(x) \\ge 0$ olmalıdır ($x \\le \\frac{1-\\sqrt{37}}{2}$ veya $x \\ge \\frac{1+\\sqrt{37}}{2}$).',
            '3. Bu bölgedeki $y = h(x)$ eğrisi ile onun $x$-eksenine göre yansıması olan $y = -h(x)$ birlikte çizilir (bir fonksiyon değil, $x$-eksenine simetrik bir eğri çiftidir).',
          ],
        },
        {
          label: 'd)',
          promptLatex: '$y = f(|x|) + 3$',
          finalAnswerLatex: '$x \\ge 0$ parçası $y$-eksenine simetriktir, ardından $3$ birim yukarı ötelenir',
          steps: [
            '1. $f(|x|)$ için $f$\'nin $x < 0$ kısmını siler, $x \\ge 0$ kısmını $y$-eksenine göre sola simetrik kopyalarız.',
            '2. Ardından tüm grafiği $3$ birim yukarı öteleriz: $(0,-6)$ noktası $(0,-3)$ kırılma köşesine, $(3,0)$ ve $(-3,0)$ noktaları $(3,3)$ ve $(-3,3)$\'e, tepe noktaları $(\\pm\\frac{1}{2}, -\\frac{13}{4})$\'e gider.',
          ],
        },
      ],
      keyTakeaway:
        '$f(|x|)$ sağ tarafı ($x\\ge 0$) sola kopyalarken, $|f(x)|$ alt tarafı ($y<0$) yukarı katlar; $|y|=h(x)$ ise $h(x)\\ge 0$ bölgesinde $x$-eksenine göre çift dallı simetri oluşturur.',
    },
    {
      id: 'ps1-q2',
      num: 2,
      topicTag: 'Grafik Dönüşümleri (Logaritma)',
      title: 'f(x) = log₃(x − 4) Grafiğinden Dönüşümler',
      questionPage: 1,
      overviewLatex: '$f:(4,\\infty)\\to\\mathbb{R},\\; f(x)=\\log_3(x-4)$ için düşey asimptot $x=4$, $x$-kesimi $(5,0)$ ve artan bir logaritma eğrisidir.',
      parts: [
        {
          label: 'a)',
          promptLatex: '$y = 3 - f(-x)$',
          finalAnswerLatex: 'Tanım kümesi $(-\\infty, -4)$, düşey asimptot $x=-4$, azalan değil artan eğri (çift yansıma)',
          steps: [
            '1. $f(-x) = \\log_3(-x-4)$: $f$ grafiğinin $y$-eksenine göre yansımasıdır (tanım $(-\\infty, -4)$, asimptot $x=-4$).',
            '2. $-f(-x)$: $x$-eksenine göre yansıtır.',
            '3. $+3$: $3$ birim yukarı öteler; $(-5,0)$ noktası $(-5,3)$\'e gider, $x\\to -4^-$ iken $y \\to +\\infty$, $x\\to -\\infty$ iken $y \\to -\\infty$ olur.',
          ],
        },
        {
          label: 'b)',
          promptLatex: '$y = f(|x|) + 2$',
          finalAnswerLatex: 'Tanım $(-\\infty, -4) \\cup (4, \\infty)$, asimptotlar $x=\\pm 4$, $(\\pm 5, 2)$ noktalarından geçer',
          steps: [
            '1. $f(|x|)$ için $x > 4$ parçası $y$-eksenine göre sol tarafa ($x < -4$) simetrik kopyalanır.',
            '2. $+2$ ile $2$ birim yukarı ötelenir. İki simetrik dal $x = 4$ ve $x = -4$ düşey asimptotlarına yaklaşır ve $(\\pm 5, 2)$ noktalarından geçer.',
          ],
        },
        {
          label: 'c)',
          promptLatex: '$|y| = |f(x)|$',
          finalAnswerLatex: '$x > 4$ için $y = |\\log_3(x-4)|$ ve $y = -|\\log_3(x-4)|$ eğrilerinin birleşimi',
          steps: [
            '1. $|y| = |f(x)| \\iff y = f(x)$ veya $y = -f(x)$ (tüm $x > 4$ için).',
            '2. Dolayısıyla $x > 4$ bölgesinde $y = \\log_3(x-4)$ eğrisi ile onun $x$-eksenine yansıması $y = -\\log_3(x-4)$ birlikte çizilir ($x=5$\'te kesişirler).',
          ],
        },
      ],
      keyTakeaway:
        'Logaritma dönüşümlerinde önce düşey asimptotun nereye taşındığını ($x=4 \\to x=-4$ gibi) belirlemek grafiği hatasız çizdirir.',
    },
    {
      id: 'ps1-q3',
      num: 3,
      topicTag: 'Öteleme & Asimptot Grafikleri',
      title: 'Temel Fonksiyonlardan Öteleme/Yansıtma ile Grafik Çizimi',
      questionPage: 1,
      parts: [
        {
          label: 'a)',
          promptLatex: '$y = \\sqrt{x + 4} + 3$',
          finalAnswerLatex: '$\\sqrt{x}$ grafiği $4$ birim sola, $3$ birim yukarı (başlangıç $(-4, 3)$)',
          steps: [
            '1. Temel grafik $y = \\sqrt{x}$ ($x \\ge 0$) başlangıç noktası $(0,0)$\'dır.',
            '2. $x + 4$ ile $4$ birim sola, $+3$ ile $3$ birim yukarı ötelenir; yeni başlangıç noktası $(-4, 3)$, tanım $[-4,\\infty)$, görüntü $[3,\\infty)$ olur.',
          ],
        },
        {
          label: 'b)',
          promptLatex: '$y = \\sqrt{x - 4} - 5$',
          finalAnswerLatex: '$\\sqrt{x}$ grafiği $4$ birim sağa, $5$ birim aşağı (başlangıç $(4, -5)$, $x$-kesimi $(29, 0)$)',
          steps: [
            '1. Temel grafik $y = \\sqrt{x}$ önce $4$ birim sağa ($x - 4$), sonra $5$ birim aşağı ($-5$) ötelenir.',
            '2. Başlangıç noktası $(4, -5)$, $y=0$ için $\\sqrt{x-4}=5 \\implies x=29$ noktasında $x$-eksenini keser.',
          ],
        },
        {
          label: 'c)',
          promptLatex: '$y = \\frac{5x - 14}{x - 3}$',
          finalAnswerLatex: '$y = 5 + \\frac{1}{x-3}$ · Düşey asimptot $x=3$, yatay asimptot $y=5$',
          steps: [
            '1. Polinom bölmesi: $\\frac{5(x-3) + 1}{x - 3} = 5 + \\frac{1}{x - 3}$.',
            '2. Temel hiperbol $y = \\frac{1}{x}$ grafiği $3$ birim sağa ve $5$ birim yukarı ötelenir. Asimptotlar $x = 3$ ve $y = 5$, eksen kesimleri $(0, \\frac{14}{3})$ ve $(\\frac{14}{5}, 0)$.',
          ],
        },
        {
          label: 'd)',
          promptLatex: '$y = \\frac{-11 - 4x}{x + 3}$',
          finalAnswerLatex: '$y = -4 + \\frac{1}{x+3}$ · Düşey asimptot $x=-3$, yatay asimptot $y=-4$',
          steps: [
            '1. Polinom bölmesi: $\\frac{-4(x+3) + 1}{x + 3} = -4 + \\frac{1}{x + 3}$.',
            '2. $y = \\frac{1}{x}$ grafiği $3$ birim sola ve $4$ birim aşağı ötelenir. Asimptotlar $x = -3$, $y = -4$; $x=0$ için $y=-11/3$.',
          ],
        },
        {
          label: 'e)',
          promptLatex: '$y = \\frac{1}{(x + 3)^2}$',
          finalAnswerLatex: '$1/x^2$ grafiği $3$ birim sola (asimptotlar $x=-3$, $y=0$; her zaman pozitif)',
          steps: [
            '1. Temel grafik $y = \\frac{1}{x^2}$ iki kolu da üst yarı düzlemde olan bir eğridir.',
            '2. $x+3$ ile $3$ birim sola ötelenir: düşey asimptot $x = -3$, yatay asimptot $y = 0$, $y$-kesimi $(0, 1/9)$.',
          ],
        },
        {
          label: 'f)',
          promptLatex: '$y = \\frac{-2x^2 - 12x - 17}{(x + 3)^2}$',
          finalAnswerLatex: '$y = -2 + \\frac{1}{(x+3)^2}$ · Asimptotlar $x=-3$ ve $y=-2$',
          steps: [
            '1. Payı $(x+3)^2 = x^2 + 6x + 9$ cinsinden yazalım: $-2(x^2 + 6x + 9) + 1 = -2(x+3)^2 + 1$.',
            '2. Böylece $y = -2 + \\frac{1}{(x+3)^2}$.',
            '3. e) şıkkındaki grafik $2$ birim aşağı ötelenir; yatay asimptot $y = -2$, $y > -2$ olur.',
          ],
        },
        {
          label: 'g)',
          promptLatex: '$y = \\frac{1}{|x + 4|} - 2$',
          finalAnswerLatex: 'Düşey asimptot $x=-4$, yatay asimptot $y=-2$, $x=-4$ doğrusuna göre simetrik iki kol ($y > -2$)',
          steps: [
            '1. $y = \\frac{1}{|x|}$ grafiği $y = \\frac{1}{x^2}$ gibi $x=0$ asimptotunun sağında ve solunda simetrik ve pozitiftir.',
            '2. $4$ birim sola ($x = -4$ düşey asimptot) ve $2$ birim aşağı ($y = -2$ yatay asimptot) ötelenir.',
            '3. $y$-kesimi $(0, -7/4)$, $x$-kesimleri $\\frac{1}{|x+4|}=2 \\implies x = -4 \\pm \\frac{1}{2}$ yani $(-4.5, 0)$ ve $(-3.5, 0)$.',
          ],
        },
      ],
      keyTakeaway:
        'Rasyonel fonksiyonları grafiklemek için önce tam bölmeyle $c + \\frac{k}{(x-a)^n}$ formuna ayırın; $a$ düşey, $c$ yatay asimptottur.',
    },
    {
      id: 'ps1-q4',
      num: 4,
      topicTag: 'Tam Değer Fonksiyon Grafikleri',
      title: 'Tam Değer İçeren 5 Parçalı Fonksiyonun Grafiği',
      questionPage: 1,
      parts: [
        {
          label: 'a)',
          promptLatex: '$f:[0, 3] \\to \\mathbb{R},\\; f(x) = \\lfloor x + 3 \\rfloor$',
          finalAnswerLatex: '$[0,1)\\to 3,\\; [1,2)\\to 4,\\; [2,3)\\to 5,\\; x=3\\to 6$',
          steps: [
            '1. $\\lfloor x + 3 \\rfloor = \\lfloor x \\rfloor + 3$.',
            '2. $[0,1) \\implies 3$; $[1,2) \\implies 4$; $[2,3) \\implies 5$; $x=3 \\implies 6$ şeklinde yatay basamaklar çizilir.',
          ],
        },
        {
          label: 'b)',
          promptLatex: '$f:[0, 1] \\to \\mathbb{R},\\; f(x) = \\lfloor 3x \\rfloor + x$',
          finalAnswerLatex: '$[0,1/3)\\to x,\\; [1/3,2/3)\\to x+1,\\; [2/3,1)\\to x+2,\\; x=1\\to 4$',
          steps: [
            '1. Kırılma noktaları $3x \\in \\mathbb{Z} \\implies x = 0, \\frac{1}{3}, \\frac{2}{3}, 1$.',
            '2. $[0, \\frac{1}{3})$: $\\lfloor 3x \\rfloor = 0 \\implies f(x) = x$.',
            '3. $[\\frac{1}{3}, \\frac{2}{3})$: $\\lfloor 3x \\rfloor = 1 \\implies f(x) = x + 1$.',
            '4. $[\\frac{2}{3}, 1)$: $\\lfloor 3x \\rfloor = 2 \\implies f(x) = x + 2$.',
            '5. $x = 1$: $f(1) = 3 + 1 = 4$ (tek nokta).',
          ],
        },
        {
          label: 'c)',
          promptLatex: '$f:[0, 6] \\to \\mathbb{R},\\; f(x) = 3\\left\\lfloor \\frac{x}{2} \\right\\rfloor + x$',
          finalAnswerLatex: '$[0,2)\\to x,\\; [2,4)\\to x+3,\\; [4,6)\\to x+6,\\; x=6\\to 15$',
          steps: [
            '1. Kırılma noktaları $x/2 \\in \\mathbb{Z} \\implies x = 0, 2, 4, 6$.',
            '2. $[0, 2)$: $f(x) = x$; $[2, 4)$: $f(x) = x + 3$; $[4, 6)$: $f(x) = x + 6$; $x = 6$: $f(6) = 9 + 6 = 15$.',
          ],
        },
        {
          label: 'd)',
          promptLatex: '$f:[0, 2] \\to \\mathbb{R},\\; f(x) = \\lfloor 2x \\rfloor + x$',
          finalAnswerLatex: '$[0,0.5)\\to x,\\; [0.5,1)\\to x+1,\\; [1,1.5)\\to x+2,\\; [1.5,2)\\to x+3,\\; x=2\\to 6$',
          steps: [
            '1. Kırılma noktaları $2x \\in \\mathbb{Z} \\implies x = 0, \\frac{1}{2}, 1, \\frac{3}{2}, 2$.',
            '2. Her $0.5$ genişlikli aralıkta eğimi $1$ olan doğru parçaları çizilir: $x$, $x+1$, $x+2$, $x+3$; ve uç nokta $(2, 6)$.',
          ],
        },
        {
          label: 'e)',
          promptLatex: '$f:[0, 3] \\to \\mathbb{R},\\; f(x) = \\lfloor x \\rfloor + x^2$',
          finalAnswerLatex: '$[0,1)\\to x^2,\\; [1,2)\\to x^2+1,\\; [2,3)\\to x^2+2,\\; x=3\\to 12$',
          steps: [
            '1. $[0,1)$ aralığında $x^2$, $[1,2)$ aralığında $x^2+1$, $[2,3)$ aralığında $x^2+2$ parabol yayları çizilir; $x=3$\'te tek nokta $(3, 12)$ bulunur.',
          ],
        },
      ],
      keyTakeaway:
        '$\\lfloor ax \\rfloor + g(x)$ türü fonksiyonlarda $\\lfloor ax \\rfloor$ her alt aralıkta SABİT bir tam sayıdır; önce parçalı yazıp sonra her parçada $g(x)+k$ eğrisini çizin.',
    },
    {
      id: 'ps1-q5',
      num: 5,
      topicTag: 'Tanım Kümesi (İleri Seviye a–j)',
      title: '10 Fonksiyonun (f₁ – f₁₀) Tanım Kümesini Bulma',
      questionPage: 1,
      parts: [
        {
          label: 'a) f₁',
          promptLatex: '$f_1(x) = \\sqrt{\\frac{x^2 - 4x - 5}{x^2 - 100}}$',
          finalAnswerLatex: '$D(f_1) = (-\\infty, -10) \\cup [-1, 5] \\cup (10, \\infty)$',
          steps: [
            '1. Tek kök altında $\\frac{(x-5)(x+1)}{(x-10)(x+10)} \\ge 0$ ve $x \\neq \\pm 10$ olmalıdır.',
            '2. Kökler: $-10$ (hariç), $-1$ (dahil), $5$ (dahil), $10$ (hariç).',
            '3. İşaret tablosu ($+$ bölgeler): $(-\\infty, -10) \\cup [-1, 5] \\cup (10, \\infty)$.',
          ],
        },
        {
          label: 'b) f₂',
          promptLatex: '$f_2(x) = \\frac{\\sqrt{x^2 - 4x - 5}}{\\sqrt{x^2 - 100}}$',
          finalAnswerLatex: '$D(f_2) = (-\\infty, -10) \\cup (10, \\infty)$',
          steps: [
            '1. İki ayrı kök olduğundan ikisinin de içi ayrı ayrı uygun olmalıdır: $x^2 - 4x - 5 \\ge 0$ ($x \\le -1$ veya $x \\ge 5$) VE $x^2 - 100 > 0$ ($|x| > 10$).',
            '2. Kesişimleri: $(-\\infty, -10) \\cup (10, \\infty)$.',
          ],
        },
        {
          label: 'c) f₃',
          promptLatex: '$f_3(x) = \\log\\left(\\frac{x^2 - 9}{x^2 - 49}\\right)$',
          finalAnswerLatex: '$D(f_3) = (-\\infty, -7) \\cup (-3, 3) \\cup (7, \\infty)$',
          steps: [
            '1. Tek logaritma içinde kesir $> 0$: $\\frac{(x-3)(x+3)}{(x-7)(x+7)} > 0$.',
            '2. Kökler $-7, -3, 3, 7$ ile işaret tablosu: $(-\\infty, -7) \\cup (-3, 3) \\cup (7, \\infty)$.',
          ],
        },
        {
          label: 'd) f₄',
          promptLatex: '$f_4(x) = \\log(x^2 - 9) - \\log(x^2 - 49)$',
          finalAnswerLatex: '$D(f_4) = (-\\infty, -7) \\cup (7, \\infty)$',
          steps: [
            '1. İki ayrı logaritma: $x^2 - 9 > 0$ ($|x| > 3$) VE $x^2 - 49 > 0$ ($|x| > 7$).',
            '2. Kesişim: $|x| > 7 \\implies (-\\infty, -7) \\cup (7, \\infty)$.',
          ],
        },
        {
          label: 'e) f₅',
          promptLatex: '$f_5(x) = \\log_{100 - x^2}(x^2 - 3x - 27)$',
          finalAnswerLatex: '$(-10, -\\sqrt{99}) \\cup (-\\sqrt{99}, \\frac{3 - 3\\sqrt{13}}{2}) \\cup (\\frac{3 + 3\\sqrt{13}}{2}, \\sqrt{99}) \\cup (\\sqrt{99}, 10)$',
          steps: [
            '1. Taban şartı: $100 - x^2 > 0 \\implies (-10, 10)$ ve $100 - x^2 \\neq 1 \\implies x \\neq \\pm\\sqrt{99}$ ($\\sqrt{99} \\approx 9.95$).',
            '2. Argüman şartı: $x^2 - 3x - 27 > 0$. Kökler $x_{1,2} = \\frac{3 \\pm \\sqrt{9 + 108}}{2} = \\frac{3 \\pm 3\\sqrt{13}}{2}$ ($\\approx -3.91$ ve $6.91$).',
            '3. Argüman $> 0 \\implies x < \\frac{3 - 3\\sqrt{13}}{2}$ veya $x > \\frac{3 + 3\\sqrt{13}}{2}$.',
            '4. $(-10, 10) \\setminus \\{\\pm\\sqrt{99}\\}$ ile kesiştirince $(-10, -\\sqrt{99}) \\cup (-\\sqrt{99}, \\frac{3-3\\sqrt{13}}{2}) \\cup (\\frac{3+3\\sqrt{13}}{2}, \\sqrt{99}) \\cup (\\sqrt{99}, 10)$ bulunur.',
          ],
        },
        {
          label: 'f) f₆',
          promptLatex: '$f_6(x) = \\arccos\\left(\\frac{4x - 7}{x - 1}\\right)$',
          finalAnswerLatex: '$D(f_6) = \\left[\\frac{8}{5}, 2\\right]$',
          steps: [
            '1. Şart: $-1 \\le \\frac{4x - 7}{x - 1} \\le 1$ ($x \\neq 1$).',
            '2. Sol eşitsizlik: $\\frac{4x - 7}{x - 1} + 1 \\ge 0 \\implies \\frac{5x - 8}{x - 1} \\ge 0 \\implies (-\\infty, 1) \\cup [\\frac{8}{5}, \\infty)$.',
            '3. Sağ eşitsizlik: $\\frac{4x - 7}{x - 1} - 1 \\le 0 \\implies \\frac{3x - 6}{x - 1} \\le 0 \\implies (1, 2]$.',
            '4. İkisinin kesişimi: $[\\frac{8}{5}, 2]$.',
          ],
        },
        {
          label: 'g) f₇',
          promptLatex: '$f_7(x) = \\sqrt{4 - \\lfloor 2x - 2 \\rfloor}$',
          finalAnswerLatex: '$D(f_7) = (-\\infty, \\frac{7}{2})$',
          steps: [
            '1. Kök içi $\\ge 0$: $4 - \\lfloor 2x - 2 \\rfloor \\ge 0 \\implies \\lfloor 2x - 2 \\rfloor \\le 4$.',
            '2. Tam değer kuralı: $2x - 2 < 5 \\implies 2x < 7 \\implies x < \\frac{7}{2}$.',
          ],
        },
        {
          label: 'h) f₈',
          promptLatex: '$f_8(x) = \\sqrt{\\frac{x^2 - 4}{\\lfloor x \\rfloor - 2}}$',
          finalAnswerLatex: '$D(f_8) = [-2, 2) \\cup [3, \\infty)$',
          steps: [
            '1. Paydanın sıfır ve işaret bölgeleri: $\\lfloor x \\rfloor - 2 = 0 \\iff 2 \\le x < 3$ (bu aralık hariç!).',
            '2. $x \\ge 3$ için payda $> 0$ ve pay $x^2 - 4 > 0$; kesir $> 0$ sağlanır $\\implies [3, \\infty)$ tamamen dâhildir.',
            '3. $x < 2$ için payda $\\lfloor x \\rfloor - 2 < 0$ olduğundan kesrin $\\ge 0$ olması için pay $x^2 - 4 \\le 0 \\implies -2 \\le x \\le 2$ olmalıdır. $x < 2$ ile kesişimi $[-2, 2)$.',
            '4. Birleşim: $[-2, 2) \\cup [3, \\infty)$.',
          ],
        },
        {
          label: 'i) f₉',
          promptLatex: '$f_9(x) = \\log_{12 - |x|}(12 - \\lfloor x \\rfloor)$',
          finalAnswerLatex: '$D(f_9) = (-12, 12) \\setminus \\{-11, 11\\}$',
          steps: [
            '1. Taban şartı: $12 - |x| > 0 \\implies |x| < 12 \\implies (-12, 12)$, ayrıca $12 - |x| \\neq 1 \\implies x \\neq \\pm 11$.',
            '2. Argüman şartı: $12 - \\lfloor x \\rfloor > 0 \\implies \\lfloor x \\rfloor < 12 \\iff x < 12$.',
            '3. Kesişim: $(-12, 12) \\setminus \\{-11, 11\\}$.',
          ],
        },
        {
          label: 'j) f₁₀',
          promptLatex: '$f_{10}(x) = \\arcsin\\big(\\log_2(\\lfloor x \\rfloor - 2)\\big)$',
          finalAnswerLatex: '$D(f_{10}) = [3, 5)$',
          steps: [
            '1. $\\arcsin$ için $-1 \\le \\log_2(\\lfloor x \\rfloor - 2) \\le 1 \\implies \\frac{1}{2} \\le \\lfloor x \\rfloor - 2 \\le 2$.',
            '2. Her tarafa $2$ eklersek: $2.5 \\le \\lfloor x \\rfloor \\le 4$.',
            '3. $\\lfloor x \\rfloor$ bir tam sayı olduğu için $\\lfloor x \\rfloor \\in \\{3, 4\\} \\implies 3 \\le x < 5 \\implies [3, 5)$.',
          ],
        },
      ],
      keyTakeaway:
        '$\\sqrt{A/B}$ ile $\\sqrt{A}/\\sqrt{B}$ ve $\\log(A/B)$ ile $\\log A - \\log B$ her zaman farklı tanım kümelerine sahip olabilir (bkz. Soru 6 ve 7).',
    },
    {
      id: 'ps1-q6',
      num: 6,
      topicTag: 'Tanım Kümesi Eşitliği (Köklü)',
      title: 'f₁ ve f₂ Fonksiyonlarının Tanım Kümeleri Eşit midir?',
      questionPage: 2,
      parts: [
        {
          label: 'Çözüm',
          promptLatex: '5. sorudaki $f_1$ ve $f_2$ fonksiyonlarının tanım kümeleri eşit midir?',
          finalAnswerLatex: 'Hayır ($[-1, 5]$ farkı)',
          steps: [
            '1. $D(f_1) = (-\\infty, -10) \\cup [-1, 5] \\cup (10, \\infty)$ ve $D(f_2) = (-\\infty, -10) \\cup (10, \\infty)$ bulunmuştu.',
            '2. $[-1, 5]$ aralığında $x^2 - 4x - 5 \\le 0$ ve $x^2 - 100 < 0$ olduğundan iki negatifin bölümü $\\ge 0$ olup $f_1$ tanımlıdır; ancak $f_2$\'de ayrı ayrı köklerin içi negatif olduğu için tanımsızdır.',
            '3. Dolayısıyla $D(f_1) \\neq D(f_2)$.',
          ],
        },
      ],
      keyTakeaway:
        '$- / - = +$ kuralı yalnızca ortak kök veya ortak logaritma içinde geçerlidir; ayrılmış köklerde her kök ayrı ayrı $\\ge 0$ olmalıdır.',
    },
    {
      id: 'ps1-q7',
      num: 7,
      topicTag: 'Tanım Kümesi Eşitliği (Logaritma)',
      title: 'f₃ ve f₄ Fonksiyonlarının Tanım Kümeleri Eşit midir?',
      questionPage: 2,
      parts: [
        {
          label: 'Çözüm',
          promptLatex: '5. sorudaki $f_3$ ve $f_4$ fonksiyonlarının tanım kümeleri eşit midir?',
          finalAnswerLatex: 'Hayır ($(-3, 3)$ farkı)',
          steps: [
            '1. $D(f_3) = (-\\infty, -7) \\cup (-3, 3) \\cup (7, \\infty)$, $D(f_4) = (-\\infty, -7) \\cup (7, \\infty)$.',
            '2. $(-3, 3)$ aralığında $x^2 - 9 < 0$ ve $x^2 - 49 < 0$ olduğundan oranları pozitiftir ($f_3$ tanımlı), fakat $f_4$\'te her iki logaritma içi negatiftir ($f_4$ tanımsız).',
            '3. Dolayısıyla $D(f_3) \\neq D(f_4)$.',
          ],
        },
      ],
      keyTakeaway:
        '$\\log(A/B) = \\log A - \\log B$ özdeşliği yalnızca $A > 0$ ve $B > 0$ olduğu bölgede geçerlidir.',
    },
    {
      id: 'ps1-q8',
      num: 8,
      topicTag: 'Görüntü Kümesi (Range)',
      title: '6 Fonksiyonun Görüntü Kümesini Bulma',
      questionPage: 2,
      parts: [
        {
          label: 'a)',
          promptLatex: '$f:[-4, 2] \\to \\mathbb{R},\\; f(x) = x^2 + 4x + 7$',
          finalAnswerLatex: '$[3, 19]$',
          steps: [
            '1. Tam kareye tamamlayalım: $f(x) = (x + 2)^2 + 3$. Tepe noktası $x = -2 \\in [-4, 2]$ üzerindedir.',
            '2. Minimum değer $f(-2) = 3$. Uç değerler: $f(-4) = (-2)^2 + 3 = 7$, $f(2) = 4^2 + 3 = 19$.',
            '3. Sürekli parabolün görüntü kümesi $[3, 19]$ olur.',
          ],
        },
        {
          label: 'b)',
          promptLatex: '$f:\\mathbb{R} \\to \\mathbb{R},\\; f(x) = x^2 + 4x + 7$',
          finalAnswerLatex: '$[3, \\infty)$',
          steps: [
            '1. $f(x) = (x + 2)^2 + 3 \\ge 3$ ve $x \\to \\pm\\infty$ için $f(x) \\to \\infty$.',
            '2. Görüntü kümesi $[3, \\infty)$.',
          ],
        },
        {
          label: 'c)',
          promptLatex: '$f:[-6, 3] \\to \\mathbb{R},\\; f(x) = |2x + 4| - 5$',
          finalAnswerLatex: '$[-5, 5]$',
          steps: [
            '1. Kritik nokta $2x + 4 = 0 \\implies x = -2 \\in [-6, 3]$.',
            '2. Minimum: $f(-2) = -5$. Uç noktalar: $f(-6) = |-8| - 5 = 3$, $f(3) = |10| - 5 = 5$.',
            '3. Görüntü kümesi $[-5, 5]$.',
          ],
        },
        {
          label: 'd)',
          promptLatex: '$f:\\mathbb{R} \\to \\mathbb{R},\\; f(x) = |2x + 4| - 5$',
          finalAnswerLatex: '$[-5, \\infty)$',
          steps: [
            '1. $|2x + 4| \\ge 0 \\implies |2x + 4| - 5 \\ge -5$. Görüntü $[-5, \\infty)$.',
          ],
        },
        {
          label: 'e)',
          promptLatex: '$f:\\mathbb{R} \\to \\mathbb{R},\\; f(x) = |x + 4| - |x - 12|$',
          finalAnswerLatex: '$[-16, 16]$',
          steps: [
            '1. Üç bölgede inceleyelim: $x < -4$ için $(-x-4)-(-x+12) = -16$ (sabit).',
            '2. $-4 \\le x \\le 12$ için $(x+4)-(12-x) = 2x - 8$, değerleri $[-16, 16]$ aralığını doldurur.',
            '3. $x > 12$ için $(x+4)-(x-12) = 16$ (sabit). Sonuç: $[-16, 16]$.',
          ],
        },
        {
          label: 'f)',
          promptLatex: '$f:\\mathbb{R} \\to \\mathbb{R},\\; f(x) = x + |x - 1| + 1$',
          finalAnswerLatex: '$[2, \\infty)$',
          steps: [
            '1. $x < 1$ için $f(x) = x + (1 - x) + 1 = 2$ (sabit).',
            '2. $x \\ge 1$ için $f(x) = x + (x - 1) + 1 = 2x$, değeri $[2, \\infty)$ aralığını doldurur.',
            '3. Birleşim: $[2, \\infty)$.',
          ],
        },
      ],
      keyTakeaway:
        'Kapalı aralıkta parabol veya $|\\cdot|$ görüntü kümesi bulunurken uç noktaların yanı sıra mutlaka aralık içinde kalan TEPE / KRİTİK noktayı kontrol edin.',
    },
    {
      id: 'ps1-q9',
      num: 9,
      topicTag: 'Birebirlik (One-to-One)',
      title: '8 Fonksiyonun Birebir Olup Olmadığını İnceleme',
      questionPage: 2,
      parts: [
        {
          label: 'a) & b)',
          promptLatex: '$f:\\mathbb{N}\\to\\mathbb{R},\\; 2x+5$ ve $f:\\mathbb{R}\\to\\mathbb{R},\\; 2x+5$',
          finalAnswerLatex: 'İkisi de birebirdir (1–1)',
          steps: [
            '1. $f(x_1) = f(x_2) \\implies 2x_1 + 5 = 2x_2 + 5 \\implies x_1 = x_2$. Doğrusal ve eğimi sıfırdan farklı olduğu için hem $\\mathbb{N}$ hem $\\mathbb{R}$ üzerinde birebirdir.',
          ],
        },
        {
          label: 'c) & d)',
          promptLatex: '$f:\\mathbb{R}\\to\\mathbb{R}$ vs $f:[-2,\\infty)\\to\\mathbb{R}$, $f(x)=x^2+4x+7$',
          finalAnswerLatex: 'c) Birebir değil · d) Birebir',
          steps: [
            '1. $f(x) = (x+2)^2 + 3$ simetri ekseni $x = -2$\'dir.',
            '2. c) $\\mathbb{R}$ üzerinde $f(-3) = f(-1) = 4$ olduğundan birebir değildir.',
            '3. d) $[-2, \\infty)$ aralığında $(x+2)$ artandır ($x_1, x_2 \\ge -2$ ve $(x_1+2)^2 = (x_2+2)^2 \\implies x_1 = x_2$). Birebirdir.',
          ],
        },
        {
          label: 'e) & f)',
          promptLatex: '$f:\\mathbb{R}\\to\\mathbb{R}$ vs $f:[-2,\\infty)\\to\\mathbb{R}$, $f(x)=|2x+4|-5$',
          finalAnswerLatex: 'e) Birebir değil · f) Birebir',
          steps: [
            '1. e) $\\mathbb{R}$ üzerinde $f(-3) = |-2|-5 = -3$ ve $f(-1) = |2|-5 = -3$, birebir değildir.',
            '2. f) $[-2, \\infty)$ üzerinde $2x+4 \\ge 0$ olduğundan $f(x) = 2x - 1$ doğrusudur ve birebirdir.',
          ],
        },
        {
          label: 'g) & h)',
          promptLatex: '$f:\\mathbb{Q}\\to\\mathbb{R}$ ve $f:\\mathbb{R}\\to\\mathbb{R}$, $f(x)=x^3+3$',
          finalAnswerLatex: 'İkisi de birebirdir (1–1)',
          steps: [
            '1. $x_1^3 + 3 = x_2^3 + 3 \\implies x_1^3 = x_2^3 \\implies x_1 = x_2$ (gerçek ve rasyonel sayılarda küp kök tektir). İkisi de birebirdir.',
          ],
        },
      ],
      keyTakeaway:
        'Bir fonksiyonun birebirliği tanım kümesine doğrudan bağlıdır: tepe noktasının tek tarafına kısıtlanan parabol veya mutlak değer birebir hale gelir.',
    },
    {
      id: 'ps1-q10',
      num: 10,
      topicTag: 'Örtenlik (Onto)',
      title: '6 Fonksiyonun Örten Olup Olmadığını İnceleme',
      questionPage: 2,
      parts: [
        {
          label: 'a) & b)',
          promptLatex: '$f:\\mathbb{R}\\to\\mathbb{R},\\; 2x+5$ ve $f:\\mathbb{R}\\to\\mathbb{R},\\; x^3+3$',
          finalAnswerLatex: 'İkisi de örtendir (Onto)',
          steps: [
            '1. a) Her $y\\in\\mathbb{R}$ için $x = \\frac{y-5}{2} \\in \\mathbb{R}$ mevcut ve $f(x)=y$. Örtendir.',
            '2. b) Her $y\\in\\mathbb{R}$ için $x = \\sqrt[3]{y-3} \\in \\mathbb{R}$ mevcut ve $f(x)=y$. Örtendir.',
          ],
        },
        {
          label: 'c) & d)',
          promptLatex: '$f:\\mathbb{R}\\to\\mathbb{R}$ vs $f:[-2,\\infty)\\to[3,\\infty)$, $f(x)=x^2+4x+7$',
          finalAnswerLatex: 'c) Örten değil · d) Örtendir',
          steps: [
            '1. Görüntü kümesi her iki durumda $[3, \\infty)$\'dur.',
            '2. c) Değer kümesi $\\mathbb{R}$ içinde örneğin $y=0$ açıkta kalır (örten değil).',
            '3. d) Değer kümesi $[3, \\infty)$ görüntü kümesine eşit olduğundan örtendir ($x = -2 + \\sqrt{y-3} \\ge -2$).',
          ],
        },
        {
          label: 'e) & f)',
          promptLatex: '$f:[-2,\\infty)\\to\\mathbb{R}$ vs $f:[-2,\\infty)\\to(-5,\\infty)$, $f(x)=|2x+4|-5$',
          finalAnswerLatex: 'e) Örten değil · f) $x=-2$ çıktısı $-5 \\notin (-5,\\infty)$ (kısıt uyarısı!)',
          steps: [
            '1. e) Görüntü $[-5, \\infty) \\neq \\mathbb{R}$ olduğu için örten değildir.',
            '2. f) $[-2, \\infty)$ tanım kümesinde $f(-2) = -5$ iken hedef küme $(-5, \\infty)$ yazılmıştır. Teknik olarak $f(-2) = -5 \\notin (-5,\\infty)$ olduğu için hedef kümeye tam düşmez; $(-2, \\infty) \\to (-5, \\infty)$ olsaydı örten olurdu.',
          ],
        },
      ],
      keyTakeaway:
        'Örtenlik testinde hedef (değer) kümesiyle görüntü kümesinin tam olarak örtüşüp örtüşmediğine bakın.',
    },
    {
      id: 'ps1-q11',
      num: 11,
      topicTag: 'Trigonometrik Fonksiyon Grafikleri',
      title: '[0, 2π] Aralığında Trigonometrik Grafik Çizimleri (a–h)',
      questionPage: 2,
      parts: [
        {
          label: 'a)–d)',
          promptLatex: 'a) $3\\sin x+1$, b) $2\\cos x+5$, c) $3\\sin 2x+1$, d) $2\\cos 2x+5$',
          finalAnswerLatex: 'Genlik, periyot ($2\\pi$ veya $\\pi$) ve düşey ötelemelerle 5 kritik nokta',
          steps: [
            '1. a) Genlik $3$, periyot $2\\pi$, eksen $y=1$, aralık $[-2, 4]$: $(0,1), (\\pi/2,4), (\\pi,1), (3\\pi/2,-2), (2\\pi,1)$.',
            '2. b) Genlik $2$, periyot $2\\pi$, eksen $y=5$, aralık $[3, 7]$: $(0,7), (\\pi/2,5), (\\pi,3), (3\\pi/2,5), (2\\pi,7)$.',
            '3. c) Periyot $T=\\frac{2\\pi}{2}=\\pi$ ($[0,2\\pi]$ içinde 2 tam dalga), aralık $[-2, 4]$.',
            '4. d) Periyot $T=\\pi$ ($2$ tam dalga), aralık $[3, 7]$.',
          ],
        },
        {
          label: 'e)–h)',
          promptLatex: 'e) $3-\\sin x$, f) $4-2\\cos 2x$, g) $2\\sin 3x+1$, h) $\\frac{1}{2}\\cos(x-\\frac{\\pi}{3})$',
          finalAnswerLatex: 'Yansıma, frekans ve $\\pi/3$ sağa faz kayması analizi',
          steps: [
            '1. e) $-\\sin x$ ($x$-eksenine yansıma) $+ 3$ yukarı öteleme; aralık $[2, 4]$, $T=2\\pi$.',
            '2. f) $-2\\cos 2x + 4$: tepe/çukur terslenir ($x=0$\'da $2$, $x=\\pi/2$\'de $6$), $T=\\pi$, aralık $[2, 6]$.',
            '3. g) Periyot $T=\\frac{2\\pi}{3}$ ($[0,2\\pi]$ içinde 3 tam dalga), aralık $[-1, 3]$.',
            '4. h) Genlik $1/2$, periyot $2\\pi$, $\\frac{\\pi}{3}$ sağa faz kayması: maksimum $x=\\frac{\\pi}{3}$\'te $\\frac{1}{2}$, minimum $x=\\frac{4\\pi}{3}$\'te $-\\frac{1}{2}$.',
          ],
        },
      ],
      keyTakeaway:
        '$A\\sin(Bx+C)+D$ için genlik $|A|$, periyot $\\frac{2\\pi}{|B|}$, denge doğrusu $y=D$ ve görüntü $[D-|A|, D+|A|]$ olur.',
    },
    {
      id: 'ps1-q12',
      num: 12,
      topicTag: 'Ters Trigonometrik Değer Hesaplama',
      title: 'Ters Trigonometrik Bileşkeleri Hesaplama (a–f)',
      questionPage: 3,
      parts: [
        {
          label: 'a)',
          promptLatex: '$\\cos(\\arctan x)$',
          finalAnswerLatex: '$\\frac{1}{\\sqrt{1 + x^2}}$',
          steps: [
            '1. $\\theta = \\arctan x \\in (-\\frac{\\pi}{2}, \\frac{\\pi}{2})$ diyelim; $\\tan\\theta = x = \\frac{x}{1}$ ve bu bölgede $\\cos\\theta > 0$.',
            '2. Dik üçgenden hipotenüs $\\sqrt{1+x^2} \\implies \\cos\\theta = \\frac{1}{\\sqrt{1+x^2}}$.',
          ],
        },
        {
          label: 'b)',
          promptLatex: '$\\sin(2\\arccos x)$',
          finalAnswerLatex: '$2x\\sqrt{1 - x^2}$ ($|x|\\le 1$)',
          steps: [
            '1. $\\theta = \\arccos x \\in [0, \\pi]$ için $\\cos\\theta = x$ ve $\\sin\\theta = \\sqrt{1 - x^2} \\ge 0$.',
            '2. Yarım/iki kat açı formülü: $\\sin(2\\theta) = 2\\sin\\theta\\cos\\theta = 2x\\sqrt{1 - x^2}$.',
          ],
        },
        {
          label: 'c)',
          promptLatex: '$\\cos\\left(\\arctan\\frac{3}{4} - \\arctan\\frac{5}{12}\\right)$',
          finalAnswerLatex: '$\\frac{63}{65}$',
          steps: [
            '1. $\\alpha = \\arctan\\frac{3}{4}$ (3–4–5 üçgeni: $\\cos\\alpha = \\frac{4}{5}, \\sin\\alpha = \\frac{3}{5}$).',
            '2. $\\beta = \\arctan\\frac{5}{12}$ (5–12–13 üçgeni: $\\cos\\beta = \\frac{12}{13}, \\sin\\beta = \\frac{5}{13}$).',
            '3. $\\cos(\\alpha - \\beta) = \\cos\\alpha\\cos\\beta + \\sin\\alpha\\sin\\beta = \\frac{4}{5}\\cdot\\frac{12}{13} + \\frac{3}{5}\\cdot\\frac{5}{13} = \\frac{48+15}{65} = \\frac{63}{65}$.',
          ],
        },
        {
          label: 'd)',
          promptLatex: '$\\tan\\left(\\arccos x - 2\\arcsin\\sqrt{x}\\right)$',
          finalAnswerLatex: '$\\frac{(1 - 2x)\\sqrt{1-x^2} - 2x\\sqrt{x(1-x)}}{x(1 - 2x) + 2\\sqrt{x(1-x)(1-x^2)}}$ ($x \\in [0,1]$)',
          steps: [
            '1. $\\alpha = \\arccos x$ ($0 \\le x \\le 1$) için $\\cos\\alpha = x, \\sin\\alpha = \\sqrt{1-x^2}, \\tan\\alpha = \\frac{\\sqrt{1-x^2}}{x}$.',
            '2. $\\beta = \\arcsin\\sqrt{x}$ için $\\sin\\beta = \\sqrt{x}, \\cos\\beta = \\sqrt{1-x}$. Buradan $\\cos(2\\beta) = 1 - 2\\sin^2\\beta = 1 - 2x$ ve $\\sin(2\\beta) = 2\\sqrt{x(1-x)}$, yani $\\tan(2\\beta) = \\frac{2\\sqrt{x(1-x)}}{1-2x}$.',
            '3. $\\tan(\\alpha - 2\\beta) = \\frac{\\tan\\alpha - \\tan 2\\beta}{1 + \\tan\\alpha\\tan 2\\beta} = \\frac{(1-2x)\\sqrt{1-x^2} - 2x\\sqrt{x(1-x)}}{x(1-2x) + 2\\sqrt{x(1-x)(1-x^2)}}$.',
          ],
        },
        {
          label: 'e)',
          promptLatex: '$\\tan\\left(\\frac{17\\pi}{2} - 2\\arcsin x\\right)$',
          finalAnswerLatex: '$\\frac{1 - 2x^2}{2x\\sqrt{1 - x^2}}$',
          steps: [
            '1. $\\frac{17\\pi}{2} = 8\\pi + \\frac{\\pi}{2}$ ve $\\tan$ periyodu $\\pi$ olduğundan $\\tan\\left(\\frac{17\\pi}{2} - \\theta\\right) = \\tan\\left(\\frac{\\pi}{2} - \\theta\\right) = \\cot\\theta$.',
            '2. $\\alpha = \\arcsin x$ dersek $\\sin\\alpha = x, \\cos\\alpha = \\sqrt{1-x^2}$.',
            '3. $\\cot(2\\alpha) = \\frac{\\cos 2\\alpha}{\\sin 2\\alpha} = \\frac{1 - 2\\sin^2\\alpha}{2\\sin\\alpha\\cos\\alpha} = \\frac{1 - 2x^2}{2x\\sqrt{1 - x^2}}$ ($x \\neq 0, \\pm 1$).',
          ],
        },
        {
          label: 'f)',
          promptLatex: '$\\cot(\\operatorname{arcsec} x)$',
          finalAnswerLatex: '$\\frac{\\operatorname{sgn}(x)}{\\sqrt{x^2 - 1}}$ ($|x| > 1$)',
          steps: [
            '1. $\\theta = \\operatorname{arcsec} x \\in [0, \\pi/2) \\cup (\\pi/2, \\pi]$ için $\\cos\\theta = \\frac{1}{x}$ ve $\\sin\\theta = \\sqrt{1 - \\frac{1}{x^2}} = \\frac{\\sqrt{x^2-1}}{|x|} > 0$.',
            '2. $\\cot\\theta = \\frac{\\cos\\theta}{\\sin\\theta} = \\frac{1/x}{\\sqrt{x^2-1}/|x|} = \\frac{|x|}{x\\sqrt{x^2-1}} = \\frac{\\operatorname{sgn}(x)}{\\sqrt{x^2-1}}$.',
          ],
        },
      ],
      keyTakeaway:
        'Her ters trigonometrik ifadeye bir $\\theta$ açısı adı verip dik üçgen ve değer aralığı işaretini kontrol ederek çözün.',
    },
    {
      id: 'ps1-q13',
      num: 13,
      topicTag: 'Ters Trigonometrik Özdeşlik İspatları',
      title: 'Ters Trigonometrik Toplam Formüllerini İspatlama (a–c)',
      questionPage: 3,
      parts: [
        {
          label: 'a)',
          promptLatex: '$\\arcsin x + \\arcsin y = \\arcsin\\left(x\\sqrt{1-y^2} + y\\sqrt{1-x^2}\\right)$',
          finalAnswerLatex: '$\\sin(\\alpha+\\beta) = x\\sqrt{1-y^2} + y\\sqrt{1-x^2}$ (Ana dalda eşit)',
          steps: [
            '1. $\\alpha = \\arcsin x$ ve $\\beta = \\arcsin y$ diyelim ($\\alpha, \\beta \\in [-\\pi/2, \\pi/2]$). Bu aralıkta $\\cos\\alpha = \\sqrt{1-x^2} \\ge 0$ ve $\\cos\\beta = \\sqrt{1-y^2} \\ge 0$.',
            '2. $\\sin(\\alpha + \\beta) = \\sin\\alpha\\cos\\beta + \\cos\\alpha\\sin\\beta = x\\sqrt{1-y^2} + y\\sqrt{1-x^2}$.',
            '3. $\\alpha + \\beta \\in [-\\pi/2, \\pi/2]$ ise ($xy \\le 0$ veya $x^2+y^2\\le 1$) her iki tarafın $\\arcsin$\'i alınarak eşitlik doğrudan sağlanır.',
          ],
        },
        {
          label: 'b)',
          promptLatex: '$\\arccos x + \\arccos y = \\arccos\\left(xy - \\sqrt{(1-x^2)(1-y^2)}\\right)$',
          finalAnswerLatex: '$\\cos(\\alpha+\\beta) = xy - \\sqrt{(1-x^2)(1-y^2)}$ (Ana dalda eşit)',
          steps: [
            '1. $\\alpha = \\arccos x, \\beta = \\arccos y \\in [0, \\pi]$ için $\\sin\\alpha = \\sqrt{1-x^2} \\ge 0, \\sin\\beta = \\sqrt{1-y^2} \\ge 0$.',
            '2. $\\cos(\\alpha + \\beta) = \\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta = xy - \\sqrt{(1-x^2)(1-y^2)}$.',
            '3. $\\alpha + \\beta \\in [0, \\pi]$ şartı ($x + y \\ge 0$) sağlandığında $\\arccos$ uygulayarak özdeşlik elde edilir.',
          ],
        },
        {
          label: 'c)',
          promptLatex: '$\\arctan x + \\arctan y = \\arctan\\left(\\frac{x+y}{1-xy}\\right)$',
          finalAnswerLatex: '$\\tan(\\alpha+\\beta) = \\frac{x+y}{1-xy}$ ($xy < 1$)',
          steps: [
            '1. $\\alpha = \\arctan x, \\beta = \\arctan y \\in (-\\pi/2, \\pi/2)$ diyelim.',
            '2. $\\tan(\\alpha + \\beta) = \\frac{\\tan\\alpha + \\tan\\beta}{1 - \\tan\\alpha\\tan\\beta} = \\frac{x + y}{1 - xy}$.',
            '3. $xy < 1$ iken $\\alpha + \\beta \\in (-\\pi/2, \\pi/2)$ kaldığından $\\alpha + \\beta = \\arctan\\left(\\frac{x+y}{1-xy}\\right)$ olur.',
          ],
        },
      ],
      keyTakeaway:
        'Ters trigonometrik toplam ispatları $\\sin(\\alpha+\\beta)$, $\\cos(\\alpha+\\beta)$ ve $\\tan(\\alpha+\\beta)$ toplam formülleriyle yapılır.',
    },
    {
      id: 'ps1-q14',
      num: 14,
      topicTag: 'Trigonometrik Sadeleştirme',
      title: 'Dönüşüm Formülleri ile Sadeleştirme (a–c)',
      questionPage: 3,
      parts: [
        {
          label: 'a)',
          promptLatex: '$\\frac{\\sin 5x + \\sin 9x}{\\cos 5x + \\cos 9x}$',
          finalAnswerLatex: '$\\tan 7x$',
          steps: [
            '1. Toplam–çarpım formülleri: $\\sin 9x + \\sin 5x = 2\\sin 7x\\cos 2x$, $\\cos 9x + \\cos 5x = 2\\cos 7x\\cos 2x$.',
            '2. Oranlarsak $2\\cos 2x$ sadeleşir: $\\frac{\\sin 7x}{\\cos 7x} = \\tan 7x$.',
          ],
        },
        {
          label: 'b)',
          promptLatex: '$\\frac{\\sin 5x + \\sin 7x + \\sin 9x}{\\cos 5x + \\cos 7x + \\cos 9x}$',
          finalAnswerLatex: '$\\tan 7x$',
          steps: [
            '1. $5x$ ve $9x$ terimlerini eşleştirelim: $\\sin 7x(2\\cos 2x + 1)$ ve payda $\\cos 7x(2\\cos 2x + 1)$.',
            '2. $(2\\cos 2x + 1)$ ortak çarpanları sadeleşir $\\implies \\frac{\\sin 7x}{\\cos 7x} = \\tan 7x$.',
          ],
        },
        {
          label: 'c)',
          promptLatex: '$\\frac{\\cos^2(x+y) - \\cos^2(x-y)}{\\sin 2x \\cdot \\sin 2y}$',
          finalAnswerLatex: '$-1$',
          steps: [
            '1. İki kare farkı veya özdeşlik: $\\cos^2 A - \\cos^2 B = (\\cos A - \\cos B)(\\cos A + \\cos B) = -\\sin(A+B)\\sin(A-B)$.',
            '2. $A = x+y, B = x-y$ için $A+B = 2x$ ve $A-B = 2y$, yani pay $-\\sin(2x)\\sin(2y)$ olur.',
            '3. Paydaya bölünce sonuç $-1$ bulunur.',
          ],
        },
      ],
      keyTakeaway:
        'Açıların ortalaması eşit olan çiftleri ($5x$ ve $9x$ gibi) eşleştirmek toplam-çarpım formüllerinde her zaman sadeleşen ortak çarpan üretir.',
    },
    {
      id: 'ps1-q15',
      num: 15,
      topicTag: 'Trigonometrik Denklemler',
      title: '7 Trigonometrik Denklemi Çözme (a–g)',
      questionPage: 3,
      parts: [
        {
          label: 'a)',
          promptLatex: '$\\sin 6x + \\sin 2x = \\cos 2x$',
          finalAnswerLatex: '$x = \\frac{\\pi}{4} + \\frac{k\\pi}{2}$, $\\frac{\\pi}{24}+\\frac{k\\pi}{2}$, $\\frac{5\\pi}{24}+\\frac{k\\pi}{2}$ ($k\\in\\mathbb{Z}$)',
          steps: [
            '1. $\\sin 6x + \\sin 2x = 2\\sin 4x\\cos 2x$. Denklem: $\\cos 2x(2\\sin 4x - 1) = 0$.',
            '2. $\\cos 2x = 0 \\implies 2x = \\frac{\\pi}{2} + k\\pi \\implies x = \\frac{\\pi}{4} + \\frac{k\\pi}{2}$.',
            '3. $\\sin 4x = \\frac{1}{2} \\implies 4x = \\frac{\\pi}{6} + 2k\\pi$ veya $\\frac{5\\pi}{6} + 2k\\pi \\implies x = \\frac{\\pi}{24} + \\frac{k\\pi}{2}$ veya $\\frac{5\\pi}{24} + \\frac{k\\pi}{2}$.',
          ],
        },
        {
          label: 'b)',
          promptLatex: '$\\sin 4x + \\sin 3x = \\cos 4x + \\cos 3x$',
          finalAnswerLatex: '$x = \\pi + 2k\\pi$ veya $x = \\frac{\\pi}{14} + \\frac{2k\\pi}{7}$ ($k\\in\\mathbb{Z}$)',
          steps: [
            '1. Toplam-çarpım: $2\\sin\\frac{7x}{2}\\cos\\frac{x}{2} = 2\\cos\\frac{7x}{2}\\cos\\frac{x}{2}$.',
            '2. $\\cos\\frac{x}{2} = 0 \\implies \\frac{x}{2} = \\frac{\\pi}{2} + k\\pi \\implies x = \\pi + 2k\\pi$.',
            '3. $\\sin\\frac{7x}{2} = \\cos\\frac{7x}{2} \\implies \\tan\\frac{7x}{2} = 1 \\implies \\frac{7x}{2} = \\frac{\\pi}{4} + k\\pi \\implies x = \\frac{\\pi}{14} + \\frac{2k\\pi}{7}$.',
          ],
        },
        {
          label: 'c)',
          promptLatex: '$\\cos 2x + \\cos x + 1 = 0$',
          finalAnswerLatex: '$x = \\frac{\\pi}{2} + k\\pi$ veya $x = \\pm\\frac{2\\pi}{3} + 2k\\pi$',
          steps: [
            '1. $\\cos 2x = 2\\cos^2 x - 1$ yazarsak $2\\cos^2 x + \\cos x = 0 \\implies \\cos x(2\\cos x + 1) = 0$.',
            '2. $\\cos x = 0 \\implies x = \\frac{\\pi}{2} + k\\pi$; $\\cos x = -\\frac{1}{2} \\implies x = \\pm\\frac{2\\pi}{3} + 2k\\pi$.',
          ],
        },
        {
          label: 'd)',
          promptLatex: '$\\tan x + 2\\cot x = 3$',
          finalAnswerLatex: '$x = \\frac{\\pi}{4} + k\\pi$ veya $x = \\arctan 2 + k\\pi$',
          steps: [
            '1. $u = \\tan x$ diyelim ($\\sin x\\cos x \\neq 0$): $u + \\frac{2}{u} = 3 \\implies u^2 - 3u + 2 = 0 \\implies (u-1)(u-2) = 0$.',
            '2. $\\tan x = 1 \\implies x = \\frac{\\pi}{4} + k\\pi$; $\\tan x = 2 \\implies x = \\arctan 2 + k\\pi$.',
          ],
        },
        {
          label: 'e)',
          promptLatex: '$-7\\cos^2 x - 3\\sin 2x + 8 = 0$',
          finalAnswerLatex: '$x = \\arctan\\left(\\frac{1}{4}\\right) + k\\pi$ veya $x = \\arctan\\left(\\frac{1}{2}\\right) + k\\pi$',
          steps: [
            '1. $8 = 8(\\sin^2 x + \\cos^2 x)$ ve $\\sin 2x = 2\\sin x\\cos x$ yazalım:',
            '2. $-7\\cos^2 x - 6\\sin x\\cos x + 8\\sin^2 x + 8\\cos^2 x = 0 \\implies 8\\sin^2 x - 6\\sin x\\cos x + \\cos^2 x = 0$.',
            '3. Çarpanlara ayıralım: $(4\\sin x - \\cos x)(2\\sin x - \\cos x) = 0$.',
            '4. Buradan $\\tan x = \\frac{1}{4}$ veya $\\tan x = \\frac{1}{2} \\implies x = \\arctan(\\frac{1}{4}) + k\\pi$ veya $x = \\arctan(\\frac{1}{2}) + k\\pi$.',
          ],
        },
        {
          label: 'f)',
          promptLatex: '$2\\cos^2 x - 5\\sin x = 4$',
          finalAnswerLatex: '$x = -\\frac{\\pi}{6} + 2k\\pi$ veya $x = \\frac{7\\pi}{6} + 2k\\pi$',
          steps: [
            '1. $\\cos^2 x = 1 - \\sin^2 x$ yazalım: $2(1 - \\sin^2 x) - 5\\sin x - 4 = 0 \\implies 2\\sin^2 x + 5\\sin x + 2 = 0$.',
            '2. $(2\\sin x + 1)(\\sin x + 2) = 0$. $\\sin x = -2$ mümkün değil.',
            '3. $\\sin x = -\\frac{1}{2} \\implies x = -\\frac{\\pi}{6} + 2k\\pi$ veya $\\frac{7\\pi}{6} + 2k\\pi$.',
          ],
        },
        {
          label: 'g)',
          promptLatex: '$\\sin 5x\\sin 7x + \\cos 5x\\cos 7x = 4\\sin x\\cos x$',
          finalAnswerLatex: '$x = \\frac{1}{2}\\arctan\\left(\\frac{1}{2}\\right) + \\frac{k\\pi}{2}$',
          steps: [
            '1. Sol taraf $\\cos(7x - 5x) = \\cos(2x)$, sağ taraf $2(2\\sin x\\cos x) = 2\\sin(2x)$.',
            '2. $\\cos(2x) = 2\\sin(2x) \\implies \\tan(2x) = \\frac{1}{2}$ ($\\cos 2x \\neq 0$).',
            '3. $2x = \\arctan(\\frac{1}{2}) + k\\pi \\implies x = \\frac{1}{2}\\arctan\\left(\\frac{1}{2}\\right) + \\frac{k\\pi}{2}$.',
          ],
        },
      ],
      keyTakeaway:
        '$-7\\cos^2 x - 3\\sin 2x + 8 = 0$ gibi homojenleşebilir denklemlerde sabiti $8(\\sin^2 x + \\cos^2 x)$ yazıp $\\cos^2 x$\'e bölerek $\\tan x$ cinsinden ikinci dereceden denkleme çevirin.',
    },
  ],
};
