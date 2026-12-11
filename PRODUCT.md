# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Gazi University Computer Engineering first-year students preparing for midterms (vize) in BM103, BM101, MAT101 and FIZ103. Usage is split equally between quick review on a phone (exam week, nights, commuting) and long study sessions at a desk on a computer, including printing A4 summaries.

## Product Purpose
Turns each week's lecture PDFs into an interactive topic explainer, short "hap bilgi" cards, quick questions, a printable A4 summary and midterm-style mock exams, so a student can go from "I haven't opened the slides" to "I can solve the vize" week by week. Success: students finish weekly modules and walk into the midterm prepared.

## Positioning
Built course-by-course on the actual lecture PDFs and past midterms of these specific courses, with every card linking back to the exact PDF page it came from. A generic study app cannot truthfully claim that.

## Operating Context
- Course selector, then per-course workspace: weekly topics sidebar, sub-tabs (İnteraktif Konu Anlatımı, Hap Bilgiler, Hızlı Soru, A4 Özet, PDF Sayfaları), Vize Sınav Merkezi.
- Weekly completion progress per module.
- Separate tool: course schedule designer (Ders Programı Tasarla) for 2026–2027 Güz.
- A4 summaries are printed.

## Capabilities and Constraints
- Stack: React 19 + Vite + Tailwind v4, Express server, pdfjs, KaTeX for math.
- Content is Turkish (FIZ103 partly bilingual TR/EN).
- Math notation and code (C) must render cleanly.

## Brand Commitments
- Name "Sınav Yoldaşım" is fixed. Everything else (colors, type, footer signature, course colors) is open.
- Independent student project: do not use official Gazi University logos or identity.

## Evidence on Hand
- Real lecture PDFs, weekly data, past midterm questions in `src/data` and `public/`.
- No testimonials, usage numbers or endorsements: do not invent any.

## Product Principles
1. Every piece of content traces back to the real course material.
2. Fast to resume: the student should be one tap from where they left off.
3. Works equally well on a phone in a hurry and at a desk for hours.
4. Exam-relevant first: what is on the vize leads.

## Accessibility & Inclusion
Target WCAG AA: readable sizes on phones, sufficient contrast, keyboard focus visible.
