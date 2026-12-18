# KAZANIMLAR — Usta Makas (HTML, CSS & JavaScript)

Bu dosya, bu projeyi bitirdiğinde neleri **yapabiliyor**, neleri **öğrenmiş** ve neleri **biliyor** olman gerektiğini gösterir. Başlamadan önce bir kez, bitirdikten sonra bir kez daha oku.

---

## Kazanımlar
Bu projeyi tamamladığında şunları **yapabiliyor** olacaksın:

- [ ] Başkasının yazdığı, bölümlere ayrılmış bir JavaScript dosyasını okuyup veri → durum → DOM → fonksiyon → olay akışını anlatabilirsin.
- [ ] Console hata mesajlarını okuyup hatanın hangi satırda, neden oluştuğunu bulabilirsin.
- [ ] Sözdizimi hatası, çalışma zamanı hatası ve mantık hatası arasındaki farkı ayırt edebilirsin.
- [ ] Breakpoint ve `console.log` ile kodu adım adım takip edip değişkenlerin değerini izleyebilirsin.
- [ ] Bir veri dizisinden DOM'a dinamik kart listesi üretebilir, filtreleme ve arama ekleyebilirsin.
- [ ] Kullanıcı seçimlerine göre toplam, indirim ve süre hesaplayan fonksiyonlar yazabilirsin.
- [ ] Bir formu JavaScript ile doğrulayıp kullanıcıya anlamlı hata mesajı gösterebilirsin.
- [ ] Verileri `localStorage` ile saklayıp sayfa yenilendiğinde geri yükleyebilirsin.
- [ ] Var olan bir uygulamayı farklı bir işletmenin ihtiyaçlarına göre uyarlayıp yeni özellik ekleyebilirsin.
- [ ] Kendi uygulaman için test senaryoları yazıp uygulayabilirsin.

---

## Öğrenilmesi gerekenler
Bu projede **pratik yaparak** öğreneceğin konular:

### JavaScript temelleri
- `let` ve `const` farkı, `const` ile tanımlanan dizi ve nesnelerin içeriğinin değişebilmesi
- Veri türleri: `string`, `number`, `boolean`, `null`, `undefined`, `NaN`
- Atama (`=`) ve karşılaştırma (`===`) farkı
- Mantıksal operatörler: `&&`, `||`, `!`
- Aritmetik: bölme (`/`) ve kalan (`%`), `Math.floor()`
- Ternary operatör: `kosul ? a : b`
- Template literal: `` `Merhaba ${isim}` ``
- `for` döngüsü, iç içe döngüler, döngü sınır koşulları (`<` ve `<=`)

### Diziler ve nesneler
- Nesne dizileri ile çalışmak
- `map()`, `filter()`, `find()`, `some()`, `reduce()`, `forEach()`, `join()`
- `reduce()` başlangıç değeri
- Destructuring: `const { duration, finalPrice } = calculateTotals();`
- Nesneyi sözlük gibi kullanmak: `categoryNames[service.category]`

### String ve sayı işlemleri
- `trim()`, `toLocaleLowerCase()`, `includes()`, `padStart()`
- `toLocaleString("tr-TR")` ile para biçimlendirme
- `toLocaleDateString()` ile tarih biçimlendirme
- `Number()` ile tür dönüşümü
- Düzenli ifade (regex) ile telefon kontrolü: `/^05\d{9}$/` ve `test()`

### DOM
- `querySelector()`, `querySelectorAll()`
- `innerHTML`, `textContent`
- `classList.add()`, `remove()`, `toggle()`, `contains()`
- `data-*` öznitelikleri ve `dataset`
- Form elemanlarının değerleri: `value`, `checked`, `disabled`, `reset()`

### Olaylar
- `addEventListener()`: `click`, `input`, `change`, `submit`
- Event delegation ve `event.target.closest()`
- `event.preventDefault()`
- `<script>` etiketinin yeri ve `defer`

### Veri saklama
- `localStorage.setItem()`, `getItem()`
- `JSON.stringify()`, `JSON.parse()`

### Araçlar
- Chrome DevTools: Console, Sources (breakpoint), Application (Local Storage)
- Git ve GitHub ile adım adım commit

---

## Bilinmesi gerekenler
Bu projeyi bitirdiğinde **kendi cümlelerinle açıklayabilmen** gereken bilgiler:

1. Tarayıcı HTML'i yukarıdan aşağıya okur. `<script>` etiketi `<head>` içinde ve `defer` olmadan yazılırsa, JavaScript çalıştığı anda `body` içindeki elemanlar henüz yoktur ve `querySelector` `null` döndürür.
2. Console'daki **ilk** hata, ondan sonraki kodun çalışmasını durdurur. Bu yüzden hata ayıklamaya her zaman ilk hatadan başlanır.
3. Console'da hata olmaması kodun doğru çalıştığı anlamına gelmez. Mantık hataları ancak beklenen sonuçla gerçek sonuç karşılaştırılarak, yani test edilerek bulunur.
4. `const` değişkene yeniden değer atamayı engeller, ama `const` bir dizinin içine eleman eklemeyi engellemez.
5. `find()`, `filter()` gibi metotların içine yazılan fonksiyon bir **koşul** döndürmelidir. `=` yazmak koşul değil atama yapar ve orijinal veriyi bozar.
6. `dataset` her zaman **string** döndürür. Sayıyla `===` karşılaştırması yapmadan önce `Number()` ile dönüştürmek gerekir.
7. `data-service-id` gibi tireli öznitelikler JavaScript'te `dataset.serviceId` olarak okunur. HTML'deki ad ile JavaScript'teki ad birebir uyumlu olmalıdır.
8. String karşılaştırmaları büyük/küçük harfe duyarlıdır: `"Sakal" === "sakal"` sonucu `false`'tur.
9. `reduce()`'a başlangıç değeri verilmezse ilk eleman başlangıç kabul edilir. Nesne dizilerinde bu yanlış sonuç üretir, boş dizide ise hata fırlatır. Toplama işlemlerinde başlangıç değeri (`0`) her zaman yazılmalıdır.
10. `/` bölüm sonucunu, `%` kalanı verir. Dakikayı saat ve dakikaya ayırmak için ikisi birlikte kullanılır.
11. Döngü koşulundaki `<` ile `<=` arasındaki fark bir tur fazla ya da eksik çalışmak demektir (off-by-one hatası). İş kuralını okuyup sınır değerleri mutlaka test et.
12. `localStorage` yalnızca metin saklar. Dizi ve nesneler `JSON.stringify()` ile metne çevrilerek kaydedilir, `JSON.parse()` ile geri okunur.
13. `A || B` "en az biri doğruysa", `A && B` "ikisi de doğruysa" demektir. Doğrulama koşullarında yanlış operatör seçmek hatalı verinin geçmesine izin verir.
14. Form gönderildiğinde tarayıcı sayfayı yeniler. JavaScript ile form yönetirken `event.preventDefault()` ile bu davranış durdurulmalıdır.
15. `innerHTML +=` kullanan bir render fonksiyonu, başında liste temizlenmezse her çağrıldığında eski elemanları tekrar ekler.
16. Sabit değerleri (saatler, oranlar) kodun içine dağıtmak yerine üstte tek yerde tanımlamak, uygulamayı başka bir işe uyarlamayı kolaylaştırır.

---

## Kendini değerlendir

Projeyi bitirince her konuya 1-5 arası puan ver:

| Konu | Puanım (1-5) |
|---|---|
| Console hata mesajlarını okumak | |
| Mantık hatalarını test ederek bulmak | |
| Dizi metotları (`map`, `filter`, `find`, `reduce`) | |
| DOM'a dinamik içerik basmak | |
| Olaylar ve event delegation | |
| Form doğrulama | |
| localStorage ve JSON | |
| Uygulamayı yeni bir işe uyarlamak | |

3 ve altı verdiğin konuları mentorünle bir sonraki görüşmede konuşalım.
