import { MAT101PastMidtermPaper } from '../types/mat101';
import { R2_BASE_URL } from '../utils/pdfLoader';

export const MAT101_MIDTERMS_2627: MAT101PastMidtermPaper[] = [
  {
    id: '26-27-a',
    yearLabel: '2026–2027 Güz Vizesi',
    groupLabel: 'Grup A',
    examDate: '20.11.2026 · 17:00',
    durationMin: 90,
    pdfFile: 'midterm-26.pdf',
    pdfUrl: `${R2_BASE_URL}/midterm-26.pdf`,
    pdfLabel: 'MATH101 2026-27 Midterm (A & B)',
    hasHandwrittenKey: false,
    summaryNote:
      '15 çoktan seçmeli soru (her biri 7 puan, PDF s. 1–2). Tam değer/signum tanım kümesi, bileşke fonksiyon, IVT, zincir-bölüm-logaritmik türev, 1−cos(x−1) limiti, ∞/∞ köklü limit, |2−f(−x)| grafik dönüşümü, teğet/normal ve sin²x n. türevi.',
    questions: [
      {
        num: 1,
        type: 'mcq',
        topicTag: 'Tanım Kümesi (Tam Değer & Signum)',
        questionLatex:
          'Which of the following is the domain of the function $f(x) = \\dfrac{\\sqrt{4 - \\lfloor x \\rfloor}}{\\operatorname{sgn}(x) + 1}$ ?',
        options: ['$(0, 5)$', '$[0, 4]$', '$[0, 5)$', '$(-\\infty, 4)$', '$(0, \\infty)$'],
        correctIndex: 2,
        correctLabel: 'C',
        questionPage: 1,
        stepByStepSolution: [
          '1. Karekök içi negatif olamaz: $4 - \\lfloor x \\rfloor \\ge 0 \\implies \\lfloor x \\rfloor \\le 4$. Tam değer tanımından $\\lfloor x \\rfloor \\le 4 \\iff x < 5$.',
          '2. Payda sıfır olamaz: $\\operatorname{sgn}(x) + 1 \\neq 0 \\implies \\operatorname{sgn}(x) \\neq -1$.',
          '3. $\\operatorname{sgn}(x) = -1$ yalnızca $x < 0$ için gerçekleştiğinden $x \\ge 0$ olmalıdır ($x = 0$ için $\\operatorname{sgn}(0) + 1 = 1 \\neq 0$).',
          '4. İki koşulun kesişimi: $0 \\le x < 5$, yani $[0, 5)$.',
        ],
        keyTakeaway:
          '$\\lfloor x \\rfloor \\le n$ eşitsizliğinin çözümü $x \\le n$ değil $x < n + 1$ aralığıdır; ayrıca $\\operatorname{sgn}(0) = 0$ olduğu için $x = 0$ paydayı sıfır yapmaz.',
      },
      {
        num: 2,
        type: 'mcq',
        topicTag: 'Bileşke Fonksiyon & Signum',
        questionLatex:
          'Given the functions $f(x) = |x + 1|$ and $g(x) = \\operatorname{sgn}(x)$, which of the following statements are true?\n\nI) $(f \\circ g)(x) = |\\operatorname{sgn}(x + 1)|$\nII) $(g \\circ f)(x) = \\operatorname{sgn}(|x + 1|)$\nIII) $(f \\circ g)(0) = 1$',
        options: ['Only I', 'Only III', 'I and II', 'II and III', 'I, II and III'],
        correctIndex: 3,
        correctLabel: 'D',
        questionPage: 1,
        stepByStepSolution: [
          '1. $(f \\circ g)(x) = f(g(x)) = |g(x) + 1| = |\\operatorname{sgn}(x) + 1|$. Önerme I\'de $|\\operatorname{sgn}(x + 1)|$ yazıldığı için **I yanlıştır** (örneğin $x = -1$ için $|\\operatorname{sgn}(-1)+1| = 0$ iken $|\\operatorname{sgn}(0)| = 0$, fakat $x = -0.5$ için $|{-1}+1|=0 \\neq |\\operatorname{sgn}(0.5)|=1$).',
          '2. $(g \\circ f)(x) = g(f(x)) = \\operatorname{sgn}(|x + 1|)$ olduğundan **II doğrudur**.',
          '3. $(f \\circ g)(0) = |\\operatorname{sgn}(0) + 1| = |0 + 1| = 1$ olduğundan **III doğrudur**.',
          '4. Doğru ifadeler II ve III\'tür.',
        ],
        keyTakeaway:
          'Bileşkede $(f \\circ g)(x) = f(g(x))$ içtekinin sonucunu $f$\'teki $x$ yerine koyar; $\\operatorname{sgn}(x)+1$ ile $\\operatorname{sgn}(x+1)$ karıştırılmamalıdır.',
      },
      {
        num: 3,
        type: 'mcq',
        topicTag: 'Ara Değer Teoremi (IVT)',
        questionLatex:
          'Let $f$ be a continuous function on $[0, 3]$ such that $f(0) = 5,\\; f(3) = -2$. Which of the following statements is **necessarily true**?',
        options: [
          'There exists $c \\in (0, 3)$ such that $f(c) = 6$.',
          'There exists $c \\in (0, 3)$ such that $f(c) = 1$.',
          'There exists $c \\in (0, 3)$ such that $f(c) = -3$.',
          'The equation $f(x) = 0$ has exactly one solution in $(0, 3)$.',
          'The function $f$ is strictly decreasing on $[0, 3]$.',
        ],
        correctIndex: 1,
        correctLabel: 'B',
        questionPage: 1,
        stepByStepSolution: [
          '1. $f$ fonksiyonu $[0, 3]$ kapalı aralığında sürekli olduğundan Ara Değer Teoremi (IVT) uygulanabilir.',
          '2. Uç değerler $f(0) = 5$ ve $f(3) = -2$\'dir; bu nedenle $f$, $(-2, 5)$ aralığındaki her değeri $(0, 3)$ içinde en az bir $c$ noktasında alır.',
          '3. $1 \\in (-2, 5)$ olduğu için $f(c) = 1$ olacak biçimde bir $c \\in (0, 3)$ mutlaka vardır.',
          '4. $6$ ve $-3$ bu aralığın dışındadır; tek kök veya kesin azalanlık ise süreklilikle garanti edilemez.',
        ],
        keyTakeaway:
          'IVT yalnızca $[a, b]$ uç değerleri arasındaki sayıların en az bir kez alındığını garanti eder; aralık dışı değerler veya teklik garanti edilmez.',
      },
      {
        num: 4,
        type: 'mcq',
        topicTag: 'Türev Kuralları (Bölüm & Zincir)',
        questionLatex:
          'Let $f$ and $g$ be differentiable functions satisfying $f(2) = 4,\\; f\'(2) = -1,\\; g(1) = 2,\\; g\'(1) = 3$. If $h(x) = \\dfrac{f(x g(x))}{g(x)}$, find $h\'(1)$.',
        options: ['$-\\frac{11}{2}$', '$-\\frac{7}{2}$', '$-\\frac{5}{2}$', '$\\frac{11}{2}$', 'None'],
        correctIndex: 0,
        correctLabel: 'A',
        questionPage: 1,
        stepByStepSolution: [
          '1. İç ifadeye $u(x) = x g(x)$ diyelim: $u(1) = 1 \\cdot g(1) = 2$ ve çarpım kuralıyla $u\'(x) = g(x) + x g\'(x) \\implies u\'(1) = 2 + 1 \\cdot 3 = 5$.',
          '2. Bölüm kuralı ile: $h\'(x) = \\dfrac{f\'(u(x)) u\'(x) g(x) - f(u(x)) g\'(x)}{[g(x)]^2}$.',
          '3. $x = 1$ yerine koyalım: $h\'(1) = \\dfrac{f\'(2) \\cdot 5 \\cdot g(1) - f(2) \\cdot g\'(1)}{[g(1)]^2} = \\dfrac{(-1)(5)(2) - (4)(3)}{2^2}$.',
          '4. $h\'(1) = \\dfrac{-10 - 12}{4} = -\\dfrac{22}{4} = -\\dfrac{11}{2}$.',
        ],
        keyTakeaway:
          'Bileşke içinde çarpım ($f(xg(x))$) varken önce $u(x) = x g(x)$ için $u(1)$ ve $u\'(1)$ değerlerini ayrı hesaplamak işlem hatasını önler.',
      },
      {
        num: 5,
        type: 'mcq',
        topicTag: 'Türev Kuralları (Çarpım & Üstel/Log)',
        questionLatex:
          'Find the derivative of $f(x) = (1 + x^2) \\ln\\left(\\dfrac{e^{\\sin x}}{\\sqrt{1 + x^2}}\\right)$.',
        options: [
          '$2x \\sin x + (1 + x^2) \\cos x - x \\ln(1 + x^2) - x$',
          '$2x \\sin x + (1 + x^2) \\cos x - x \\ln(1 + x^2) + x$',
          '$2x \\cos x + (1 + x^2) \\sin x - x \\ln(1 + x^2) - x$',
          '$2x \\sin x + (1 + x^2) \\cos x + x \\ln(1 + x^2) - x$',
          'None',
        ],
        correctIndex: 0,
        correctLabel: 'A',
        questionPage: 1,
        stepByStepSolution: [
          '1. Önce logaritma kurallarıyla sadeleştirelim: $\\ln\\left(\\dfrac{e^{\\sin x}}{(1+x^2)^{1/2}}\\right) = \\sin x - \\dfrac{1}{2}\\ln(1 + x^2)$.',
          '2. Böylece $f(x) = (1 + x^2)\\sin x - \\dfrac{1}{2}(1 + x^2)\\ln(1 + x^2)$ olur.',
          '3. İlk terimin türevi: $2x \\sin x + (1 + x^2)\\cos x$.',
          '4. İkinci terimin türevi: $-\\dfrac{1}{2}\\left[2x\\ln(1+x^2) + (1+x^2)\\dfrac{2x}{1+x^2}\\right] = -x\\ln(1+x^2) - x$.',
          '5. Birleştirirsek: $f\'(x) = 2x \\sin x + (1 + x^2) \\cos x - x \\ln(1 + x^2) - x$.',
        ],
        keyTakeaway:
          '$\\ln\\left(\\frac{e^A}{\\sqrt{B}}\\right)$ yapısını türev almadan önce $A - \\frac{1}{2}\\ln B$ biçiminde açmak zincir kuralını son derece basitleştirir.',
      },
      {
        num: 6,
        type: 'mcq',
        topicTag: 'Trigonometrik Limitler & Çarpanlara Ayırma',
        questionLatex:
          'Evaluate $\\lim_{x \\to 1} \\dfrac{(1 - \\cos(x - 1))(x^2 + 1)}{x^3 - 3x + 2} = ?$',
        options: ['$0$', '$1$', '$\\frac{1}{3}$', '$\\frac{1}{4}$', 'Does not exist'],
        correctIndex: 2,
        correctLabel: 'C',
        questionPage: 1,
        stepByStepSolution: [
          '1. Payda $x = 1$ için $0$ olur; çarpanlara ayıralım: $x^3 - 3x + 2 = (x - 1)(x^2 + x - 2) = (x - 1)^2(x + 2)$.',
          '2. İfadeyi ayıralım: $\\lim_{x \\to 1} \\dfrac{1 - \\cos(x - 1)}{(x - 1)^2} \\cdot \\dfrac{x^2 + 1}{x + 2}$.',
          '3. $u = x - 1 \\to 0$ için $\\lim_{u \\to 0} \\dfrac{1 - \\cos u}{u^2} = \\dfrac{1}{2}$.',
          '4. İkinci çarpan $x = 1$\'de $\\dfrac{1^2 + 1}{1 + 2} = \\dfrac{2}{3}$ değerini alır.',
          '5. Çarpım: $\\dfrac{1}{2} \\cdot \\dfrac{2}{3} = \\dfrac{1}{3}$.',
        ],
        keyTakeaway:
          '$\\lim_{u \\to 0} \\frac{1 - \\cos u}{u^2} = \\frac{1}{2}$ temel kalıbını yakalamak için paydadaki polinomda $(x - 1)^2$ çift katlı kökünü çarpanlara ayırın.',
      },
      {
        num: 7,
        type: 'mcq',
        topicTag: 'Eşlenik & Trigonometrik Limit',
        questionLatex:
          'Evaluate $\\lim_{x \\to 0} \\dfrac{\\sqrt{25 + x^2} - 5}{x \\sin x} = ?$',
        options: ['$-\\frac{1}{5}$', '$\\frac{1}{10}$', '$\\frac{1}{25}$', '$0$', 'Does not exist'],
        correctIndex: 1,
        correctLabel: 'B',
        questionPage: 1,
        stepByStepSolution: [
          '1. $0/0$ belirsizliğinde payı eşleniği $\\sqrt{25 + x^2} + 5$ ile çarpalım: $(\\sqrt{25 + x^2})^2 - 25 = x^2$.',
          '2. İfade $\\dfrac{x^2}{x \\sin x \\left(\\sqrt{25 + x^2} + 5\\right)} = \\dfrac{x}{\\sin x} \\cdot \\dfrac{1}{\\sqrt{25 + x^2} + 5}$ olur.',
          '3. $x \\to 0$ iken $\\dfrac{x}{\\sin x} \\to 1$ ve $\\dfrac{1}{\\sqrt{25} + 5} = \\dfrac{1}{10}$ olur.',
        ],
        keyTakeaway:
          'Köklü $0/0$ belirsizliğinde eşlenik çarpımı $x^2$ üretir; paydadaki $x \\sin x$ ile bir $x$ sadeleşip kalan $\\frac{x}{\\sin x}$ $1$\'e gider.',
      },
      {
        num: 8,
        type: 'mcq',
        topicTag: 'Tek Taraflı Limit & Signum',
        questionLatex:
          'Evaluate $\\lim_{x \\to 3} \\dfrac{|3x - 2| \\operatorname{sgn}(x^2 - 9)}{|x - 3|} = ?$',
        options: ['$7$', '$6$', '$5$', '$0$', 'Does not exist'],
        correctIndex: 4,
        correctLabel: 'E',
        questionPage: 2,
        stepByStepSolution: [
          '1. $x \\to 3^+$ iken $x^2 - 9 > 0$ olduğundan $\\operatorname{sgn}(x^2 - 9) = +1$ ve $|3x - 2| \\to 7$\'dir. Payda $|x - 3| \\to 0^+$ olduğu için sağ limit $+\\infty$ olur.',
          '2. $x \\to 3^-$ iken $x^2 - 9 < 0$ olduğundan $\\operatorname{sgn}(x^2 - 9) = -1$ ve $|x - 3| \\to 0^+$ olduğu için sol limit $-\\infty$ olur.',
          '3. Sağ ve sol davranışlar sonsuza zıt işaretlerle gittiğinden limit mevcut değildir (Does not exist).',
        ],
        keyTakeaway:
          'Pay sıfıra gitmezken ($|3x - 2| \\to 7$) payda $0^+$\'a gidiyorsa ifade $\\pm\\infty$ ıraksar; üstelik $\\operatorname{sgn}(x^2 - 9)$ $x = 3$\'te işaret değiştirir.',
      },
      {
        num: 9,
        type: 'mcq',
        topicTag: 'Süreklilik & Sıçrama Süreksizliği',
        questionLatex:
          'Let $f$ be a function defined by\n$$f(x) = \\begin{cases} \\operatorname{sgn}\\left(\\dfrac{x - 1}{|x - 1|}\\right), & x < 1 \\\\ x^2 - 2x + 1, & x \\ge 1 \\end{cases}$$\nWhich one of the following statements is true?',
        options: [
          '$f$ is continuous at $x = 1$.',
          '$f$ has a removable discontinuity at $x = 1$.',
          '$f$ is discontinuous at every point in its domain.',
          '$f$ has a jump discontinuity at $x = 1$.',
          '$\\lim_{x \\to 1} f(x)$ exists.',
        ],
        correctIndex: 3,
        correctLabel: 'D',
        questionPage: 2,
        stepByStepSolution: [
          '1. $x < 1$ için $x - 1 < 0$ olduğundan $|x - 1| = -(x - 1)$ ve $\\dfrac{x - 1}{|x - 1|} = -1$ olur.',
          '2. Bu nedenle sol limit $\\lim_{x \\to 1^-} f(x) = \\operatorname{sgn}(-1) = -1$\'dir.',
          '3. Sağ limit ve fonksiyon değeri: $\\lim_{x \\to 1^+} f(x) = f(1) = 1^2 - 2(1) + 1 = 0$.',
          '4. Sol limit ($-1$) ve sağ limit ($0$) sonlu fakat birbirine eşit olmadığından $x = 1$\'de **sıçrama süreksizliği (jump discontinuity)** vardır.',
        ],
        keyTakeaway:
          'Sağ ve sol limitler farklı iki sonlu sayıysa süreksizlik türü sıçrama süreksizliğidir (jump discontinuity).',
      },
      {
        num: 10,
        type: 'mcq',
        topicTag: 'Süreklilik Teorisi (Uç Değer Teoremi)',
        questionLatex:
          'Which one of the following statements is **always true**?',
        options: [
          'If a function is continuous at $c$, then it must be differentiable at $c$.',
          'If $f$ and $g$ are discontinuous at $c$, then $f + g$ must also be discontinuous at $c$.',
          'If $f$ is continuous at $c$, then $1/f$ is always continuous at $c$.',
          'If $\\lim_{x \\to c} f(x)$ exists, then $f$ must be continuous at $c$.',
          'If $f$ is continuous on $[a, b]$, then it must attain both a maximum and a minimum value on $[a, b]$.',
        ],
        correctIndex: 4,
        correctLabel: 'E',
        questionPage: 2,
        stepByStepSolution: [
          '1. (a) Yanlış: $|x|$ sürekli ama $x = 0$\'da türevli değildir.',
          '2. (b) Yanlış: $f(x) = \\operatorname{sgn}(x)$ ve $g(x) = -\\operatorname{sgn}(x)$ süreksizken $f + g = 0$ süreklidir.',
          '3. (c) Yanlış: $f(c) = 0$ ise $1/f$ tanımsızdır.',
          '4. (d) Yanlış: Kaldırılabilir süreksizlikte limit vardır ama $f(c)$ limite eşit olmayabilir.',
          '5. (e) Doğru: Uç Değer Teoremi (Extreme Value Theorem) gereği kapalı $[a, b]$ aralığında sürekli her fonksiyon bu aralıkta mutlak maksimum ve mutlak minimum değerine ulaşır.',
        ],
        keyTakeaway:
          'Uç Değer Teoremi için iki şart vardır: fonksiyon sürekli olmalı ve aralık **kapalı** $[a, b]$ olmalıdır.',
      },
      {
        num: 11,
        type: 'mcq',
        topicTag: 'Sonsuzda Limit (Köklü Eşlenik)',
        questionLatex:
          'Evaluate the following limit:\n$$\\lim_{x \\to \\infty} \\dfrac{\\sqrt{4x^2 + 3x} - 2x}{\\sqrt{9x^2 + 4x} - 3x}$$',
        options: ['$\\frac{3}{4}$', '$\\frac{9}{8}$', '$\\frac{4}{3}$', '$\\frac{3}{2}$', 'None'],
        correctIndex: 1,
        correctLabel: 'B',
        questionPage: 2,
        stepByStepSolution: [
          '1. Hem pay hem payda $\\infty - \\infty$ belirsizliği taşır; ikisini de eşlenikleriyle çarpalım.',
          '2. Pay: $\\sqrt{4x^2 + 3x} - 2x = \\dfrac{3x}{\\sqrt{4x^2 + 3x} + 2x}$. $x > 0$ ile bölersek $\\dfrac{3}{\\sqrt{4 + 3/x} + 2} \\to \\dfrac{3}{4}$.',
          '3. Payda: $\\sqrt{9x^2 + 4x} - 3x = \\dfrac{4x}{\\sqrt{9x^2 + 4x} + 3x}$. $x > 0$ ile bölersek $\\dfrac{4}{\\sqrt{9 + 4/x} + 3} \\to \\dfrac{4}{6} = \\dfrac{2}{3}$.',
          '4. Oran: $\\dfrac{3/4}{2/3} = \\dfrac{9}{8}$.',
        ],
        keyTakeaway:
          '$\\lim_{x \\to +\\infty} (\\sqrt{a^2 x^2 + bx} - ax) = \\frac{b}{2a}$ pratik formülüyle pay $\\frac{3}{4}$, payda $\\frac{4}{6} = \\frac{2}{3}$ hızlıca bulunur.',
      },
      {
        num: 12,
        type: 'mcq',
        topicTag: 'Grafik Dönüşümü (|2 - f(-x)|)',
        questionLatex:
          'The graph of $y = f(x)$ passes through $(-4, 0) \\to (-2, -2) \\to (0, 2) \\to (2, 0) \\to (4, 2)$ (see PDF p. 2). Which of the graphs A–E represents $y = |2 - f(-x)|$?',
        options: [
          'A) $( -4, 2) \\to (-2, 4) \\to (0, 0) \\to (2, 2) \\to (4, 0)$',
          'B) $( -4, 0) \\to (-2, 2) \\to (0, 0) \\to (2, 2) \\to (4, 0)$',
          'C) $( -4, 0) \\to (-2, 2) \\to (0, 0) \\to (2, 4) \\to (4, 2)$',
          'D) $( -4, 0) \\to (-2, 2) \\to (0, 2) \\to (2, 2) \\to (4, 0)$',
          'E) $( -4, 0) \\to (0, 4) \\to (4, 0)$',
        ],
        correctIndex: 2,
        correctLabel: 'C',
        questionPage: 2,
        stepByStepSolution: [
          '1. Verilen grafik üzerindeki kırılma noktalarını tek tek $y = |2 - f(-x)|$ formülünde yerine koyalım:',
          '2. $x = -4 \\implies f(4) = 2 \\implies |2 - 2| = 0$ ⇒ $(-4, 0)$.',
          '3. $x = -2 \\implies f(2) = 0 \\implies |2 - 0| = 2$ ⇒ $(-2, 2)$.',
          '4. $x = 0 \\implies f(0) = 2 \\implies |2 - 2| = 0$ ⇒ $(0, 0)$.',
          '5. $x = 2 \\implies f(-2) = -2 \\implies |2 - (-2)| = 4$ ⇒ $(2, 4)$.',
          '6. $x = 4 \\implies f(-4) = 0 \\implies |2 - 0| = 2$ ⇒ $(4, 2)$. Bu nokta dizisi PDF s. 2\'deki **C** grafiğidir.',
        ],
        keyTakeaway:
          'Grafik dönüşümlerinde kırılma köşelerini tablo yaparak $x$ ve $y$ koordinatlarını nokta nokta dönüştürmek yansıma sırası hatasını tamamen önler.',
      },
      {
        num: 13,
        type: 'mcq',
        topicTag: 'Sonsuzda Limit & Squeeze Teoremi',
        questionLatex:
          'For which of the following choices of $f$, $g$, and $h$ does $\\lim_{x \\to \\infty} \\dfrac{f(x)g(x)}{h(x)} = 0$ hold?\n\nI. $f(x) = \\sin^2 x,\\; g(x) = \\arctan x,\\; h(x) = x^2$.\nII. $f(x) = \\left\\lfloor \\frac{x + 1}{x} \\right\\rfloor,\\; g(x) = \\cos x,\\; h(x) = x$.\nIII. $f(x) = \\sin x,\\; g(x) = x^2 + x,\\; h(x) = x^2 + 1$.',
        options: ['I-III', 'Only I', 'Only II', 'I-II', 'I-II-III'],
        correctIndex: 3,
        correctLabel: 'D',
        questionPage: 2,
        stepByStepSolution: [
          '1. **I:** $0 \\le \\sin^2 x \\le 1$ ve $|\\arctan x| < \\frac{\\pi}{2}$ sınırlıdır. Payda $x^2 \\to \\infty$ olduğundan Squeeze Teoremi ile limit $0$\'dır (Doğru).',
          '2. **II:** $x > 1$ için $\\frac{x + 1}{x} = 1 + \\frac{1}{x} \\in (1, 2)$, dolayısıyla $\\left\\lfloor 1 + \\frac{1}{x} \\right\\rfloor = 1$. İfade $\\dfrac{\\cos x}{x}$ olur ve $x \\to \\infty$ için Squeeze Teoremi ile limit $0$\'dır (Doğru).',
          '3. **III:** $\\dfrac{x^2 + x}{x^2 + 1} \\to 1$ iken $\\sin x$ sürekli $[-1, 1]$ arasında salındığı için limit yoktur (Yanlış).',
        ],
        keyTakeaway:
          '$x \\to \\infty$ iken $\\lfloor 1 + 1/x \\rfloor = 1$ sabit olur; sınırlı $\\times$ $(1/x^k) \\to 0$ ise Squeeze Teoremi uygulanır.',
      },
      {
        num: 14,
        type: 'mcq',
        topicTag: 'Teğet ve Normal Doğruları',
        questionLatex:
          'A tangent line is drawn to the curve $f(x) = x^3 - 18x + 1$, parallel to the line $y = 9x - 3$. Which of the following can be the equations of a tangent line and its corresponding normal line?',
        options: [
          'Tangent: $y = 9x - 53$, Normal: $y = -\\frac{1}{9}x - \\frac{77}{3}$',
          'Tangent: $y = 9x - 53$, Normal: $y = \\frac{1}{9}x - \\frac{77}{3}$',
          'Tangent: $y = 9x + 53$, Normal: $y = -\\frac{1}{9}x + \\frac{77}{3}$',
          'Tangent: $y = 9x - 3$, Normal: $y = -\\frac{1}{9}x - \\frac{77}{3}$',
          'Tangent: $y = 9x + 55$, Normal: $y = -\\frac{1}{9}x - \\frac{77}{3}$',
        ],
        correctIndex: 0,
        correctLabel: 'A',
        questionPage: 2,
        stepByStepSolution: [
          '1. Paralel doğrunun eğimi $m_T = 9$\'dur. $f\'(x) = 3x^2 - 18 = 9 \\implies 3x^2 = 27 \\implies x = 3$ veya $x = -3$.',
          '2. $x = 3$ noktası için $f(3) = 27 - 54 + 1 = -26$.',
          '3. Teğet denklemi: $y - (-26) = 9(x - 3) \\implies y = 9x - 53$.',
          '4. Normal eğimi $m_N = -\\frac{1}{9}$: $y + 26 = -\\frac{1}{9}(x - 3) \\implies y = -\\frac{1}{9}x + \\frac{1}{3} - 26 = -\\frac{1}{9}x - \\frac{77}{3}$.',
        ],
        keyTakeaway:
          'Teğet $y = 9x - 3$ doğrusuna paralel olduğunda $f\'(x_0) = 9$ çözülür ve normal eğimi $m_N = -1/m_T = -1/9$ alınır.',
      },
      {
        num: 15,
        type: 'mcq',
        topicTag: 'Yüksek Mertebeden Türev ($f^{(n)}(x)$)',
        questionLatex:
          'Given the function $f(x) = \\sin^2 x$, which of the following represents its $n$-th derivative, $f^{(n)}(x)$, for $n \\ge 1$?',
        options: [
          '$2^{n-1} \\sin\\left(2x + \\dfrac{(n - 2)\\pi}{2}\\right)$',
          '$2^n \\cos\\left(2x + \\dfrac{n\\pi}{2}\\right)$',
          '$2^{n-1} \\cos\\left(2x + \\dfrac{(n - 2)\\pi}{2}\\right)$',
          '$2^{n-1} \\cos\\left(2x + \\dfrac{n\\pi}{2}\\right)$',
          '$0$',
        ],
        correctIndex: 2,
        correctLabel: 'C',
        questionPage: 2,
        stepByStepSolution: [
          '1. Yarım açı özdeşliği: $f(x) = \\sin^2 x = \\dfrac{1 - \\cos 2x}{2} = \\dfrac{1}{2} - \\dfrac{1}{2}\\cos 2x$.',
          '2. İlk türevleri kontrol edelim: $f\'(x) = \\sin 2x$, $f\'\'(x) = 2\\cos 2x$, $f\'\'\'(x) = -4\\sin 2x$.',
          '3. C seçeneğinde $n = 1$ koyalım: $2^0 \\cos\\left(2x - \\frac{\\pi}{2}\\right) = \\sin 2x = f\'(x)$.',
          '4. $n = 2$ koyalım: $2^1 \\cos(2x + 0) = 2\\cos 2x = f\'\'(x)$. Her iki kontrol de birebir tutar!',
        ],
        keyTakeaway:
          '$\\sin^2 x = \\frac{1 - \\cos 2x}{2}$ dönüşümünden sonra $n=1$ ve $n=2$ değerlerini şıklarda test etmek kesin doğrulama sağlar.',
      },
    ],
  },
  {
    id: '26-27-b',
    yearLabel: '2026–2027 Güz Vizesi',
    groupLabel: 'Grup B',
    examDate: '20.11.2026 · 17:00',
    durationMin: 90,
    pdfFile: 'midterm-26.pdf',
    pdfUrl: `${R2_BASE_URL}/midterm-26.pdf`,
    pdfLabel: 'MATH101 2026-27 Midterm (A & B)',
    hasHandwrittenKey: false,
    summaryNote:
      '2026–2027 Güz Vize B kitapçığı (PDF s. 3–4): 15 çoktan seçmeli soru. A grubunun farklı sayılarla ve cos²x ile hazırlanmış paralel varyantıdır.',
    questions: [
      {
        num: 1,
        type: 'mcq',
        topicTag: 'Tanım Kümesi (Tam Değer & Signum)',
        questionLatex:
          'Which of the following is the domain of the function $f(x) = \\dfrac{\\sqrt{\\operatorname{sgn}(x) + 1}}{\\lfloor x \\rfloor + 2}$ ?',
        options: [
          '$(-\\infty, -2) \\cup [-1, \\infty)$',
          '$(-\\infty, -2] \\cup (-1, \\infty)$',
          '$[-2, -1) \\cup [0, \\infty)$',
          '$(-\\infty, -1) \\cup (0, \\infty)$',
          '$\\mathbb{R} \\setminus [-2, -1]$',
        ],
        correctIndex: 0,
        correctLabel: 'A',
        questionPage: 3,
        stepByStepSolution: [
          '1. $\\operatorname{sgn}(x) \\in \\{-1, 0, 1\\}$ olduğundan $\\operatorname{sgn}(x) + 1 \\ge 0$ tüm $x \\in \\mathbb{R}$ için sağlanır (kökten kısıt gelmez).',
          '2. Payda sıfır olamaz: $\\lfloor x \\rfloor + 2 \\neq 0 \\implies \\lfloor x \\rfloor \\neq -2$.',
          '3. $\\lfloor x \\rfloor = -2 \\iff x \\in [-2, -1)$ olduğundan bu yarı açık aralık hariç tutulmalıdır.',
          '4. Tanım kümesi: $\\mathbb{R} \\setminus [-2, -1) = (-\\infty, -2) \\cup [-1, \\infty)$.',
        ],
        keyTakeaway:
          '$\\lfloor x \\rfloor = -2$ değerini veren aralık $[-2, -1)$ olduğu için $-2$ hariç tutulur ($\\lfloor -2 \\rfloor = -2$), $-1$ ise dahildir ($\\lfloor -1 \\rfloor = -1$).',
      },
      {
        num: 2,
        type: 'mcq',
        topicTag: 'Bileşke Fonksiyon & Signum',
        questionLatex:
          'Given the functions $f(x) = |x - 2|$ and $g(x) = \\operatorname{sgn}(x)$, which of the following statements are true?\n\nI) $(f \\circ g)(x) = |\\operatorname{sgn}(x) - 2|$\nII) $(g \\circ f)(x) = \\operatorname{sgn}(|x| - 2)$\nIII) $(f \\circ g)(0) = 2$',
        options: ['Only I', 'I and II', 'I and III', 'Only III', 'I, II and III'],
        correctIndex: 2,
        correctLabel: 'C',
        questionPage: 3,
        stepByStepSolution: [
          '1. $(f \\circ g)(x) = f(\\operatorname{sgn}(x)) = |\\operatorname{sgn}(x) - 2|$ ⇒ **I doğrudur**.',
          '2. $(g \\circ f)(x) = g(|x - 2|) = \\operatorname{sgn}(|x - 2|)$ olmalıdır; II\'de ise $\\operatorname{sgn}(|x| - 2)$ yazılmıştır ($x = 1$ için $\\operatorname{sgn}(1) = 1 \\neq \\operatorname{sgn}(-1) = -1$) ⇒ **II yanlıştır**.',
          '3. $(f \\circ g)(0) = |\\operatorname{sgn}(0) - 2| = |0 - 2| = 2$ ⇒ **III doğrudur**.',
        ],
        keyTakeaway:
          'Mutlak değer sınırlarına dikkat edin: $|x - 2|$ ile $|x| - 2$ farklı fonksiyonlardır.',
      },
      {
        num: 3,
        type: 'mcq',
        topicTag: 'Ara Değer Teoremi (IVT)',
        questionLatex:
          'Let $f$ be a continuous function on $[0, 3]$ such that $f(0) = -3,\\; f(3) = 4$. Which of the following statements is **necessarily true**?',
        options: [
          'There exists $c \\in (0, 3)$ such that $f(c) = 5$.',
          'There exists $c \\in (0, 3)$ such that $f(c) = -4$.',
          'The equation $f(x) = 0$ has exactly one solution in $(0, 3)$.',
          'The function $f$ is strictly increasing on $[0, 3]$.',
          'There exists $c \\in (0, 3)$ such that $f(c) = -1$.',
        ],
        correctIndex: 4,
        correctLabel: 'E',
        questionPage: 3,
        stepByStepSolution: [
          '1. $f$ sürekli ve $f(0) = -3 < -1 < 4 = f(3)$ olduğundan Ara Değer Teoremi (IVT) gereği $f(c) = -1$ sağlayan en az bir $c \\in (0, 3)$ mevcuttur.',
        ],
        keyTakeaway:
          '$f(0) = -3$ ve $f(3) = 4$ arasındaki her değer gibi $-1$ de $(0, 3)$ içinde kesinlikle alınır.',
      },
      {
        num: 4,
        type: 'mcq',
        topicTag: 'Türev Kuralları (Bölüm & Zincir)',
        questionLatex:
          'Let $f$ and $g$ be differentiable functions satisfying $f(-2) = 4,\\; f\'(-2) = -1,\\; g(-1) = 2,\\; g\'(-1) = 3$. If $h(x) = \\dfrac{f(x g(x))}{g(x)}$, find $h\'(-1)$.',
        options: ['$-\\frac{11}{2}$', '$-\\frac{7}{2}$', '$-\\frac{5}{2}$', '$\\frac{11}{2}$', 'None'],
        correctIndex: 2,
        correctLabel: 'C',
        questionPage: 3,
        stepByStepSolution: [
          '1. $u(x) = x g(x) \\implies u(-1) = (-1)(2) = -2$.',
          '2. $u\'(x) = g(x) + x g\'(x) \\implies u\'(-1) = 2 + (-1)(3) = -1$.',
          '3. $h\'(-1) = \\dfrac{f\'(-2) u\'(-1) g(-1) - f(-2) g\'(-1)}{[g(-1)]^2} = \\dfrac{(-1)(-1)(2) - (4)(3)}{2^2} = \\dfrac{2 - 12}{4} = -\\dfrac{5}{2}$.',
        ],
        keyTakeaway:
          'Negatif noktalarda ($x = -1$) çarpım kuralı $g(-1) + (-1)g\'(-1)$ işaretine özellikle dikkat edin.',
      },
      {
        num: 5,
        type: 'mcq',
        topicTag: 'Türev Kuralları (Çarpım & Üstel/Log)',
        questionLatex:
          'Find the derivative of $f(x) = (1 + x^2) \\ln\\left(\\dfrac{e^{\\sin x}}{(1 + x^2)^{3/2}}\\right)$.',
        options: [
          '$2x \\sin x + (1 + x^2) \\cos x - 3x \\ln(1 + x^2) + 3x$',
          '$2x \\sin x + (1 + x^2) \\cos x - 3x \\ln(1 + x^2) - 3x$',
          '$2x \\cos x + (1 + x^2) \\sin x - 3x \\ln(1 + x^2) - 3x$',
          '$2x \\sin x + (1 + x^2) \\cos x + 3x \\ln(1 + x^2) - 3x$',
          'None',
        ],
        correctIndex: 1,
        correctLabel: 'B',
        questionPage: 3,
        stepByStepSolution: [
          '1. $\\ln\\left(\\dfrac{e^{\\sin x}}{(1+x^2)^{3/2}}\\right) = \\sin x - \\dfrac{3}{2}\\ln(1 + x^2)$.',
          '2. $f(x) = (1 + x^2)\\sin x - \\dfrac{3}{2}(1 + x^2)\\ln(1 + x^2)$.',
          '3. Türev alırsak: $f\'(x) = 2x \\sin x + (1 + x^2)\\cos x - \\dfrac{3}{2}\\left[2x\\ln(1+x^2) + 2x\\right] = 2x \\sin x + (1 + x^2)\\cos x - 3x\\ln(1 + x^2) - 3x$.',
        ],
        keyTakeaway:
          'Logaritmayı türevden önce parçalamak üstteki $3/2$ katsayısını doğrudan $-3x\\ln(1+x^2)-3x$ biçimine indirir.',
      },
      {
        num: 6,
        type: 'mcq',
        topicTag: 'Trigonometrik Limitler & Çarpanlara Ayırma',
        questionLatex:
          'Evaluate $\\lim_{x \\to -1} \\dfrac{(1 - \\cos(x + 1))(3 - x^2)}{x^3 - 3x - 2} = ?$',
        options: ['$0$', '$1$', '$\\frac{1}{4}$', '$-\\frac{1}{3}$', 'Does not exist'],
        correctIndex: 3,
        correctLabel: 'D',
        questionPage: 3,
        stepByStepSolution: [
          '1. Paydayı çarpanlarına ayıralım: $x^3 - 3x - 2 = (x + 1)^2(x - 2)$.',
          '2. $\\lim_{x \\to -1} \\dfrac{1 - \\cos(x + 1)}{(x + 1)^2} \\cdot \\dfrac{3 - x^2}{x - 2} = \\dfrac{1}{2} \\cdot \\dfrac{3 - 1}{-1 - 2} = \\dfrac{1}{2} \\cdot \\left(-\\dfrac{2}{3}\\right) = -\\dfrac{1}{3}$.',
        ],
        keyTakeaway:
          '$u = x + 1 \\to 0$ dönüşümüyle $\\frac{1 - \\cos u}{u^2} \\to \\frac{1}{2}$ kalıbı elde edilir.',
      },
      {
        num: 7,
        type: 'mcq',
        topicTag: 'Eşlenik & Trigonometrik Limit',
        questionLatex:
          'Evaluate $\\lim_{x \\to 0} \\dfrac{\\sqrt{9 + x^2} - 3}{x \\sin x} = ?$',
        options: ['$\\frac{1}{6}$', '$-\\frac{1}{3}$', '$\\frac{1}{9}$', '$0$', 'Does not exist'],
        correctIndex: 0,
        correctLabel: 'A',
        questionPage: 3,
        stepByStepSolution: [
          '1. Payı $\\sqrt{9 + x^2} + 3$ ile çarparak kökten kurtaralım: $\\dfrac{x^2}{x \\sin x (\\sqrt{9 + x^2} + 3)}$.',
          '2. $\\lim_{x \\to 0} \\dfrac{x}{\\sin x} \\cdot \\dfrac{1}{\\sqrt{9 + x^2} + 3} = 1 \\cdot \\dfrac{1}{3 + 3} = \\dfrac{1}{6}$.',
        ],
        keyTakeaway:
          'Eşlenik çarpanı $\\sqrt{a^2 + x^2} + a$ limit noktasında $2a$ değerini alır ($2\\cdot 3 = 6$).',
      },
      {
        num: 8,
        type: 'mcq',
        topicTag: 'Tek Taraflı Limit & Signum',
        questionLatex:
          'Evaluate $\\lim_{x \\to 2} \\dfrac{|2x - 1| \\operatorname{sgn}(x^2 - 4)}{|x - 2|} = ?$',
        options: ['$6$', '$5$', '$4$', '$0$', 'Does not exist'],
        correctIndex: 4,
        correctLabel: 'E',
        questionPage: 4,
        stepByStepSolution: [
          '1. $x \\to 2^+$ için $|2x - 1| \\to 3$, $\\operatorname{sgn}(x^2 - 4) = +1$, $|x - 2| \\to 0^+$ olduğundan sağ limit $+\\infty$\'dur.',
          '2. $x \\to 2^-$ için $\\operatorname{sgn}(x^2 - 4) = -1$ olduğundan sol limit $-\\infty$\'dur.',
          '3. Sonlu bir limite yaklaşmadığından limit mevcut değildir.',
        ],
        keyTakeaway:
          'Pay sıfırdan farklı bir sabit ($3$) ve payda $0^+$ iken ifade sonlu olmaz, $\\pm\\infty$ ıraksar.',
      },
      {
        num: 9,
        type: 'mcq',
        topicTag: 'Süreklilik & Sıçrama Süreksizliği',
        questionLatex:
          'Let $f$ be a function defined by\n$$f(x) = \\begin{cases} \\operatorname{sgn}\\left(\\dfrac{x - 2}{|x - 2|}\\right), & x < 2 \\\\ x^2 - 4x + 4, & x \\ge 2 \\end{cases}$$\nWhich one of the following statements is true?',
        options: [
          '$f$ is continuous at $x = 2$.',
          '$f$ has a removable discontinuity at $x = 2$.',
          '$f$ has a jump discontinuity at $x = 2$.',
          '$f$ is discontinuous at every point in its domain.',
          '$\\lim_{x \\to 2} f(x)$ exists.',
        ],
        correctIndex: 2,
        correctLabel: 'C',
        questionPage: 4,
        stepByStepSolution: [
          '1. $x < 2$ iken $\\dfrac{x - 2}{|x - 2|} = -1$, dolayısıyla $\\lim_{x \\to 2^-} f(x) = \\operatorname{sgn}(-1) = -1$.',
          '2. $x \\ge 2$ iken $\\lim_{x \\to 2^+} f(x) = f(2) = 4 - 8 + 4 = 0$.',
          '3. Sağ ve sol limitler farklı iki sonlu sayı olduğundan ($-1 \\neq 0$) $x = 2$\'de sıçrama süreksizliği (jump discontinuity) vardır.',
        ],
        keyTakeaway:
          'Soldan $-1$, sağdan $0$ değerine yaklaşan fonksiyon kırılma noktasında sıçrama süreksizliğine sahiptir.',
      },
      {
        num: 10,
        type: 'mcq',
        topicTag: 'Süreklilik Teorisi',
        questionLatex:
          'Which one of the following statements is **always true**?',
        options: [
          'If a function is discontinuous at $c$, then its limit as $x \\to c$ does not exist.',
          'If two functions are both continuous at $c$, then their sum is always continuous at $c$.',
          'If a function is continuous on $(a, b)$, then it must attain its maximum and minimum values on $(a, b)$.',
          'If $f$ is continuous at $c$, then $f(x)$ must be positive near $c$.',
          'If $f$ is continuous at $c$, then $f^2$ must be discontinuous at $c$.',
        ],
        correctIndex: 1,
        correctLabel: 'B',
        questionPage: 4,
        stepByStepSolution: [
          '1. Sürekliliğin temel cebirsel özelliği: $f$ ve $g$ fonksiyonları $c$ noktasında sürekli ise $f + g$ toplamı da $c$ noktasında her zaman süreklidir (**B**).',
          '2. Diğer seçenekler yanlıştır: kaldırılabilir süreksizlikte limit vardır (a); açık $(a, b)$ aralığında EVT garanti değildir (c); $f(c) \\le 0$ olabilir (d); $f$ sürekli ise $f^2$ de süreklidir (e).',
        ],
        keyTakeaway:
          'İki sürekli fonksiyonun toplamı, farkı ve çarpımı aynı noktada her zaman süreklidir; açık $(a,b)$ aralığında ise ekstremum garanti edilmez.',
      },
      {
        num: 11,
        type: 'mcq',
        topicTag: 'Sonsuzda Limit (Köklü Eşlenik)',
        questionLatex:
          'Evaluate the following limit:\n$$\\lim_{x \\to \\infty} \\dfrac{\\sqrt{4x^2 + 5x} - 2x}{\\sqrt{9x^2 + 4x} - 3x}$$',
        options: ['$\\frac{3}{4}$', '$\\frac{9}{8}$', '$\\frac{4}{3}$', '$\\frac{15}{8}$', 'None'],
        correctIndex: 3,
        correctLabel: 'D',
        questionPage: 4,
        stepByStepSolution: [
          '1. Pay için eşlenik çarpımı: $\\dfrac{5x}{\\sqrt{4x^2 + 5x} + 2x} \\to \\dfrac{5}{2 + 2} = \\dfrac{5}{4}$.',
          '2. Payda için eşlenik çarpımı: $\\dfrac{4x}{\\sqrt{9x^2 + 4x} + 3x} \\to \\dfrac{4}{3 + 3} = \\dfrac{2}{3}$.',
          '3. Oran: $\\dfrac{5/4}{2/3} = \\dfrac{15}{8}$.',
        ],
        keyTakeaway:
          'Pay ve payda ayrı ayrı eşlenikle rasyonelleştirilip en yüksek dereceli terim $x$\'e bölünür.',
      },
      {
        num: 12,
        type: 'mcq',
        topicTag: 'Grafik Dönüşümü (|2 - f(-x)|)',
        questionLatex:
          'The graph of $y = f(x)$ is given on PDF p. 4. Which of the graphs A–E represents $y = |2 - f(-x)|$?',
        options: [
          'A) $|2 - f(x)|$ yansıması (soldan $y=2$ başlayan)',
          'B) $x = -2$\'de $4$, $x = 2$\'de $2$ tepeli grafik',
          'C) Her iki tepesi eşit simetrik grafik',
          'D) $( -4, 0) \\to (-2, 2) \\to (0, 0) \\to (2, 4) \\to (4, 2)$ biçimindeki grafik',
          'E) Tek üçgen tepe $(0, 4)$',
        ],
        correctIndex: 3,
        correctLabel: 'D',
        questionPage: 4,
        stepByStepSolution: [
          '1. $f(-x)$ grafiği $y$-eksenine göre yansıtır; $2 - f(-x)$ ise $x$-eksenine göre çevirip $2$ birim yukarı öteler.',
          '2. Son adımda $|\\cdot|$ negatif kısımları yukarı katlar: $x = 2$\'deki $-2$ çukuru $|2 - (-2)| = 4$ tepesine çıkar.',
          '3. PDF s. 4 üzerindeki seçenekler arasından bu dönüşümü sağlayan doğru grafik **D** seçeneğidir.',
        ],
        keyTakeaway:
          'İçten dışa işlem sırası: önce $x \\mapsto -x$ ($y$-eksenine yansıma), sonra $2 - (\\cdot)$, en son mutlak değer katlaması.',
      },
      {
        num: 13,
        type: 'mcq',
        topicTag: 'Sonsuzda Limit & Squeeze Teoremi',
        questionLatex:
          'For which of the following choices of $f$, $g$, and $h$ does $\\lim_{x \\to \\infty} \\dfrac{f(x)g(x)}{h(x)} = 0$ hold?\n\nI. $f(x) = \\sin^2(2x),\\; g(x) = \\arctan(3x),\\; h(x) = x^2$.\nII. $f(x) = \\sin(2x),\\; g(x) = x^2 + 2x,\\; h(x) = x^2 + 1$.\nIII. $f(x) = \\left\\lfloor \\frac{x + 2}{x} \\right\\rfloor,\\; g(x) = \\cos(2x),\\; h(x) = x$.',
        options: ['I-III', 'Only I', 'Only II', 'I-II', 'I-II-III'],
        correctIndex: 0,
        correctLabel: 'A',
        questionPage: 4,
        stepByStepSolution: [
          '1. **I:** Pay $\\sin^2(2x)\\arctan(3x)$ sınırlı ($[0, \\pi/2)$), payda $x^2 \\to \\infty$ olduğundan limit $0$\'dır (Doğru).',
          '2. **II:** $\\frac{x^2 + 2x}{x^2 + 1} \\to 1$ iken $\\sin(2x)$ salındığı için limit yoktur (Yanlış).',
          '3. **III:** $x > 2$ için $\\frac{x + 2}{x} = 1 + \\frac{2}{x} \\in (1, 2) \\implies \\lfloor 1 + 2/x \\rfloor = 1$. Kalan $\\frac{\\cos(2x)}{x} \\to 0$ (Doğru).',
          '4. Doğru seçenekler I ve III (**A**).',
        ],
        keyTakeaway:
          'Payda derecesi paydan büyükse ve kalan çarpan sınırlıysa Squeeze Teoremi limiti $0$ yapar; eşit derecede $\\sin(kx)$ varsa limit salınım nedeniyle yoktur.',
      },
      {
        num: 14,
        type: 'mcq',
        topicTag: 'Teğet ve Normal Doğruları',
        questionLatex:
          'A tangent line is drawn to the curve $f(x) = x^3 - 6x + 2$, parallel to the line $y = 6x - 2$. Which of the following can be the equations of a tangent line and its corresponding normal line?',
        options: [
          'Tangent: $y = 6x - 14$, Normal: $y = \\frac{1}{6}x - \\frac{5}{3}$',
          'Tangent: $y = 6x - 14$, Normal: $y = -\\frac{1}{6}x - \\frac{5}{3}$',
          'Tangent: $y = 6x + 14$, Normal: $y = -\\frac{1}{6}x + \\frac{5}{3}$',
          'Tangent: $y = 6x - 2$, Normal: $y = -\\frac{1}{6}x - \\frac{5}{3}$',
          'Tangent: $y = 6x + 18$, Normal: $y = -\\frac{1}{6}x - \\frac{5}{3}$',
        ],
        correctIndex: 1,
        correctLabel: 'B',
        questionPage: 4,
        stepByStepSolution: [
          '1. $f\'(x) = 3x^2 - 6 = 6 \\implies 3x^2 = 12 \\implies x = 2$ veya $x = -2$.',
          '2. $x = 2$ için $f(2) = 8 - 12 + 2 = -2$.',
          '3. Teğet ($m_T = 6$): $y - (-2) = 6(x - 2) \\implies y = 6x - 14$.',
          '4. Normal ($m_N = -\\frac{1}{6}$): $y + 2 = -\\frac{1}{6}(x - 2) \\implies y = -\\frac{1}{6}x + \\frac{1}{3} - 2 = -\\frac{1}{6}x - \\frac{5}{3}$.',
        ],
        keyTakeaway:
          'Normal doğrunun eğimi teğet eğiminin eksi çarpmaya göre tersidir: $m_N = -1/6$.',
      },
      {
        num: 15,
        type: 'mcq',
        topicTag: 'Yüksek Mertebeden Türev ($f^{(n)}(x)$)',
        questionLatex:
          'Given the function $f(x) = \\cos^2 x$, which of the following represents its $n$-th derivative, $f^{(n)}(x)$, for $n \\ge 1$?',
        options: [
          '$f^{(n)}(x) = 2^{n-1} \\sin\\left(2x + \\dfrac{n\\pi}{2}\\right)$',
          '$f^{(n)}(x) = 2^{n-1} \\cos\\left(2x + \\dfrac{(n - 2)\\pi}{2}\\right)$',
          '$f^{(n)}(x) = 2^n \\cos\\left(2x + \\dfrac{n\\pi}{2}\\right)$',
          '$f^{(n)}(x) = 2^{n-1} \\cos\\left(2x + \\dfrac{n\\pi}{2}\\right)$',
          '$0$',
        ],
        correctIndex: 3,
        correctLabel: 'D',
        questionPage: 4,
        stepByStepSolution: [
          '1. $\\cos^2 x = \\dfrac{1 + \\cos 2x}{2} = \\dfrac{1}{2} + \\dfrac{1}{2}\\cos 2x$.',
          '2. İlk türev: $f\'(x) = -\\sin 2x = \\cos\\left(2x + \\frac{\\pi}{2}\\right)$.',
          '3. İkinci türev: $f\'\'(x) = -2\\cos 2x = 2\\cos(2x + \\pi)$.',
          '4. Genel kural: $f^{(n)}(x) = 2^{n-1}\\cos\\left(2x + \\dfrac{n\\pi}{2}\\right)$ (**D**).',
        ],
        keyTakeaway:
          '$\\cos^2 x = \\frac{1 + \\cos 2x}{2}$ açılımında $\\cos(2x)$\'in her türevi $2$ çarpanı ve $+\\frac{\\pi}{2}$ faz kayması ekler.',
      },
    ],
  },
];
