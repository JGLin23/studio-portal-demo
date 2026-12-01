# Writing service, chat and photo sales — demo

[![CI](https://github.com/JGLin23/writing-service-demo/actions/workflows/ci.yml/badge.svg)](https://github.com/JGLin23/writing-service-demo/actions/workflows/ci.yml)
[![Live demo](https://img.shields.io/badge/live-demo-brightgreen)](https://writing-service-demo.vercel.app)

A student team built a photography-sales and writing-services website for a real client — an
artist and writer — as a university industry project. The original runs on CakePHP 5, PHP and
MySQL. This repository is a standalone **Next.js + React + TypeScript** demo of the three
parts I built, running on mock data in the browser.

**Live demo: <https://writing-service-demo.vercel.app>**

![The two sides of one conversation: client page on the left, admin page on the right](demo/docs/chat.png)

## My three parts

1. **Writing service and admin dashboard.** Clients request writing, editing or proofreading.
   The admin manages every request from one dashboard, with stats, live search and filters,
   status updates and payment requests.
2. **Client–admin chat.** Every request has its own conversation. The client page checks for
   new messages every 10 seconds, and admin replies are sent over AJAX without a page reload.
3. **Photo sales with watermarking.** A gallery of limited-edition prints. Every uploaded photo
   is watermarked along both diagonals before the shop shows it; the algorithm is ported from
   PHP GD to the Canvas API.

![The demo homepage](demo/docs/home.png)

## Why a demo and not the original

The original is a team project on a real client's domain, with their MySQL schema, Stripe keys
and Cloudflare R2 bucket. Two reasons this repo is a rebuild rather than the original code:

- **It shows only what I wrote.** The cart, checkout, orders, coaching services, calendar
  booking and two-factor login were built by teammates, so they aren't here — no ambiguity
  about which part of a team project is mine.
- **It runs anywhere, with no secrets.** No database, no logins, no API keys, no `.env`.

What carries over is what isn't made up: the screens and flows, the validation rules, the
message and status texts, the payment-request flow, and the watermark algorithm.

## Run locally

```bash
cd demo
npm install
npm run dev
```

Open <http://localhost:3000>. Requires Node.js 20.9 or newer.

| Script | What it does |
| ------ | ------------ |
| `npm run dev` | Dev server |
| `npm test` | Unit tests (Vitest) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run build` | Production build |

A 2-minute walkthrough and a full list of what is real and what is mocked are in
[`demo/README.md`](demo/README.md).

## Tests

`npm test` runs 26 tests over the parts with a rule worth pinning down:

| File | What it covers |
| --- | --- |
| `demo/src/lib/actions.test.ts` | Request validation: required fields, the 100/200/1000-character limits, PDF/Word uploads only |
| `demo/src/lib/watermark.test.ts` | The watermark string padding from the PHP original (10 spaces, each inner space ×15), JPEG-only upload guard |
| `demo/src/lib/format.test.ts` | The PHP-compatible money, date and file-size formatting the screens depend on |
| `demo/src/lib/ids.test.ts` | `R-XX12345` request ids, including collision retry |

CI runs typecheck, tests and a production build on every push and pull request.

## The interesting bits

- **The chat is a polling design, on purpose.** The client page re-reads the conversation every
  10 seconds because that's what the original did; the admin page has no polling and uses AJAX
  on send. The demo reproduces that asymmetry instead of "improving" it, because the point is
  the behaviour of the real thing.
- **The watermark is a port, not a reimplementation.** `demo/src/lib/watermark.ts` keeps the
  PHP code's geometry: pad the text, binary-search the largest font size whose bounding box
  fits 88% of the diagonal, then draw it once along each diagonal. The font file is the same
  one the PHP project ships (M PLUS Rounded 1c, SIL OFL).
- **Two bugs in the original are documented, not silently fixed.** `demo/README.md` records the
  un-rewound response body that breaks the 10-second refresh, and the "New" badge that never
  appears — both found while porting, with the reason.
- **Money and dates are formatted the way the PHP app formatted them**, including
  `$this->Number->format()` and `M d, Y H:i`, so the demo reads the same as the screenshots the
  client signed off.

## What's mocked

MySQL (`localStorage`, shared across tabs), emails (in-app notices), Stripe (a mock checkout
with no card details), Cloudflare R2 and `webroot/img` (IndexedDB), and logins (fixed demo
users). All people, requests and artworks are fictional; the sample artworks are generated in
the browser.

## Built with AI assistance

This was rebuilt with Claude (Anthropic's coding assistant) in the loop: I specified the
behaviour to reproduce, made the judgement calls about what to keep and what to cut, and
reviewed and ran every change before committing. The commit trailers say so already; saying
it here is more useful than leaving a reader to wonder.
