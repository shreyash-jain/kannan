# STATUS — living handoff ledger

The "where we are right now" file. Update this **before you step away** — it's what keeps
this whole pack true.

## Handoff protocol

- **Before you start:** read this file top to bottom. Pull `main`. Check "In flight" below
  and the open blockers.
- **While you work:** one unit of work = one branch (`blog-<n>-<slug>` for posts). Keep the
  build green (`npm run build`). Don't touch `postcss.config.mjs`.
- **Before you leave:** update "In flight" and "Recommended next actions", commit, **push
  your branch**, open a PR into `main`. Bump the `Last updated` date below.

## Snapshot (verified 2026-07-16)

> **The repo is the only source of truth.** Blog *titles* get planned in chats and decks and
> are easy to lose track of — a post only exists if there is a
> `src/app/blog/<slug>/page.tsx`. The two lists below are that check, run against
> `origin`. If a title isn't here, it hasn't been built.

### ✅ LIVE on `main` — 12 posts

- **6 founder Stories** (series is **closed** — no new ones): `the-discovery`,
  `the-promise`, `africa`, `the-welcome`, `the-celebration`, `the-future`.
- **6 Guides**: `kruger-from-hazyview`, `panorama-route-from-hazyview`,
  `when-to-visit-kruger-hazyview-month-by-month`, `things-to-do-with-kids-hazyview-kruger`,
  `cost-of-a-kruger-lowveld-week-2026`, and **`under-the-mango-trees`** (merged; its AI hero
  is live and generative-filled to a true 16:9).

Every new post is filed under the **Guide** category — "Guide" is just the label for a blog
post; it need not be a how-to (the mango-grove piece is a narrative filed as a Guide).

### 🚧 BUILT but NOT merged — all sitting on `blog-7-first-light`

| What | Why it matters |
| --- | --- |
| **Revised cost blog** — leaner, R200–R250, no fuel/variable, "week at a glance" summary, things-to-do split out | **Anneli's review changes are NOT live.** `main` still serves the OLD cost blog (no summary, activities menu still inside it). |
| **`things-to-do-around-hazyview`** — the new broad Activities guide | The content Anneli asked to be split *out* of the cost blog. Hub for "things to do in Hazyview"; the kids guide stays the child-specific spoke. |
| **`early-morning-kruger-safari-from-hazyview`** — "First Light" dawn drive | Written; both AI images fixed (generative-filled square→16:9). **Never sent to the owner.** |
| **`.npmrc`** (`legacy-peer-deps=true`) | See blocker 1. |

### ✅ Both former blockers are CLEARED (2026-07-27)

The two blockers this file used to carry — no `.npmrc` on `main`, and Anneli's cost-blog
feedback stranded on a branch — were both resolved when **`blog-7-first-light` merged
(PR #20)**. `main` now has `.npmrc`, the revised cost blog, the Activities guide and the
"First Light" dawn drive, so `main` is **14 posts** and deployable. The section above
(and the 12-post snapshot) is left as written on 2026-07-16 and is now out of date —
re-verify it against `origin/main` before trusting it.

## 📌 Contractor accommodation (2026-09-21/22) — what happened

- Two briefs arrived for the same keyword family: *Contractor accommodation in Hazyview*
  (this chat) and *Discounted accommodation for contractors* (a parallel chat). Both were
  built on `blog-17-contractor-accommodation-hazyview`; PR #39 merged both live on
  2026-09-22. Marketing then chose the pillar and PR #40 removed the other.
- **Live:** `/blog/discounted-contractor-accommodation-hazyview` (pillar; posts 2–5 of the
  series are listed in its header comment as "coming soon"). Rates are "quoted per
  booking" — **Anneli has not confirmed a contractor/long-stay discount rule.**
- **Retired:** `/blog/contractor-accommodation-hazyview` — 301 to the pillar in
  `next.config.ts`. The post itself is recoverable from commit `938f697` if wanted.
- `BlogHero` gained `titleSize="compact"` (on `main` via #39) for long topic-line H1s.
- `preview` is level with `main` as of `6852bf1`.

## In flight

| Work | Branch | State | Next action |
| --- | --- | --- | --- |
| Rental car and airport pickups guide — `rental-car-airport-pickups-hazyview` | `blog-35-rental-car-airport-pickups-hazyview` | **PR #68 open into `main`**; on `preview` (2026-12-26). | Merge only when marketing says publish. Car-hire-led; links to the transfer and cab posts, so keep them distinct. Age, card and deposit rules are from Avis and First Car Rental (checked 2026-12-22). Real farm photos plus one code-built infographic. |
| Search refresh of the affordable camping post (merged earlier in PR #66, live) | `blog-32-affordable-camping-seo` | **PR open into `main`** (2026-12-24). Two links into the post, two sub-headings, two FAQs, shorter description. | Merge only when marketing says publish. |
| Families and groups guide: `beyond-the-safari-hazyview-family-group-holidays` | `blog-30-beyond-the-safari-hazyview` | **PR #62 open into `main`**. On `preview` (2026-12-07). Real farm photos only, about 1,600 words. | Waiting on marketing. Anneli to confirm: camping price, the waterfall safety line, and which breakfast price is current (R60 on facilities, R75 on packages; the post quotes neither). |
| Family camping weekend guide — `family-camping-weekend-hazyview` | `blog-33-family-camping-weekend-hazyview` | **PR #69 merged into `main`** (2026-12-26). | Open: (1) no child camping rate, Anneli to confirm; (2) Phabeni drive time repeats within the post. Already written: do not write a second post on this title. |
| Arrival-day planning guide — `kruger-holiday-starting-in-hazyview` | `blog-34-kruger-holiday-starting-in-hazyview` | **On `preview`** (2026-12-23). Not merged. | Waiting on marketing. About 1,340 words. Real farm photos only. Open: (1) check R140/R692 against the SANParks rate card, which would not open on 2026-12-22; (2) narrow column, may get blank-space feedback; (3) the post says the cost guide predates the November 2026 fee change. |
| Destination celebrations guide — `destination-celebrations-lowveld-farm-events` | `blog-31-destination-celebrations-lowveld` | **PR #63 open into `main`** (2026-12-21). On `preview` at the 2026-12-09 version. | Merge only when marketing says publish. Open: (1) Anneli to confirm whether a marquee can be arranged; (2) about 1,500 words against the ~1,300 default; (3) weddings left out while parked; (4) `preview` still shows the old camping/bed figures until refreshed. |
| "Under the Mango Trees" | merged to `main` | **Done / live** | none |
| Getting-around guide — `getting-around-hazyview-without-a-car` | `blog-24-getting-around-hazyview-without-a-car` | **PR open into `main`** (2026-11-06). On `preview`. All photos are real farm photography. | Owner has not reviewed. Merge only when marketing says publish. Open: (1) it runs about 1,550 words from H1 to the WhatsApp band against the ~1,300 default, so marketing to say whether to cut; (2) the post date is 2026-11-03, so change it in the page and `posts.ts` if it goes live much later; (3) two unused AI images are still on Cloudinary (`car-free-hazyview-hero`, `car-free-kruger-guided-drive`) and are safe to delete; (4) Anneli to confirm the safari package price against the new R692 fee (see `CLIENT.md`). Siblings it links to rather than repeats: `/blog/cab-in-hazyview`, `/transfers`. |
| Perry's Bridge guide — `perrys-bridge-market-hazyview` | `blog-22-perrys-bridge-market-hazyview` | **PR open into `main`** (2026-10-29). On `preview`. Client feedback round 1 done (half-day, honest spa note, real CC photos). | Waiting on marketing's word to publish. Four code-built infographics; three credited CC photos + `poolReal`. |
| Joburg-to-Kruger road-trip guide — `johannesburg-to-kruger-national-park-hazyview` | `blog-19-johannesburg-to-kruger` | **PR open into `main`** (2026-10-13). On `preview`. | Marketing reviewed on preview (two rounds: wider column; scenic Dullstroom–Lydenburg–Sabie route, no Boer War). Merge only when marketing says publish. ~1,300 words; five code-built infographics; two AI off-farm frames (`jhbKrugerEscarpment`, `jhbKrugerFirstMorning`), real farm photos. Quotes R275 single night / R250 2+ nights from `site.pricing`. Scenic-route distances are OSRM estimates between the pinned towns. |
| Revised cost blog + Activities guide + "First Light" + `.npmrc` | `blog-7-first-light` | **Merged (PR #20)** | none — this is what cleared both old blockers. |
| Weddings guide — `wedding-venues-near-kruger-hazyview` | `blog-9-wedding-venues` | **Built, pushed, not merged** | Owner has not reviewed. Note it links to `/blog/where-to-eat-around-hazyview`, which does **not** exist on `main` — that link 404s until the food guide lands. |
| Where-to-stay guide — `accommodation-near-kruger-national-park` | `blog-10-where-to-stay` | **Built, verified, PR open** | Owner has not reviewed. Branched straight off `main`, so it is independent of blog-9 — every link resolves today. |
| Food guide — `where-to-eat-around-hazyview` | `blog-9-wedding-venues` | **Built, pushed, not merged** (this row said "not started" — it was wrong) | Owner has not reviewed it. It ships together with blog-9 as things stand, because both live on that one branch. |
| School-groups guide — `affordable-school-trip-lowveld` | `blog-14-affordable-school-trip-lowveld` | **PR #36 open into `main`** (2026-09-12). On `preview`. | Marketing approved on preview; waiting on the owner. Merge only when marketing says publish. Branched straight off `main` — every dependency (`campingAvenueWide`, `woodenHouseExterior`, `hilltopViewpoint`, `site.capacity.campingPeople`, `/group-functions/school-groups`) already exists there. |
| Milestone-birthday venues guide — `milestone-birthday-venues-kruger-national-park` | `blog-15-milestone-birthday-venues` | **Built, pushed, on `preview`** (2026-09-15) — reached `preview` by cherry-pick (`3a37c89`), same as blog-14, because the `rooms.ts` conflict below is still unsettled. No PR yet. | Marketing reviewed on localhost and asked for the preview link; waiting on their word (then the owner's) before a PR / publish. Branched off `main` at `a824b38` (after blog-14 merged) — every dependency (`venueCovered`, `venueLawnWide`, `campingAvenueWide`, `poolReal`, `pro(5708)`, `pro(5751)`, `eventVenueLd`, `/group-functions/team-family`) exists on `main` and on `preview`. Images are **all real farm photography**: the OpenRouter account had **no credit** on 2026-09-15 (`402 Insufficient credits`), so the three planned off-farm renders (lodge deck, boma, Marloth stoep) were never made — top up the account before the next post that needs generated scenes. |
| Affordable camping vs resorts — `affordable-camping-near-kruger-national-park` | `blog-32-affordable-camping-near-kruger` | **PR open into `main`** (2026-12-19). On `preview`. | Waiting on marketing, then the owner. Sibling of the camping guide below, which owns inside-vs-outside; this one owns "why pay for a resort" and links across. One resort rate only (Kruger Park Lodge, own site, three-bedroom chalet from R5,437, per-unit basis implied, **confirm**); Hazyview Cabanas and ANEW publish no rate. No Kruger daily fee quoted (awaiting Anneli). Real photos only; byline Anneli & Matthew. |
| Camping guide — `camping-near-kruger-national-park` | `blog-20-camping-near-kruger-national-park` | **PR #48 open into `main`**; on `preview`. Revised 2026-10-22 to marketing's feedback. | Waiting on marketing. Now built around inside-Kruger vs just-outside, with a worked cost example (couple, 3 nights, 2 Kruger days: saves R763 SA / R1,867 international). Site rates Pretoriuskop R411–R536, Skukuza R423–R551 (krugerpark.co.za 2026/27); conservation fees SANParks 1 Nov 2026–31 Oct 2027. Camping price R250/two, R180/one (`site.pricing`) — **confirm with Anneli**. AI frames removed; real photos only. `site.tagline` corrected to "30–45 minutes from Kruger's Phabeni gate" (footer, default title). Re-check fees after 31 Oct 2027. |

## ⚠️ `preview` is NOT level with `main` (2026-09-11)

The documented procedure (`CLAUDE.md` → the `preview` branch) says to
`git merge --no-edit origin/main` before merging a post in. **That merge currently
conflicts** and was deliberately aborted, not resolved:

- **Conflict:** add/add in `src/data/rooms.ts`, between the room galleries on `main`
  (PR #35, `80d0014` — "rebuild /stay as a room-by-room photo catalogue") and the
  different set already on `preview` (`ee8c5f2`, `a347355`).
- `main` carries the "second pass, marked on the gallery contact sheets" frames
  (`pro(5964)`, `5965`, `6017`, `6021`, `5986`, `6029`, `6033`, `5956`, `5962`, `6004`,
  `6007`); `preview` carries `lodgeFamilyTwin`, `lodgeCourtyardPatio`, `pro(5771)` and
  `pro(5800)` instead.
- **Resolving it either way silently drops frames Anneli marked**, so it was left alone.
  Per `CLAUDE.md`, a conflict that is not "two posts touching the same index" is a
  stop-and-ask, and the person who owns `feat/rooms-catalogue` should settle it.

So the school-groups post reached `preview` by **cherry-pick** (`6e352fb`), not by merge.
`preview` therefore sits on its own older base plus that one post. **Before the next
preview merge, someone must settle `rooms.ts`** — until then, expect the same conflict.

## 📌 Blog 10 (where to stay near Kruger) — what to know

- **`accommodation-near-kruger-national-park`, branched straight off `main`.** Unlike
  blog-9 it has no branch dependencies: its five in-body internal links (`/stay`,
  `/camping`, `/blog/kruger-from-hazyview`, `/blog/panorama-route-from-hazyview`,
  `/blog/cost-of-a-kruger-lowveld-week-2026`) and both "Keep reading" cards all resolve
  on `main` today.
- **Five external links across five domains** (sanparks.org, krugerpark.co.za,
  kmiairport.co.za, mpumalanga.com, sa-venues.com), each repeated in the Sources block.
- **Imagery is a deliberate mix.** Five dedicated AI frames (`stay-near-kruger-arrival`
  → hero, `kruger-rest-camp-dusk`, `hazyview-base-aerial`, `predawn-kitchenette-coffee`,
  `farm-braai-mixed-group`) cover scenes no on-site camera can reach; every source render
  is square, so each slot uses `c_pad,ar_16:9,b_gen_fill`. **What the guest actually
  books stays real photography** — `lodgeRoom`, `lodgeKitchen`, `campingGround`,
  `poolSunset`. Prompts and two small AI text artefacts are logged in
  `docs/blog-10-image-prompts.md`.
- **Unreviewed by the owner.** It quotes **from R250 pps** and the capacity numbers from
  `site.ts`, and states plainly that we are **not set up for pets** (`petsAllowed: false`)
  — worth confirming both with Anneli before it goes live.

## Owner feedback log (Anneli) — what she has actually asked for

Keep this current; it is the record of what the client wants, so nobody has to re-listen to
voice notes.

- **2026-07-08 (typed):** the cost blog is *"very cost focused"* → make it **leaner**;
  accommodation **R200–R325** (Aadi later tightened this to **R200–R250** — use R200–R250);
  **leave out variable stuff like fuel**; add a bottom **summary: Accommodation / Travel /
  Activities / Food**. ✅ done (on `blog-7-first-light`).
- **2026-07-15 (voice note):** the cost blog mixed **cost AND things to do** → **split it**.
  (1) edit the cost blog to be **purely cost**; (2) **create the Activities guide** from the
  content that was in it, using her "Hazyview Activities – 5 Day Guide" list, and *"make it
  broad"*; (3) then a **Food** blog. That is **1 edit + 2 new blogs** — she specified nothing
  else. ✅ (1) and (2) done; (3) outstanding.
- **Standing rule:** Hazyview is **not** a malaria area. Never frame malaria as a
  farm/Hazyview risk; scope any mention to inside Kruger only.

## Standing decisions (settled — don't re-litigate)

- **Deploy = Cloudflare Pages**, not Vercel (the root README's "Vercel" line is stale).
  `@cloudflare/next-on-pages`, output `.vercel/output/static`, `nodejs_compat`. *(2026-06)*
- **Media = Cloudinary** (cloud `dprx4pret`, folder `kanaan/`); originals are **not**
  committed (25 MiB Cloudflare per-asset cap; video sources moved out of `public/`). *(2026-06)*
- **CTAs are WhatsApp-first** via `wa.me` deep-links; no server booking form. *(scaffold)*
- **One blog per branch, merged via PR**; posts shipped one at a time, not batched. *(observed cadence)*
- **`postcss.config.mjs` stays tracked and plugin-only** — required for CSS. *(2026-06, commit `86729f2`)*
- **Voice = Anneli's warm SA register**; Hazyview is not malaria — scope malaria to Kruger
  only. *(owner corrections)*
- **Journal (Story) series is CLOSED at its 6 chapters.** Every new post ships under the
  **Guide** category — used simply as the label for blog posts; a "Guide" need not be a
  how-to (a narrative blog like "Under the Mango Trees" is filed as a Guide). No new
  `category: "story"` / chapter-numbered posts. *(owner, 2026-07-07)*
- **Prices/fees in guides are dated 2026 and cite Sources** with a "verify live" note. *(guide convention)*

## Security remediation — status (incident: postcss.config.mjs build-time RCE)

**DONE 2026-07-06/07 — git side complete:**
- Infected blob purged from **all** history with `git filter-repo`; now unreachable from
  every ref and gone from the local object DB (only the two clean postcss blobs remain).
  `npm run build` still passes on the rewritten tree.
- No repo-level injector persistence (no active hooks, no `core.hooksPath`, no aliases,
  clean `package.json` scripts, no other obfuscated payloads in tracked source).
- **`origin/main` force-pushed clean** (`76df683`→`737e0a9`; lease held) and the six
  merged/stale branches (blog-2..5, refinement, accommodation-photos-galleries) **deleted**
  on GitHub and locally. `origin` now has only clean `main` (+ GitHub's pull refs).
- Full-ref backup bundle + ref map saved off-repo (session scratchpad).

**STILL REQUIRED (owner / external — cannot be done from the repo):**
1. **Rotate secrets regardless of the purge** — exposed 2026-05-12 → 06-12, so removing the
   code does not un-expose them: `CLOUDINARY_URL` (Cloudinary API secret), Cloudflare Pages
   build-env secrets, any GitHub PAT / SSH / npm tokens.
2. **GitHub retention:** the infected commits survive only in immutable pull refs
   **`refs/pull/3/head` … `refs/pull/14/head` (PRs #3–#14)** until GitHub garbage-collects.
   Ask GitHub Support to GC/purge if the SHA must be fully dead. (Branch tips are all clean.)
3. **Redeploy** Cloudflare Pages from clean `main`.
4. **Audit dev-machine VS Code extensions** (suspected original injector).

## Open blockers / decisions pending

- **Exact farm GPS** for `site.geo` and the true upper `priceRange` in `organizationLd()`
  are still placeholders (`TODO(anneli)`). Confirm with the owner.

## Standing decision — production domain

**`https://kanaanguestfarm.com` is the permanent production domain** (confirmed by owner
2026-07-06). It is already set in `src/lib/site.ts` (`site.url`), which drives canonical
URLs, OpenGraph, sitemap and JSON-LD. Do not change it.

## Recommended next actions (in order)

1. **Owner:** force-push the cleaned branches + rotate the exposed secrets (see above) —
   highest priority.
2. Delete the stale `accommodation-photos-galleries` branch once confirmed redundant.
3. Ship the next Guide (Logistics/Planning segment) per `BLOG_PLAYBOOK.md`.
4. Confirm the remaining placeholders: farm GPS, `priceRange`.

---

*Last updated: 2026-11-06*
