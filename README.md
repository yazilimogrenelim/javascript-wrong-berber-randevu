# Usta Makas — JavaScript Hata Avı Projesi

Bu proje bir **berber dükkânının online randevu uygulamasıdır.** Kullanıcı hizmet seçer, toplam süreyi ve ücreti görür, berber, tarih ve saat seçer, bilgilerini girip randevu oluşturur. Randevular tarayıcıda (`localStorage`) saklanır ve iptal edilebilir.

HTML ve CSS hazır ve doğru çalışıyor. Ama `js/app.js` dosyasına ve JavaScript'in HTML'e bağlandığı yere **bilerek hatalar** yerleştirildi. Uygulamayı açtığında hizmet listesinin bile gelmediğini göreceksin.

Bu hafta sonu ödevinin iki aşaması var:

1. **Hata avı:** JavaScript hatalarını bul, nedenlerini anla ve düzelt.
2. **Dönüşüm:** Çalışan uygulamayı **başka bir randevulu işletmeye** çevir. (Örneğin diş kliniği, veteriner, kuaför, dövme stüdyosu, spor salonu, oto yıkama, psikolojik danışmanlık ofisi, fotoğraf stüdyosu.)

---

## Önizleme — Uygulamanın hatasız hâli nasıl olmalı?

Hataları düzelttiğinde uygulaman **birebir bu görüntülere** benzemeli ve böyle çalışmalı.

### Masaüstü (olması gereken)

Üç hizmet seçilmiş, öğrenci indirimi işaretlenmiş, tarih ve saat seçilmiş, altta daha önce oluşturulmuş bir randevu var. 10:00 saati o randevu yüzünden dolu (üstü çizili):

![Olması gereken hâli](onizleme/olmasi-gereken.jpg)

### Mobil, 390px (olması gereken)

<img src="onizleme/olmasi-gereken-mobil.jpg" alt="Olması gereken mobil görünüm" width="300">

### Şu anki hatalı hâli

Hizmetler gelmiyor, berber listesi boş, hiçbir buton çalışmıyor:

![Hatalı hâli](onizleme/hatali.jpg)

---

## Uygulamanın özellikleri (düzeltildiğinde)

- Hizmetleri kart olarak listeleme
- Kategoriye göre filtreleme (Tümü, Saç, Sakal, Bakım)
- Hizmet adına göre arama
- Hizmet seçme ve seçimi geri alma
- Toplam süreyi "1 sa 35 dk" biçiminde gösterme
- Öğrenci indirimi (%15)
- Berber seçimi ve 30 dakikalık saat dilimleri
- Dolu saatleri seçilemez gösterme
- Form doğrulama (ad soyad ve telefon)
- Randevu oluşturma, listeleme ve iptal etme
- Sayfa yenilense de randevuların kaybolmaması (`localStorage`)
- Bilgi mesajı (toast)

---

## Klasör yapısı

```text
javascript-wrong-berber-randevu/
├── index.html              → Sayfa iskeleti (hazır)
├── css/
│   └── style.css           → Tasarım (hazır)
├── js/
│   └── app.js              → Hataları bulup düzelteceğin dosya
├── onizleme/               → Hatalı ve olması gereken ekran görüntüleri
├── README.md               → Bu dosya
├── GOREV.md                → Görevler, iş kuralları, test senaryoları, dönüşüm görevi
├── GOREV-KOD-OKUMA.md      → Kod okuma ve hata avı soruları
└── KAZANIMLAR.md           → Bu projede öğrenmen ve bilmen gerekenler
```

`js/app.js` dosyası numaralı bölümlere ayrılmıştır. Okumaya yukarıdan başla:

| Bölüm | İçerik |
|---|---|
| 1. Veriler | `services` ve `barbers` dizileri, sabit değerler |
| 2. Durum | Uygulama çalışırken değişen değişkenler |
| 3. DOM seçimleri | `querySelector` ile seçilen HTML elemanları |
| 4. Yardımcı fonksiyonlar | Para, süre ve tarih biçimlendirme, toast |
| 5-6. Hizmetler | Listeleme, filtreleme, seçme / çıkarma |
| 7. Özet | Toplam süre, indirim, ödenecek tutar |
| 8. Berber ve saatler | Saat dilimlerinin üretilmesi, dolu saat kontrolü |
| 9. Randevular | `localStorage`'a kaydetme ve okuma, listeleme, iptal |
| 10. Form | Doğrulama ve randevu oluşturma |
| 11. Olaylar | Bütün `addEventListener` tanımları |
| 12. Başlangıç | Sayfa açılınca çalışan fonksiyonlar |

---

## Projeyi çalıştırma

1. Projeyi indir:

   ```bash
   git clone https://github.com/yazilimogrenelim/javascript-wrong-berber-randevu.git
   ```

2. Klasörü **VS Code** ile aç ve `index.html` dosyasını **Live Server** ile çalıştır.
3. `F12` ile Geliştirici Araçları'nı aç ve şu sekmeleri kullan:
   - **Console:** Kırmızı hata mesajları ve hangi satırda oluştukları. **Her zaman ilk hatadan başla.** İlk hata, ondan sonra gelen bütün kodun çalışmasını durdurabilir.
   - **Sources:** Satır numarasına tıklayarak *breakpoint* koy, kodu adım adım çalıştır, değişkenlerin o anki değerini gör.
   - **Application → Local Storage:** Kaydedilen randevuların nasıl tutulduğunu gör. Gerekirse buradan silebilirsin.

Kurulum gerektiren hiçbir paket yok.

> İpucu: Kodun belli bir yerine `console.log(degisken)` yazarak değerleri kontrol etmek en hızlı hata ayıklama yöntemidir. İş bitince bu satırları silmeyi unutma.

---

## Kurallar

- `js/app.js` dosyasını baştan yazma. Var olan kodu oku ve hataları tek tek düzelt.
- HTML ve CSS'e dokunman gerekebilir, ama hataların büyük çoğunluğu JavaScript tarafında.
- Çözümü internetten ya da bir yapay zekâdan kopyalama. Takıldığında önce Console'a, sonra MDN'ye bak.
- Her düzeltmeden sonra sor: **Bu kod neden hatalıydı, ben neden böyle düzelttim?**

---

## Teslim

- Kendi GitHub hesabında yeni bir repo (ör. `veteriner-randevu`)
- Düzeltilmiş ve **senin işletmene dönüştürülmüş** uygulama
- `HATALAR.md` → bulduğun hatalar ve çözümlerin
- Cevaplanmış `GOREV-KOD-OKUMA.md`
- README'nde ekran görüntüleri

Ayrıntılar için `GOREV.md` dosyasını oku.

---

**Konu:** JavaScript hata ayıklama, DOM, olaylar, dizi metotları, localStorage
**Seviye:** Başlangıç - Orta
**Teknolojiler:** HTML5, CSS3, Vanilla JavaScript
