# Gece Treni · İngilizce pratik

Günlük hayat İngilizcesi için kişisel telefon uygulaması (PWA).

- **Konuş:** Günlük hayat senaryolarında sesli rol yapma (bas-konuş), anlık "daha doğal" düzeltmeleri, ipuçları ve sohbet sonunda Türkçe geri bildirim. Önceki hatalar sonraki sohbetlerde tekrar çalıştırılır.
- **Oku:** Seviye seviye metinler, kelimeye dokunup anlamını görme ve işaretleme, metni sesli dinleme. İnternetsiz çalışır.
- **Kelimeler:** İşaretlenen ve sohbetlerden eklenen kelimeler.
- **Günün kalıpları:** Her gün üç yeni kalıp.

Sohbet ve geri bildirim Claude API'yi kullanır (`claude-opus-5-5`). API anahtarı uygulamanın Ayarlar ekranından girilir ve yalnızca telefonda saklanır.

## Geliştirme

```
npm install
npm run dev
npm run build   # dist/ klasörü statik olarak yayınlanabilir
```
