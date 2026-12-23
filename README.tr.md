# Renkify — Her Gün Yeni Bir Pixel Art, Numaralarla Boya

🇹🇷 Türkçe · 🇬🇧 [English](README.md)

> Her gün yeni bir pixel art görsel açılıyor. Bir renk seç, numaralı karelerini
> parmağınla boya, serini koru — tek başına ya da arkadaşlarınla birlikte.

🌐 **Web:** [renkify.net](https://renkify.net) &nbsp;·&nbsp;
🍎 **App Store:** [Renkify](https://apps.apple.com/app/id6788529357) &nbsp;·&nbsp;
🤖 **Google Play:** [Renkify](https://play.google.com/store/apps/details?id=net.renkify.mobile) &nbsp;·&nbsp;

> **Bu depo hakkında.** Bu, uçtan uca (içerik hattı, backend, web ve mobil) tasarlayıp
> geliştirdiğim bir uygulamanın **vaka çalışması / mimari yazısı**. Ürünün kaynak kodu
> özel; bu belge sistemin tasarımını ve arkasındaki mühendislik kararlarını anlatıyor —
> özel kodu ifşa etmeden.
>
> **Tek istisna:** [`web/`](web/) klasöründe **herkese açık tanıtım sitesinin gerçek kaynak
> kodu** var ([renkify.net](https://renkify.net)) — landing sayfası, yasal sayfaları ve
> paylaşım yönlendirmesi. Buraya **çalıştırmak için değil, okumak için** kondu — kısmi bir
> kopya, olduğu gibi kurulmaz ve derlenmez. Backend, admin paneli ve mobil kaynak dahil
> değil.

---

## Ürün ve Neden Değişti

Renkify **1.x: fotoğraf → numaralarla boyama** olarak yayına çıktı. Fotoğraf çekiyordun,
Python / OpenCV hattı onu numaralı vektör bölgelerine çeviriyordu, sen de telefonda
boyuyordun. Mühendislik tarafı sağlamdı — hattın özeti [aşağıda](#geriye-bakış-1x-fotoğraf-hattı)
— ama ürün tutmadı: gerçek fotoğraflar ~420 düzensiz bölgeye ve çamura dönmüş yüzlere
dönüşüyordu; mağazalarda geçen birkaç ayda kimse kalmadı.

Fotoğrafı pixel art'a çevirmek de ölçüldü ve elendi: 64×64'te konu tanınıyor ama yüz
ifadesi kayboluyor; 128–256'da görüntü iyi ama kimsenin boyayamayacağı 16–65 bin kareye
dönüşüyor.

**2.0 içerik modelini tersine çeviriyor.** Her kullanıcının kendi (öngörülemeyen)
girdisini getirmesi yerine Renkify **takvimli, seçilmiş içerik** sunuyor: günde bir, elle
onaylanmış, AI ile üretilmiş pixel art açılıyor; geçmiş görseller açık kalıyor; günlük seri
de geri dönmek için bir sebep veriyor — günlük bulmacalarla aynı döngü. Kalite her
yüklemede umut edilmek yerine, içe aktarımda bir kez kontrol ediliyor.

---

## Öne Çıkan Özellikler

- **Her gün bir yeni görsel** — kullanıcının _yerel_ gece yarısında açılıyor; geçmiş
  günler tema ve zorluğa göre filtrelenebilen bir kütüphanede kalıyor.
- **Pixel numaralarla boyama tuvali** — 128×128 ızgara, en fazla 32 renk; numaralar ve ızgara
  çizgileri yakınlaştırdıkça beliriyor, seçili rengin kareleri vurgulanıyor.
- **Fırçayla boyama, araç yok** — tek parmak, yakınlaştırmadan bağımsız parmak ucu
  büyüklüğünde bir fırça gibi boyuyor; yalnızca seçili rengin kareleri boyanıyor, diğerleri
  sessizce atlanıyor, yani boya asla taşmıyor. İki parmak kaydırıp yakınlaştırıyor.
- **Basılı tutarak renk seçme** — bir kareye ~400 ms basılı tut, rengini seç ve parmağını
  kaldırmadan boyamaya devam et.
- **Günlük seri** — _günün_ görselini kendi gününde bitirmek sayılıyor (Wordle mantığı);
  kaçırılan görseli sonradan boyamak seriyi geri getirmiyor.
- **Birlikte boya** — arkadaşlarını bir linkle davet et; herkes kendi kopyasını boyuyor ve
  birbirinin ilerlemesini görüyor; grup başına en fazla 10 kişi, katılımda ve bitişte push.
- **Günlük hatırlatma** — kullanıcının kendi saat diliminde 10:00'da bir push; yalnızca
  o gün gerçekten yeni görsel açıldıysa.
- **Booster** — son birkaç kare bulunamıyorsa ödüllü reklam seçili renkten 40 kare boyuyor.
- **Kaydet ve paylaş** — biten eser cihazda net bir PNG olarak üretiliyor.
- **Önce oyna, sonra üye ol** — misafir hesapla hemen başla; e-posta/şifre, Google ve Apple
  ile giriş aynı hesabı yükseltiyor.
- **Yerelleştirme** — tam Türkçe ve İngilizce, cihaz dili otomatik algılanıyor.

---

## Sistem Mimarisi

**Tek repo, üç bağımsız uygulama.** Turborepo yok, paylaşılan paket yok — klasörlerin ayrı
araç zincirleri var ve kod paylaşmıyorlar; monorepo araçları karşılığı olmayan bir yük
olurdu.

```
renkify/
├── backend/        NestJS REST API ── PostgreSQL
│   └── content/    toplu içe aktarma için kaynak görseller + manifest
├── web/            Next.js: landing, yasal sayfalar, paylaşım köprüsü, admin paneli
└── mobile/         Expo (React Native) iOS/Android uygulaması
```

```
                 ┌────────────────────┐
   iOS / Android │  Expo mobil uyg.   │──┐  Bearer access token
                 │ Skia piksel tuvali │  │  (refresh Keychain/Keystore'da)
                 └────────────────────┘  │
                                         │        ┌──────────────────────────┐
                 ┌────────────────────┐  │        │   NestJS REST API        │
   Tarayıcı      │  Next.js web uyg.  │──┼─HTTPS──│  · Auth (web + mobil)    │
                 │  landing · yasal   │  │        │  · Görseller + takvim    │
                 │  share/s/[id]      │  │        │  · Boyamalar · Gruplar   │
                 │  /admin            │  │        │  · Günlük push zamanl.   │
                 └────────────────────┘  │        └────────────┬─────────────┘
                                         │                     │
                                         │               ┌─────┴─────┐
                                         │               │ Postgres  │
                                         │               └───────────┘
```

2.0 üretimden iki servisi çıkardı: **Python görüntü işçisi ve RabbitMQ.** İçerik artık
içe aktarımda bir kez, backend içinde TypeScript ile işleniyor — kuyruğa koyulacak
kullanıcı başına görüntü işleme kalmadı.

---

## Teknoloji

| Katman      | Teknoloji                                                                                                                               |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| **Backend** | NestJS 11, TypeScript, Prisma + PostgreSQL 16, JWT + Passport, `@nestjs/schedule`, pngjs, Winston, Swagger, Helmet, Throttler           |
| **Web**     | Next.js 16 (App Router), React 19, next-intl, TanStack Query, Zustand, Tailwind CSS 4                                                   |
| **Mobil**   | Expo 56 + React Native 0.85, expo-router, **React Native Skia**, Reanimated 4, Gesture Handler, TanStack Query, Zustand, i18next, AdMob |
| **Altyapı** | Docker (multi-stage), Docker Compose, Traefik v3 (TLS), VPS, GitHub Actions, Sentry, EAS Build/Submit/Update                            |

---

## İçerik Hattı

CRUD olmayan kısım: AI ile üretilmiş bir görsel giriyor, boyanabilir, numaralı 128×128
bir ızgara çıkıyor.

**İçe aktarma adımı neden var?** Görsel üreticiler pixel art'a _benzeyen_ ama pixel art
olmayan bir şey üretiyor: eşit olmayan "pikseller", JPEG benzeri gürültü, yumuşatılmış
kenarlar ve 100 binden fazla farklı renk. Üreticiden renkleri azaltmasını ya da ızgaraya
oturtmasını istemek görselleri cansızlaştırdı; serbest çizdirip ızgarayı sonradan oturtmak
onları canlı tuttu.

```
decode → median cut (64) → kare başına çoğunluk oyu (128×128)
       → Lab k-means (≤32, sabit seed) → ΔE<8 birleştirme → tek kare temizliği
       → nadir renkleri katma → paleti sıralama → ölçüm → zorluk
```

1. **Çoğunluk oyuyla ızgaraya oturtma.** Kaynak önce 64 renge indiriliyor (5 bitlik
   histogramda median cut), böylece kenar yumuşatma gürültüsü toplanıyor; sonra 128×128
   karenin her biri **kendi içinde en çok yer kaplayan rengi** alıyor. Karenin ortasından
   örnek almak ve üreticinin piksel ölçeğini tahmin etmek de denendi — bulunacak düzenli
   bir ızgara yok, yanlış ölçek yüzleri bozdu.
2. **Lab uzayında, deterministik palet.** CIE Lab'da k-means, en fazla 32 renk, sabit
   seed'li PRNG (mulberry32) — aynı görsel her zaman aynı ızgaraya dönüşüyor; bu önemli,
   çünkü kullanıcı ilerlemesi kare bazında saklanıyor.
3. **Ayırt edilemeyen renkler birleşiyor.** ΔE 8'den yakın çiftler birleştiriliyor —
   kimsenin ayırt edemediği iki palet numarası tek numaradan kötü.
4. **Tek kareler temizleniyor, ama dikkatle.** Bütün komşularından farklı tek bir kare,
   _ancak_ ΔE 25 içindeyse en sık komşusuna katılıyor — gürültü gidiyor, gözler ve
   parlamalar kalıyor.
5. **Nadir renkler** en yakın renge katılıyor (birkaç kare için palette yer açmaya
   değmez); palet önce nötr tonlar, sonra renk tonuna göre sıralanıyor.
6. **Gözle değil, ölçerek.** Her içe aktarma renk sayısını, en az kullanılan rengi,
   4-bağlantılı bölge sayısını, tek kareleri ve en yakın renk çiftini raporluyor; zorluk
   bölge sayısından hesaplanıyor. Kabul hedefleri pilot ölçümlerden geldi: 500–1.000
   bölge, en fazla 250 tek kare.

### Yayın akışı

- **Admin panelinden yükleme** — PNG + TR/EN başlık + tema + prompt → sunucu aynı işlemi
  yapıyor → görsel **taslak** oluyor; orijinali, 128×128 hâli, numaralı şablon, palet,
  ölçümler ve uyarılar yan yana görünüyor.
- **Onay → takvim.** Tarihsiz onay, **henüz hiçbir saat diliminde başlamamış ilk boş güne**
  yerleşiyor — bir görsel bir yerde göründüyse geri alınamaz, bu yüzden "hemen yayınla"
  yok. Yayına girmiş görseller gizlenebiliyor, taşınamıyor ya da silinemiyor.
- **Orijinaller saklanıyor** (ayrı tablo); kurallar değişirse bütün katalog yeniden
  işlenebiliyor. CLI içe aktarma (`import:artworks`, varsayılan dry-run) toplu yüklemeyi ve
  lansman dolgusunu üstleniyor.

---

## Backend Tasarımında Öne Çıkanlar

- **Geleceği sızdırmayan takvim.** İstemciler _yerel_ tarihlerini gönderiyor (`?date=`);
  sunucu bunu dünyadaki en ileri saat dilimi olan UTC+14'e göre kırpıyor. Böylece görsel
  her kullanıcının kendi gece yarısında açılıyor; daha ilerisi hiç dönmüyor — istemcide
  gizlenmiyor, hiçbir cevapta yok.
- **Kompakt içerik.** Bir görsel, bir palet (JSON) artı kare başına bir palet index'i olan
  16.384 karakterlik bir string — ~16 KB, object storage gerekmiyor.
- **Bit dizisi olarak ilerleme.** Bir boyama 2.048 bayt (kare başına bir bit). `PUT`
  **bit düzeyinde OR** ile birleştiriyor: boyama yalnızca kare ekliyor, bu yüzden eski bir
  cihaz ilerlemeyi geri alamıyor ve kayıtlar idempotent. Tüm kareler boyanınca boyama
  kendiliğinden tamamlanıyor — unutulacak ya da yarışacak ayrı bir "tamamla" ucu yok.
- **Yerel günlerden seri.** Tamamlanma, cihazın yerel gününü kaydediyor; bir görselin seri
  penceresi bir sonraki görsel açılana kadar sürüyor, böylece takvimdeki boş günler
  kimsenin serisini bozmuyor.
- **Saat dilimine duyarlı push.** Bir zamanlayıcı 15 dakikada bir çalışıyor ve her
  kullanıcıya _kendi_ saatinde 10:00'da, _kendi_ dilinde, yalnızca o gün yeni görsel
  açıldıysa tek bir push gönderiyor — son gönderilen günle tekrar engelleniyor.
- **Çift modlu kimlik doğrulama** — tek backend, iki token taşıma yolu: mobil refresh
  token'ı güvenli depoda tutuyor (401 → şeffaf yenile-ve-tekrar dene), web **httpOnly
  refresh cookie** kullanıyor. Misafirler gerçek bir hesap alıyor ve hesap yerinde
  yükseltiliyor.
- **Ortak katman** — standart cevap zarfı, sayfalama interceptor'ı, global doğrulama,
  yapılandırılmış Winston loglu merkezi hata filtresi (5xx Sentry'ye), rate limit, Helmet,
  sıkıştırma, Swagger. Sentry **DSN'e bağlı**: DSN yoksa tamamen etkisiz.

---

## Mobil Tasarımda Öne Çıkanlar

- **Tuval 16 bin view değil, tek bir görüntü.** Izgara Skia'ya tek bir 128×128 görüntü
  olarak yükleniyor ve en yakın komşu örneklemeyle çiziliyor; ızgara çizgileri ve numaralar
  yalnızca belirli yakınlaştırma eşiklerinden sonra beliren bir Skia `Picture`.
  Yakınlaştırma ve kaydırma UI thread'inde bir dönüşüm, bu yüzden boyama kare hızında kalıyor.
- **Dokunuş → kare hesabı UI thread'inde.** Jestler Gesture Handler + Reanimated üzerinden
  çalışıyor; hızlı vuruşlarda fırça izi iki örnek arasındaki çizgi boyunca süpürülüyor,
  kare atlanmıyor. Fırçanın ekrandaki boyutu sabit: yakınlaştırınca doğal olarak tek kareye
  iniyor, uzaklaştırınca geniş alan boyuyor — fırça boyutu ayarına gerek yok. Çok uzakta
  tek parmak görseli kaydırıyor, dokunuş yakınlaştırıyor.
- **Tek jest, küçük bir durum makinesi** — dokunma, sürükleme ve basılı-tut-seç-sonra-boya
  birbiriyle yarışan tanıyıcılar değil, süre/mesafe eşikli tek bir pan jesti.
- **İlerleme kaydı** toplu — her karede değil, parmak kalkınca ve birkaç saniyede bir;
  sunucudaki OR birleştirme tekrar denemeleri zararsız kılıyor.
- **Duraklamayı bekleyen reklamlar.** Açılış reklamı kullanıcı boyamaya başlayana kadar
  bekliyor, sonra ilk boşta kalma anında gösteriliyor ya da atlanıyor; ödüllü reklamlar
  booster'ı çalıştırıyor. Ödeme duvarı yok.
- **Dağıtım** — `runtimeVersion: fingerprint` ile EAS Build/Submit ve JS sürümleri için
  **EAS Update** (OTA). Mağazadan yeni kurulumlar açılış güncellemesini kısa süre bekliyor;
  güncellemeler build profilinin env'ini enjekte eden bir script ile yayınlanıyor, çünkü
  `EXPO_PUBLIC_API_URL` eksik bir bundle aksi hâlde sessizce localhost'a gidiyordu.

---

## Web Tasarımında Öne Çıkanlar

- `[locale]` yönlendirmeli Next.js 16 App Router (next-intl) — landing, yasal sayfalar
  (gizlilik, koşullar, çerezler, KVKK), iletişim formu, paylaşım köprüsü ve admin paneli.
- **Paylaşım köprüsü** — `/share/s/[id]`, bir "birlikte boya" davetinin app link'i kendisi
  çözemeyen bir cihazda açtığı sayfa; uygulamaya devrediyor ya da "uygulamayı indir"
  sayfasına düşüyor, yani sohbette paylaşılan link asla çıkmaza girmiyor. iOS universal
  link ve Android app link dosyaları `.well-known` altından sunuluyor.
- **Hero için bileşen kütüphanesi yok** — görsel kimlik için elle yazılmış bir CSS katmanı;
  shadcn/Tailwind yalnızca gerçek bir formun gerektirdiği yerde.
- Statik öncelikli herkese açık sayfalar: web tarafında veritabanı yok; API ile yalnızca
  iletişim formu ve admin paneli konuşuyor.

---

## Altını Çizmeye Değer Mühendislik Kararları

- **Zevke göre değil, ölçüme göre pivot.** Her aday yaklaşım için — fotoğraf hattı, 64/128/256'da
  fotoğraf → pixel art, iki görsel üretici, 64'e karşı 128 ızgara, 24'e karşı 32 renk —
  bölge sayısı, tek kare ve renk mesafeleri, hiçbiri koda dönüşmeden önce ölçüldü.
- **En zor parça karşılığını vermeyince onu sil.** Python/OpenCV işçisi ve RabbitMQ 1.x'in
  en ilginç mühendisliğiydi; 2.0'da yapacak işleri kalmadı, gittiler — şablon modeli, uçları
  ve kamera/fotoğraf izinleriyle birlikte. Backend image'ı 1,04 GB'tan 465 MB'a indi (Prisma
  CLI tek seferlik bir `migrate` servisine taşındı).
- **Kuralları istemcide değil kaynağında koy.** Gelecek sunucuda filtreleniyor, ilerleme
  yalnızca birleşiyor, tamamlanma türetiliyor — mobil uygulama saf kalıp yine de doğru
  çalışabiliyor.
- **Oyun motoru yok.** 2D boyama fizik ya da 3D istemiyor; React Native + Skia, aynı sonuç
  için Unity veya Godot'nun karmaşıklığının çok küçük bir kısmı.
- **Object storage yok — şimdilik.** Görseller ~16 KB metin, ilerleme 2 KB, biten PNG'ler
  cihazda üretiliyor ve hiç saklanmıyor. Object storage bir ölçek tetikleyicisi, lansman
  şartı değil.

---

## Geriye Bakış: 1.x Fotoğraf Hattı

Gerçek problemleri çözdüğü için yine de özetlemeye değer:

- **Yüz-farkındalıklı kuantalama** — Haar cascade yüz kutuları K-Means'te ağırlık
  artışı alıyordu, böylece portredeki yüz iki çamurlu tona çökmüyordu.
- **Renk sayısı bir kota değil, tavan** — CIE76 ΔE eşiğinden yakın K-Means merkezleri
  birleştiriliyordu; yüzlerin içinde daha sıkı bir eşikle.
- **Atma, erit** — küçük bileşenler komşularına katılıyordu; şablonda boyanamayan delik
  kalmıyordu.
- **Dikişsiz vektör konturlar** — köşe paritesinin piksel kenarının hangi tarafına ait
  olduğunu kodladığı 2× maske üzerinde iz sürmek, komşu bölgelere bayt bayt aynı ortak
  kenarlar verdi: kıl gibi boşluk yok, üst üste binme yok.
- **Kuyrukla ayrıştırılmış işleme** — NestJS kalıcı bir RabbitMQ kuyruğuna yayınlıyor,
  Python işçisi `prefetch=1` ile tüketiyor, şablon hazır olunca push bildirimi gidiyordu.

Çalışıyordu; sadece fotoğraflar iyi boyama sayfası olmuyordu. 2.0 dersi tutuyor —
algoritmayı değil çıktıyı ölç — kodu bırakıyor.

---

## Altyapı ve Dağıtım

- Backend ve web, multi-stage Dockerfile'larla **konteynerde**; tek bir Docker Compose
  yığını (API · web · PostgreSQL · tek seferlik migrate), TLS ve yönlendirme için
  **Traefik v3** arkasında, ayrılmış bir VPS'te. `main`'e push GitHub Actions ile deploy ediyor.
- **Mobil** EAS üzerinden çıkıyor (development / preview / production profilleri); yalnızca
  JS değişiklikleri için OTA güncelleme, Android'de R8 küçültme.

---

## Durum

- 🌐 Web — [renkify.net](https://renkify.net) adresinde yayında
- ✅ iOS — 2.0 [App Store](https://apps.apple.com/app/id6788529357)'da yayında
- ✅ Android — 2.0 [GooglePlay](https://play.google.com/store/apps/details?id=net.renkify.mobile)'da yayında

---

<sub>Sertaç Can tarafından tasarlandı ve geliştirildi. Kaynak kod özel; bu depo bir mimari
vaka çalışması.</sub>
