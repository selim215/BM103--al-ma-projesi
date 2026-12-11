# Yeni hafta ve PDF ekleme

Bir haftanın ekranları (hap bilgiler, hızlı sorular, A4 özet, PDF sayfaları) bir veri nesnesinden çizilir. Yeni bir PDF için bu nesneyi oluşturup ilgili veri dosyasına eklemek yeterlidir.

## 1. PDF'i R2'ye yükle

PDF'ler Cloudflare R2'de tutulur. Yeni PDF'i kovaya yükle. **Dosya adını sonradan değiştirme**; kod PDF'e adıyla bağlanır.

Adres biçimi `src/utils/pdfLoader.ts` içindeki `R2_BASE_URL` ile belirlenir:

```
{R2_BASE_URL}/{dosya_adi}.pdf
```

Kovanın CORS ayarında sitenin adresine `GET` izni olmalıdır; yoksa tarayıcı PDF'i okuyamaz. Yedek olarak sunucuda `/api/r2/:dosya` vekili vardır.

## 2. Hafta nesnesini yaz

BM103 için şema `src/types/course.ts` içindeki `WeekModule`:

| Alan | Açıklama |
|---|---|
| `id`, `tag` | Örn. `w10`, `Hafta 10` |
| `title`, `desc` | Hafta başlığı ve kısa açıklama (hoca adı yazma; ayrı gösterilir) |
| `pdfName` | Kaynak satırında görünen ad, örn. `Ağlar (40 Sayfa)` |
| `hapBilgiler` | `{ badge, q, a, slide }`: soru, cevap, kaynak PDF sayfası |
| `summaryA4` | `{ h, items[] }`: A4 özet bölümleri |
| `quiz` | `{ q, opts[], ans, exp }`: şıklar, doğru şık indeksi, açıklama |
| `slides` | `{ n, t, body }`: sayfa numarası, başlık, HTML gövde |

BM101, MAT101 ve FIZ103 benzer şemalar kullanır (`src/types/bm101.ts`, `mat101.ts`, `fiz103.ts`); ek olarak PDF dosya adı ve kapsam alanları vardır.

Yeni nesneyi ilgili dosyadaki diziye ekle:

| Ders | Dosya |
|---|---|
| BM103 | `src/data/bm103Data.ts` (`WEEKS`) |
| BM101 | `src/data/bm101Weeks.ts` |
| MAT101 | `src/data/mat101Modules.ts` |
| FIZ103 | `src/data/fiz103Modules.ts` |

Hafta şeridi, çalışma yolu, ilerleme ve arama yeni haftayı kendiliğinden alır.

## 3. "Konu anlatımı" sekmesi

Bu sekme veriyle değil, her hafta için ayrı yazılmış bileşenle çizilir (örn. `LabW1` `InteractiveLabs.tsx` içinde). Yeni hafta eklendiğinde bu sekme için bir bileşen yoksa boş görünür. Etkileşimli simülasyon gerekmeyen haftalar için hap bilgi ve soru kartlarını kullan.

## 4. Kontrol

```powershell
npm run lint
npm run build
npm run dev
```

Açılan sitede yeni haftanın hap bilgi, soru, A4 ve PDF sekmelerini gez. Hap bilgi ve sorulardaki sayfa numaralarının PDF ile eşleştiğini kontrol et.

## Önerilen çalışma düzeni

İçerik (`src/data/`) ve tasarım (`src/components/shell/`, `src/index.css`) dosyalarını ayrı tut. AI Studio'da yeni hafta üretirken yalnızca veri dosyasına dokunmasını iste; ortak bileşenleri yeniden yazarsa tasarım bozulabilir.
