// Android App Links doğrulaması (assetlinks.json).
// https://renkify.net/.well-known/assetlinks.json
//
// ⚠️ sha256_cert_fingerprints: imza sertifikası parmak izi gerçek build sonrası
// doldurulmalı. EAS: `eas credentials` (Android → imza) veya Play Console →
// "App integrity" → App signing key certificate'tan SHA-256'yı al ve aşağıya yaz.
export const dynamic = "force-static";

const PACKAGE_NAME = "net.renkify.mobile";
const SHA256_FINGERPRINTS = [
  // Örn: "AB:CD:EF:...:12" — gerçek parmak izi ile değiştir.
  "REPLACE_WITH_RELEASE_SHA256_FINGERPRINT",
];

const assetlinks = [
  {
    relation: ["delegate_permission/common.handle_all_urls"],
    target: {
      namespace: "android_app",
      package_name: PACKAGE_NAME,
      sha256_cert_fingerprints: SHA256_FINGERPRINTS,
    },
  },
];

export function GET() {
  return Response.json(assetlinks);
}
