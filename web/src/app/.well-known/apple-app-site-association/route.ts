// iOS Universal Links doğrulaması (apple-app-site-association).
// https://renkify.net/.well-known/apple-app-site-association
// appID = <TeamID>.<bundleIdentifier> ; path mobil intent/associatedDomains ile aynı (/share).
export const dynamic = "force-static";

// Gerçek dağıtımda Apple Developer hesabının Team ID'si ile doldurulur.
const APP_ID = "[TEAM-ID].net.renkify.mobile";

const aasa = {
  applinks: {
    details: [
      {
        appIDs: [APP_ID],
        components: [
          { "/": "/share/*", comment: "Paylaşılan boyama şablonları" },
        ],
      },
    ],
  },
};

export function GET() {
  return Response.json(aasa);
}
