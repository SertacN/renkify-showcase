# Renkify — Fotoğraflarını Numaralarla Boyamaya Çevir

🇹🇷 Türkçe · 🇬🇧 [English](README.md)

> Herhangi bir fotoğrafı numaralarla boyama şablonuna dönüştüren boyama uygulaması —
> bir görüntü işleme hattı pikselleri, telefonda boyayacağın numaralı vektör bölgelerine
> çeviriyor.

🌐 **Web:** [renkify.net](https://renkify.net) &nbsp;·&nbsp;
🍎 **App Store:** yakında &nbsp;·&nbsp;
🤖 **Google Play:** yakında

> **Bu depo hakkında.** Bu, uçtan uca (görüntü hattı, backend, web ve mobil) tasarlayıp
> geliştirdiğim bir uygulamanın **vaka çalışması / mimari yazısı**. Ürünün kaynak kodu
> özel; bu belge sistemin tasarımını ve arkasındaki mühendislik kararlarını anlatıyor —
> özel kodu ifşa etmeden.
>
> **Tek istisna:** [`web/`](web/) klasöründe **herkese açık tanıtım sitesinin gerçek kaynak
> kodu** var ([renkify.net](https://renkify.net)) — landing sayfası, yasal sayfaları ve
> paylaşım yönlendirmesi. Buraya **çalıştırmak için değil, okumak için** kondu — kısmi bir
> kopya, olduğu gibi kurulmaz ve derlenmez. Backend, görüntü hattı ve mobil kaynak dahil
> değil.

---

## Problem

Boyama uygulamaları sabit bir katalogla gelir: başkasının çizimlerini boyarsın. Renkify
bunu tersine çeviriyor — **şablon senin kendi fotoğrafın.** Kameranı köpeğine, çocuğuna,
tatil karesine çevir; birkaç saniye sonra elinde gerçek bir numaralarla boyama sayfası
olsun: düz renk bölgeleri, her birinin üstünde bir numara, her biri dokunulabilir.

Bu kulağa geldiğinden zor. Fotoğraf sürekli bir geçiş; boyama şablonu ise sonlu sayıda
temiz, kapalı, boyanabilir alan. Birinden diğerine gitmek **kaç renk olacağına**,
**sınırların nerede geçeceğine** ve **hangi detayın hayatta kalacağına** karar vermek
demek — ve bunlardan birini yanlış yapmak oynanamaz bir sonuç üretiyor: çamura dönmüş bir
yüz, bölgeler arasında kıl gibi beyaz dikişler ya da kimsenin ayırt edemediği iki palet
rengi.

---

## Öne Çıkan Özellikler

- **Fotoğraf → şablon** — kamerayla çek ya da galeriden seç; görsel sunucuda işlenir ve
  numaralı vektör şablon olarak geri döner.
- **Asenkron işleme + push** — yükleme anında döner; şablon hazır olduğunda push bildirimi
  gelir, kullanıcı dönen çarkın karşısında tutulmaz.
- **Numaralarla boyama tuvali** — Skia ile çizilir, her zoom seviyesinde vektör keskinliği:
  8×'e kadar pinch-zoom, sınırlı paylarla kaydırma, dokunarak doldurma, **basılı tutarak**
  parmağın altındaki rengi seçme.
- **Elini tutmayan yönlendirme** — seçili numaranın boyanmamış bölgeleri vurgulanır; bölge
  numaraları kendi alanlarının içine sığan dairenin yarıçapına göre ölçeklenir, böylece
  taşmaz ve çakışmaz.
- **Palet varyantları** — şablonun kendi renklerinden türetilen pastel ve canlı paletler,
  ödüllü reklamla açılır.
- **Booster** — ufak bölgelerde tıkandığında ödüllü reklam beş bölgeyi otomatik boyar.
- **His** — dokunsal geri bildirim, ses efektleri (kapatılabilir), bitişte konfeti.
- **Kaydet ve paylaş** — biten eseri galeriye aktar ya da PNG olarak paylaş; görüntü,
  şablon + boyanan bölgelerden cihazda yeniden üretilir.
- **Şablon paylaşımı** — her şablonun **web linki, deep link ve QR kodu** olan bir paylaşım
  jetonu var; uygulaması kurulu bir telefonda açıldığında doğrudan tuvale düşer.
- **Oturumlar** — arkadaşlarını aynı şablonu boyamaya davet et; herkes kendi kopyasını
  boyar, tüm katılımcılar bitirince oturum kapanır.
- **Kütüphane** — şablonların ve yarım kalan boyamaların, cihazlar arasında devam eder.
- **Kimlik doğrulama** — e-posta/şifre, Google ve Apple ile giriş.
- **Yerelleştirme** — tam Türkçe & İngilizce (TR/EN), cihaz dili otomatik algılanır.

---

## Sistem Mimarisi

**Tek depo, dört bağımsız uygulama.** Turborepo yok, paylaşılan paket yok — klasörlerin
ayrı araç zincirleri var ve hiç kod paylaşmıyorlar; monorepo araçları karşılığı olmayan bir
karmaşıklık olurdu.

```
renkify/
├── backend/                 NestJS REST API  ── PostgreSQL · RabbitMQ
│   └── python-service/      FastAPI + OpenCV görüntü hattı (yalnızca iç ağ)
├── web/                     Next.js tanıtım sitesi + paylaşım yönlendirmesi
└── mobile/                  Expo (React Native) iOS/Android uygulaması
```

```
                 ┌────────────────────┐
   iOS / Android │  Expo mobil uygl.  │──┐
                 └────────────────────┘  │   Bearer access token
                    Skia tuvali          │   (refresh: Keychain/Keystore)
                    cihazda PNG          │
                                         │        ┌──────────────────────────┐
                 ┌────────────────────┐  │        │   NestJS REST API        │
   Tarayıcı      │  Next.js web uygl. │──┼─HTTPS──│  · Auth (web + mobil)    │
                 │  landing · yasal   │  │        │  · Şablon / Boyama       │
                 │  share/[token]     │  │        │  · Oturum                │
                 └────────────────────┘  │        └────┬────────────────┬────┘
                                         │             │                │
                                         │        ┌────┴─────┐   ┌──────┴──────┐
                                         │        │ Postgres │   │  RabbitMQ   │
                                         │        └──────────┘   └──────┬──────┘
                                         │                    kalıcı    │ kuyruklar
                                         │        ┌─────────────────────┴────┐
                                         └────────│  Python worker           │
                                                  │  OpenCV · scikit-learn   │
                                                  │  fotoğraf → numaralı SVG │
                                                  └──────────────────────────┘
```

Python servisinin **dışa açık rotası yok** — yalnızca iç Docker ağından ve yalnızca kuyruk
üzerinden erişilebilir.

---

## Teknoloji Yığını

| Katman | Yığın |
|---|---|
| **Backend** | NestJS 11, TypeScript, Prisma + PostgreSQL 16, RabbitMQ (amqplib), JWT + Passport, Winston, Swagger, Helmet, Throttler |
| **Hat (pipeline)** | Python, FastAPI, OpenCV (headless), NumPy, scikit-learn, pika |
| **Web** | Next.js 16 (App Router), React 19, next-intl, TanStack Query, Zustand, Tailwind CSS 4 |
| **Mobil** | Expo 56 + React Native 0.85, expo-router, **React Native Skia**, Reanimated 4, Gesture Handler, TanStack Query, Zustand, i18next, AdMob |
| **Altyapı** | Docker (multi-stage), Docker Compose, Traefik v3 (TLS), Contabo VPS, Sentry, EAS Build/Submit/Update |

---

## Görüntü İşleme Hattı

Ürünün CRUD olmayan kısmı burası. İçeri bir fotoğraf girer, dışarı numaralı, boşluksuz,
boyanabilir bir SVG çıkar.

```
çöz → yeniden boyutlandır (1024px) → bilateral yumuşatma → yüz tespiti
     → ağırlıklı K-Means (LAB) → ΔE birleştirme → küçük parça eritme
     → bağlı bileşenler → piksel-kenarı konturları → SVG + önizleme PNG
```

**1. Ön işleme.** Sert bir bayt sınırıyla çöz, uzun kenarı 1024px'e indir, ardından
bilateral filtre — gürültüyü düzlerken kenarları korur, ki bölge tabanlı bir şablonun tam
olarak ihtiyacı budur.

**2. Yüz farkındalıklı ağırlıklandırma.** Global K-Means kümelerini piksellerin olduğu yere
harcar; bir portrede orası arka plandır — yüzler iki üç çamurlu tona çöküyordu. Haar
kaskadı yüzleri bulur, kutular saçı, kulakları ve boynu içine alacak şekilde büyütülür ve o
piksellere **yüzün, görüntünün geri kalanının tamamına kıyasla ~%60 kadar çektiği** bir
ağırlık verilir — tam kadraj bir yakın çekimin arka planı kümesiz bırakmaması için
tavanlanmış olarak.

**3. RGB'de değil LAB'de kuantalama.** Algısal uzay: görsel olarak aynı tonlar aynı kümeye
düşer, farklı olanlar düşmez. K-Means 150 bin piksellik örneklemle fit edilir, atama tüm
görüntüye yapılır.

**4. Renk sayısı bir kota değil, tavan.** K-Means her zaman tam *k* merkez döndürür; bu
yüzden ~8 gerçek tonu olan bir görselden neredeyse birebir aynı iki renk çıkıyordu —
oyuncunun ayırt edemediği iki numara, tek bir görsel alanı rastgele ikiye bölüyordu.
Birbirine **CIE76 ΔE eşiğinden** yakın kümeler ikişerli birleştirilir (piksel sayısıyla
ağırlıklı, ki büyük bir alan bir kırıntıya doğru sürüklenmesin), **yüzlerde daha katı bir
eşikle** — ten geçişleri küçük adımlarda yaşar, onları birleştirmek 2. adımı boşa çıkarır.
Bir taban değeri, sisli ve düşük kontrastlı bir fotoğrafın üç lekeye çökmesini engeller.

**5. Atma, erit.** Kuantalama binlerce kırıntı bırakır. Bunları atmak boyanamayan beyaz
delikler bırakıyordu; onun yerine eşiğin altındaki bileşenler en yaygın komşularına eritilir
ve durağanlaşana dek tur döner — etiket haritası düzlemi boşluksuz kaplar. Yüz kutularının
içinde eşik düşer, böylece gözler, kaşlar ve dudaklar gerçek bölge olarak hayatta kalır.

**6. Dikişsiz konturlar.** `findContours` sınır piksellerinin *merkezinden* geçer ve
kimseye ait olmayan yarım piksellik bir şerit bırakır — 1×'te görünmez, zoom'da beyaz dikiş.
Maskeyi büyütmek hatayı sadece yer değiştirir (bu kez komşular örtüşür ve yanlış renk taşar).
Çözüm: konturu 2× maskede sürmek — orada her köşenin **parity'si o köşenin piksel kenarının
hangi tarafına ait olduğunu kodlar** — sonra koordinatları yarım piksel ızgarasına oturtmak.
Paylaşılan kenarı ters yönlerden yürüyen iki komşu **birebir aynı koordinatlara** varır — ne
boşluk ne örtüşme.

Bu kısıt aynı zamanda **kontur sadeleştirmesinin neden hiç olmadığını** da açıklıyor.
`approxPolyDP` kayıplı: bölge başına uygulandığında paylaşılan kenarın iki tarafı için farklı
sonuç üretir (ölçüldü: ε=0.8'de piksellerin ~%0.27'si açıkta kalıyor), paylaşılan kenar başına
bir kez uygulandığında ise sadeleşen yaylar birbirini kesip yeni boşluklar açar. Boyut kazancı
bunun yerine kayıpsız yollardan geri alındı — aşağıya bakın.

**7. SVG üretimi.** Her bölge tek bir `<path>` yazar: `fill-rule="evenodd"` (içteki bölgeler
delik olarak açık kalsın), kendi stroke'u ve etiket, numara ile **erişilemezlik kutbunu**
taşıyan data öznitelikleri — yani mesafe dönüşümüyle hesaplanan, içe yazılabilen en büyük
dairenin merkezi; çünkü ağırlık merkezi içbükey bölgelerde alanın *dışına* düşüyor ve
numaralar üst üste biniyordu. İki kayıpsız boyut kazancı: eksene paralel adımlar `L x y`
yerine `H`/`V` ile yazılır (piksel-kenarı konturları neredeyse tümüyle eksene paralel olduğu
için koordinatların yarısı gider) ve dosyanın ~%40'ını oluşturan, birebir kopya olan ayrı
"outline" path'i silinip yerine bölge başına stroke kondu. Sonuç, eski *sadeleştirilmiş*
çıktıdan da küçük.

**8. Önizleme PNG'si.** Mobil kütüphane eskiden kart başına tam bir SVG render ediyordu —
JS thread'inde yüzlerce path, liste öğesi başına ~776KB. Hat artık doğrudan etiket
haritasından ve paletten kurulan 400px'lik bir raster de üretiyor (sınır = "sağ/alt
komşusundan farklı"), yaklaşık **1/20 boyutunda** ve sunucu tarafında vektör render'a gerek
kalmadan.

---

## Backend Tasarımından Öne Çıkanlar

- **Kuyrukla ayrıştırılmış işleme** — API kalıcı bir RabbitMQ kuyruğuna yayınlayıp hemen
  döner; Python worker `prefetch=1` ile tüketir ve sonucu bir sonuç kuyruğuna yayınlar. İki
  taraf da geri çekilmeli yeniden bağlanır, yayın hataları sessizce yutulmaz — broker'ın
  yeniden başlaması kullanıcının yüklemesini kaybettirmez.
- **Çift modlu kimlik doğrulama** — tek backend, iki farklı token taşıma biçimi: mobil
  refresh token'ı cihazın güvenli deposunda tutar (401 → şeffaf yenile-ve-tekrar dene), web
  **httpOnly refresh cookie** kullanır (XSS'e kapalı). İkisinde de Google & Apple ile giriş.
- **Sunucu otoriteli boyama** — boyanan bölge id'leri ve seçili palet varyantı sunucuda,
  kullanıcı-şablon başına tek satırda (upsert) durur. İlerleme yeniden kurulumdan sağ çıkar
  ve kullanıcıyı cihazlar arasında takip eder.
- **Ağır hiçbir şey saklanmıyor.** Orijinal fotoğraf hiç kalıcılaştırılmaz (KVKK yüzeyi de
  küçülür), biten eserin PNG'si de saklanmaz — istemci onu şablon + boyanan bölgelerden
  yeniden üretir ve PNG yalnızca paylaş/indir anında oluşur.
- **Paylaşım** — her şablon, web linkine, deep link'e ve sunucuda üretilen bir QR koda açılan
  bir paylaşım jetonu taşır; web'deki `/share/[token]` rotası uygulaması olmayanlara köprü olur.
- **Push bildirimleri** — şablon hazır, oturum daveti ve boyama tamamlandı olayları;
  bildirim hataları ana akışı asla bloklamaz.
- **Kesişen sorumluluklar** — standart yanıt zarfı, sayfalama interceptor'ı, global
  doğrulama, yapılandırılmış Winston loglamasıyla merkezî exception filtresi (5xx'ler
  Sentry'ye), hız sınırlama, Helmet, sıkıştırma, Swagger.
- **Koşullu Sentry** — üç uygulamaya da kurulu ama **DSN'e bağlı**: DSN yoksa tamamen no-op,
  böylece kimlik bilgileri var olmadan güvenle merge edilebilir.

---

## Mobil Tasarımdan Öne Çıkanlar

- **Tuval SVG değil, Skia.** Bölge path'leri bir kez Skia path'ine çevrilir; zoom ve
  kaydırma bir `Group` transform'u, yani eser 8×'te raster gibi pikselleşmek yerine vektör
  keskinliğinde kalır. Hareketler Reanimated + Gesture Handler ile UI thread'inde koşar.
- **Tekrar tekrar elden geçen etkileşim detayları** — basılı tutarak renk seçme, esere
  kenarlarda nefes payı bırakmak için sığdırmanın biraz altında bir dinlenme zoom'u, kenardaki
  bölgeler kullanıcının başparmağının altında kalmasın diye paylı kaydırma sınırları ve her
  bölgenin içe yazılı yarıçapından türeyen numara puntoları.
- **Geriye dönük uyumlu şablon ayrıştırma** — SVG formatı iki kez değişti (numaralar, sonra
  bölge başına stroke); ayrıştırıcı hem yeni hem eski biçimi eşliyor, aylar önce üretilmiş
  şablonlar hâlâ açılıyor.
- **Sunucu durumu vs. uygulama durumu** — API verisi için TanStack Query (şablonun işlenme
  durumunu yoklamak dahil), oturum ve tercihler (dil, tema, ses) için güvenli depoya yazan
  Zustand.
- **Gelir modeli** — boyama bitince AdMob geçiş reklamı, palet varyantları ve bölge booster'ı
  için ödüllü reklam. Ödeme duvarı yok.
- **Dağıtım** — `runtimeVersion: fingerprint` ile EAS Build/Submit, artı JS sürümleri için
  **EAS Update** (OTA); güncellemeler build profilinin env'ini enjekte eden bir script ile
  yayınlanıyor, çünkü `EXPO_PUBLIC_API_URL`'ü taşımayan bir bundle üretimi sessizce
  localhost'a bağlardı. İstemci artık sessiz kalmak yerine yüksek sesle patlıyor.
- **Tablet duyarlı yerleşim** ve merkezî palet, boşluk ve tipografi ölçekleriyle açık/koyu tema.

---

## Web Tasarımından Öne Çıkanlar

- Next.js 16 App Router, `[locale]` rotalamasıyla (next-intl) — landing, yasal sayfalar
  (gizlilik, şartlar, çerezler, KVKK), iletişim formu ve paylaşım köprüsü.
- **Paylaşım köprüsü** — `/share/[token]`, deep link'i kendi başına çözemeyen bir cihazda
  paylaşılan şablon linkinin açtığı sayfa: açılışta `renkify://` devrini dener, olmazsa
  "uygulamayı indir" ekranına düşer; sohbette paylaşılan link asla çıkmaza girmez.
- **Hero için hazır bileşen kütüphanesi yok** — pastel kimlik için elle yazılmış bir CSS
  katmanı (`landing.css`), shadcn/Tailwind ilkelleri yalnızca gerçek bir formun (iletişim)
  gerektiği yerde. Kaydırma animasyonları IntersectionObserver ile sürülüyor.
- Önce statik: web tarafında veritabanı yok, herkese açık sayfalar API'ye hiç dokunmadan
  render oluyor; yalnızca iletişim formu backend'e istek atıyor.
- Başta planlanan ayrı depolar yerine tek Next.js projesi: tek deploy, tek Traefik rotası,
  subdomain yok — projenin ölçeğine uygun olan bu.

---

## Anlatmaya Değer Mühendislik Kararları

- **Görüntü için Python, orkestrasyon için Node.** OpenCV JavaScript'te olgun değil. NestJS
  yönetir, Python pikselleri işler, RabbitMQ aradaki dikiştir — ve Python servisi kamuya açık
  internete hiç çıkmaz.
- **Oyun motoru yok.** 2B boyamanın fiziğe ya da 3B'ye ihtiyacı yok; React Native + Skia aynı
  sonucu Unity ya da Godot'nun karmaşıklığının çok altında veriyor.
- **Object storage yok — şimdilik.** Cloudflare R2 tasarıma girdi ve bilinçli olarak ertelendi:
  barındırılacak bir asset kataloğu yok (fotoğrafı kullanıcı getiriyor), SVG'ler metin ve
  veritabanında duruyor, kaynak fotoğraf ile sonuç PNG'si zaten hiç saklanmıyor. R2 bir
  *ölçek tetikleyicisi*, lansman gereksinimi değil — geçiş yolu tek bir fonksiyondan geçiyor.
- **Önce doğruluk, sonra kayıpsız sıkıştırma.** Dikiş hatası kontur sadeleştirmesini devre
  dışı bıraktı; boyut kaybını kabullenmek yerine kopya outline path'i ve gereksiz koordinatlar
  gitti — sonuç eskisinden de küçük çıktı.
- **Deploy'suz ayarlanabilir.** Hattaki her eşik (renk tavanı, ΔE sınırları, yüz ağırlıkları,
  minimum bölge alanları, stroke kalınlığı) bir ortam değişkeninden okunuyor; gerçek
  fotoğraflar üzerinde ince ayar yeniden derleme gerektirmiyor.

---

## Altyapı ve Dağıtım

- Backend, web ve Python worker **çok aşamalı Dockerfile'larla konteynerize**; tek bir Docker
  Compose yığını (API · web · worker · PostgreSQL · RabbitMQ), önünde TLS ve yönlendirme için
  **Traefik v3**, kendine ait bir VPS üzerinde.
- **Mobil** EAS ile (development / preview / production profilleri) dağıtılıyor, yalnızca JS
  değişiklikleri için OTA güncellemeleriyle.

---

## Durum ve Yol Haritası

- 🌐 Web — [renkify.net](https://renkify.net) adresinde yayında
- 🚧 iOS — TestFlight'ta, App Store başvurusu sürüyor
- 🚧 Android — build alınıyor, sırada Play Store başvurusu var

---

<sub>Tasarım ve geliştirme: Sertaç Can. Kaynak kod özeldir; bu depo kod içermeyen bir mimari
vaka çalışmasıdır.</sub>
