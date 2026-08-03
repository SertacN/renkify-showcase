// Renkify yasal metinleri. Her sayfaya yüklenen next-intl bundle'ını şişirmemek
// için ayrı modülde tutulur; yalnızca /privacy ve /terms sayfaları import eder.
// İçerik bilgilendirme amaçlıdır; yayından önce hukuki danışmanlık alınmalıdır.

export type LegalBlock =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; columns: string[]; rows: string[][] };

export type LegalSection = { heading: string; blocks: LegalBlock[] };

export type LegalDocument = {
  title: string;
  effectiveLabel: string;
  effectiveDate: string;
  intro?: string;
  sections: LegalSection[];
};

export type LegalSlug = "privacy" | "terms" | "kvkk" | "cookies";
export type LegalLocale = "tr" | "en";

const CONTACT_EMAIL = "legal@renkify.net";
const CONTROLLER_NAME = "Sertaç Can (Bireysel Geliştirici / Individual Developer)";
const CONTROLLER_ADDRESS_TR = "İstanbul, Türkiye";
const CONTROLLER_ADDRESS_EN = "Istanbul, Türkiye";

export const legalContent: Record<
  LegalSlug,
  Record<LegalLocale, LegalDocument>
> = {
  privacy: {
    tr: {
      title: "Gizlilik Politikası",
      effectiveLabel: "Yürürlük tarihi",
      effectiveDate: "13 Haziran 2026",
      intro:
        'Renkify ("Uygulama", "Hizmet") olarak gizliliğinize önem veriyoruz. Bu Gizlilik Politikası; hangi verileri topladığımızı, neden ve nasıl işlediğimizi, kimlerle paylaştığımızı ve haklarınızı açıklar.',
      sections: [
        {
          heading: "1. Veri Sorumlusu",
          blocks: [
            { type: "p", text: "Renkify uygulaması adına veri sorumlusu:" },
            {
              type: "list",
              items: [
                `Unvan: ${CONTROLLER_NAME}`,
                `Adres: ${CONTROLLER_ADDRESS_TR}`,
                `E-posta: ${CONTACT_EMAIL}`,
              ],
            },
          ],
        },
        {
          heading: "2. Topladığımız Veriler",
          blocks: [
            {
              type: "table",
              columns: ["Veri Kategorisi", "Veriler", "Toplama Yöntemi"],
              rows: [
                ["Kimlik Bilgileri", "Ad, e-posta adresi", "Kayıt formu"],
                [
                  "Hesap Güvenliği",
                  "Şifre (bcrypt ile hash'lenmiş hali)",
                  "Kayıt formu",
                ],
                [
                  "Sosyal Giriş Verileri",
                  "Google hesap ID/e-posta/ad; Apple kullanıcı ID/e-posta",
                  "Google veya Apple ile giriş",
                ],
                [
                  "Görseller",
                  "Boyama şablonu oluşturmak için seçtiğiniz/çektiğiniz fotoğraflar, üretilen şablonlar ve boyamalarınız",
                  "Uygulama içi yükleme",
                ],
                [
                  "Cihaz Bilgileri",
                  "Push bildirim token'ı, cihaz/işletim sistemi türü",
                  "Bildirim izni / otomatik",
                ],
                [
                  "Reklam Verileri",
                  "Reklam tanımlayıcısı (IDFA/GAID) ve sınırlı kullanım verisi",
                  "Google AdMob (otomatik)",
                ],
                ["Kullanım Tercihleri", "Dil ve tema seçimi", "Ayarlar"],
                ["Teknik Veriler", "IP adresi, erişim/işlem logları", "Otomatik"],
              ],
            },
          ],
        },
        {
          heading: "3. Verileri İşleme Amaçlarımız",
          blocks: [
            {
              type: "list",
              items: [
                "Hesap oluşturma ve kimlik doğrulama",
                "Yüklediğiniz fotoğrafları boyama şablonuna dönüştürmek (temel hizmet)",
                "Şablonlarınızı ve boyamalarınızı saklamak ve göstermek",
                "Şablon paylaşımı ve paylaşılan içeriğe erişim",
                "İzin verdiyseniz push bildirimi göndermek",
                "Uygulamayı ücretsiz tutmak için reklam göstermek (AdMob)",
                "Hizmet kalitesini iyileştirmek, hataları gidermek ve kötüye kullanımı önlemek",
                "Yasal yükümlülükleri yerine getirmek",
              ],
            },
          ],
        },
        {
          heading: "4. İşlemenin Hukuki Dayanağı",
          blocks: [
            {
              type: "list",
              items: [
                "Sözleşmenin ifası: hesap oluşturma ve hizmet sunumu (KVKK m.5/2-c)",
                "Meşru menfaat: güvenlik, hata tespiti, hizmet iyileştirme (KVKK m.5/2-f)",
                "Açık rıza: push bildirimleri ve kişiselleştirilmiş reklam (KVKK m.5/1)",
                "Yasal yükümlülük: ilgili mevzuat gereklilikleri (KVKK m.5/2-ç)",
              ],
            },
          ],
        },
        {
          heading: "5. Üçüncü Taraf Hizmet Sağlayıcılar",
          blocks: [
            {
              type: "p",
              text: "Verileriniz aşağıdaki üçüncü taraf hizmetler aracılığıyla işlenebilir:",
            },
            {
              type: "table",
              columns: ["Hizmet", "Amaç", "Paylaşılan Veri", "Ülke"],
              rows: [
                ["Google Sign-In", "Sosyal giriş", "E-posta, ad, Google ID", "ABD"],
                ["Apple Sign-In", "Sosyal giriş", "Apple kullanıcı ID, e-posta", "ABD"],
                [
                  "Google AdMob",
                  "Reklam gösterimi",
                  "Reklam tanımlayıcısı, kullanım verisi",
                  "ABD",
                ],
                ["Resend", "İşlemsel e-posta gönderimi", "E-posta adresi", "ABD"],
                ["Expo Push", "Push bildirimi", "Push token'ı", "ABD"],
                [
                  "Sunucu altyapısı (Contabo)",
                  "Barındırma ve veri depolama",
                  "Tüm uygulama verisi",
                  "Almanya",
                ],
              ],
            },
            {
              type: "p",
              text: "Bu sağlayıcılar verilerinizi yalnızca hizmeti sunmak için, kendi gizlilik politikaları çerçevesinde işler.",
            },
          ],
        },
        {
          heading: "6. Reklamlar",
          blocks: [
            {
              type: "p",
              text: "Uygulama ücretsizdir ve Google AdMob reklamlarıyla desteklenir. AdMob, reklam göstermek için reklam tanımlayıcısı ve sınırlı kullanım verisi toplayabilir. Cihaz ayarlarınızdan reklam takibini sınırlayabilir veya kişiselleştirmeyi kapatabilirsiniz.",
            },
          ],
        },
        {
          heading: "7. Uluslararası Veri Aktarımı",
          blocks: [
            {
              type: "p",
              text: "Bazı sağlayıcılar yurt dışında (ABD, AB) bulunur; verileriniz bu kapsamda yurt dışına aktarılabilir. Aktarımlar uygun güvenlik önlemleri ve sağlayıcı sözleşmeleri çerçevesinde yapılır.",
            },
          ],
        },
        {
          heading: "8. Saklama Süreleri",
          blocks: [
            {
              type: "list",
              items: [
                "Yüklenen fotoğraflar: şablon oluşturulduktan sonra yalnızca hizmeti sunmak için gerekli olduğu sürece saklanır.",
                "Şablonlar ve boyamalar: siz silene veya hesabınızı kapatana kadar.",
                "Hesap verileri: hesabınız aktif olduğu sürece; silme sonrası yasal saklama süreleri hariç kaldırılır.",
                "Loglar: güvenlik ve hata tespiti için sınırlı süre.",
              ],
            },
          ],
        },
        {
          heading: "9. Veri Güvenliği",
          blocks: [
            {
              type: "list",
              items: [
                "Şifreler bcrypt ile hash'lenir; düz metin olarak saklanmaz.",
                "Tüm trafik HTTPS/TLS ile şifrelenir.",
                "Erişim yetkilendirmesi ve istek hız sınırlaması uygulanır.",
                "Görüntü işleme servisi dışa kapalıdır; yalnızca iç ağdan erişilir.",
              ],
            },
          ],
        },
        {
          heading: "10. Haklarınız",
          blocks: [
            {
              type: "p",
              text: "KVKK ve GDPR kapsamında aşağıdaki haklara sahipsiniz:",
            },
            {
              type: "list",
              items: [
                "Verilerinize erişme ve kopyasını isteme",
                "Yanlış verilerin düzeltilmesini isteme",
                "Verilerinizin silinmesini isteme",
                "İşlemeye itiraz etme ve rızanızı geri çekme",
                "Verilerinizin taşınabilirliğini talep etme",
              ],
            },
            {
              type: "p",
              text: `Haklarınızı kullanmak için ${CONTACT_EMAIL} adresine yazabilirsiniz.`,
            },
          ],
        },
        {
          heading: "11. Hesap Silme",
          blocks: [
            {
              type: "p",
              text: "Hesabınızı ve verilerinizi dilediğiniz zaman silebilirsiniz:",
            },
            {
              type: "list",
              items: [
                "Uygulama içinden: Profil → Hesabı Sil",
                `E-posta ile: ${CONTACT_EMAIL} adresine talep göndererek`,
              ],
            },
            {
              type: "p",
              text: "Hesap silindiğinde kişisel verileriniz, yasal saklama yükümlülükleri dışında kaldırılır.",
            },
          ],
        },
        {
          heading: "12. Çocukların Gizliliği",
          blocks: [
            {
              type: "p",
              text: "Hizmet 13 yaşın altındaki çocuklara yönelik değildir ve bilerek bu yaş altından veri toplamayız. Bir çocuğun bize veri verdiğini fark edersek sileriz.",
            },
          ],
        },
        {
          heading: "13. Değişiklikler",
          blocks: [
            {
              type: "p",
              text: "Bu politikayı zaman zaman güncelleyebiliriz. Önemli değişikliklerde uygulama veya e-posta yoluyla bilgilendirme yapılır. Güncel sürüm her zaman bu sayfada yayınlanır.",
            },
          ],
        },
        {
          heading: "14. İletişim",
          blocks: [
            {
              type: "p",
              text: `Sorularınız için: ${CONTACT_EMAIL}`,
            },
          ],
        },
      ],
    },
    en: {
      title: "Privacy Policy",
      effectiveLabel: "Effective date",
      effectiveDate: "June 13, 2026",
      intro:
        'At Renkify ("App", "Service") we care about your privacy. This Privacy Policy explains what data we collect, why and how we process it, who we share it with, and your rights.',
      sections: [
        {
          heading: "1. Data Controller",
          blocks: [
            { type: "p", text: "The data controller for the Renkify app:" },
            {
              type: "list",
              items: [
                `Name: ${CONTROLLER_NAME}`,
                `Address: ${CONTROLLER_ADDRESS_EN}`,
                `Email: ${CONTACT_EMAIL}`,
              ],
            },
          ],
        },
        {
          heading: "2. Data We Collect",
          blocks: [
            {
              type: "table",
              columns: ["Category", "Data", "Collection Method"],
              rows: [
                ["Identity", "Name, email address", "Sign-up form"],
                ["Account Security", "Password (stored as a bcrypt hash)", "Sign-up form"],
                [
                  "Social Login",
                  "Google account ID/email/name; Apple user ID/email",
                  "Sign in with Google or Apple",
                ],
                [
                  "Images",
                  "Photos you select/capture to create coloring templates, generated templates and your colorings",
                  "In-app upload",
                ],
                [
                  "Device",
                  "Push notification token, device/OS type",
                  "Notification permission / automatic",
                ],
                [
                  "Advertising",
                  "Advertising identifier (IDFA/GAID) and limited usage data",
                  "Google AdMob (automatic)",
                ],
                ["Preferences", "Language and theme selection", "Settings"],
                ["Technical", "IP address, access/processing logs", "Automatic"],
              ],
            },
          ],
        },
        {
          heading: "3. Purposes of Processing",
          blocks: [
            {
              type: "list",
              items: [
                "Account creation and authentication",
                "Converting your photos into coloring templates (core service)",
                "Storing and displaying your templates and colorings",
                "Template sharing and access to shared content",
                "Sending push notifications (with your consent)",
                "Showing ads (AdMob) to keep the app free",
                "Improving service quality, fixing issues and preventing abuse",
                "Complying with legal obligations",
              ],
            },
          ],
        },
        {
          heading: "4. Legal Basis for Processing",
          blocks: [
            {
              type: "list",
              items: [
                "Performance of a contract: account creation and service delivery",
                "Legitimate interest: security, error detection, service improvement",
                "Consent: push notifications and personalized ads",
                "Legal obligation: applicable regulatory requirements",
              ],
            },
          ],
        },
        {
          heading: "5. Third-Party Service Providers",
          blocks: [
            {
              type: "p",
              text: "Your data may be processed through the following third-party services:",
            },
            {
              type: "table",
              columns: ["Service", "Purpose", "Data Shared", "Country"],
              rows: [
                ["Google Sign-In", "Social login", "Email, name, Google ID", "USA"],
                ["Apple Sign-In", "Social login", "Apple user ID, email", "USA"],
                [
                  "Google AdMob",
                  "Ad serving",
                  "Advertising identifier, usage data",
                  "USA",
                ],
                ["Resend", "Transactional email", "Email address", "USA"],
                ["Expo Push", "Push notifications", "Push token", "USA"],
                [
                  "Server infrastructure (Contabo)",
                  "Hosting and data storage",
                  "All app data",
                  "Germany",
                ],
              ],
            },
            {
              type: "p",
              text: "These providers process your data only to deliver the service, under their own privacy policies.",
            },
          ],
        },
        {
          heading: "6. Advertising",
          blocks: [
            {
              type: "p",
              text: "The app is free and supported by Google AdMob ads. AdMob may collect an advertising identifier and limited usage data to serve ads. You can limit ad tracking or turn off personalization in your device settings.",
            },
          ],
        },
        {
          heading: "7. International Data Transfers",
          blocks: [
            {
              type: "p",
              text: "Some providers are located abroad (USA, EU); your data may be transferred internationally. Transfers are made under appropriate safeguards and provider agreements.",
            },
          ],
        },
        {
          heading: "8. Retention Periods",
          blocks: [
            {
              type: "list",
              items: [
                "Uploaded photos: kept only as long as needed to deliver the service after a template is generated.",
                "Templates and colorings: until you delete them or close your account.",
                "Account data: while your account is active; removed after deletion except for legal retention periods.",
                "Logs: kept for a limited period for security and error detection.",
              ],
            },
          ],
        },
        {
          heading: "9. Data Security",
          blocks: [
            {
              type: "list",
              items: [
                "Passwords are hashed with bcrypt and never stored in plain text.",
                "All traffic is encrypted with HTTPS/TLS.",
                "Access authorization and request rate limiting are enforced.",
                "The image processing service is not publicly exposed; it is only reachable internally.",
              ],
            },
          ],
        },
        {
          heading: "10. Your Rights",
          blocks: [
            {
              type: "p",
              text: "Under GDPR and Turkish KVKK you have the following rights:",
            },
            {
              type: "list",
              items: [
                "Access your data and request a copy",
                "Request correction of inaccurate data",
                "Request deletion of your data",
                "Object to processing and withdraw consent",
                "Request data portability",
              ],
            },
            {
              type: "p",
              text: `To exercise your rights, contact ${CONTACT_EMAIL}.`,
            },
          ],
        },
        {
          heading: "11. Account Deletion",
          blocks: [
            {
              type: "p",
              text: "You can delete your account and data at any time:",
            },
            {
              type: "list",
              items: [
                "In the app: Profile → Delete Account",
                `By email: send a request to ${CONTACT_EMAIL}`,
              ],
            },
            {
              type: "p",
              text: "When your account is deleted, your personal data is removed except where legal retention applies.",
            },
          ],
        },
        {
          heading: "12. Children's Privacy",
          blocks: [
            {
              type: "p",
              text: "The Service is not directed to children under 13 and we do not knowingly collect data from them. If we learn that a child has provided us data, we will delete it.",
            },
          ],
        },
        {
          heading: "13. Changes",
          blocks: [
            {
              type: "p",
              text: "We may update this policy from time to time. For significant changes we will notify you in the app or by email. The current version is always published on this page.",
            },
          ],
        },
        {
          heading: "14. Contact",
          blocks: [{ type: "p", text: `Questions: ${CONTACT_EMAIL}` }],
        },
      ],
    },
  },

  terms: {
    tr: {
      title: "Kullanım Koşulları",
      effectiveLabel: "Yürürlük tarihi",
      effectiveDate: "13 Haziran 2026",
      sections: [
        {
          heading: "1. Koşulların Kabulü",
          blocks: [
            {
              type: "p",
              text: 'Renkify\'ı ("Uygulama", "Hizmet") kullanarak bu Kullanım Koşulları\'nı kabul etmiş olursunuz. Koşulları kabul etmiyorsanız Hizmet\'i kullanmayın.',
            },
          ],
        },
        {
          heading: "2. Hizmet Tanımı",
          blocks: [
            {
              type: "p",
              text: "Renkify, çektiğiniz veya galerinizden seçtiğiniz fotoğrafları sayılarla boyama şablonlarına dönüştüren, şablonları boyamanızı ve paylaşmanızı sağlayan ücretsiz, reklam destekli bir uygulamadır.",
            },
            {
              type: "p",
              text: "Hizmet aşağıdakileri sağlamaz / garanti etmez:",
            },
            {
              type: "list",
              items: [
                "Üretilen şablonların belirli bir kalitede veya doğrulukta olması",
                "Kesintisiz veya hatasız çalışma",
                "Yüklenen görsellerin profesyonel sanat ürünü olması",
              ],
            },
          ],
        },
        {
          heading: "3. Hesap Oluşturma",
          blocks: [
            {
              type: "list",
              items: [
                "Doğru ve güncel bilgi vermelisiniz.",
                "Hesap güvenliğinizden ve giriş bilgilerinizden siz sorumlusunuz.",
                "13 yaşından büyük olmalısınız.",
                "Hesabınız altında gerçekleşen tüm işlemlerden siz sorumlusunuz.",
              ],
            },
          ],
        },
        {
          heading: "4. Kullanım Kuralları",
          blocks: [
            { type: "p", text: "Hizmet'i kullanırken şunları yapmamayı kabul edersiniz:" },
            {
              type: "list",
              items: [
                "Yasa dışı, telif hakkını ihlal eden, müstehcen veya başkalarının haklarını ihlal eden görseller yüklemek",
                "Üçüncü kişilere ait fotoğrafları izinsiz yüklemek",
                "Sistemi tersine mühendislik yapmak, izinsiz erişmek veya kötüye kullanmak",
                "Otomatik araçlarla toplu/aşırı istek göndererek altyapıya zarar vermek",
                "Hizmet'i suç veya zararlı faaliyet için kullanmak",
              ],
            },
          ],
        },
        {
          heading: "5. Kullanıcı İçeriği ve Fikri Mülkiyet",
          blocks: [
            {
              type: "p",
              text: "Yüklediğiniz fotoğraflar ve oluşturduğunuz boyamalar size aittir. Hizmeti sunabilmemiz için (işleme, saklama, paylaşım) bu içeriği işlememize sınırlı bir lisans vermiş olursunuz; bu lisans hesabınızı veya içeriğinizi sildiğinizde sona erer.",
            },
            {
              type: "p",
              text: "Uygulamanın kendisi, kaynak kodu, tasarımı ve markası geliştiriciye aittir ve izinsiz kullanılamaz.",
            },
          ],
        },
        {
          heading: "6. Reklamlar",
          blocks: [
            {
              type: "p",
              text: "Hizmet ücretsizdir ve üçüncü taraf reklamlarıyla (Google AdMob) desteklenir. Reklam içeriğinden ilgili reklam ağları sorumludur.",
            },
          ],
        },
        {
          heading: "7. Hizmet Değişiklikleri ve Kesintiler",
          blocks: [
            {
              type: "p",
              text: 'Hizmet "olduğu gibi" sunulur. Özellikleri zaman zaman değiştirebilir, askıya alabilir veya sonlandırabiliriz. Bakım, güncelleme veya teknik nedenlerle geçici kesintiler olabilir.',
            },
          ],
        },
        {
          heading: "8. Sorumluluğun Sınırlandırılması",
          blocks: [
            {
              type: "list",
              items: [
                "Hizmet'in kullanımından doğan dolaylı zararlardan sorumlu değiliz.",
                "Veri kaybına karşı önemli içeriğinizi yedeklemeniz tavsiye edilir.",
                "Yüklediğiniz görsellerin yasallığından ve sahipliğinden siz sorumlusunuz.",
              ],
            },
          ],
        },
        {
          heading: "9. Askıya Alma ve Fesih",
          blocks: [
            {
              type: "p",
              text: "Bu koşulları ihlal eden hesapları önceden bildirim olmaksızın askıya alabilir veya kapatabiliriz. Hesabınızı dilediğiniz zaman silebilirsiniz.",
            },
          ],
        },
        {
          heading: "10. Uygulanacak Hukuk",
          blocks: [
            {
              type: "p",
              text: "Bu koşullar Türkiye Cumhuriyeti hukukuna tabidir. Uyuşmazlıklarda İstanbul mahkemeleri ve icra daireleri yetkilidir.",
            },
          ],
        },
        {
          heading: "11. İletişim",
          blocks: [{ type: "p", text: `Sorularınız için: ${CONTACT_EMAIL}` }],
        },
      ],
    },
    en: {
      title: "Terms of Service",
      effectiveLabel: "Effective date",
      effectiveDate: "June 13, 2026",
      sections: [
        {
          heading: "1. Acceptance of Terms",
          blocks: [
            {
              type: "p",
              text: 'By using Renkify (the "App", "Service") you agree to these Terms of Service. If you do not accept them, do not use the Service.',
            },
          ],
        },
        {
          heading: "2. Description of Service",
          blocks: [
            {
              type: "p",
              text: "Renkify is a free, ad-supported app that converts photos you capture or pick from your gallery into paint-by-number coloring templates, and lets you color and share them.",
            },
            { type: "p", text: "The Service does not provide / guarantee:" },
            {
              type: "list",
              items: [
                "That generated templates meet a specific quality or accuracy",
                "Uninterrupted or error-free operation",
                "That uploaded images become professional artwork",
              ],
            },
          ],
        },
        {
          heading: "3. Account Creation",
          blocks: [
            {
              type: "list",
              items: [
                "You must provide accurate and current information.",
                "You are responsible for your account security and credentials.",
                "You must be over 13 years old.",
                "You are responsible for all activity under your account.",
              ],
            },
          ],
        },
        {
          heading: "4. Usage Rules",
          blocks: [
            { type: "p", text: "When using the Service you agree not to:" },
            {
              type: "list",
              items: [
                "Upload illegal, infringing, obscene images or content that violates others' rights",
                "Upload photos of third parties without their consent",
                "Reverse engineer, gain unauthorized access to, or abuse the system",
                "Harm the infrastructure with automated bulk/excessive requests",
                "Use the Service for criminal or harmful activity",
              ],
            },
          ],
        },
        {
          heading: "5. User Content and Intellectual Property",
          blocks: [
            {
              type: "p",
              text: "Photos you upload and colorings you create belong to you. To deliver the Service (processing, storage, sharing) you grant us a limited license to process this content; the license ends when you delete your content or account.",
            },
            {
              type: "p",
              text: "The App itself, its source code, design and brand belong to the developer and may not be used without permission.",
            },
          ],
        },
        {
          heading: "6. Advertising",
          blocks: [
            {
              type: "p",
              text: "The Service is free and supported by third-party ads (Google AdMob). The respective ad networks are responsible for ad content.",
            },
          ],
        },
        {
          heading: "7. Service Changes and Interruptions",
          blocks: [
            {
              type: "p",
              text: 'The Service is provided "as is". We may change, suspend or discontinue features from time to time. Temporary interruptions may occur for maintenance, updates or technical reasons.',
            },
          ],
        },
        {
          heading: "8. Limitation of Liability",
          blocks: [
            {
              type: "list",
              items: [
                "We are not liable for indirect damages arising from use of the Service.",
                "We recommend backing up important content against data loss.",
                "You are responsible for the legality and ownership of images you upload.",
              ],
            },
          ],
        },
        {
          heading: "9. Suspension and Termination",
          blocks: [
            {
              type: "p",
              text: "We may suspend or close accounts that violate these terms without prior notice. You may delete your account at any time.",
            },
          ],
        },
        {
          heading: "10. Governing Law",
          blocks: [
            {
              type: "p",
              text: "These terms are governed by the laws of the Republic of Türkiye. The courts and execution offices of Istanbul have jurisdiction over disputes.",
            },
          ],
        },
        {
          heading: "11. Contact",
          blocks: [{ type: "p", text: `Questions: ${CONTACT_EMAIL}` }],
        },
      ],
    },
  },
  kvkk: {
    tr: {
      title: "KVKK Aydınlatma Metni",
      effectiveLabel: "Yürürlük tarihi",
      effectiveDate: "13 Haziran 2026",
      intro:
        '6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") uyarınca, kişisel verilerinizin veri sorumlusu sıfatıyla Renkify tarafından nasıl işlendiğine ilişkin aydınlatma metnidir.',
      sections: [
        {
          heading: "1. Veri Sorumlusu",
          blocks: [
            { type: "p", text: "Kişisel verileriniz, veri sorumlusu olarak:" },
            {
              type: "list",
              items: [
                `Unvan: ${CONTROLLER_NAME}`,
                `Adres: ${CONTROLLER_ADDRESS_TR}`,
                `E-posta: ${CONTACT_EMAIL}`,
              ],
            },
            {
              type: "p",
              text: "tarafından aşağıda açıklanan kapsamda işlenmektedir.",
            },
          ],
        },
        {
          heading: "2. Kişisel Verilerin İşlenme Amacı",
          blocks: [
            {
              type: "p",
              text: "Kişisel verileriniz aşağıdaki amaçlarla işlenir:",
            },
            {
              type: "list",
              items: [
                "Üyelik kaydının oluşturulması ve kimlik doğrulama",
                "Yüklediğiniz fotoğrafların boyama şablonuna dönüştürülmesi (temel hizmet)",
                "Şablonlarınızın ve boyamalarınızın saklanması, gösterilmesi ve paylaşımı",
                "Açık rızanıza bağlı olarak push bildirimi gönderilmesi",
                "Uygulamanın ücretsiz sunulabilmesi için reklam gösterimi (Google AdMob)",
                "Hizmet kalitesinin artırılması, hata tespiti ve kötüye kullanımın önlenmesi",
                "Yasal yükümlülüklerin yerine getirilmesi",
              ],
            },
          ],
        },
        {
          heading: "3. İşlenen Kişisel Veri Kategorileri",
          blocks: [
            {
              type: "table",
              columns: ["Kategori", "Veriler"],
              rows: [
                ["Kimlik / İletişim", "Ad, e-posta adresi"],
                [
                  "İşlem Güvenliği",
                  "Şifre (hash'lenmiş), oturum token'ları, IP adresi, giriş/işlem logları",
                ],
                [
                  "Görsel ve İçerik",
                  "Yüklediğiniz fotoğraflar, üretilen şablonlar ve boyamalarınız",
                ],
                ["Cihaz", "Push bildirim token'ı, cihaz/işletim sistemi türü"],
                ["Pazarlama / Reklam", "Reklam tanımlayıcısı (IDFA/GAID)"],
                ["Kullanım Tercihleri", "Dil ve tema seçimi"],
              ],
            },
          ],
        },
        {
          heading: "4. Hukuki Dayanak",
          blocks: [
            {
              type: "table",
              columns: ["Dayanak", "Kapsam"],
              rows: [
                ["KVKK m.5/2-c — Sözleşmenin ifası", "Hesap oluşturma, hizmet sunumu"],
                [
                  "KVKK m.5/2-f — Meşru menfaat",
                  "Güvenlik, hata tespiti, hizmet iyileştirme",
                ],
                ["KVKK m.5/2-ç — Hukuki yükümlülük", "Yasal zorunluluklar"],
                [
                  "KVKK m.5/1 — Açık rıza",
                  "Push bildirimleri, kişiselleştirilmiş reklam",
                ],
                ["KVKK m.9 — Yurt dışı aktarım", "Üçüncü taraf hizmetlere aktarım"],
              ],
            },
          ],
        },
        {
          heading: "5. Kişisel Verilerin Aktarımı",
          blocks: [
            { type: "p", text: "Kişisel verileriniz;" },
            {
              type: "list",
              items: [
                "Hizmetin sunulması amacıyla üçüncü taraf hizmet sağlayıcılara (Google, Apple, Google AdMob, Resend, Expo ve sunucu altyapısı sağlayıcısı),",
                "Yasal yükümlülükler çerçevesinde yetkili kamu kurum ve kuruluşlarına",
              ],
            },
            { type: "p", text: "aktarılabilir." },
          ],
        },
        {
          heading: "6. Veri Toplama Yöntemi",
          blocks: [
            {
              type: "p",
              text: "Kişisel verileriniz; mobil uygulama, web sitesi ve API aracılığıyla elektronik ortamda toplanmaktadır.",
            },
          ],
        },
        {
          heading: "7. KVKK m.11 Kapsamındaki Haklarınız",
          blocks: [
            {
              type: "p",
              text: "Kanun'un 11. maddesi uyarınca aşağıdaki haklara sahipsiniz:",
            },
            {
              type: "list",
              items: [
                "(a) Kişisel veri işlenip işlenmediğini öğrenme",
                "(b) Kişisel verileri işlenmişse buna ilişkin bilgi talep etme",
                "(c) İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme",
                "(ç) Yurt içinde veya yurt dışında verilerin aktarıldığı üçüncü kişileri bilme",
                "(d) Eksik veya yanlış işlenmiş verilerin düzeltilmesini isteme",
                "(e) Şartlar çerçevesinde verilerin silinmesini veya yok edilmesini isteme",
                "(f) Düzeltme/silme işlemlerinin aktarılan üçüncü kişilere bildirilmesini isteme",
                "(g) Münhasıran otomatik analiz sonucu aleyhe çıkan sonuca itiraz etme",
                "(h) Kanuna aykırı işleme sebebiyle uğranılan zararın giderilmesini talep etme",
              ],
            },
            {
              type: "p",
              text: `${CONTACT_EMAIL} adresine kimliğinizi doğrulayıcı bilgilerle birlikte e-posta gönderebilirsiniz. Başvurular en geç 30 gün içinde ücretsiz olarak sonuçlandırılır.`,
            },
          ],
        },
      ],
    },
    en: {
      title: "KVKK Disclosure Statement",
      effectiveLabel: "Effective date",
      effectiveDate: "June 13, 2026",
      intro:
        'This statement explains how your personal data is processed by Renkify as the data controller under the Turkish Personal Data Protection Law No. 6698 ("KVKK").',
      sections: [
        {
          heading: "1. Data Controller",
          blocks: [
            { type: "p", text: "Your personal data is processed by the data controller:" },
            {
              type: "list",
              items: [
                `Name: ${CONTROLLER_NAME}`,
                `Address: ${CONTROLLER_ADDRESS_EN}`,
                `Email: ${CONTACT_EMAIL}`,
              ],
            },
          ],
        },
        {
          heading: "2. Purposes of Processing",
          blocks: [
            { type: "p", text: "Your personal data is processed for the following purposes:" },
            {
              type: "list",
              items: [
                "Creating your account and authentication",
                "Converting the photos you upload into coloring templates (core service)",
                "Storing, displaying and sharing your templates and paintings",
                "Sending push notifications subject to your explicit consent",
                "Showing ads (Google AdMob) so the app can stay free",
                "Improving service quality, detecting errors and preventing abuse",
                "Fulfilling legal obligations",
              ],
            },
          ],
        },
        {
          heading: "3. Categories of Personal Data",
          blocks: [
            {
              type: "table",
              columns: ["Category", "Data"],
              rows: [
                ["Identity / Contact", "Name, email address"],
                [
                  "Transaction Security",
                  "Password (hashed), session tokens, IP address, access/activity logs",
                ],
                ["Visual & Content", "Photos you upload, generated templates and your paintings"],
                ["Device", "Push notification token, device/OS type"],
                ["Marketing / Ads", "Advertising identifier (IDFA/GAID)"],
                ["Usage Preferences", "Language and theme selection"],
              ],
            },
          ],
        },
        {
          heading: "4. Legal Basis",
          blocks: [
            {
              type: "table",
              columns: ["Basis", "Scope"],
              rows: [
                ["KVKK art.5/2-c — Performance of contract", "Account creation, service delivery"],
                ["KVKK art.5/2-f — Legitimate interest", "Security, error detection, improvement"],
                ["KVKK art.5/2-ç — Legal obligation", "Statutory requirements"],
                ["KVKK art.5/1 — Explicit consent", "Push notifications, personalized ads"],
                ["KVKK art.9 — Cross-border transfer", "Transfer to third-party services"],
              ],
            },
          ],
        },
        {
          heading: "5. Transfer of Personal Data",
          blocks: [
            { type: "p", text: "Your personal data may be transferred to:" },
            {
              type: "list",
              items: [
                "Third-party service providers for the provision of the service (Google, Apple, Google AdMob, Resend, Expo and the hosting infrastructure provider),",
                "Authorized public institutions within the framework of legal obligations.",
              ],
            },
          ],
        },
        {
          heading: "6. Method of Collection",
          blocks: [
            {
              type: "p",
              text: "Your personal data is collected electronically through the mobile app, website and API.",
            },
          ],
        },
        {
          heading: "7. Your Rights Under KVKK Art. 11",
          blocks: [
            { type: "p", text: "Under Article 11 of the Law you have the right to:" },
            {
              type: "list",
              items: [
                "Learn whether your personal data is processed",
                "Request information if your data has been processed",
                "Learn the purpose of processing and whether it is used accordingly",
                "Know the third parties to whom data is transferred at home or abroad",
                "Request correction of incomplete or inaccurate data",
                "Request erasure or destruction of data within the relevant conditions",
                "Request that correction/erasure be notified to third parties",
                "Object to results arising solely from automated analysis",
                "Claim compensation for damages caused by unlawful processing",
              ],
            },
            {
              type: "p",
              text: `You can email ${CONTACT_EMAIL} together with information verifying your identity. Requests are concluded free of charge within 30 days at the latest.`,
            },
          ],
        },
      ],
    },
  },
  cookies: {
    tr: {
      title: "Çerez Politikası",
      effectiveLabel: "Yürürlük tarihi",
      effectiveDate: "13 Haziran 2026",
      intro:
        "Bu politika, Renkify web sitesinde kullanılan çerezleri, amaçlarını ve bunları nasıl yönetebileceğinizi açıklar.",
      sections: [
        {
          heading: "1. Çerez Nedir?",
          blocks: [
            {
              type: "p",
              text: "Çerezler, web siteleri tarafından tarayıcınıza yerleştirilen küçük metin dosyalarıdır. Ziyaretinizi hatırlamak ve deneyiminizi iyileştirmek için kullanılır.",
            },
          ],
        },
        {
          heading: "2. Kullanılan Çerezler",
          blocks: [
            {
              type: "table",
              columns: ["Çerez", "Tür", "Amaç", "Süre"],
              rows: [
                [
                  "NEXT_LOCALE",
                  "Tercih",
                  "Seçtiğiniz dili hatırlamak",
                  "1 yıl",
                ],
              ],
            },
          ],
        },
        {
          heading: "3. Çerez Kategorileri",
          blocks: [
            {
              type: "list",
              items: [
                "Zorunlu çerezler: Hizmetin temel işlevleri için gereklidir. Devre dışı bırakılamazlar.",
                "Tercih çerezleri: Dil gibi tercihlerinizi hatırlamak için kullanılır.",
              ],
            },
          ],
        },
        {
          heading: "4. Üçüncü Taraf Çerezleri",
          blocks: [
            {
              type: "p",
              text: "Bu sitede üçüncü taraf takip veya reklam çerezi kullanılmaz.",
            },
          ],
        },
        {
          heading: "5. Çerezlerin Yönetimi",
          blocks: [
            {
              type: "p",
              text: "Tarayıcı ayarlarınızdan çerezleri silebilir veya engelleyebilirsiniz. Ancak zorunlu çerezleri engellerseniz sitenin bazı işlevleri düzgün çalışmayabilir.",
            },
            {
              type: "list",
              items: [
                "Chrome: Ayarlar → Gizlilik ve Güvenlik → Çerezler",
                "Firefox: Ayarlar → Gizlilik ve Güvenlik → Çerezler ve Site Verileri",
                "Safari: Tercihler → Gizlilik → Çerezler",
              ],
            },
          ],
        },
        {
          heading: "6. Mobil Uygulama",
          blocks: [
            {
              type: "p",
              text: "Mobil uygulama çerez kullanmaz. Oturum bilgileri cihazın güvenli deposunda (iOS Keychain / Android Keystore) saklanır.",
            },
          ],
        },
      ],
    },
    en: {
      title: "Cookie Policy",
      effectiveLabel: "Effective date",
      effectiveDate: "June 13, 2026",
      intro:
        "This policy explains the cookies used on the Renkify website, their purposes and how you can manage them.",
      sections: [
        {
          heading: "1. What Are Cookies?",
          blocks: [
            {
              type: "p",
              text: "Cookies are small text files placed in your browser by websites. They are used to remember your visit and improve your experience.",
            },
          ],
        },
        {
          heading: "2. Cookies We Use",
          blocks: [
            {
              type: "table",
              columns: ["Cookie", "Type", "Purpose", "Duration"],
              rows: [
                ["NEXT_LOCALE", "Preference", "Remembering your chosen language", "1 year"],
              ],
            },
          ],
        },
        {
          heading: "3. Cookie Categories",
          blocks: [
            {
              type: "list",
              items: [
                "Essential cookies: Required for core functionality. They cannot be disabled.",
                "Preference cookies: Used to remember preferences such as your language.",
              ],
            },
          ],
        },
        {
          heading: "4. Third-Party Cookies",
          blocks: [
            {
              type: "p",
              text: "This site does not use third-party tracking or advertising cookies.",
            },
          ],
        },
        {
          heading: "5. Managing Cookies",
          blocks: [
            {
              type: "p",
              text: "You can delete or block cookies from your browser settings. However, if you block essential cookies some parts of the site may not work correctly.",
            },
            {
              type: "list",
              items: [
                "Chrome: Settings → Privacy and Security → Cookies",
                "Firefox: Settings → Privacy & Security → Cookies and Site Data",
                "Safari: Preferences → Privacy → Cookies",
              ],
            },
          ],
        },
        {
          heading: "6. Mobile App",
          blocks: [
            {
              type: "p",
              text: "The mobile app does not use cookies. Session information is stored in the device's secure storage (iOS Keychain / Android Keystore).",
            },
          ],
        },
      ],
    },
  },
};
