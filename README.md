# Renkify — Daily Pixel Art, Painted by Number

🇬🇧 English · 🇹🇷 [Türkçe](README.tr.md)

> A new pixel-art picture unlocks every day. Pick a color, paint its numbered cells with
> your finger, keep your streak — alone or together with friends.

🌐 **Web:** [renkify.net](https://renkify.net) &nbsp;·&nbsp;
🍎 **App Store:** [Renkify](https://apps.apple.com/app/id6788529357) &nbsp;·&nbsp;
🤖 **Google Play:** [Renkify](https://play.google.com/store/apps/details?id=net.renkify.mobile) &nbsp;·&nbsp;

> **About this repository.** This is a **case study / architecture write-up** of an app I
> designed and built end-to-end (content pipeline, backend, web and mobile). The product
> source is private; this document describes the system design and the engineering
> decisions behind it — without exposing proprietary code.
>
> **One exception:** [`web/`](web/) contains the **real source of the public landing site**
> ([renkify.net](https://renkify.net)) — the marketing page, its legal pages and the share
> redirect. It is here **for reading, not for running** — a partial copy that does not
> install or build as-is. Backend, admin panel and mobile source are not included.

---

## The Product, and Why It Changed

Renkify launched as **1.x: photo → paint-by-numbers.** You took a photo, a Python /
OpenCV pipeline turned it into numbered vector regions, and you colored it on your phone.
The engineering held up — the pipeline is summarized [below](#retrospective-the-1x-photo-pipeline)
— but the product didn't: real photos came out as ~420 irregular regions with muddy faces,
and after a few months in the stores nobody stayed.

Converting photos to pixel art instead was measured and rejected too: at 64×64 the subject
is recognizable but faces lose their expression; at 128–256 the image is fine but turns
into 16k–65k cells nobody can paint.

**2.0 inverts the content model.** Instead of every user bringing their own (unpredictable)
input, Renkify ships **curated content on a calendar**: one hand-approved, AI-generated
pixel-art picture unlocks per day, the back catalog stays open, and a daily streak gives a
reason to come back — the same loop as a daily puzzle. Quality is controlled once, at
import, instead of being hoped for on every upload.

---

## Key Features

- **One new picture a day** — unlocks at the user's _local_ midnight; past days stay in a
  library filterable by theme and difficulty.
- **Pixel paint-by-number canvas** — 128×128 grid, up to 32 colors, numbers and grid lines
  fade in as you zoom; cells of the selected color are highlighted.
- **Brush painting, no tools** — one finger paints like a brush with a fingertip-sized,
  zoom-independent footprint; only cells of the selected color take paint, everything else
  is silently skipped, so a stroke can never spill. Two fingers pan and zoom.
- **Long-press to pick** — hold a cell for ~400 ms to pick its color and keep painting
  without lifting your finger.
- **Daily streak** — finishing _the day's_ picture on its own day counts (Wordle-style);
  painting a missed one later doesn't restore the streak.
- **Paint together** — invite friends with a link; everyone paints their own copy and sees
  each other's progress, up to 10 people per group, with push on join and completion.
- **Daily reminder** — a push at 10:00 in the user's own time zone, only on days a new
  picture actually opened.
- **Booster** — a rewarded ad paints 40 cells of the selected color when the last few are
  hard to find.
- **Save & share** — the finished piece is rendered on-device as a crisp PNG.
- **Play first, sign up later** — guest accounts out of the box; email/password, Google and
  Apple Sign-In upgrade the same account.
- **Localization** — full Turkish & English, device language auto-detected.

---

## System Architecture

**One repository, three independent apps.** No Turborepo, no shared package — the folders
have separate toolchains and share no code, so monorepo tooling would have been overhead
without a payoff.

```
renkify/
├── backend/        NestJS REST API ── PostgreSQL
│   └── content/    source images + manifest for bulk imports
├── web/            Next.js: landing, legal pages, share bridge, admin panel
└── mobile/         Expo (React Native) iOS/Android app
```

```
                 ┌────────────────────┐
   iOS / Android │   Expo mobile app  │──┐  Bearer access token
                 │  Skia pixel canvas │  │  (refresh in Keychain/Keystore)
                 └────────────────────┘  │
                                         │        ┌──────────────────────────┐
                 ┌────────────────────┐  │        │   NestJS REST API        │
   Browser       │  Next.js web app   │──┼─HTTPS──│  · Auth (web + mobile)   │
                 │  landing · legal   │  │        │  · Artworks + calendar   │
                 │  share/s/[id]      │  │        │  · Colorings · Sessions  │
                 │  /admin            │  │        │  · Daily push scheduler  │
                 └────────────────────┘  │        └────────────┬─────────────┘
                                         │                     │
                                         │               ┌─────┴─────┐
                                         │               │ Postgres  │
                                         │               └───────────┘
```

2.0 removed two services from production: the **Python image worker and RabbitMQ.** Content
is now processed once, at import, in TypeScript inside the backend — there is no per-user
image processing left to put on a queue.

---

## Tech Stack

| Layer       | Stack                                                                                                                                   |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| **Backend** | NestJS 11, TypeScript, Prisma + PostgreSQL 16, JWT + Passport, `@nestjs/schedule`, pngjs, Winston, Swagger, Helmet, Throttler           |
| **Web**     | Next.js 16 (App Router), React 19, next-intl, TanStack Query, Zustand, Tailwind CSS 4                                                   |
| **Mobile**  | Expo 56 + React Native 0.85, expo-router, **React Native Skia**, Reanimated 4, Gesture Handler, TanStack Query, Zustand, i18next, AdMob |
| **Infra**   | Docker (multi-stage), Docker Compose, Traefik v3 (TLS), VPS, GitHub Actions, Sentry, EAS Build/Submit/Update                            |

---

## The Content Pipeline

The part that isn't a CRUD app: an AI-generated image goes in, a paintable, numbered
128×128 grid comes out.

**Why the import step exists at all.** Image generators produce something that _looks_ like
pixel art but isn't: uneven "pixels", JPEG-style noise, anti-aliased edges and 100k+
distinct colors. Asking the generator to reduce colors or snap to a grid itself made the
pictures lifeless; letting it draw freely and fitting the grid afterwards kept them alive.

```
decode → median cut (64) → per-cell majority vote (128×128)
       → Lab k-means (≤32, seeded) → ΔE<8 merge → stray-cell cleanup
       → fold rare colors → sort palette → measure → difficulty
```

1. **Grid fitting by majority vote.** The source is first reduced to 64 colors (median cut
   on a 5-bit histogram) so anti-aliasing noise collapses, then each of the 128×128 cells
   takes **the color that covers most of it.** Sampling the cell center and estimating the
   generator's pixel scale were both tried — there is no regular grid to find, and a wrong
   scale broke faces.
2. **Palette in Lab, deterministic.** K-means in CIE Lab, at most 32 colors, with a seeded
   PRNG (mulberry32) — the same image always imports to the same grid, which matters
   because user progress is stored per cell.
3. **Indistinguishable swatches are merged.** Pairs closer than ΔE 8 are merged — two
   palette numbers nobody can tell apart are worse than one.
4. **Stray cells are cleaned, but carefully.** A single cell that differs from all its
   neighbors joins its most common neighbor _only if_ it is within ΔE 25 — noise goes,
   eyes and highlights stay.
5. **Rare colors are folded** into their nearest neighbor (a palette slot for a handful of
   cells isn't worth it), and the palette is sorted neutrals first, then by hue.
6. **Measured, not eyeballed.** Every import reports colors, least-used color, 4-connected
   region count, isolated cells and closest color pair; difficulty is derived from region
   count. Acceptance targets came from measuring pilots: 500–1,000 regions, ≤250 isolated
   cells.

### Publishing workflow

- **Admin panel upload** — PNG + TR/EN titles + theme + prompt → the server runs the same
  processing → the artwork is a **draft**, shown next to its original, the 128×128 result,
  the numbered template, palette, metrics and warnings.
- **Approve → scheduled.** An approval without a date lands on the **first free day that
  hasn't started in any time zone yet** — once a picture is visible somewhere it can't be
  taken back, so there's no "publish now". Published artworks can be hidden, never moved
  or deleted.
- **Originals are kept** in a separate table, so the whole catalog can be reprocessed if
  the rules change. A CLI import (`import:artworks`, dry-run by default) handles bulk
  loads and the launch backfill.

---

## Backend Design Highlights

- **Calendar without leaking the future.** Clients send their _local_ date (`?date=`); the
  server clamps it to UTC+14, the earliest time zone on Earth, so a picture unlocks at
  each user's own midnight and anything later is never returned — not hidden client-side,
  simply absent from every response.
- **Compact content.** An artwork is a palette (JSON) plus a 16,384-character string, one
  palette index per cell — ~16 KB, no object storage needed.
- **Progress as a bit array.** A coloring is 2,048 bytes (one bit per cell). `PUT` merges
  with **bitwise OR**: painting only ever adds cells, so a stale device can't roll progress
  back, and saves are idempotent. When every cell is set the coloring completes itself —
  no separate "complete" endpoint to forget or race.
- **Streaks from local days.** Completion stores the device's local day, and the streak
  window for a picture lasts until the next one opens, so empty calendar days don't break
  anyone's streak.
- **Time-zone-aware push.** A scheduler runs every 15 minutes and sends each user one push
  at 10:00 _their_ time, in _their_ language, only if a new picture opened that day —
  deduplicated by the last day pushed.
- **Dual-mode authentication** — one backend, two token transports: mobile keeps a refresh
  token in the secure store (401 → transparent refresh-and-retry), web uses an **httpOnly
  refresh cookie**. Guests get a real account that upgrades in place.
- **Cross-cutting concerns** — standardized response envelope, pagination interceptor,
  global validation, centralized exception filter with structured Winston logging (5xx to
  Sentry), rate limiting, Helmet, compression, Swagger. Sentry is **DSN-gated**: with no DSN
  it is a complete no-op.

---

## Mobile Design Highlights

- **The canvas is one image, not 16k views.** The grid is uploaded to Skia as a single
  128×128 image and drawn with nearest-neighbor sampling; grid lines and numbers are a Skia
  `Picture` that only appears past zoom thresholds. Zoom and pan are a transform on the UI
  thread, so painting stays at frame rate.
- **Touch → cell on the UI thread.** Gestures run through Gesture Handler + Reanimated;
  fast strokes sweep the brush footprint along the line between samples so cells aren't
  skipped. The brush has a fixed on-screen size, so zooming in naturally narrows it to a
  single cell and zooming out paints wide areas — no brush-size setting needed. Far out,
  one finger moves the artwork instead and a tap zooms in.
- **One gesture, a small state machine** — tap, stroke and long-press-pick-then-keep-painting
  are a single pan gesture with time/distance thresholds, not competing recognizers.
- **Progress saving** is batched — on finger-up and every few seconds, not per cell — and
  the OR-merge on the server makes retries harmless.
- **Ads that wait for a pause.** The on-open interstitial waits until the user has started
  painting and then shows at the first idle moment, or is skipped; rewarded ads drive the
  booster. No paywall.
- **Distribution** — EAS Build/Submit with `runtimeVersion: fingerprint` plus **EAS Update**
  for OTA JS releases. Fresh store installs wait briefly for the launch update; updates go
  through a script that injects the build profile's env, because a bundle missing
  `EXPO_PUBLIC_API_URL` would otherwise silently point at localhost.

---

## Web Design Highlights

- Next.js 16 App Router with `[locale]` routing (next-intl) — landing, legal pages
  (privacy, terms, cookies, KVKK), contact form, the share bridge and the admin panel.
- **Share bridge** — `/share/s/[id]` is what a "paint together" invite opens on a device
  that can't resolve the app link itself; it hands off to the app or falls back to a
  "get the app" page, so a link shared in a chat never dead-ends. iOS universal links and
  Android app links are served from `.well-known`.
- **Landing without a component library for the hero** — a hand-written CSS layer for the
  visual identity, with shadcn/Tailwind primitives only where a real form needs them.
- Static-first public pages: no database on the web side; only the contact form and the
  admin panel talk to the API.

---

## Engineering Decisions Worth Calling Out

- **Pivot on measurements, not taste.** Region counts, isolated cells and color distances
  were measured for every candidate approach — photo pipeline, photo → pixel art at
  64/128/256, two image generators, 64 vs 128 grids, 24 vs 32 colors — before any of
  them became code.
- **Delete the hardest part when it stops paying for itself.** The Python/OpenCV worker
  and RabbitMQ were the most interesting engineering in 1.x; in 2.0 they had no job left,
  so they went — along with the template model, its endpoints and native camera/photo
  permissions. The backend image shrank from 1.04 GB to 465 MB (Prisma CLI moved to a
  one-shot `migrate` service).
- **Fix rules at the source, not in the client.** The future is filtered on the server,
  progress is merge-only, completion is derived — the mobile app can be naive and still
  correct.
- **No game engine.** 2D painting needs no physics or 3D; React Native + Skia is a fraction
  of the complexity of Unity or Godot for the same result.
- **No object storage — yet.** Artworks are ~16 KB of text, progress is 2 KB, finished
  PNGs are rendered on-device and never stored. Object storage is a scale trigger, not a
  launch requirement.

---

## Retrospective: the 1.x Photo Pipeline

Still worth a summary, because it solved real problems:

- **Face-aware quantization** — Haar cascade face boxes got a K-Means weight boost so a
  portrait's face didn't collapse into two muddy tones.
- **Color count as a ceiling** — K-Means centers closer than a CIE76 ΔE threshold were
  merged, with a stricter threshold inside faces.
- **Melt, don't drop** — tiny components were merged into their neighbors so the template
  had no unpaintable holes.
- **Seam-free vector contours** — tracing on a 2× mask, where vertex parity encodes which
  side of a pixel edge it belongs to, gave neighboring regions byte-identical shared edges:
  no hairline gaps, no overlap.
- **Queue-decoupled processing** — NestJS published to a durable RabbitMQ queue, the Python
  worker consumed with `prefetch=1`, and a push notification announced the finished template.

It worked; the photos just didn't make good coloring pages. 2.0 keeps the lesson — measure
the output, not the algorithm — and drops the code.

---

## Infrastructure & Deployment

- **Containerized** backend and web with multi-stage Dockerfiles; one Docker Compose stack
  (API · web · PostgreSQL · one-shot migrate) behind **Traefik v3** for TLS and routing, on a
  dedicated VPS. Pushing to `main` deploys through GitHub Actions.
- **Mobile** ships through EAS (development / preview / production profiles), with OTA
  updates for JS-only changes and R8 minification on Android.

---

## Status

- 🌐 Web — live at [renkify.net](https://renkify.net)
- ✅ iOS — 2.0 live on the [App Store](https://apps.apple.com/app/id6788529357)
- ✅ Android — 2.0 live on the [GooglePlay](https://play.google.com/store/apps/details?id=net.renkify.mobile)

---

<sub>Designed and built by Sertaç Can. Source code is private; this repository is an
architecture case study.</sub>
