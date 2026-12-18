# KOD OKUMA DOSYASI
## Usta Makas — JavaScript kod okuma ve hata avı

Bu dosyayı **kodu düzeltmeden önce** doldurmaya başla. Cevaplarını soruların altına yaz. Amaç, kodun ne yaptığını kendi cümlelerinle anlatabilmek.

---

### 1. HTML ile JavaScript'in bağlantısı

1. `index.html` içinde `<script>` etiketi nerede? Tarayıcı bir HTML dosyasını yukarıdan aşağıya okurken bu satıra geldiğinde sayfadaki hangi elemanlar henüz oluşmamış olur?
2. Console'daki ilk hata mesajını aynen buraya yaz. `null` kelimesi bu mesajda ne anlatıyor?
3. Bu sorunu çözmenin iki farklı yolu var. İkisini de yaz. (İpucu: `defer` özniteliğini araştır.)
4. HTML'deki `id="serviceList"`, `id="bookingForm"` gibi id'leri JavaScript'teki `querySelector` satırlarıyla karşılaştır. Hepsi eşleşiyor mu?

### 2. Veriler ve durum

5. `services` dizisindeki bir hizmet nesnesinin hangi özellikleri var? Her birinin türünü (`string`, `number`) yaz.
6. `categoryNames` nesnesi ne işe yarıyor? `categoryNames["sac"]` ne döndürür?
7. `STUDENT_DISCOUNT_RATE`, `OPENING_HOUR` gibi sabitler neden büyük harfle yazılmış? Bu değerleri neden kodun içine doğrudan sayı olarak yazmak yerine sabit olarak tanımlamışız?
8. "2. Durum" bölümündeki değişkenler uygulama çalışırken değişir mi? Hangisi `let`, hangisi `const` olmalı? Gerekçeni yaz.
9. `const` ile tanımlanmış bir diziye `push()` yapılabilir mi? Peki `diziAdi = baskaDizi` yazılabilir mi?

### 3. Fonksiyonları anlama

10. `formatPrice(1250)` ne döndürmeli?
11. `formatDuration()` fonksiyonuna `95` gönderilirse adım adım ne olmalı? `hours` ve `minutes` kaç olmalı? Kodda ne oluyor?
12. `getFilteredServices()` iki koşulu birlikte kontrol ediyor. Bu iki koşul ne? Neden `&&` ile birleştirilmiş?
13. `renderServices()` içinde `map()` ve `join("")` neden birlikte kullanılmış? `join` olmasaydı ne olurdu?
14. `toggleService(id)` fonksiyonu hizmetin daha önce seçilip seçilmediğini nasıl anlıyor? `some()` ne döndürür?
15. `toggleService` içindeki `find()` satırını oku. `(s) => (s.id = id)` ifadesi her hizmet için ne döndürür? Bu satır çalıştıktan sonra `services` dizisinin ilk elemanına ne olur? (Console'a `services` yazıp bak.)
16. `calculateTotals()` hangi değerleri hesaplıyor ve nasıl geri döndürüyor? `renderSummary()` bu değerleri nasıl alıyor? (Destructuring)
17. `reduce()` metodunun ikinci parametresi ne işe yarar? Verilmezse ilk turda `total` neye eşit olur? Dizi boşsa ne olur?
18. `createTimeSlots()` iç içe iki döngü kullanıyor. Dış döngü ve iç döngü neyi dönüyor? Toplam kaç saat dilimi üretiliyor? Kaç tane üretilmeli?
19. `isBooked()` hangi üç koşulu kontrol ediyor?
20. `validateForm()` hata yoksa ne döndürüyor? `handleSubmit()` bu dönüş değerini nasıl kullanıyor?

### 4. Olaylar (events)

21. Hizmet butonlarına tek tek `addEventListener` eklemek yerine `serviceList`'e tek bir dinleyici eklenmiş. Bu yönteme ne ad verilir? Neden burada bu yöntem gerekli? (İpucu: Kartlar her filtrede yeniden oluşturuluyor.)
22. `event.target.closest(".select-btn")` ne yapıyor? `event.target` neden tek başına yeterli olmayabilir?
23. HTML'de `data-id="4"` yazan bir butonda `button.dataset.id` ne döndürür? Türü nedir? Kodda `Number()` neden kullanılmış?
24. Filtre butonlarındaki `data-category` değerlerini `services` dizisindeki `category` değerleriyle karşılaştır. Hepsi birebir aynı mı?
25. Bir `<form>` gönderildiğinde tarayıcı varsayılan olarak ne yapar? `event.preventDefault()` olmazsa ne olur?
26. "İptal Et" butonunun HTML'deki sınıf adını, iptal olayını dinleyen koddaki sınıf adıyla karşılaştır.

### 5. localStorage

27. `localStorage.setItem()` hangi türde veri saklar?
28. Bir diziyi doğrudan `setItem` ile kaydedersen Application sekmesinde ne görünür? Deneyip yaz.
29. `JSON.stringify()` ve `JSON.parse()` ne yapar? Hangisi kayıtta, hangisi okumada kullanılmalı?
30. `loadAppointments()` içindeki `saved ? JSON.parse(saved) : []` satırını kendi cümlelerinle açıkla.

### 6. Hata avı tablosu

Aşağıdaki bölümlerde sorun ara. Her biri için sorunlu satırı, nedenini ve çözümünü yaz.

| No | İncelenecek bölüm | Sorun / açıklaman |
|---|---|---|
| 1 | `index.html` içinde `<script>` etiketinin yeri | |
| 2 | "2. Durum" bölümündeki değişken tanımları | |
| 3 | `toggleService()` içindeki `find()` | |
| 4 | Hizmet butonlarını dinleyen event listener | |
| 5 | Filtre butonlarının `data-category` değerleri | |
| 6 | `calculateTotals()` içindeki `reduce()` | |
| 7 | `formatDuration()` içindeki dakika hesabı | |
| 8 | Ödenecek tutar hesabı | |
| 9 | `createTimeSlots()` döngü koşulu | |
| 10 | Saat metninin oluşturulması | |
| 11 | `saveAppointments()` | |
| 12 | `validateForm()` içindeki ad/telefon koşulu | |
| 13 | `handleSubmit()` başlangıcı | |
| 14 | İptal butonunu dinleyen kod | |
| 15 | `renderAppointments()` | |

### 7. Kendi testlerin

Kodu düzeltmeden **önce** ve düzelttikten **sonra** bu testleri yap:

| İşlem | Düzeltmeden önce | Düzelttikten sonra |
|---|---|---|
| Sayfayı aç, kaç kart var? | | |
| Sakal Tıraşı'nı seç, özette ne yazıyor? | | |
| 95 dk'lık seçim yap, süre nasıl görünüyor? | | |
| Öğrenci indirimini işaretle, tutar ne oluyor? | | |
| Bir tarih seç, ilk ve son saat ne? | | |
| Randevu oluştur, sayfa ne yapıyor? | | |
| Sayfayı yenile, randevular duruyor mu? | | |

### 8. Kısa değerlendirme

31. Console'da hata vermeyen ama yanlış sonuç üreten (mantık hatası) hangi hataları buldun? Bunları nasıl fark ettin?
32. Breakpoint kullandın mı? Hangi hatada işine yaradı?
33. En çok zorlandığın hata hangisiydi? Neden?
34. Bir sonraki projende bu hatalardan hangilerini baştan yapmamaya dikkat edeceksin?

> Cevaplarını kendi cümlelerinle, bu projedeki koddan örnek vererek yaz.
