# Sınav Yoldaşım

Gazi Üniversitesi Bilgisayar Mühendisliği 1. sınıf öğrencileri için vize hazırlık platformu. Her ders PDF'lerine dayalı olarak haftalara bölünmüş; her hafta için konu anlatımı, hap bilgiler, hızlı sorular, A4 özet ve kaynak PDF sayfaları var.

> Bağımsız bir öğrenci projesidir. Gazi Üniversitesi'nin resmî bir hizmeti değildir ve resmî logosunu kullanmaz.

## Dersler

| Ders | İçerik |
|---|---|
| **BM103** Bilgisayar Mühendisliğinin Temelleri | 9 haftalık müfredat, 3 karma vize senaryosu, taban dönüşümü / lojik kapı / ağ / CPU laboratuvarları |
| **BM101** Bilgisayar Programlama I (C) | 10 ders + 7 lab PDF, çağrı yığını / bellek / pointer simülatörleri, 130 videoluk ders listesi |
| **MAT101** Matematik I (Calculus) | 210 sayfa ders notu, 2022–2026 çıkmış vizeler ve çözümleri |
| **FIZ103** Fizik I (TR / EN) | Serway Ch. 1–7, çıkmış vizeler, kuvvet / eğik düzlem / atış / yay simülasyonları |
| **Ders Programı Tasarla** | Çakışmasız program üretici, şube seçimi, 2026–2027 Güz akademik takvimi |

## Hızlı başlangıç

```powershell
npm install
npm run dev
```

Site `http://localhost:3000` adresinde açılır. Diğer komutlar:

| Komut | Ne yapar |
|---|---|
| `npm run dev` | Geliştirme sunucusu (Express + Vite) |
| `npm run build` | Üretim derlemesi (`dist/`) |
| `npm run lint` | Tip kontrolü (`tsc --noEmit`) |

Gereksinimler: Node.js 22 veya üzeri. Proje `bun.lock` da içerir; Bun kullanıyorsan `bun install` çalışır.

### Ortam değişkenleri

`.env.example` dosyasını `.env` olarak kopyala. AI Studio'da bu değerler otomatik eklenir.

| Değişken | Açıklama |
|---|---|
| `GEMINI_API_KEY` | Sunucu tarafındaki Gemini çağrıları için |
| `APP_URL` | Uygulamanın yayınlandığı adres |

## Teknoloji

React 19 · TypeScript · Vite · Tailwind CSS v4 · Express · KaTeX (matematik) · pdf.js (PDF önizleme) · lucide-react (simgeler)

## Proje yapısı

```
src/
  App.tsx                    BM103 ekranı ve uygulama girişi
  components/
    shell/                   Ortak ders iskeleti (üst bar, hafta şeridi, çalışma yolu, soru kâğıdı, kart destesi, panel hareketi)
    *Workspace.tsx           Her dersin ekranı (BM101, MAT101, FIZ103, Ders Programı)
    *InteractiveLabs.tsx     Konu anlatımı ve simülasyonlar
    CourseSelectorModal.tsx  Ana sayfa (ders içindekiler listesi / kart destesi)
  data/                      Ders içerikleri: haftalar, sorular, çıkmış vizeler
  types/                     İçerik şemaları (WeekModule, QuizQuestion ...)
  utils/                     İlerleme kaydı, arama, PDF yükleme, program motoru
  index.css                  Tasarım değişkenleri ve ortak stiller
server.ts                    Express sunucusu (R2 vekili, yemek listesi)
docs/                        Tasarım sistemi ve içerik ekleme rehberi
```

## Dosyalar ve veriler nerede?

- **PDF'ler** Cloudflare R2'de durur. Adresleri `src/utils/pdfLoader.ts` içindedir.
- **Ders içeriği** (haftalar, hap bilgiler, sorular, A4 özetleri) `src/data/` altındaki dosyalardadır ve derleme sırasında uygulamaya gömülür.
- **İlerleme yüzdesi** yalnızca tarayıcının `localStorage` alanında tutulur; cihazlar arasında paylaşılmaz.

Yeni hafta ekleme adımları için [docs/ICERIK-EKLEME.md](docs/ICERIK-EKLEME.md) dosyasına bak.

## Tasarım

Site "Basılı Rehber" görsel sistemini kullanır: beyaz kâğıt, siyah mürekkep, vurgu için nane yeşili. Renkler, yazı tipleri ve ortak bileşenler [docs/TASARIM.md](docs/TASARIM.md) dosyasında anlatılır.

Önceki tasarıma (krem / koyu yeşil / turuncu) dönmek için `ilk-tasarim` etiketi ve dalı saklanmıştır:

```powershell
git switch ilk-tasarim
```

## Katkı

Çalışma akışı: `main` dalı yayındaki sürümdür. Değişiklikleri ayrı bir dalda yap, `npm run lint` ve `npm run build` temiz geçtikten sonra pull request aç. Tasarım dosyaları (`src/components/shell/`, `src/index.css`) ile içerik dosyaları (`src/data/`) ayrı tutulursa AI Studio ve yerel düzenlemeler birbirine karışmaz.
