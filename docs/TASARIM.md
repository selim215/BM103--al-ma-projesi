# Tasarım sistemi: Basılı Rehber

Site, basılı bir çalışma rehberi gibi tasarlandı: beyaz kâğıt zemin, siyah mürekkep ve "bitti / buradasın" anlamı taşıyan nane yeşili vurgu. Tüm renkler ve yazı tipleri `src/index.css` içindeki `@theme` bloğunda tanımlıdır; bileşenlerde elle renk kodu yazılmaz, `bg-mint`, `text-ink` gibi sınıflar kullanılır.

## Renkler

| Değişken | Değer | Kullanım |
|---|---|---|
| `ink` | `#121212` | Yazı, çizgiler, birincil düğme |
| `paper` | `#FFFFFF` | Sayfa zemini |
| `paper-2` | `#F4F4F1` | İkincil yüzey |
| `line` | `#E6E6E2` | Soluk ayırıcı çizgiler |
| `muted` | `#66665F` | İkincil yazı |
| `mint` | `#A1FFCB` | Seçili hafta, doğru cevap, birincil eylem |
| `accent` | `#0E7A55` | Bağlantı ve küçük vurgular |
| `signal` | `#E5432F` | Yanlış cevap, uyarı |

## Yazı tipleri

| Rol | Font | Nerede |
|---|---|---|
| Başlıklar | Instrument Serif | Hafta başlıkları, ana sayfa, kart başlıkları |
| Metin ve arayüz | Instrument Sans | Paragraflar, menüler, düğmeler |
| Hafta geçişi | Bricolage Grotesque | Önceki/sonraki hafta ve menü panelindeki bölüm adları |
| Sorular | Newsreader | Hap kart ve hızlı soru metinleri |
| Kod ve sayı | JetBrains Mono | Kod blokları, rozetler |
| İmza | Jim Nightshade | Alt bilgideki "seha design" |

Yazı tipleri `index.html` içinden Google Fonts ile yüklenir.

## Ortak bileşenler (`src/components/shell/`)

| Dosya | İçeriği |
|---|---|
| `StudyShell.tsx` | Üst bar ve menü paneli, hafta şeridi, hafta kapağı, çalışma yolu, hafta geçişi |
| `QuizSheet.tsx` | Dört dersin ortak "cevap kâğıdı" tarzı hızlı soru ekranı |
| `CourseDeck.tsx` | Telefonda kaydırmalı ders destesi ve deste/liste simgeleri |
| `Presence.tsx` | Panel ve pencerelerin açılış/kapanış hareketi (`withSheetPresence`) |
| `useUnitProgress.ts` | Haftalık ilerleme hesabı |

Kart destesi ve soru gezgini `SwipeDeckPrimitives.tsx` içindedir ve dört ders tarafından ortak kullanılır.

## Bir ders ekranı nasıl kurulur

Her `*Workspace.tsx` aynı sırayı izler:

1. `StudyTopBar`: ders kodu, üç ana bağlantı (Haftalık Dersler, A4 Özetler, Video Dersler) ve diğer bölümleri taşıyan menü paneli
2. `UnitRail`: yatay hafta şeridi ve tamamlanma durumu
3. `UnitStudyView`: hafta kapağı ve çalışma yolu; içeriği çocuk olarak alır
4. `UnitPager`: önceki / sonraki hafta

Yeni bir ders eklerken bu dört bileşeni aynı biçimde bağlaman yeterlidir.

## Hareket

- Menü, PDF önizleme, ders programı pencereleri ve ana sayfa geçişi aynı panel hareketini kullanır (`.sy-*` sınıfları, `index.css`).
- Kapanış animasyonunun bitmesini `Presence.tsx` bekler, sonra bileşeni kaldırır.
- İşletim sisteminde "hareketi azalt" açıksa tüm animasyonlar 1 ms'ye iner.

## Telefon için notlar

- 320 piksel genişlikte denenmiştir.
- KaTeX'in gizli MathML katmanı sayfayı genişletiyordu; `.katex { position: relative }` ve `html { overflow-x: hidden }` bunu önler. Bu kuralları kaldırmayın.
- FIZ103'te TR/EN seçimi dar ekranda menü panelindedir.
