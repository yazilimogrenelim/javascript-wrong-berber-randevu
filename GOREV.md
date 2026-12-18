# HAFTA SONU GÖREVİ — USTA MAKAS
## JavaScript hatalarını bul, randevu uygulamasını çalıştır, sonra kendi işletmene dönüştür

**Önce birinci aşamayı tamamen bitir**, sonra ikinciye geç.

---

## 1. AŞAMA — Hata avı

Projede **15 hata** var. 13'ü `js/app.js` dosyasında, 2'si `index.html` dosyasında. HTML hatalarının ikisi de JavaScript'in çalışmasını doğrudan etkiliyor.

### Yapman gerekenler

1. Projeyi indir, Live Server ile çalıştır, **Console**'u aç.
2. Hiçbir şeyi değiştirmeden uygulamayı dene. Çalışmayan her şeyi not al.
3. `GOREV-KOD-OKUMA.md` dosyasındaki 1-4. bölüm sorularını cevapla.
4. **Console'daki ilk kırmızı hatadan başla.** Hata mesajını oku, hangi satırda olduğuna tıkla, nedenini bul.
5. Bir hatayı düzelttiğinde sayfayı yenile. Yeni hatalar ortaya çıkacak; bu normal. İlk hata, arkasındakileri gizliyordu.
6. Console'da hata kalmadığında iş bitmiş sayılmaz. Bazı hatalar **mantık hatasıdır**: kod çalışır ama yanlış sonuç verir. Bunları test senaryolarıyla bulacaksın.
7. Aşağıdaki test senaryolarının hepsini tek tek uygula.
8. Bulduğun her hatayı `HATALAR.md` dosyasına yaz.

### HATALAR.md şablonu

```markdown
| No | Dosya | Satır | Hata türü | Hata neydi? | Nasıl buldum? | Nasıl düzelttim? |
|---|---|---|---|---|---|---|
| 1 | index.html | 9 | Çalışma zamanı | ... | Console'da ... hatası | ... |
```

**Hata türü** sütununa şunlardan birini yaz: *Sözdizimi*, *Çalışma zamanı (runtime)*, *Mantık*.

---

## İş kuralları

| Kural | Değer |
|---|---|
| Çalışma saatleri | 09:00 - 18:00 |
| Randevu aralığı | 30 dakika |
| İlk randevu saati | 09:00 |
| Son randevu saati | 17:30 (dükkân 18:00'de kapanır) |
| Saat gösterimi | Her zaman iki haneli: `09:00`, `14:30` |
| Öğrenci indirimi | Ara toplamın %15'i |
| Ödenecek tutar | Ara toplam − indirim |
| Süre gösterimi | 60 dakikadan azsa `40 dk`, tam saatse `1 sa`, değilse `1 sa 35 dk` |
| Telefon | 05 ile başlayan, toplam 11 haneli rakam |
| Dolu saat | Aynı berber + aynı tarih + aynı saatte ikinci randevu alınamaz |

---

## Test senaryoları

Her satırı uygula, sonucu kontrol et. Hepsi beklenen sonucu verene kadar devam et.

| # | Test | Beklenen sonuç |
|---|---|---|
| 1 | Sayfayı aç | 8 hizmet kartı listelenir, berber kutusunda 3 isim vardır, Console'da hata yoktur |
| 2 | "Sakal" filtresine tıkla | Yalnızca 2 kart kalır (Sakal Tıraşı, Sakal Şekillendirme) |
| 3 | "Bakım" filtresine tıkla | Yalnızca 2 kart kalır |
| 4 | Arama kutusuna `boya` yaz | Yalnızca "Saç Boyama" kalır |
| 5 | Arama kutusuna `pizza` yaz | "Aramana uygun hizmet bulunamadı." yazısı görünür |
| 6 | Sadece "Sakal Tıraşı"nı seç | Özette **Sakal Tıraşı** yazar (başka bir hizmet değil), 200 TL, 20 dk |
| 7 | "Saç Kesimi" + "Sakal Tıraşı" + "Cilt Bakımı" seç | Toplam süre **1 sa 30 dk**, ödenecek **950 TL** |
| 8 | 7. adımdan sonra "Cilt Bakımı"nda "Çıkar"a bas | Cilt Bakımı özetten kalkar, ödenecek **550 TL**, Console'da hata yok |
| 9 | Sadece "Saç Boyama" seç | Süre **1 sa** |
| 10 | "Saç Kesimi" + "Sakal Şekillendirme" + "Cilt Bakımı" seç, öğrenci kutusunu işaretle | Süre **1 sa 35 dk**, indirim **150 TL**, ödenecek **850 TL** |
| 11 | Bir tarih seç | **18** saat kutusu gelir: `09:00`'dan `17:30`'a kadar, hepsi iki haneli |
| 12 | Hizmet seçmeden "Randevuyu Oluştur"a bas | "En az bir hizmet seçmelisin." uyarısı, sayfa yenilenmez |
| 13 | Her şeyi doldur, ad soyadı boş bırak | Hata mesajı görünür, randevu oluşmaz |
| 14 | Ad soyadı doldur, telefona `123` yaz | Hata mesajı görünür, randevu oluşmaz |
| 15 | Her şeyi doğru doldurup gönder | Randevu "Randevularım" listesine **bir kez** eklenir, üstteki sayaç 1 olur, toast mesajı görünür, form temizlenir |
| 16 | İkinci bir randevu oluştur | Listede **2** randevu olur (ilk randevu tekrar eklenmez) |
| 17 | Aynı berber ve tarihi tekrar seç | İlk randevunun saati üstü çizili ve tıklanamaz |
| 18 | Başka bir berber seç | O saat tekrar seçilebilir olur |
| 19 | Sayfayı yenile (F5) | Randevular kaybolmaz, Console'da hata yok |
| 20 | Bir randevuda "İptal Et"e bas | Yalnızca o randevu silinir, sayaç azalır, saat tekrar boşa çıkar |

> **Önemli:** Hatalı sürümde test yaparken `localStorage`'a bozuk veri yazılmış olabilir. Hatayı düzelttikten sonra **Application → Local Storage** bölümünden kaydı silip tekrar dene.

---

## İpuçları

Hepsini bir anda okuma. Bir hatada 20 dakikadan fazla takılırsan ilgili ipucuna bak.

- `<script>` etiketinin sayfadaki yeri önemli. JavaScript çalıştığında HTML elemanları henüz oluşmuş mu?
- `const` ile tanımlanan bir değişkene yeni değer atanabilir mi? Peki dizinin içine `push` yapılabilir mi? Arasındaki fark ne?
- `=` atama, `===` karşılaştırma. `find()` içine yazılan koşulu dikkatlice oku. `services` dizisi bu satırdan sonra hâlâ aynı mı?
- HTML'de `data-id="3"` yazıyorsa, JavaScript'te `dataset` ile bu değere hangi adla ulaşırsın?
- `"Sakal" === "sakal"` sonucu nedir?
- `reduce()` boş bir dizide başlangıç değeri olmadan çalışır mı? Başlangıç değeri olmazsa ilk tur nasıl hesaplanır?
- 95 dakikayı saat ve dakikaya ayırmak için hangi iki operatör gerekir?
- İndirim ödenecek tutara eklenir mi, çıkarılır mı?
- `<` ile `<=` arasında tek bir karakter fark var. Döngü kaç kere dönüyor?
- `String(9).padStart(2, "0")` ne döndürür?
- `localStorage` yalnızca metin saklar. Bir diziyi metne ve metni tekrar diziye nasıl çevirirsin?
- "Ad soyad boş **veya** telefon hatalı" cümlesindeki "veya" JavaScript'te hangi operatördür?
- Form gönderildiğinde tarayıcının varsayılan davranışı nedir? Bunu nasıl durdurursun?
- `classList.contains()` içine yazılan sınıf adı, butonun HTML'deki sınıf adıyla aynı mı?
- `innerHTML +=` kullanan bir fonksiyon her çağrıldığında liste önce temizleniyor mu?

---

## 2. AŞAMA — Kendi işletmene dönüştür

Çalışan uygulamayı **randevuyla çalışan başka bir işletmeye** çevireceksin.

**Örnek fikirler:** diş kliniği, veteriner, kuaför, dövme stüdyosu, spor salonu (PT seansı), oto yıkama, masaj salonu, fotoğraf stüdyosu, özel ders, tenis kortu kiralama.

> Sınıfta herkesin farklı bir işletme seçmesi gerekiyor. Seçimini mentorüne yazmadan başlama.

### Zorunlu değişiklikler

- [ ] **Veri:** `services` dizisini işletmene göre yeniden yaz. En az **8 hizmet**, en az **3 kategori**. Kategoriler değişince `categoryNames` nesnesini ve HTML'deki filtre butonlarını da güncelle.
- [ ] **Çalışanlar:** `barbers` dizisini işletmene uygun bir adla yeniden adlandır (ör. `doctors`, `trainers`) ve bu adı kodun **her yerinde** değiştir. HTML'deki "Berber" etiketini de güncelle.
- [ ] **Marka:** Logo metni, sayfa başlığı, renkler (`:root` değişkenleri) ve yazı tipleri işletmene ait olsun.
- [ ] **Çalışma saatleri:** Saatleri işletmene göre değiştir (ör. 10:00 - 20:00). Sadece sabitleri değiştirerek bütün saat listesinin güncellendiğini gör.
- [ ] **Randevu aralığı:** Aralığı bir sabite (`SLOT_MINUTES`) taşı. 30 yerine 20 ya da 45 dakika yapıldığında saatler doğru üretilmeli.
- [ ] **İndirim:** Öğrenci indirimini işletmene uygun bir kurala çevir (ör. "İlk randevu %10", "65 yaş üstü %20").

### Yeni özellik (en az birini seç)

- [ ] **Hafta sonu kapalı:** Cumartesi ya da pazar seçilirse saatler yerine "Bu gün kapalıyız" yazsın. (`new Date().getDay()` araştır.)
- [ ] **Geçmiş saat:** Bugünün tarihi seçildiyse, şu anki saatten önceki dilimler seçilemesin.
- [ ] **Süreye göre dolu saat:** 1 sa 30 dk süren bir randevu 10:00'a alındıysa, 10:30 ve 11:00 da dolu görünsün.
- [ ] **Sıralama:** "Randevularım" listesi tarihe ve saate göre sıralı gelsin. (`sort()`)
- [ ] **Not alanı:** Forma "Not" alanı ekle, randevu kartında görünsün.
- [ ] **Onay penceresi:** "İptal Et"e basınca `confirm()` ile onay istensin.

### Dönüşümde uyman gereken kurallar

- Dönüşümden sonra **bütün test senaryoları** kendi işletmene göre yine çalışmalı. Test tablosunu kendi değerlerinle yeniden yaz ve README'ne ekle.
- Kodda kullanılmayan değişken, fonksiyon ya da `console.log` bırakma.
- Değişken ve fonksiyon adları ne yaptığını anlatsın.

---

## Teslim etmen gerekenler

- [ ] Kendi GitHub hesabında yeni bir repo (işletmene uygun bir adla)
- [ ] Düzeltilmiş ve dönüştürülmüş proje
- [ ] `HATALAR.md`
- [ ] Cevaplanmış `GOREV-KOD-OKUMA.md`
- [ ] README'nde: işletmenin kısa tanıtımı, eklediğin yeni özellik, kendi test tablon, en az 2 ekran görüntüsü
- [ ] İstersen: GitHub Pages ile yayına al ve linki README'ye ekle

### Commit önerisi

```bash
git commit -m "fix: script etiketi body sonuna taşındı"
git commit -m "fix: hizmet seçerken yanlış ürün eklenmesi düzeltildi"
git commit -m "fix: localStorage kaydı JSON.stringify ile yapıldı"
git commit -m "feat: uygulama veteriner kliniğine dönüştürüldü"
git commit -m "feat: hafta sonu kapalı kontrolü eklendi"
```

---

**Kendini kontrol et:** Mentorün herhangi bir satırı gösterip "Bu satır ne yapıyor, burada neden hata vardı?" diye sorduğunda cevap verebilmelisin.
