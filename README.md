# Renkify — Turn Your Photos into Paint-by-Numbers

🇬🇧 English · 🇹🇷 [Türkçe](README.tr.md)

> Coloring app that converts any photo into a paint-by-numbers template — a computer-vision
> pipeline turns pixels into numbered vector regions you color on your phone.

🌐 **Live:** [renkify.net](https://renkify.net) &nbsp;·&nbsp;
🍎 **App Store:** coming soon &nbsp;·&nbsp;
🤖 **Google Play:** coming soon

> **About this repository.** This is a **case study / architecture write-up** of an app I
> designed and built end-to-end (image pipeline, backend, web and mobile). The product
> source is private; this document describes the system design and the engineering
> decisions behind it — without exposing proprietary code.
>
> **One exception:** [`web/`](web/) contains the **real source of the public landing site**
> ([renkify.net](https://renkify.net)) — the marketing page, its legal pages and the share
> redirect. It is here **for reading, not for running** — a partial copy that does not
> install or build as-is. Backend, image pipeline and mobile source are not included.

---

## The Problem

Coloring apps ship a fixed catalog: you color someone else's drawings. Renkify inverts
that — **your own photo is the template.** Point the camera at your dog, your kid, a
holiday snapshot, and a few seconds later you get a real paint-by-numbers sheet: flat
color regions, each stamped with a number, each tappable.

That is harder than it sounds. A photo is a continuous gradient; a coloring template is a
finite set of clean, closed, paintable areas. Getting from one to the other means deciding
**how many colors**, **where the boundaries are**, and **which details survive** — and
getting any of those wrong produces something unplayable: a muddy face, hairline white
seams between regions, or two palette swatches nobody can tell apart.

---

## Key Features

- **Photo → template** — shoot with the camera or pick from the gallery; the image is
  processed server-side and comes back as a numbered vector template.
- **Async processing with push** — the upload returns immediately; a push notification
  fires when the template is ready, so the app doesn't hold the user hostage to a spinner.
- **Paint-by-number canvas** — Skia-rendered, vector-sharp at every zoom level: pinch-zoom
  up to 8×, pan with bounded margins, tap to fill, **long-press to pick** the color under
  your finger.
- **Guidance without hand-holding** — unpainted regions of the selected number are
  highlighted; region numbers scale to the inscribed radius of their own area so they never
  overflow or collide.
- **Palette variants** — pastel and vivid palettes derived from the template's own colors,
  unlocked with a rewarded ad.
- **Booster** — a rewarded ad auto-fills five regions when you're stuck on the tiny ones.
- **Feel** — haptics, sound effects (toggleable), confetti on completion.
- **Save & share** — export the finished piece to the photo library or share it as a PNG,
  rendered on-device from the template plus your painted regions.
- **Share templates** — every template gets a share token with a **web link, deep link and
  QR code**; opening it on a phone with the app installed jumps straight into the canvas.
- **Sessions** — invite friends to color the same template; everyone paints their own copy
  and the session closes when all participants finish.
- **Library** — your templates and your works-in-progress, resumable across devices.
- **Auth** — email/password, Google and Apple Sign-In.
- **Localization** — full Turkish & English (TR/EN), device language auto-detected.

---

## System Architecture

**One repository, four independent apps.** No Turborepo, no shared package — the folders
have separate toolchains and share no code, so monorepo tooling would have been
overhead without a payoff.

```
renkify/
├── backend/                 NestJS REST API  ── PostgreSQL · RabbitMQ
│   └── python-service/      FastAPI + OpenCV image pipeline (internal only)
├── web/                     Next.js landing site + share redirect
└── mobile/                  Expo (React Native) iOS/Android app
```

```
                 ┌────────────────────┐
   iOS / Android │   Expo mobile app  │──┐
                 └────────────────────┘  │   Bearer access token
                    Skia canvas          │   (refresh in Keychain/Keystore)
                    on-device PNG        │
                                         │        ┌──────────────────────────┐
                 ┌────────────────────┐  │        │   NestJS REST API        │
   Browser       │  Next.js web app   │──┼─HTTPS──│  · Auth (web + mobile)   │
                 │  landing · legal   │  │        │  · Templates / Coloring  │
                 │  share/[token]     │  │        │  · Sessions              │
                 └────────────────────┘  │        └────┬────────────────┬────┘
                                         │             │                │
                                         │        ┌────┴─────┐   ┌──────┴──────┐
                                         │        │ Postgres │   │  RabbitMQ   │
                                         │        └──────────┘   └──────┬──────┘
                                         │                       durable │ queues
                                         │        ┌─────────────────────┴────┐
                                         └────────│  Python worker           │
                                                  │  OpenCV · scikit-learn   │
                                                  │  photo → numbered SVG    │
                                                  └──────────────────────────┘
```

The Python service has **no public route** — it is reachable only from the internal
Docker network, and only over the queue.

---

## Tech Stack

| Layer | Stack |
|---|---|
| **Backend** | NestJS 11, TypeScript, Prisma + PostgreSQL 16, RabbitMQ (amqplib), JWT + Passport, Winston, Swagger, Helmet, Throttler |
| **Pipeline** | Python, FastAPI, OpenCV (headless), NumPy, scikit-learn, pika |
| **Web** | Next.js 16 (App Router), React 19, next-intl, TanStack Query, Zustand, Tailwind CSS 4 |
| **Mobile** | Expo 56 + React Native 0.85, expo-router, **React Native Skia**, Reanimated 4, Gesture Handler, TanStack Query, Zustand, i18next, AdMob |
| **Infra** | Docker (multi-stage), Docker Compose, Traefik v3 (TLS), Contabo VPS, Sentry, EAS Build/Submit/Update |

---

## The Image Pipeline

This is the part of the product that isn't a CRUD app. A photo goes in, a numbered,
gap-free, paintable SVG comes out.

```
decode → resize (1024px) → bilateral smooth → face detection
       → weighted K-Means (LAB) → ΔE merge → small-component melt
       → connected components → pixel-edge contours → SVG + preview PNG
```

**1. Preprocess.** Decode with a hard byte cap, downscale the long edge to 1024px, then a
bilateral filter — it flattens noise while keeping edges, which is exactly what a
region-based template wants.

**2. Face-aware weighting.** Global K-Means spends its clusters where the pixels are, and
in a portrait that's the background: faces collapsed into two or three muddy tones. A Haar
cascade finds faces, the boxes are grown to catch hair, ears and neck, and those pixels get
a **weight boost sized so the face pulls ~60% as hard as the entire rest of the image** —
capped so a full-frame close-up can't starve the background of clusters.

**3. Quantization in LAB, not RGB.** Perceptual space, so visually identical tones land in
the same cluster and visibly different ones don't. K-Means is fit on a 150k-pixel sample
and then predicted over the full image.

**4. The color count is a ceiling, not a quota.** K-Means always returns exactly *k*
centers, so an image with ~8 real tones came back with near-duplicate swatches — two
numbers the player cannot tell apart, splitting one visual area at random. Clusters closer
than a **CIE76 ΔE threshold** are merged pairwise (weighted by pixel count, so a large area
isn't dragged toward a speck), with a **stricter threshold inside faces** — skin shading
lives in small steps and merging them away undoes step 2. A floor keeps a foggy,
low-contrast photo from collapsing into three washes.

**5. Melt, don't drop.** Quantization leaves thousands of crumbs. Dropping them left
unpaintable white holes, so sub-threshold components are melted into their most common
neighbor instead, iterating until stable — the label map covers the plane with no gaps.
Inside face boxes the threshold drops so eyes, brows and lips survive as real regions.

**6. Seam-free contours.** `findContours` traces through the *centers* of boundary pixels,
leaving a half-pixel strip owned by nobody — invisible at 1×, a white seam when zoomed.
Dilating the mask just moves the bug (now neighbors overlap and the wrong color bleeds
across). The fix: trace on a 2× mask, where each vertex's **parity encodes which side of the
pixel edge it belongs to**, then snap coordinates to the half-pixel grid. Two neighbors
walking the shared edge from opposite directions land on **byte-identical coordinates** —
no gap, no overlap.

That constraint is also why there is **no contour simplification**. `approxPolyDP` is
lossy: applied per region it produces different results for the two sides of a shared edge
(measured: ~0.27% of pixels left uncovered at ε=0.8), and applied once per shared edge the
simplified arcs cross each other and open new holes. The size savings were recovered
losslessly instead — see below.

**7. SVG assembly.** Each region writes one `<path>` with `fill-rule="evenodd"` (so
enclosed regions stay open as holes), its own stroke, and data attributes carrying label,
number, and the **pole of inaccessibility** — the center of the largest inscribed circle,
computed with a distance transform, because a centroid falls *outside* concave regions and
numbers were landing on top of each other. Two lossless size wins: axis-aligned steps are
written as `H`/`V` instead of `L x y` (halving the coordinates, since pixel-edge contours
are almost entirely axis-aligned), and the separate full-geometry "outline" path — which
was a byte-for-byte duplicate making up ~40% of the file — was deleted in favor of
per-region strokes. The result is smaller than the old *simplified* output.

**8. Preview PNG.** The mobile library used to render a full SVG per card — hundreds of
paths parsed on the JS thread, ~776KB per list item. The pipeline now also emits a 400px
raster built directly from the label map and palette (borders = "differs from right/bottom
neighbor"), at roughly **1/20th the payload**, with no vector renderer needed server-side.

---

## Backend Design Highlights

- **Queue-decoupled processing** — the API publishes to a durable RabbitMQ queue and
  returns immediately; the Python worker consumes with `prefetch=1` and publishes back to a
  result queue. Both sides auto-reconnect with backoff, and publish failures are surfaced
  rather than silently dropped, so a broker restart doesn't lose a user's upload.
- **Dual-mode authentication** — one backend, two client token transports: mobile keeps a
  refresh token in the device secure store (401 → transparent refresh-and-retry), web uses
  an **httpOnly refresh cookie** (XSS-safe). Social login via Google & Apple on both.
- **Server-authoritative coloring** — painted region IDs and the selected palette variant
  live on the server, one row per user per template (upsert). Progress survives reinstalls
  and follows the user across devices.
- **Nothing heavy is stored.** The original photo is never persisted (smaller privacy
  surface), the finished artwork PNG is never persisted — the client re-renders it from the
  template plus painted regions, and produces the PNG only at the moment of share/download.
- **Sharing** — every template carries a share token that expands into a web link, a
  deep link and a server-generated QR code; the web app's `/share/[token]` route bridges
  people who don't have the app yet.
- **Push notifications** — template-ready, session invite, and coloring-completed events;
  notification failures never block the main request path.
- **Cross-cutting concerns** — standardized response envelope, pagination interceptor,
  global validation, centralized exception filter with structured Winston logging (5xx
  forwarded to Sentry), rate limiting, Helmet, compression, Swagger.
- **Conditional Sentry** — wired into all three apps but **DSN-gated**: with no DSN it is a
  complete no-op, so the integration merges safely before credentials exist.

---

## Mobile Design Highlights

- **The canvas is Skia, not SVG.** Region paths are parsed once into Skia paths; zoom and
  pan are a `Group` transform, so the artwork stays vector-sharp at 8× instead of
  pixelating a raster. Gestures run on the UI thread via Reanimated + Gesture Handler.
- **Interaction details that took iterations** — long-press-to-pick-color, a resting zoom
  slightly below contain-fit so the artwork isn't flush against the bezel, pan bounds with
  a margin ratio so edge regions aren't trapped under the user's thumb, and number font
  sizes derived from each region's inscribed radius.
- **Backward-compatible template parsing** — the SVG format changed twice (numbers, then
  per-region strokes); the parser matches new and legacy shapes so templates generated
  months ago still open.
- **Server state vs. app state** — TanStack Query for API data (including polling a
  template's processing status), Zustand for session and preferences (language, theme,
  sound), persisted to the secure store.
- **Monetization** — AdMob interstitial after a completed coloring, rewarded ads for
  palette variants and the region booster. No paywall.
- **Distribution** — EAS Build/Submit with `runtimeVersion: fingerprint`, plus **EAS Update**
  for OTA JS releases; updates are published through a script that injects the build
  profile's env, because a bundle missing `EXPO_PUBLIC_API_URL` would otherwise silently
  point production at localhost. The client now throws loudly instead.
- **Tablet-aware layout** and light/dark theming with a centralized palette, spacing and
  typography scale.

---

## Web Design Highlights

- Next.js 16 App Router with `[locale]` routing (next-intl) — landing, legal pages
  (privacy, terms, cookies, KVKK), contact form, and the share redirect bridge.
- **Share bridge** — `/share/[token]` is what a shared template link opens on a device
  that can't resolve the deep link itself: it attempts the `renkify://` handoff on mount
  and falls back to a "get the app" page, so a link shared in a chat never dead-ends.
- **Landing built without a component library for the hero** — a hand-written CSS layer
  (`landing.css`) for the pastel identity, with shadcn/Tailwind primitives only where a
  real form (contact) needs them. Scroll reveals are IntersectionObserver-driven.
- Static-first: no database on the web side, so the public pages render without touching
  the API; only the contact form posts to the backend.
- One Next.js project instead of the originally planned separate repos: one deploy, one
  Traefik route, no subdomain — the right size for the project.

---

## Engineering Decisions Worth Calling Out

- **Python for vision, Node for orchestration.** OpenCV in JavaScript isn't mature.
  NestJS orchestrates, Python does the pixels, RabbitMQ is the seam — and the Python
  service stays off the public internet entirely.
- **No game engine.** 2D coloring needs no physics or 3D; React Native + Skia is a fraction
  of the complexity of Unity or Godot for the same result.
- **No object storage — yet.** Cloudflare R2 was designed in and then deliberately deferred:
  there's no asset catalog to host (users bring their own photos), SVGs are text and live in
  the database, and neither source photos nor result PNGs are stored at all. R2 is a
  *scale trigger*, not a launch requirement — the migration path is one function.
- **Correctness over compression, then compression without loss.** The seam bug forced
  contour simplification out; rather than accept the size regression, the duplicated
  outline path and redundant coordinates went instead — ending up smaller than before.
- **Tunable without a deploy.** Every pipeline threshold (color ceiling, ΔE limits, face
  weights, minimum region areas, stroke width) reads from an environment variable, so
  tuning against real photos doesn't require a rebuild.

---

## Infrastructure & Deployment

- **Containerized** backend, web and Python worker with multi-stage Dockerfiles; a single
  Docker Compose stack (API · web · worker · PostgreSQL · RabbitMQ) fronted by **Traefik v3**
  for TLS and routing, on a dedicated VPS.
- **Mobile** shipped through EAS (development / preview / production profiles), with OTA
  updates for JS-only changes.

---

## Status & Roadmap

- 🌐 Web — live at [renkify.net](https://renkify.net)
- 🚧 iOS — in TestFlight, App Store submission in progress
- 🚧 Android — build in progress, Play Store submission next

---

<sub>Designed and built by Sertaç Can. Source code is private; this repository is a
non-code architecture case study.</sub>
