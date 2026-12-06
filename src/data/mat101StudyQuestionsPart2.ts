import { MAT101StudySet } from '../types/mat101';
import { R2_BASE_URL } from '../utils/pdfLoader';

export const PROBLEM_SET_2: MAT101StudySet = {
  id: 'problem-set-2',
  title: 'Problem Set 2 + El Yazısı Çözümler',
  badge: '12 Ana Soru · 3+8 Sayfa',
  subtitle:
    'Cebirsel & trigonometrik belirsizlik limitleri, Squeeze Teoremi, sınırlı × sıfıra giden yaklaşımı, tam değer/signum/mutlak değer limitleri, sonsuzda limitler, süreklilik & süreksizlik analizi ve Ara Değer Teoremi (IVT) ispatları.',
  moduleRange: 'Modül 4 · Limit, Süreklilik & IVT',
  pdfFile: 'Problem_Set_2_36272c5b.pdf',
  pdfUrl: `${R2_BASE_URL}/Problem_Set_2_36272c5b.pdf`,
  pdfLabel: 'MATH101 Problem Set 2',
  solutionPdfFile: 'Solns_for_Prob_Set_2_62d135cd.pdf',
  solutionPdfUrl: `${R2_BASE_URL}/Solns_for_Prob_Set_2_62d135cd.pdf`,
  solutionPdfLabel: 'Problem Set 2 El Yazısı Çözümler',
  questions: [
    {
      id: 'ps2-q1',
      num: 1,
      topicTag: 'Cebirsel Belirsizlik Limitleri (0/0)',
      title: 'Çarpanlara Ayırma, Eşlenik ve Değişken Değiştirme Limitleri (a–g)',
      questionPage: 1,
      solutionPage: 1,
      overviewLatex: 'Aşağıdaki $0/0$ belirsizliği içeren limitleri L\'Hospital kullanmadan çarpanlara ayırma, eşlenik çarpımı ve uygun değişken dönüşümüyle hesaplayınız.',
      parts: [
        {
          label: 'a)',
          promptLatex: '$\\lim_{x\\to 9} \\frac{x - \\sqrt{x} - 6}{x^2 - 81}$',
          finalAnswerLatex: '$\\frac{5}{108}$',
          steps: [
            '1. Payı $\\sqrt{x}$ cinsinden çarpanlara ayıralım: $x - \\sqrt{x} - 6 = (\\sqrt{x} - 3)(\\sqrt{x} + 2)$.',
            '2. Paydayı iki kare farkıyla açalım: $x^2 - 81 = (x - 9)(x + 9) = (\\sqrt{x} - 3)(\\sqrt{x} + 3)(x + 9)$.',
            '3. Belirsizliği yapan $(\\sqrt{x} - 3)$ sadeleşir: $\\lim_{x\\to 9} \\frac{\\sqrt{x} + 2}{(x + 9)(\\sqrt{x} + 3)} = \\frac{3 + 2}{(18)(6)} = \\frac{5}{108}$.',
          ],
        },
        {
          label: 'b)',
          promptLatex: '$\\lim_{x\\to 9} \\frac{x^2 - 2x\\sqrt{x} + x - 36}{x - 2\\sqrt{x} - 3}$',
          finalAnswerLatex: '$15$',
          steps: [
            '1. Payı tam kare ve iki kare farkı yapalım: $x^2 - 2x\\sqrt{x} + x = (x - \\sqrt{x})^2$, dolayısıyla pay $(x - \\sqrt{x})^2 - 6^2 = (x - \\sqrt{x} - 6)(x - \\sqrt{x} + 6)$.',
            '2. $x - \\sqrt{x} - 6 = (\\sqrt{x} - 3)(\\sqrt{x} + 2)$ ve payda $x - 2\\sqrt{x} - 3 = (\\sqrt{x} - 3)(\\sqrt{x} + 1)$.',
            '3. $(\\sqrt{x} - 3)$ sadeleşince: $\\lim_{x\\to 9} \\frac{(\\sqrt{x} + 2)(x - \\sqrt{x} + 6)}{\\sqrt{x} + 1} = \\frac{(3 + 2)(9 - 3 + 6)}{3 + 1} = \\frac{5 \\cdot 12}{4} = 15$.',
          ],
        },
        {
          label: 'c)',
          promptLatex: '$\\lim_{x\\to 1} \\frac{x^3 - 4x + 3}{x^3 - 2x^2 + 1}$',
          finalAnswerLatex: '$1$',
          steps: [
            '1. $x = 1$ hem payın hem paydanın köküdür; $(x - 1)$ çarpanına bölelim:',
            '2. Pay: $x^3 - 4x + 3 = (x - 1)(x^2 + x - 3)$. Payda: $x^3 - 2x^2 + 1 = (x - 1)(x^2 - x - 1)$.',
            '3. $(x - 1)$ sadeleşince $x = 1$ yerine konur: $\\frac{1 + 1 - 3}{1 - 1 - 1} = \\frac{-1}{-1} = 1$.',
          ],
        },
        {
          label: 'd)',
          promptLatex: '$\\lim_{x\\to 1} \\frac{x^{24} - 1}{x^{16} - 1}$',
          finalAnswerLatex: '$\\frac{3}{2}$',
          steps: [
            '1. $u = x^8$ dersek $x \\to 1 \\implies u \\to 1$: $\\lim_{u\\to 1} \\frac{u^3 - 1}{u^2 - 1}$.',
            '2. Çarpanlara ayıralım: $\\frac{(u - 1)(u^2 + u + 1)}{(u - 1)(u + 1)} = \\frac{u^2 + u + 1}{u + 1}$.',
            '3. $u = 1$ için $\\frac{1 + 1 + 1}{1 + 1} = \\frac{3}{2}$.',
          ],
        },
        {
          label: 'e)',
          promptLatex: '$\\lim_{x\\to 2} \\frac{x - \\sqrt{x + 2}}{x^2 - 4}$',
          finalAnswerLatex: '$\\frac{3}{16}$',
          steps: [
            '1. Payın eşleniği $x + \\sqrt{x + 2}$ ile çarpıp bölelim:',
            '2. Pay: $x^2 - (x + 2) = x^2 - x - 2 = (x - 2)(x + 1)$.',
            '3. Payda: $(x - 2)(x + 2)(x + \\sqrt{x + 2})$. $(x - 2)$ sadeleşince $x = 2$ konur: $\\frac{2 + 1}{4 \\cdot (2 + 2)} = \\frac{3}{16}$.',
          ],
        },
        {
          label: 'f)',
          promptLatex: '$\\lim_{x\\to 2} \\frac{\\sqrt{3x + 10} - \\sqrt{3x^2 + 4}}{x - \\sqrt{x + 2}}$',
          finalAnswerLatex: '$-\\frac{3}{2}$',
          steps: [
            '1. Hem payı hem paydayı kendi eşlenikleriyle çarpıp bölelim: eşlenikler $(\\sqrt{3x+10}+\\sqrt{3x^2+4})$ ve $(x+\\sqrt{x+2})$.',
            '2. Pay farkı: $(3x + 10) - (3x^2 + 4) = -3(x^2 - x - 2)$. Payda farkı: $x^2 - (x + 2) = x^2 - x - 2$.',
            '3. $(x^2 - x - 2)$ çarpanları doğrudan sadeleşir! Kalan ifadede $x = 2$ yazalım: $-3 \\cdot \\frac{2 + 2}{4 + 4} = -\\frac{12}{8} = -\\frac{3}{2}$.',
          ],
        },
        {
          label: 'g)',
          promptLatex: '$\\lim_{x\\to 1^+} \\frac{\\sqrt[3]{x - 1} - \\sqrt[4]{x - 1}}{\\sqrt{x - 1} - \\sqrt[4]{x - 1}}$',
          finalAnswerLatex: '$1$',
          steps: [
            '1. Kök derecelerinin EKOK\'u $\\operatorname{EKOK}(2, 3, 4) = 12$ olduğundan $x - 1 = t^{12}$ dönüşümü yapalım ($x \\to 1^+ \\implies t \\to 0^+$).',
            '2. İfade $\\lim_{t\\to 0^+} \\frac{t^4 - t^3}{t^6 - t^3} = \\lim_{t\\to 0^+} \\frac{t^3(t - 1)}{t^3(t^3 - 1)} = \\lim_{t\\to 0^+} \\frac{t - 1}{t^3 - 1} = \\frac{-1}{-1} = 1$.',
          ],
        },
      ],
      keyTakeaway:
        'Farklı dereceli köklerin ($\\sqrt{\\cdot}, \\sqrt[3]{\\cdot}, \\sqrt[4]{\\cdot}$) geçtiği limitlerde EKOK dönüşümü ($x - 1 = t^{12}$) tüm kökten kurtarır.',
    },
    {
      id: 'ps2-q2',
      num: 2,
      topicTag: 'Trigonometrik Limitler',
      title: 'Trigonometrik Belirsizlik Limitleri (a–h)',
      questionPage: 1,
      solutionPage: 2,
      overviewLatex: '$\\lim_{u\\to 0}\\frac{\\sin u}{u} = 1$ ve trigonometrik özdeşlikler yardımıyla 8 limiti hesaplayınız.',
      parts: [
        {
          label: 'a)',
          promptLatex: '$\\lim_{x\\to 0} \\frac{\\sin 3x \\cdot \\tan 2x \\cdot (\\cos 6x - 1)}{18x^4}$',
          finalAnswerLatex: '$-6$',
          steps: [
            '1. $\\cos 6x - 1 = -2\\sin^2 3x$ ve $\\tan 2x = \\frac{\\sin 2x}{\\cos 2x}$ yazalım.',
            '2. Çarpanları $x^4$ üzerine dağıtalım: $\\frac{\\sin 3x}{3x} \\cdot \\frac{\\sin 2x}{2x} \\cdot \\frac{\\sin 3x}{3x} \\cdot \\frac{\\sin 3x}{3x} \\cdot \\frac{3\\cdot 2\\cdot 3\\cdot 3 \\cdot (-2)}{18\\cos 2x}$.',
            '3. Tüm $\\frac{\\sin(kx)}{kx} \\to 1$ ve katsayı $\\frac{54 \\cdot (-2)}{18 \\cdot 1} = -6$ bulunur.',
          ],
        },
        {
          label: 'b)',
          promptLatex: '$\\lim_{x\\to 0} \\frac{\\sin^2 2x - \\sin^2 2x \\cos x}{x^3 \\tan x}$',
          finalAnswerLatex: '$2$',
          steps: [
            '1. Payı $\\sin^2 2x(1 - \\cos x)$ parantezine alıp eşleniği $(1 + \\cos x)$ ile çarpalım:',
            '2. $(1 - \\cos x)(1 + \\cos x) = \\sin^2 x$ olur. İfade: $\\frac{\\sin^2 2x \\cdot \\sin^2 x}{x^3 \\cdot \\frac{\\sin x}{\\cos x} (1 + \\cos x)} = \\left(\\frac{\\sin 2x}{2x}\\right)^2 \\cdot \\frac{\\sin x}{x} \\cdot \\frac{4\\cos x}{1 + \\cos x}$.',
            '3. $x \\to 0$ için $1^2 \\cdot 1 \\cdot \\frac{4 \\cdot 1}{1 + 1} = 2$.',
          ],
        },
        {
          label: 'c)',
          promptLatex: '$\\lim_{x\\to 2} \\frac{\\sin(x^3 - 8)}{\\tan(x^2 - 4)}$',
          finalAnswerLatex: '$3$',
          steps: [
            '1. $x \\to 2$ iken $x^3 - 8 \\to 0$ ve $x^2 - 4 \\to 0$ olduğundan $\\frac{\\sin(x^3-8)}{x^3-8} \\to 1$ ve $\\frac{x^2-4}{\\tan(x^2-4)} \\to 1$ çarpanlarını ayıralım:',
            '2. Geriye $\\lim_{x\\to 2} \\frac{x^3 - 8}{x^2 - 4} = \\lim_{x\\to 2} \\frac{(x - 2)(x^2 + 2x + 4)}{(x - 2)(x + 2)} = \\frac{4 + 4 + 4}{4} = 3$ kalır.',
          ],
        },
        {
          label: 'd)',
          promptLatex: '$\\lim_{x\\to \\pi/4} \\frac{\\sqrt{2}\\cos x - \\sqrt{2}\\sin x}{1 - \\tan^4 x}$',
          finalAnswerLatex: '$\\frac{1}{4}$',
          steps: [
            '1. Paydayı iki kare farkıyla açalım: $1 - \\tan^4 x = (1 + \\tan^2 x)(1 - \\tan x)(1 + \\tan x)$.',
            '2. $1 + \\tan^2 x = \\frac{1}{\\cos^2 x}$ ve $1 \\pm \\tan x = \\frac{\\cos x \\pm \\sin x}{\\cos x}$ yazalım.',
            '3. $(\\cos x - \\sin x)$ çarpanları sadeleşir: $\\lim_{x\\to \\pi/4} \\frac{\\sqrt{2}\\cos^4 x}{\\cos x + \\sin x} = \\frac{\\sqrt{2} \\cdot (\\frac{\\sqrt{2}}{2})^4}{\\sqrt{2}} = \\frac{1}{4}$.',
          ],
        },
        {
          label: 'e)',
          promptLatex: '$\\lim_{x\\to \\pi/4} \\frac{\\cos^8 x - \\sin^8 x}{1 - \\tan x}$',
          finalAnswerLatex: '$\\frac{1}{2}$',
          steps: [
            '1. Payı üç kez iki kare farkıyla açalım: $(\\cos^4 x + \\sin^4 x)(\\cos^2 x + \\sin^2 x)(\\cos x + \\sin x)(\\cos x - \\sin x)$.',
            '2. Payda $1 - \\tan x = \\frac{\\cos x - \\sin x}{\\cos x}$. $(\\cos x - \\sin x)$ sadeleşir ve $\\cos^2 x + \\sin^2 x = 1$ olur.',
            '3. Kalan: $\\lim_{x\\to\\pi/4} (\\cos^4 x + \\sin^4 x)(\\cos x + \\sin x)\\cos x = (\\frac{1}{4} + \\frac{1}{4}) \\cdot \\sqrt{2} \\cdot \\frac{\\sqrt{2}}{2} = \\frac{1}{2}$.',
          ],
        },
        {
          label: 'f)',
          promptLatex: '$\\lim_{x\\to 0^-} \\frac{\\sqrt{\\cos x - \\cos 2x}}{x}$',
          finalAnswerLatex: '$-\\frac{\\sqrt{3}}{\\sqrt{2}}$ ($= -\\frac{\\sqrt{6}}{2}$)',
          steps: [
            '1. $\\cos 2x = 2\\cos^2 x - 1$ yazarsak kök içi $\\cos x - 2\\cos^2 x + 1 = (1 + 2\\cos x)(1 - \\cos x)$ olur.',
            '2. Pay ve paydayı $\\sqrt{1 + \\cos x}$ ile çarpalım: $(1 - \\cos x)(1 + \\cos x) = \\sin^2 x$.',
            '3. Pay $\\sqrt{1 + 2\\cos x}\\cdot\\sqrt{\\sin^2 x} = \\sqrt{1 + 2\\cos x}\\cdot|\\sin x|$. $x \\to 0^-$ iken $\\sin x < 0 \\implies |\\sin x| = -\\sin x$.',
            '4. Limit: $\\lim_{x\\to 0^-} \\frac{\\sqrt{1 + 2\\cos x} \\cdot (-\\sin x)}{x \\sqrt{1 + \\cos x}} = \\sqrt{3} \\cdot (-1) \\cdot \\frac{1}{\\sqrt{2}} = -\\frac{\\sqrt{3}}{\\sqrt{2}}$.',
          ],
          note: 'Problem Set 2 cevap anahtarında −√3/√2 doğrudur; el yazısı çözüm föyü s.2\'nin en son satırında paydadaki √ işareti unutularak −√3/2 yazılmıştır, doğru değer −√3/√2\'dir.',
        },
        {
          label: 'g)',
          promptLatex: '$\\lim_{x\\to 0} \\frac{(\\cos x - \\cos 7x)(1 - \\cos 2x)}{x^3 \\tan x}$',
          finalAnswerLatex: '$48$',
          steps: [
            '1. Dönüşüm formülü: $\\cos x - \\cos 7x = 2\\sin 4x \\sin 3x$, ayrıca $1 - \\cos 2x = 2\\sin^2 x$.',
            '2. $\\lim_{x\\to 0} \\frac{2\\sin 4x \\sin 3x \\cdot 2\\sin^2 x}{x^3 \\cdot \\frac{\\sin x}{\\cos x}} = \\lim_{x\\to 0} \\left[4 \\cdot \\frac{\\sin 4x}{4x}\\cdot 4 \\cdot \\frac{\\sin 3x}{3x}\\cdot 3 \\cdot \\frac{\\sin x}{x} \\cdot \\cos x\\right] = 4 \\cdot 4 \\cdot 3 \\cdot 1 = 48$.',
          ],
        },
        {
          label: 'h)',
          promptLatex: '$\\lim_{x\\to \\pi/2} \\frac{1 + \\cos 2x}{1 - \\sqrt[3]{\\sin x}}$',
          finalAnswerLatex: '$12$',
          steps: [
            '1. $1 + \\cos 2x = 2\\cos^2 x = 2(1 - \\sin^2 x) = 2(1 - \\sin x)(1 + \\sin x)$.',
            '2. $1 - \\sin x = 1 - (\\sqrt[3]{\\sin x})^3 = (1 - \\sqrt[3]{\\sin x})(1 + \\sqrt[3]{\\sin x} + \\sqrt[3]{\\sin^2 x})$ şeklinde küp farkıyla açalım.',
            '3. Paydadaki $(1 - \\sqrt[3]{\\sin x})$ sadeleşir; $x \\to \\pi/2$ için $\\sin x \\to 1$ konur: $2 \\cdot (1 + 1) \\cdot (1 + 1 + 1) = 12$.',
          ],
        },
      ],
      keyTakeaway:
        'Köklü trigonometrik limitlerde ($\\sqrt{\\sin^2 x} = |\\sin x|$) tek taraflı limitin işaretini ($x\\to 0^- \\implies \\sin x < 0$) mutlaka göz önünde bulundurun.',
    },
    {
      id: 'ps2-q3',
      num: 3,
      topicTag: 'Squeeze (Sıkıştırma) Teoremi',
      title: 'Squeeze Teoremi ile 6 Limitin 0 Olduğunu Gösterme (a–f)',
      questionPage: 1,
      solutionPage: 4,
      parts: [
        {
          label: 'a)',
          promptLatex: '$\\lim_{x\\to 0} x^3 \\cos\\left(\\frac{1}{x^2}\\right)$',
          finalAnswerLatex: '$0$',
          steps: [
            '1. $-1 \\le \\cos\\left(\\frac{1}{x^2}\\right) \\le 1$. Her tarafı $x^3$ ile çarparsak $-|x|^3 \\le x^3 \\cos\\left(\\frac{1}{x^2}\\right) \\le |x|^3$ (veya işaret sırasına göre $-x^3$ ile $x^3$ arasında).',
            '2. $\\lim_{x\\to 0} (-|x|^3) = \\lim_{x\\to 0} |x|^3 = 0$ olduğundan Squeeze Teoremi gereği limit $0$\'dır.',
          ],
        },
        {
          label: 'b)',
          promptLatex: '$\\lim_{x\\to 2} (x - 2)^3 e^{\\cos\\left(\\frac{1}{x-2}\\right)}$',
          finalAnswerLatex: '$0$',
          steps: [
            '1. $-1 \\le \\cos\\left(\\frac{1}{x-2}\\right) \\le 1 \\implies e^{-1} \\le e^{\\cos\\left(\\frac{1}{x-2}\\right)} \\le e^1$.',
            '2. $|x-2|^3$ ile çarparsak: $-e|x-2|^3 \\le (x-2)^3 e^{\\cos(\\frac{1}{x-2})} \\le e|x-2|^3$.',
            '3. Uç limitler $x\\to 2$ için $0$ olduğundan Squeeze Teoremi ile limit $0$\'dır.',
          ],
        },
        {
          label: 'c)',
          promptLatex: '$\\lim_{x\\to 0} x^2 e^{\\operatorname{sgn}(1/x)}$',
          finalAnswerLatex: '$0$',
          steps: [
            '1. $x \\neq 0$ için $\\operatorname{sgn}(1/x) \\in \\{-1, 1\\}$, dolayısıyla $e^{-1} \\le e^{\\operatorname{sgn}(1/x)} \\le e^1$.',
            '2. $x^2 \\ge 0$ ile çarparsak $x^2 e^{-1} \\le x^2 e^{\\operatorname{sgn}(1/x)} \\le x^2 e^1$.',
            '3. $\\lim_{x\\to 0} x^2 e^{-1} = \\lim_{x\\to 0} x^2 e^1 = 0 \\implies$ Squeeze ile limit $0$.',
          ],
        },
        {
          label: 'd)',
          promptLatex: '$\\lim_{x\\to 0} x^2 \\arctan\\left(\\frac{1}{x}\\right)$',
          finalAnswerLatex: '$0$',
          steps: [
            '1. Her gerçek sayı için $-\\frac{\\pi}{2} < \\arctan\\left(\\frac{1}{x}\\right) < \\frac{\\pi}{2}$.',
            '2. $x^2 > 0$ ile çarparsak $-\\frac{\\pi}{2} x^2 < x^2 \\arctan\\left(\\frac{1}{x}\\right) < \\frac{\\pi}{2} x^2$.',
            '3. İki yan $x\\to 0$ iken $0$\'a gittiğinden Squeeze ile limit $0$.',
          ],
        },
        {
          label: 'e)',
          promptLatex: '$\\lim_{x\\to \\infty} \\frac{\\sin x + \\operatorname{sgn}(x) + 1}{x^2 + 4}$',
          finalAnswerLatex: '$0$',
          steps: [
            '1. $-1 \\le \\sin x \\le 1$ ve $x>0$ için $\\operatorname{sgn}(x)=1$ (genel olarak $-1 \\le \\operatorname{sgn}(x) \\le 1$); böylece $-1 \\le \\sin x + \\operatorname{sgn}(x) + 1 \\le 3$.',
            '2. Pozitif $x^2+4$\'e bölersek: $\\frac{-1}{x^2+4} \\le \\frac{\\sin x + \\operatorname{sgn}(x) + 1}{x^2+4} \\le \\frac{3}{x^2+4}$.',
            '3. $x\\to\\infty$ iken her iki uç $0$\'a gider $\\implies$ Squeeze ile limit $0$.',
          ],
        },
        {
          label: 'f)',
          promptLatex: '$\\lim_{x\\to \\infty} \\frac{e^{\\lfloor \\frac{1}{x} + 1 \\rfloor} \\cos(x^2 + 1)}{e^x + \\ln x}$',
          finalAnswerLatex: '$0$',
          steps: [
            '1. $x > 1$ için $0 < \\frac{1}{x} < 1 \\implies 1 < \\frac{1}{x} + 1 < 2 \\implies \\lfloor \\frac{1}{x} + 1 \\rfloor = 1$.',
            '2. Ayrıca $-1 \\le \\cos(x^2+1) \\le 1$ olduğundan $-e \\le e^{\\lfloor \\frac{1}{x} + 1 \\rfloor} \\cos(x^2+1) \\le e$.',
            '3. $e^x + \\ln x > 0$\'a bölersek $\\frac{-e}{e^x+\\ln x} \\le f(x) \\le \\frac{e}{e^x+\\ln x}$. Uçlar $x\\to\\infty$\'da $0$\'a gittiğinden limit $0$.',
          ],
        },
      ],
      keyTakeaway:
        'Squeeze Teoreminde eşitsizliği negatif olabilecek bir ifadeyle ($x^3$ gibi) çarparken yön değiştirmemesi için mutlak değer $|x^3|$ kullanmak en titiz yöntemdir.',
    },
    {
      id: 'ps2-q4',
      num: 4,
      topicTag: 'Sınırlı Fonksiyon × Sıfıra Giden Yaklaşımı',
      title: 'Soru 3 Limitlerini Sınırlılık Özelliği ile İspatlama (a–f)',
      questionPage: 1,
      solutionPage: 5,
      overviewLatex: 'Teorem: $\\lim_{x\\to a} g(x) = 0$ ve $h(x)$ $a$ civarında sınırlı ($|h(x)| \\le M$) ise $\\lim_{x\\to a} g(x)\\cdot h(x) = 0$\'dır.',
      parts: [
        {
          label: 'a)–c)',
          promptLatex: '3a, 3b ve 3c şıklarının sınırlılık ile gösterimi',
          finalAnswerLatex: 'Hepsi $0$ (Sıfıra giden $\\times$ Sınırlı)',
          steps: [
            '1. a) $|\\cos(1/x^2)| \\le 1$ sınırlı ve $\\lim_{x\\to 0} x^3 = 0 \\implies$ limit $0$.',
            '2. b) $|e^{\\cos(1/(x-2))}| \\le e^1$ sınırlı ve $\\lim_{x\\to 2} (x-2)^3 = 0 \\implies$ limit $0$.',
            '3. c) $|e^{\\operatorname{sgn}(1/x)}| \\le e^1$ sınırlı ve $\\lim_{x\\to 0} x^2 = 0 \\implies$ limit $0$.',
          ],
        },
        {
          label: 'd)–f)',
          promptLatex: '3d, 3e ve 3f şıklarının sınırlılık ile gösterimi',
          finalAnswerLatex: 'Hepsi $0$ (Sıfıra giden $\\times$ Sınırlı)',
          steps: [
            '1. d) $|\\arctan(1/x)| \\le \\frac{\\pi}{2}$ sınırlı ve $\\lim_{x\\to 0} x^2 = 0 \\implies$ limit $0$.',
            '2. e) $|\\sin x + \\operatorname{sgn}(x) + 1| \\le 3$ sınırlı ve $\\lim_{x\\to\\infty}\\frac{1}{x^2+4} = 0 \\implies$ limit $0$.',
            '3. f) $x > 1$ için $|e^{\\lfloor 1/x + 1\\rfloor}\\cos(x^2+1)| \\le e$ sınırlı ve $\\lim_{x\\to\\infty}\\frac{1}{e^x+\\ln x} = 0 \\implies$ limit $0$.',
          ],
        },
      ],
      keyTakeaway:
        'Test sorularında "Sınırlı × Sıfıra giden = 0" kuralı, Squeeze eşitsizliği kurmadan saniyeler içinde sonuca ulaştırır.',
    },
    {
      id: 'ps2-q5',
      num: 5,
      topicTag: 'Sağ–Sol Limit (Signum, Mutlak Değer & Tam Değer)',
      title: 'Kırılma Noktalarında Tek Taraflı Limit İncelemesi (a–h)',
      questionPage: 2,
      overviewLatex: 'Not: Problem Set 2 PDF\'inde e şıkkından sonraki üç şık basım hatasıyla art arda f) olarak yazılmıştır; burada 8 şık a–h sırasıyla eksiksiz çözülmüştür.',
      parts: [
        {
          label: 'a)',
          promptLatex: '$\\lim_{x\\to 2} \\frac{(x - 2)\\operatorname{sgn}(x^2 - 4)}{x + 2}$',
          finalAnswerLatex: '$0$',
          steps: [
            '1. $x \\to 2$ iken $\\operatorname{sgn}(x^2 - 4) \\in \\{-1, +1\\}$ sınırlıdır ($2^+$ için $+1$, $2^-$ için $-1$).',
            '2. $\\frac{x - 2}{x + 2} \\to \\frac{0}{4} = 0$ olduğundan hem sağ hem sol limit $0$ çıkar. Limit $0$.',
          ],
        },
        {
          label: 'b)',
          promptLatex: '$\\lim_{x\\to 2} \\frac{(x - 2)\\operatorname{sgn}(x^2 - 4)}{x^2 - 4}$',
          finalAnswerLatex: 'DNE (Limit Yok)',
          steps: [
            '1. $x^2 - 4 = (x - 2)(x + 2)$ sadeleşirse ifade $\\frac{\\operatorname{sgn}(x^2 - 4)}{x + 2}$ olur.',
            '2. Sağ limit ($x\\to 2^+$): $x^2 - 4 > 0 \\implies \\frac{+1}{4} = \\frac{1}{4}$.',
            '3. Sol limit ($x\\to 2^-$): $x^2 - 4 < 0 \\implies \\frac{-1}{4} = -\\frac{1}{4}$. Sağ $\\neq$ Sol $\\implies$ DNE.',
          ],
        },
        {
          label: 'c)',
          promptLatex: '$\\lim_{x\\to 2} \\frac{|x^3 - 8|}{x^2 - 3x + 2}$',
          finalAnswerLatex: 'DNE (Limit Yok)',
          steps: [
            '1. Payda $(x - 2)(x - 1)$, pay $|(x - 2)(x^2 + 2x + 4)| = |x - 2|(x^2 + 2x + 4)$.',
            '2. $x \\to 2^+$: $\\frac{+(x - 2)(x^2 + 2x + 4)}{(x - 2)(x - 1)} \\to +12$.',
            '3. $x \\to 2^-$: $\\frac{-(x - 2)(x^2 + 2x + 4)}{(x - 2)(x - 1)} \\to -12$. Farklı oldukları için DNE.',
          ],
        },
        {
          label: 'd)',
          promptLatex: '$\\lim_{x\\to 2} \\frac{|x^3 - 4x^2 + 4x|}{x^2 - 3x + 2}$',
          finalAnswerLatex: '$0$',
          steps: [
            '1. Payı çarpanlara ayıralım: $x^3 - 4x^2 + 4x = x(x^2 - 4x + 4) = x(x - 2)^2$.',
            '2. Dolayısıyla $|x^3 - 4x^2 + 4x| = |x|(x - 2)^2$.',
            '3. Paydadaki $(x - 2)$ ile biri sadeleşir: $\\lim_{x\\to 2} \\frac{|x|(x - 2)}{x - 1} = \\frac{2 \\cdot 0}{1} = 0$.',
          ],
        },
        {
          label: 'e)',
          promptLatex: '$\\lim_{x\\to 2} \\frac{\\lfloor x^2 - 4 \\rfloor (x - 2)}{x^2 - 4}$',
          finalAnswerLatex: 'DNE (Limit Yok)',
          steps: [
            '1. $(x - 2)$ sadeleşir: $\\lim_{x\\to 2} \\frac{\\lfloor x^2 - 4 \\rfloor}{x + 2}$.',
            '2. $x \\to 2^+$ iken $x^2 - 4 \\to 0^+ \\implies \\lfloor x^2 - 4 \\rfloor = 0 \\implies$ Sağ limit $\\frac{0}{4} = 0$.',
            '3. $x \\to 2^-$ iken $x^2 - 4 \\to 0^- \\implies \\lfloor x^2 - 4 \\rfloor = -1 \\implies$ Sol limit $-\\frac{1}{4}$. Sağ $\\neq$ Sol $\\implies$ DNE.',
          ],
        },
        {
          label: 'f)',
          promptLatex: '$\\lim_{x\\to 2} \\frac{\\lfloor x^2 - 4 \\rfloor (x - 2)}{x^2 - 1}$',
          finalAnswerLatex: '$0$',
          steps: [
            '1. Payda $x \\to 2$ iken $2^2 - 1 = 3 \\neq 0$\'dır.',
            '2. Payda $\\lfloor x^2 - 4 \\rfloor \\in \\{-1, 0\\}$ sınırlı ve $(x - 2) \\to 0$ olduğundan sonuç $\\frac{0}{3} = 0$.',
          ],
        },
        {
          label: 'g) [PDF 2. f)]',
          promptLatex: '$\\lim_{x\\to 1} \\frac{(x - 1)\\operatorname{sgn}(x^2 - x^4)}{x^2 - 1}$',
          finalAnswerLatex: 'DNE (Limit Yok)',
          steps: [
            '1. $(x - 1)$ sadeleşir: $\\frac{\\operatorname{sgn}(x^2(1 - x^2))}{x + 1}$.',
            '2. $x \\to 1^+$ iken $1 - x^2 < 0 \\implies \\operatorname{sgn} = -1 \\implies -\\frac{1}{2}$.',
            '3. $x \\to 1^-$ iken $1 - x^2 > 0 \\implies \\operatorname{sgn} = +1 \\implies +\\frac{1}{2}$. Sağ $\\neq$ Sol $\\implies$ DNE.',
          ],
        },
        {
          label: 'h) [PDF 3. f)]',
          promptLatex: '$\\lim_{x\\to 1} \\frac{(x - 1)^2 \\operatorname{sgn}(x^2 - x^4)}{x^2 - 1}$',
          finalAnswerLatex: '$0$',
          steps: [
            '1. $(x - 1)$ sadeleşir ama payda bir $(x - 1)$ daha kalır: $\\frac{x - 1}{x + 1} \\cdot \\operatorname{sgn}(x^2 - x^4)$.',
            '2. $\\frac{x - 1}{x + 1} \\to 0$ ve $\\operatorname{sgn}$ sınırlı ($\\pm 1$) olduğundan limit $0$\'dır.',
          ],
        },
      ],
      keyTakeaway:
        '$|x-a|$ veya $\\operatorname{sgn}(x-a)$ çarpanı paydadaki tek kat $(x-a)$ ile sadeleşirse sağ/sol işaret farkından limit YOK olur; çift kuvvet $(x-a)^2$ varsa limit $0$ gelir.',
    },
    {
      id: 'ps2-q6',
      num: 6,
      topicTag: 'Sonsuzda Limit & Kök Eşleniği',
      title: 'Sonsuza Giden Köklü İfade Limitleri (a–h)',
      questionPage: 2,
      parts: [
        {
          label: 'a)',
          promptLatex: '$\\lim_{x\\to \\infty} \\frac{\\sqrt{16x + 4} + \\sqrt{4x + 2}}{\\sqrt{x + 2} + \\sqrt{x + 1}}$',
          finalAnswerLatex: '$3$',
          steps: [
            '1. Pay ve paydayı $\\sqrt{x}$\'e bölelim ($x > 0$): $\\frac{\\sqrt{16 + 4/x} + \\sqrt{4 + 2/x}}{\\sqrt{1 + 2/x} + \\sqrt{1 + 1/x}}$.',
            '2. $x \\to \\infty$ iken $4/x, 2/x, 1/x \\to 0$: $\\frac{\\sqrt{16} + \\sqrt{4}}{1 + 1} = \\frac{4 + 2}{2} = 3$.',
          ],
        },
        {
          label: 'b)',
          promptLatex: '$\\lim_{x\\to \\infty} \\frac{\\sqrt{16x^2 + 4} + \\sqrt{4x^2 + 2}}{\\sqrt{x^2 + 2} + \\sqrt{x^2 + 1}}$',
          finalAnswerLatex: '$3$',
          steps: [
            '1. $x \\to +\\infty$ için $\\sqrt{x^2} = |x| = x$ parantezine alıp sadeleştirelim: $\\frac{\\sqrt{16 + 4/x^2} + \\sqrt{4 + 2/x^2}}{\\sqrt{1 + 2/x^2} + \\sqrt{1 + 1/x^2}} \\to \\frac{4 + 2}{1 + 1} = 3$.',
          ],
        },
        {
          label: 'c)',
          promptLatex: '$\\lim_{x\\to \\infty} \\left(\\sqrt{x^2 + 2x} - x\\right)$',
          finalAnswerLatex: '$1$',
          steps: [
            '1. $\\infty - \\infty$ belirsizliği! Eşlenik $\\sqrt{x^2 + 2x} + x$ ile çarpıp bölelim:',
            '2. $\\lim_{x\\to\\infty} \\frac{(x^2 + 2x) - x^2}{\\sqrt{x^2 + 2x} + x} = \\lim_{x\\to\\infty} \\frac{2x}{x\\sqrt{1 + 2/x} + x} = \\frac{2}{1 + 1} = 1$.',
          ],
        },
        {
          label: 'd)',
          promptLatex: '$\\lim_{x\\to \\infty} \\left(\\sqrt{x^2 + 2x} - \\sqrt{x^2 + x + 1}\\right)$',
          finalAnswerLatex: '$\\frac{1}{2}$',
          steps: [
            '1. Eşlenikle çarpıp bölelim: $\\frac{(x^2 + 2x) - (x^2 + x + 1)}{\\sqrt{x^2 + 2x} + \\sqrt{x^2 + x + 1}} = \\frac{x - 1}{\\sqrt{x^2 + 2x} + \\sqrt{x^2 + x + 1}}$.',
            '2. Pay ve paydayı $x$\'e bölersek $\\frac{1 - 1/x}{\\sqrt{1 + 2/x} + \\sqrt{1 + 1/x + 1/x^2}} \\to \\frac{1}{1 + 1} = \\frac{1}{2}$.',
          ],
        },
        {
          label: 'e)',
          promptLatex: '$\\lim_{x\\to -\\infty} \\left(\\sqrt{x^2 + 2x} - x\\right)$',
          finalAnswerLatex: '$\\infty$',
          steps: [
            '1. ÇOK DİKKAT: $x \\to -\\infty$ iken $x$ negatiftir, dolayısıyla $-x \\to +\\infty$ ve $\\sqrt{x^2 + 2x} \\to +\\infty$ olur!',
            '2. Burada $\\infty - \\infty$ belirsizliği YOKTUR! İkisi de $+\\infty$\'a toplanır ($\\approx -x - x = -2x \\to +\\infty$).',
          ],
        },
        {
          label: 'f)',
          promptLatex: '$\\lim_{x\\to -\\infty} \\left(\\sqrt{x^4 + 2x^2} - \\sqrt{2x^2 + 2x + 1}\\right)$',
          finalAnswerLatex: '$\\infty$',
          steps: [
            '1. İlk kök $x^2 \\approx |x|^2$ mertebesinde, ikinci kök $\\sqrt{2}|x|$ mertebesindedir ($x^2 \\gg |x|$).',
            '2. $|x|$ (ya da $x^2$) paranteziyle: $\\lim_{x\\to -\\infty} x^2\\left(\\sqrt{1 + 2/x^2} - \\sqrt{\\frac{2}{x^2} + \\frac{2}{x^3} + \\frac{1}{x^4}}\\right) = (+\\infty) \\cdot (1 - 0) = +\\infty$.',
          ],
        },
        {
          label: 'g)',
          promptLatex: '$\\lim_{x\\to \\infty} \\frac{\\sqrt{x + 4} - \\sqrt{x + 2}}{\\sqrt{x + 2} - \\sqrt{x + 1}}$',
          finalAnswerLatex: '$2$',
          steps: [
            '1. Hem payı hem paydayı kendi eşlenikleriyle çarpıp bölelim:',
            '2. $\\frac{(x+4)-(x+2)}{(x+2)-(x+1)} \\cdot \\frac{\\sqrt{x+2}+\\sqrt{x+1}}{\\sqrt{x+4}+\\sqrt{x+2}} = \\frac{2}{1} \\cdot \\frac{\\sqrt{1+2/x}+\\sqrt{1+1/x}}{\\sqrt{1+4/x}+\\sqrt{1+2/x}}$.',
            '3. $x\\to\\infty$ için $2 \\cdot \\frac{1+1}{1+1} = 2$.',
          ],
        },
        {
          label: 'h)',
          promptLatex: '$\\lim_{x\\to \\infty} \\frac{\\sqrt{x + \\sqrt{x + \\sqrt{x}}} - \\sqrt{x - \\sqrt{x + \\sqrt{x}}}}{\\sqrt{x + 2\\sqrt{x}} - \\sqrt{x + \\sqrt{x}}}$',
          finalAnswerLatex: '$2$',
          steps: [
            '1. Çift eşlenik uygulayalım! Payın eşlenik farkı: $2\\sqrt{x + \\sqrt{x}}$. Paydanın eşlenik farkı: $2\\sqrt{x} - \\sqrt{x} = \\sqrt{x}$.',
            '2. İfade $\\frac{2\\sqrt{x + \\sqrt{x}}}{\\sqrt{x}} \\cdot \\frac{\\sqrt{x + 2\\sqrt{x}} + \\sqrt{x + \\sqrt{x}}}{\\sqrt{x + \\sqrt{x + \\sqrt{x}}} + \\sqrt{x - \\sqrt{x + \\sqrt{x}}}}$ olur.',
            '3. $x \\to \\infty$ iken ilk kesir $2\\sqrt{1 + 1/\\sqrt{x}} \\to 2$, ikinci kesir $\\frac{2\\sqrt{x}}{2\\sqrt{x}} \\to 1$ olduğundan limit $2 \\cdot 1 = 2$ bulunur.',
          ],
        },
      ],
      keyTakeaway:
        '$x \\to -\\infty$ için $\\sqrt{x^2 + 2x} - x$ belirsizlik değildir! Eksi yerine koyarak ($+\\infty + \\infty = \\infty$) tuzaktan kurtulun.',
    },
    {
      id: 'ps2-q7',
      num: 7,
      topicTag: 'Üstel & Logaritmik Sonsuz Limitleri',
      title: 'Büyüme Hızı Karşılaştırması ve Sürekli Fonksiyon Limitleri (a–f)',
      questionPage: 2,
      solutionPage: 6,
      parts: [
        {
          label: 'a)',
          promptLatex: '$\\lim_{x\\to \\infty} \\frac{e^{x + 1} + \\pi^{x - 1}}{2^x + 3^{x + 1}}$',
          finalAnswerLatex: '$\\infty$',
          steps: [
            '1. Payda en hızlı büyüyen taban $\\pi^x$ ($\\pi \\approx 3.14$), paydada ise $3^x$\'tir.',
            '2. Payı $\\pi^x$, paydayı $3^x$ parantezine alalım: $\\lim_{x\\to\\infty} \\left(\\frac{\\pi}{3}\\right)^x \\cdot \\frac{e(e/\\pi)^x + \\pi^{-1}}{(2/3)^x + 3}$.',
            '3. $(e/\\pi)^x \\to 0$, $(2/3)^x \\to 0$ ve $\\pi > 3 \\implies (\\pi/3)^x \\to +\\infty$ olduğundan limit $\\infty$.',
          ],
        },
        {
          label: 'b)',
          promptLatex: '$\\lim_{x\\to -\\infty} \\frac{e^{x + 1} + \\pi^{x - 1}}{2^x + 3^{x + 1}}$',
          finalAnswerLatex: '$0$',
          steps: [
            '1. $x \\to -\\infty$ için EN BÜYÜK terim tabanı en KÜÇÜK olan üsteldir! (Çünkü $a^{-|x|} = 1/a^{|x|}$).',
            '2. Payı $e^x$, paydayı $2^x$ parantezine alalım: $\\lim_{x\\to -\\infty} \\left(\\frac{e}{2}\\right)^x \\cdot \\frac{e + \\pi^{-1}(\\pi/e)^x}{1 + 3(3/2)^x}$.',
            '3. $x\\to -\\infty$ iken $(\\pi/e)^x \\to 0$, $(3/2)^x \\to 0$ ve $(e/2)^x \\to 0$ (çünkü $e/2 > 1$). Limit $\\frac{0 \\cdot e}{1} = 0$.',
          ],
        },
        {
          label: 'c)',
          promptLatex: '$\\lim_{x\\to \\infty} \\frac{e^{x + 1} + \\sin x}{3^{x + 1} + \\ln x}$',
          finalAnswerLatex: '$0$',
          steps: [
            '1. $x\\to\\infty$ için üstel fonksiyonlar logaritma ve trigonometrik fonksiyonlara baskındır.',
            '2. Payın baskın terimi $e^{x+1}$, paydanın baskın terimi $3^{x+1}$. $3 > e \\implies (e/3)^{x+1} \\to 0$ olduğundan limit $0$.',
          ],
        },
        {
          label: 'd)',
          promptLatex: '$\\lim_{x\\to \\infty} \\frac{4x^3 + \\ln x + \\sin x + 1}{\\pi^x + \\ln x}$',
          finalAnswerLatex: '$0$',
          steps: [
            '1. Üstel $\\pi^x$, polinom $4x^3$\'ten çok daha hızlı büyür; $\\ln x$ ve $\\sin x$ daha da küçüktür.',
            '2. Bu nedenle pay/payda oranı $0$\'a gider.',
          ],
        },
        {
          label: 'e)',
          promptLatex: '$\\lim_{x\\to \\infty} \\big(\\ln(ex^2 + 2x) - \\ln(x^2 + 1)\\big)$',
          finalAnswerLatex: '$1$',
          steps: [
            '1. Logaritma farkını tek logaritmada birleştirelim: $\\lim_{x\\to\\infty} \\ln\\left(\\frac{ex^2 + 2x}{x^2 + 1}\\right)$.',
            '2. $\\ln$ sürekli fonksiyon olduğundan limit içeri geçer: $\\ln\\left(\\lim_{x\\to\\infty} \\frac{e + 2/x}{1 + 1/x^2}\\right) = \\ln(e) = 1$.',
          ],
        },
        {
          label: 'f)',
          promptLatex: '$\\lim_{x\\to \\infty} \\log_3\\left(\\frac{x^2}{x - 3} - \\frac{x^2}{x + 3}\\right)$',
          finalAnswerLatex: '$\\log_3 6$',
          steps: [
            '1. İçeride payda eşitleyelim: $\\frac{x^2(x + 3) - x^2(x - 3)}{x^2 - 9} = \\frac{6x^2}{x^2 - 9}$.',
            '2. $\\log_3$ sürekli olduğundan limit içeri girer: $\\log_3\\left(\\lim_{x\\to\\infty} \\frac{6}{1 - 9/x^2}\\right) = \\log_3 6$.',
          ],
        },
      ],
      keyTakeaway:
        '$x \\to +\\infty$ iken en büyük tabanlı üstel kazanır; $x \\to -\\infty$ iken en KÜÇÜK tabanlı üstel ($2^x$) en yavaş küçüldüğü için baskın olur!',
    },
    {
      id: 'ps2-q8',
      num: 8,
      topicTag: 'Süreklilikte Parametre Bulma',
      title: 'Parçalı Fonksiyonun Her Yerde Sürekli Olması İçin c > 0',
      questionPage: 3,
      solutionPage: 6,
      parts: [
        {
          label: 'Çözüm',
          promptLatex: '$f(x) = \\begin{cases} \\frac{\\sin(cx)}{x} + \\cos(cx), & x < 0 \\\\ (x + 4)^3 + (3e^{3x})^3 + 11, & x \\ge 0 \\end{cases}$ her yerde sürekli ise $c > 0$ kaçtır?',
          finalAnswerLatex: '$c = 101$',
          steps: [
            '1. $x < 0$ için rasyonel/trig kombinasyonu, $x > 0$ için polinom ve üstel toplamı süreklidir. Tek kritik nokta $x = 0$\'dır.',
            '2. Sol limit: $\\lim_{x\\to 0^-} \\left(\\frac{\\sin(cx)}{cx}\\cdot c + \\cos(cx)\\right) = 1\\cdot c + 1 = c + 1$.',
            '3. Sağ limit ve fonksiyon değeri: $\\lim_{x\\to 0^+} f(x) = f(0) = (0 + 4)^3 + (3\\cdot 1)^3 + 11 = 64 + 27 + 11 = 102$.',
            '4. Süreklilik şartı: $c + 1 = 102 \\implies c = 101$.',
          ],
        },
      ],
      keyTakeaway:
        'Klasik sınavda kritik nokta dışındaki bölgelerde ($x < 0$ ve $x > 0$) fonksiyonun neden sürekli olduğunu ("temel sürekli fonksiyonların toplam/bölümü") mutlaka bir cümleyle belirtin.',
    },
    {
      id: 'ps2-q9',
      num: 9,
      topicTag: 'Süreklilik & Sınırlı × Sıfıra Giden',
      title: 'x = 1011 Noktasında Süreklilik İçin c > 0 Bulma',
      questionPage: 3,
      solutionPage: 7,
      parts: [
        {
          label: 'Çözüm',
          promptLatex: '$f(x) = \\begin{cases} 2x + (x - 1011)\\sin\\left(\\frac{1}{x - 1011}\\right), & x < 1011 \\\\ c(x - 1010) - 1, & x \\ge 1011 \\end{cases}$ her yerde sürekli ise $c$ kaçtır?',
          finalAnswerLatex: '$c = 2023$',
          steps: [
            '1. $x < 1011$ ve $x > 1011$ için $f$ süreklidir; kritik nokta $x = 1011$\'dir.',
            '2. Sol limit: $\\lim_{x\\to 1011^-} (x - 1011)\\sin\\left(\\frac{1}{x - 1011}\\right) = 0$ (sıfıra giden $\\times$ sınırlı). Dolayısıyla $\\lim_{x\\to 1011^-} f(x) = 2(1011) + 0 = 2022$.',
            '3. Sağ limit ve $f(1011)$: $c(1011 - 1010) - 1 = c - 1$.',
            '4. $c - 1 = 2022 \\implies c = 2023$.',
          ],
          note: 'El yazısı çözüm s.7\'nin ilk bloğunda kritik nokta için sehven "x=1" yazılmış ama hemen altındaki işlemlerde doğru olan x=1011 kullanılmıştır.',
        },
      ],
      keyTakeaway:
        '$(x-a)\\sin\\left(\\frac{1}{x-a}\\right)$ terimi $x\\to a$ iken daima $0$\'a gider.',
    },
    {
      id: 'ps2-q10',
      num: 10,
      topicTag: 'Süreksizlik Noktaları & Türleri',
      title: 'f: [−6, 6] → ℝ Fonksiyonunun Süreksiz Olduğu x Değerleri',
      questionPage: 3,
      solutionPage: 7,
      parts: [
        {
          label: 'Çözüm',
          promptLatex: '$f(x) = \\begin{cases} \\lfloor \\frac{x}{2} + 1 \\rfloor, & x \\le 4 \\\\ \\frac{64\\sin(x - 4)}{\\pi x^2 - 16\\pi}\\arctan\\left(\\frac{x}{4}\\right), & x > 4 \\end{cases}$ fonksiyonunun $[-6, 6]$ üzerinde süreksizlik noktalarını bulunuz.',
          finalAnswerLatex: '$x = -4, -2, 0, 2$ (Sıçrama süreksizliği) ve $x = 4$ (Kaldırılabilir süreksizlik)',
          steps: [
            '1. $x \\le 4$ bölgesinde $\\lfloor \\frac{x}{2} + 1 \\rfloor$ yalnızca içindeki ifade tam sayı olduğunda süreksiz olabilir: $\\frac{x}{2} + 1 \\in \\mathbb{Z} \\implies x \\in \\{-6, -4, -2, 0, 2, 4\\}$.',
            '2. Sol uç nokta $x = -6$: $\\lim_{x\\to -6^+} \\lfloor \\frac{x}{2} + 1 \\rfloor = -2 = f(-6)$ olduğundan $[-6, 6]$ tanım kümesinin sol ucunda **süreklidir**!',
            '3. $x = -4, -2, 0, 2$: Her birinde sağ limit ile sol limit $1$ birim farklıdır (ör. $x=-4$: sağ $-1$, sol $-2$). Bu 4 noktada **sıçrama (jump) süreksizliği** vardır.',
            '4. Parçalanma noktası $x = 4$: Sol limit $\\lim_{x\\to 4^-} \\lfloor \\frac{x}{2} + 1 \\rfloor = \\lim_{u\\to 3^-} \\lfloor u \\rfloor = 2$ (dikkat: $x < 4$ iken $\\frac{x}{2}+1 < 3$!).',
            '5. Sağ limit: $\\lim_{x\\to 4^+} \\frac{64}{\\pi(x+4)} \\cdot \\frac{\\sin(x-4)}{x-4} \\cdot \\arctan\\left(\\frac{x}{4}\\right) = \\frac{64}{8\\pi} \\cdot 1 \\cdot \\frac{\\pi}{4} = 2$.',
            '6. Sağ limit $=$ Sol limit $= 2$ fakat $f(4) = \\lfloor \\frac{4}{2} + 1 \\rfloor = 3 \\neq 2$ olduğu için $x = 4$\'te **kaldırılabilir (removable) süreksizlik** vardır.',
            '7. $x > 4$ bölgesinde payda $\\pi(x^2-16) \\neq 0$ olduğundan süreklidir.',
          ],
        },
      ],
      keyTakeaway:
        'Kapalı $[a,b]$ tanım kümesinin sol ucunda sadece sağdan süreklilik ($\\lim_{x\\to a^+} f(x) = f(a)$) kontrol edilir; bu yüzden $x=-6$\'da fonksiyon süreklidir!',
    },
    {
      id: 'ps2-q11',
      num: 11,
      topicTag: 'Ara Değer Teoremi (IVT)',
      title: 'x⁵ − 4x + 1 = 0 Denkleminin En Az Bir Kökü Olduğunu Gösterme',
      questionPage: 3,
      solutionPage: 8,
      parts: [
        {
          label: 'İspat',
          promptLatex: '$x^5 - 4x + 1 = 0$ denkleminin en az bir gerçek çözümü olduğunu gösteriniz.',
          finalAnswerLatex: 'IVT ile $\\exists c \\in (1, 2)$ (veya $(0, 1)$) kökü vardır.',
          steps: [
            '1. $f(x) = x^5 - 4x + 1$ tanımlayalım. $f$ bir polinom olduğundan $\\mathbb{R}$ üzerinde, özellikle $[1, 2]$ kapalı aralığında süreklidir.',
            '2. Uç noktalardaki işaretleri inceleyelim: $f(1) = 1 - 4 + 1 = -2 < 0$ ve $f(2) = 32 - 8 + 1 = 25 > 0$.',
            '3. $f(1) < 0 < f(2)$ olduğundan Ara Değer Teoremi (IVT) gereğince en az bir $c \\in (1, 2)$ vardır ki $f(c) = c^5 - 4c + 1 = 0$ olur.',
          ],
        },
      ],
      keyTakeaway:
        'IVT ispatlarında (1) fonksiyonun adı ve kapalı aralıktaki sürekliliği, (2) uç noktalardaki zıt işaret, (3) $\\exists c \\in (a,b), f(c)=0$ sonucu mutlaka yazılmalıdır.',
    },
    {
      id: 'ps2-q12',
      num: 12,
      topicTag: 'Ara Değer Teoremi (IVT)',
      title: 'arctan x = 7 − x³ Denkleminin En Az Bir Çözümü Olduğunu Gösterme',
      questionPage: 3,
      solutionPage: 8,
      parts: [
        {
          label: 'İspat',
          promptLatex: '$\\arctan x = 7 - x^3$ denkleminin en az bir çözümü olduğunu gösteriniz.',
          finalAnswerLatex: 'IVT ile $\\exists c \\in (1, 2)$ çözümü vardır.',
          steps: [
            '1. Tüm terimleri tek tarafa toplayalım: $f(x) = \\arctan x + x^3 - 7$.',
            '2. $\\arctan x$ ve $x^3 - 7$ fonksiyonları $\\mathbb{R}$ üzerinde sürekli olduğundan $f(x)$ de $\\mathbb{R}$ (ve $[1, 2]$) üzerinde süreklidir.',
            '3. $f(1) = \\arctan(1) + 1 - 7 = \\frac{\\pi}{4} - 6 < 0$.',
            '4. $f(2) = \\arctan(2) + 8 - 7 = \\arctan(2) + 1 > 0$.',
            '5. $f(1) < 0 < f(2)$ olduğundan IVT gereğince $\\exists c \\in (1, 2)$ için $f(c) = 0 \\implies \\arctan c = 7 - c^3$ sağlanır.',
          ],
        },
      ],
      keyTakeaway:
        'İki fonksiyonun kesişimi $g(x) = h(x)$ ispatlarında her zaman $f(x) = g(x) - h(x)$ fark fonksiyonunu kurup zıt işaretli iki tam sayı ($0, 1, 2$ gibi) deneyin.',
    },
  ],
};
