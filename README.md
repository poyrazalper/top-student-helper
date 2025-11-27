<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />

  <h1>SAT Çalışma Portalı</h1>

  <p>Hazır SAT sorularınızı hızlıca web üzerinde paylaşın.</p>
</div>

## Başlangıç

1. Depoyu bilgisayarınıza alın ve proje klasörüne girin.
2. Statik dosyaları sunmak için küçük bir yerel sunucu çalıştırın (örn. `python -m http.server 8000`).
3. Tarayıcıda `http://localhost:8000` adresini açın.

## Soruları güncelleme

- `data/questions.json` dosyasındaki formatı izleyerek yeni sorular ekleyin.
- Her soruda bölüm (`section`), konu (`topic`), zorluk (`difficulty`), şıklar (`choices`), doğru cevap için indeks (`answer`) ve açıklama (`explanation`) alanları bulunur.
- Sayfadaki "Soruları yenile" butonu JSON dosyasındaki değişiklikleri tekrar yükler.
