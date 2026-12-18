import Image from "next/image";
import Link from "next/link";
import { Section, Eyebrow, H2 } from "@/components/Section";
import { CTA } from "@/components/CTA";
import { JsonLd } from "@/components/JsonLd";
import { img } from "@/lib/images";
import { pro } from "@/data/proPhotos";
import { articleLd, faqLd, eventVenueLd } from "@/lib/jsonld";
import { createBlogPostMetadata } from "@/lib/blog";
import { site, whatsappLink } from "@/lib/site";
import {
  TLDR,
  StatGrid,
  NumberedList,
  ClosingBlock,
  WhatsAppCTA,
  BlogHero,
  Sources,
} from "@/components/blog/Blocks";

// ---------------------------------------------------------------------
// SEO focus (search-optimised Guide, brief from marketing, Dec 2026):
//   • Focus keyword:  destination celebrations in the Lowveld
//   • Secondary:      farm-style events in the Lowveld · event venues in
//                     Hazyview · outdoor event venues in the Lowveld ·
//                     private event venues in Hazyview · group
//                     accommodation in Hazyview · celebration venues near
//                     Kruger National Park · destination events in
//                     Mpumalanga
//
// H1 and tab title are marketing's supplied topic line, verbatim.
//
// WEDDINGS ARE LEFT OUT ON PURPOSE. Anneli parked all wedding content on
// 2026-09-01 (the /weddings page and both wedding posts came down). The
// brief had a wedding section and a "farm wedding venues in Mpumalanga"
// keyword; both are dropped. To bring weddings back, add them to the
// "what can you celebrate" section and restore the keyword.
//
// Corrections to the brief:
//   1. "100–150 guests with the camping ground" is not a seated figure.
//      We seat 60 under cover and 100 with a marquee; we can sleep about
//      50 in beds plus up to 80 camping (about 130).
//   2. Check-out is by 10:00 and quiet hours start at 23:00 — both said
//      plainly, because a "relaxed Sunday" has a clock on it.
//   3. Kanaan Transfers is one four-seater, so it is not a guest shuttle.
//   4. "Growing appeal of farm events": no figure could be sourced, so the
//      section argues from what a farm gives you and claims no trend.
//   5. Brief links carried ?utm_source=chatgpt.com (stripped), and
//      "Explore the Lowveld" pointed at the homepage (now /the-land).
//
// Weather is described qualitatively (summer afternoon storms, dry
// winter) and linked to the month-by-month almanac; no figures quoted.
// No Kruger fee is quoted: fees reset 1 November and the 2026/27 rate is
// awaiting Anneli's confirmation (see CLIENT.md).
//
// Siblings linked rather than repeated: milestone-birthday venues,
// year-end functions, kids' birthday, airport transfers.
//
// Imagery: real Kanaan photographs only, no AI renders.
// ---------------------------------------------------------------------

const datePublished = "2026-12-09";
const slug = "destination-celebrations-lowveld-farm-events";
const headline =
  "Planning a Destination Celebration in the Lowveld? Discover the Charm of Farm-Style Events";

const linkCls =
  "font-medium text-ochre underline decoration-ochre/50 underline-offset-4 hover:text-ochre-deep";
const h3Cls = "mt-8 mb-3 font-display text-xl text-forest-deep md:text-2xl";

function A({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkCls}>
      {children}
    </a>
  );
}

const faqs = [
  {
    q: "What are the best venues for destination celebrations in the Lowveld?",
    a: "Private-reserve lodges suit a dozen guests with money set aside, estates near White River suit full function packages, and a farm suits a bigger group that wants space and a low bill.",
  },
  {
    q: "Why choose a farm-style venue for a special event?",
    a: "Space and time. Guests can spread out, find a quiet corner and sleep on site, so the celebration runs across a weekend instead of ending when the chairs are stacked.",
  },
  {
    q: "How many guests can Kanaan Guest Farm accommodate for events?",
    a: `The covered venue seats ${site.capacity.wedding.indoor}, or about ${site.capacity.wedding.withMarquee} with a marquee. Around ${site.capacity.sleepingTotal} sleep in beds and up to ${site.capacity.campingPeople} can camp. Confirm numbers with us for your date.`,
  },
  {
    q: "Does Kanaan Guest Farm offer accommodation for event guests?",
    a: `Yes: lodge rooms, twin rooms, an ${site.capacity.backpackersBeds}-bed backpackers room and camping. Rooms are from R${site.pricing.fromZAR} per person sharing for two nights or more, R${site.pricing.singleNightZAR} for one night.`,
  },
  {
    q: "Can you host a multi-day celebration at a farm-style venue?",
    a: "Yes, Friday to Sunday is how we like it. Exclusive use of the farm is possible, subject to dates.",
  },
  {
    q: "Is Kanaan Guest Farm suitable for corporate events and family gatherings?",
    a: "Both, as long as you do not need a package. We have no décor, coordinator or corporate programme; we bring the space, the kitchen, the braai and the hosts.",
  },
];

export const metadata = createBlogPostMetadata({
  slug,
  title: "Planning a Destination Celebration in the Lowveld? Discover Farm-Style Events",
  description:
    "Planning a destination celebration in the Lowveld? Discover the charm of farm-style events, peaceful surroundings and group stays at Kanaan Guest Farm.",
  image: pro(6052),
  datePublished,
  category: "guide",
});

export default function DestinationCelebrationsLowveldPage() {
  return (
    <>
      <JsonLd
        data={articleLd({
          headline,
          description:
            "A planning guide to destination celebrations in the Lowveld from the family who run Kanaan Guest Farm in Hazyview: why a farm works for a weekend celebration, what the venue seats and sleeps, the house rules, a Friday-to-Sunday plan, and what we do not offer.",
          path: `/blog/${slug}`,
          image: pro(6052).src,
          datePublished,
        })}
      />
      <JsonLd data={faqLd(faqs)} />
      <JsonLd
        data={eventVenueLd({
          name: "Kanaan Guest Farm — farm-style celebrations & group weekends",
          description: `A covered, open-sided venue seating ${site.capacity.wedding.indoor} (${site.capacity.wedding.withMarquee} with a marquee) on a fenced, family-run guest farm in Hazyview, with around ${site.capacity.sleepingTotal} beds under roof and camping for ${site.capacity.campingPeople}. ${site.distances.krugerGateMinutesMin}–${site.distances.krugerGateMinutesMax} minutes from the Kruger National Park gates.`,
          path: "/group-functions",
          image: img.venueLawnWide.src,
          maximumAttendeeCapacity: site.capacity.wedding.withMarquee,
        })}
      />

      <article>
        <BlogHero
          image={pro(6052).src}
          alt="Farm-style event venue in Hazyview at Kanaan Guest Farm: a long open-sided roof under mango trees, with the Lowveld valley beyond."
          eyebrow="Guide · Celebrations in the Lowveld"
          title={headline}
          titleSize="compact"
          intro="A celebration on a farm is really a weekend. Here is how a destination celebration in the Lowveld works on a family farm in Hazyview: the space, the beds, the house rules, and what we cannot do for you."
          byline="Anneli & Matthew"
          datePublished={datePublished}
          readingMinutes={6}
        />

        <Section className="pb-0!">
          <div className="prose-kanaan mx-auto max-w-5xl [&>aside]:mb-4">
            <TLDR
              items={[
                "A destination celebration in the Lowveld works best as a weekend: arrive Friday, celebrate Saturday, a short slow morning on Sunday.",
                `Kanaan seats ${site.capacity.wedding.indoor} under cover and about ${site.capacity.wedding.withMarquee} with a marquee. About ${site.capacity.sleepingTotal} sleep in beds, up to ${site.capacity.campingPeople} camp.`,
                "House rules: quiet hours from 23:00, no alcohol at the pool, check-out by 10:00. Otherwise bring your own drinks.",
                `Rooms from R${site.pricing.fromZAR} per person sharing (2+ nights). No décor, coordinator or package.`,
              ]}
            />
            <p>
              Picture a Friday at four o&rsquo;clock. Three cars from
              Johannesburg turn off the R40 and through our gate, four and a
              half hours after they left, and the first thing anybody does is
              look for a chair in the shade. Nobody is thinking about the party
              yet. That hour, we have learned, is what a destination
              celebration is for.
            </p>
            <p>
              We are Anneli and Matthew, and we run Kanaan Guest Farm in
              Hazyview. This guide covers planning a destination celebration in
              the Lowveld: what a farm gives you, what it asks in return, and
              how to lay out the weekend. We have a venue to fill, so we will
              be plain about where we fit and where we do not.
            </p>
          </div>
        </Section>

        <Section className="pb-0!">
          <div className="prose-kanaan mx-auto max-w-5xl">
            <H2 className="mb-4">
              Why choose the Lowveld for your next destination celebration?
            </H2>
            <p>
              Because the trip is half the present. Kruger&rsquo;s Phabeni and
              Numbi gates are {site.distances.krugerGateMinutesMin}–
              {site.distances.krugerGateMinutesMax} minutes from Hazyview, the
              airport is {site.distances.kmiaMinutes} minutes away, and the{" "}
              <Link href="/blog/panorama-route-from-hazyview" className={linkCls}>
                Panorama Route
              </Link>{" "}
              starts up the hill. A guest who grumbles about a long drive to a
              party will make it for a party and a day in the bush.
            </p>
            <p>
              The honest costs: it is four and a half hours from Johannesburg,
              a lot to ask of an eighty-year-old, and summer brings afternoon
              thunderstorms, so outdoor plans need a roof. Winter is dry and
              the easy season; our{" "}
              <Link
                href="/blog/when-to-visit-kruger-hazyview-month-by-month"
                className={linkCls}
              >
                month-by-month guide
              </Link>{" "}
              has the detail.
            </p>
          </div>
        </Section>

        <div className="mx-auto my-10 max-w-5xl px-5 lg:px-8">
          <div className="grid gap-4 md:grid-cols-2">
            <figure>
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
                <Image
                  src={img.venueShadeLawn.src}
                  alt="Farm-style event venue in Hazyview: the open lawn at Kanaan Guest Farm under the mango trees, with the covered venue along one side."
                  fill
                  sizes="(min-width: 1024px) 512px, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-center text-xs text-muted">
                The lawn beside the covered venue, photographed as it is.
              </figcaption>
            </figure>
            <figure>
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
                <Image
                  src={img.venueTables.src}
                  alt="Under the covered venue at Kanaan Guest Farm: long tables, bar tables and picnic seating in the shade."
                  fill
                  sizes="(min-width: 1024px) 512px, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-center text-xs text-muted">
                Under the roof: long tables, a bar counter and a games corner.
              </figcaption>
            </figure>
          </div>
        </div>

        <Section className="pb-0!">
          <div className="prose-kanaan mx-auto max-w-5xl">
            <H2 className="mb-4">Why a farm, and not a function room?</H2>

            <h3 className={h3Cls}>Room to spread out</h3>
            <p>
              A function room has one mood. A farm has several: a covered table
              for the long dinner, a lawn for the children, a viewpoint for the
              cousin who needs ten minutes alone, a pool for the afternoon.
            </p>

            <h3 className={h3Cls}>A weekend, not an evening</h3>
            <p>
              When everyone sleeps on the property, nobody is looking for their
              car keys at ten. The evening ends when the fire does, and the
              relatives who flew in are still around at breakfast.
            </p>
          </div>
        </Section>

        <Section className="pb-0!">
          <div className="prose-kanaan mx-auto max-w-5xl">
            <H2 className="mb-4">What can you celebrate at a farm-style venue?</H2>
            <p>
              Anything better with a long table and a lot of space. Birthdays,
              mostly: the milestone sixtieth (our{" "}
              <Link
                href="/blog/milestone-birthday-venues-kruger-national-park"
                className={linkCls}
              >
                milestone birthday guide
              </Link>{" "}
              compares the region) and the{" "}
              <Link href="/blog/kids-birthday-party-hazyview" className={linkCls}>
                children&rsquo;s party
              </Link>{" "}
              that turns into a weekend. Family reunions, church, school and
              community groups, and company weekends, covered in our{" "}
              <Link href="/blog/year-end-functions-hazyview" className={linkCls}>
                year-end functions guide
              </Link>
              . It is not suited to anything that needs a ballroom, a
              coordinator or a styled room, and we will say so if that is what
              you describe.
            </p>
          </div>
        </Section>

        <Section className="pb-0!">
          <div className="prose-kanaan mx-auto max-w-5xl">
            <H2 className="mb-4">
              Kanaan Guest Farm: the space, the beds and the rules
            </H2>
            <p>
              The covered venue is open on the valley side, so the Lowveld is
              part of the room. It seats {site.capacity.wedding.indoor} at long
              tables; a marquee on the lawn takes it to about{" "}
              {site.capacity.wedding.withMarquee}. Marquees are by
              arrangement, so ask before you assume.
            </p>
          </div>
          <StatGrid
            stats={[
              {
                value: String(site.capacity.wedding.indoor),
                label: "Seated under the roof",
                body: "Covered, open-sided, long tables and a bar counter.",
              },
              {
                value: String(site.capacity.wedding.withMarquee),
                label: "Seated with a marquee",
                body: "A marquee on the lawn, by arrangement.",
              },
              {
                value: String(
                  site.capacity.sleepingTotal + site.capacity.campingPeople,
                ),
                label: "Can sleep on the farm",
                body: `About ${site.capacity.sleepingTotal} in beds and up to ${site.capacity.campingPeople} camping.`,
              },
            ]}
          />
          <div className="prose-kanaan mx-auto max-w-5xl">
            <h3 className={h3Cls}>Beds for different budgets</h3>
            <p>
              Self-catering{" "}
              <Link href="/stay" className={linkCls}>
                lodge rooms
              </Link>{" "}
              with an en-suite, twin rooms, an{" "}
              {site.capacity.backpackersBeds}-bed backpackers room, and{" "}
              <Link href="/camping" className={linkCls}>
                camping under the mango trees
              </Link>{" "}
              with power and water at every pitch. Rooms are from R
              {site.pricing.fromZAR} per person sharing for two nights or more
              (R{site.pricing.singleNightZAR} for one night); a pitch is R
              {site.pricing.campingTwoZAR} a night for two. The aunt who wants
              her own bathroom and the nephew with a tent can both come.
            </p>

            <h3 className={h3Cls}>What to do between things</h3>
            <p>
              A pool, a pool table and foosball, Wi-Fi, hiking and
              mountain-biking trails from the gate, and a waterfall and rock
              pool. The full list is on our{" "}
              <Link href="/facilities" className={linkCls}>
                facilities page
              </Link>
              .
            </p>
          </div>
        </Section>

        <div className="mx-auto my-10 max-w-5xl px-5 lg:px-8">
          <div className="grid gap-4 md:grid-cols-2">
            <figure>
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
                <Image
                  src={img.campingAvenueWide.src}
                  alt="The avenue of forty-year-old mango trees over the camping ground at Kanaan Guest Farm, where overnight guests pitch their tents."
                  fill
                  sizes="(min-width: 1024px) 512px, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-center text-xs text-muted">
                The camping ground, under forty-year-old mango trees.
              </figcaption>
            </figure>
            <figure>
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
                <Image
                  src={img.poolReal.src}
                  alt="The swimming pool at Kanaan Guest Farm, clear blue water with a brick surround and old trees standing over it."
                  fill
                  sizes="(min-width: 1024px) 512px, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-center text-xs text-muted">
                The pool. It is not lifeguarded, so children need an adult
                watching.
              </figcaption>
            </figure>
          </div>
        </div>

        <Section className="pb-0!">
          <div className="prose-kanaan mx-auto max-w-5xl">
            <h3 className={h3Cls}>The house rules, said plainly</h3>
            <p>
              Better you hear them now than on Saturday night. You may bring
              your own drinks, one of the biggest savings a farm offers. Cook
              yourselves, bring a caterer, or ask us for a continental
              breakfast (R{site.meals.breakfast.pricePerPersonZAR} a head) and
              a braai dinner, both on order.
            </p>
          </div>
          <NumberedList
            variant="grid"
            items={[
              {
                title: `Quiet hours start at ${site.policies.quietHours.replace("After ", "")}`,
                body: "After that the farm is quiet. Plan the loud part of the evening for before it.",
              },
              {
                title: "No alcohol at the swimming pool",
                body: "Bring drinks, but keep them away from the water, and name your sober drivers.",
              },
              {
                title: "Check-in 14:00 to 22:00, check-out by 10:00",
                body: "Late arrivals are fine; a long lie-in on Sunday is not.",
              },
              {
                title: "No décor, coordinator or package",
                body: "We have a roof, a kitchen, a fire and space. Styling and the running order are yours.",
              },
            ]}
          />
        </Section>

        <Section className="pb-0!">
          <div className="prose-kanaan mx-auto max-w-5xl">
            <H2 className="mb-4">
              A Friday-to-Sunday plan for your Lowveld celebration
            </H2>
            <p>
              A sketch, not a schedule. Move it around to suit your group.
            </p>
          </div>
          <NumberedList
            items={[
              {
                title: "Friday: welcome your guests",
                body: "Arrivals from 14:00; check-in runs to 22:00. Plan only a braai and a fire. Kanaan Transfers can bring a few guests, but it is one four-seater, so a whole party needs its own cars or a bus.",
              },
              {
                title: "Saturday: the celebration",
                body: "A slow morning, breakfast on order, a swim or the waterfall walk. Hold the main event in the late afternoon, with the roof as insurance against a storm. Light the fire early.",
              },
              {
                title: "Sunday: a short, slow morning",
                body: "Breakfast, the viewpoint, goodbyes on the lawn. Check-out is by 10:00, so a slow morning here is a short one. Anyone staying on can add Kruger or the Panorama Route.",
              },
            ]}
          />
          <p className="not-prose mx-auto mt-2 max-w-5xl px-5 lg:px-0">
            <Link
              href={whatsappLink("groupFunctions")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full bg-forest px-6 py-3 text-sm font-medium text-bone hover:bg-forest-deep"
            >
              Ask us about a celebration weekend on WhatsApp
            </Link>
          </p>
        </Section>

        <div className="mx-auto my-10 max-w-5xl px-5 lg:px-8">
          <figure>
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
              <Image
                src={pro(5708).src}
                alt="The viewpoint at Kanaan Guest Farm: chairs on a paved ledge with the Lowveld hills running away to the escarpment."
                fill
                sizes="(min-width: 1024px) 1024px, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-center text-xs text-muted">
              The viewpoint, where Sunday morning tends to start.
            </figcaption>
          </figure>
        </div>

        <Section className="pb-0!">
          <div className="prose-kanaan mx-auto max-w-5xl">
            <H2 className="mb-4">
              Explore Hazyview around your celebration
            </H2>
            <p>
              Kruger is the obvious extra day, and our{" "}
              <Link href="/blog/kruger-from-hazyview" className={linkCls}>
                Kruger from Hazyview
              </Link>{" "}
              guide has the route; do not schedule it for the morning after the
              party. In the festive season SANParks caps day visitors at each
              gate, so read{" "}
              <A href="https://www.sanparks.org/news/access-for-day-visitors-at-kruger-national-park-during-the-festive-season">
                its latest notice
              </A>{" "}
              first. The Panorama Route is about ninety minutes from our gate,
              with more ideas in{" "}
              <Link href="/blog/things-to-do-around-hazyview" className={linkCls}>
                things to do around Hazyview
              </Link>{" "}
              and on{" "}
              <Link href="/the-land" className={linkCls}>
                The Land
              </Link>
              . Flying in? Our{" "}
              <Link href="/blog/airport-transfers-hazyview-kruger" className={linkCls}>
                airport transfers guide
              </Link>{" "}
              compares every way from KMIA.
            </p>
          </div>
        </Section>

        <Section className="pb-0!">
          <div className="prose-kanaan mx-auto max-w-5xl">
            <H2 className="mb-4">
              Frequently asked questions about celebrations at Kanaan
            </H2>
            <div className="not-prose mt-8 divide-y divide-black/10 border-t border-black/10">
              {faqs.map((f) => (
                <div key={f.q} className="py-6">
                  <h3 className="font-display text-lg text-forest-deep md:text-xl">
                    {f.q}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-ink/85">
                    {f.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section className="pb-0!">
          <div className="prose-kanaan mx-auto max-w-5xl">
            <ClosingBlock
              title="Make your next celebration special at Kanaan Guest Farm"
              thesis="A destination celebration in the Lowveld is won on Friday afternoon, when the people who travelled furthest sit down in the shade and are glad they came."
              body={
                <>
                  We are a fenced working farm with one gate and owners who live
                  on site. If you need a styled room and a coordinator, a hotel
                  function venue will serve you better, and we will say so. If a
                  long table, a fire and a bed for everyone sounds right, send
                  us the date, the rough numbers and who is travelling. Anneli
                  or Matthew will reply personally with what is open and an
                  honest price.
                </>
              }
            />
            <p className="font-display text-base italic text-forest-deep">
              — Anneli &amp; Matthew
            </p>
          </div>
        </Section>

        <Section className="pt-0!">
          <div className="prose-kanaan mx-auto max-w-5xl">
            <Sources
              items={[
                {
                  label: "SANParks — festive-season day-visitor access at Kruger",
                  href: "https://www.sanparks.org/news/access-for-day-visitors-at-kruger-national-park-during-the-festive-season",
                },
              ]}
            />
          </div>
        </Section>

        <WhatsAppCTA
          title="Planning a special celebration in the Lowveld?"
          body="Get in touch and start planning a gathering surrounded by the beauty of Hazyview. Tell us the date and roughly how many of you there are."
          buttonLabel="Enquire on WhatsApp"
          pageKey="groupFunctions"
        />

        <Section>
          <div className="mx-auto max-w-5xl">
            <Eyebrow>Keep reading</Eyebrow>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <Link
                href="/group-functions"
                className="group block rounded-2xl border border-black/5 bg-bone p-6 transition-colors hover:border-ochre/40"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-muted">
                  Group Functions
                </p>
                <h3 className="mt-3 font-display text-xl text-forest-deep group-hover:text-ochre">
                  Group functions at Kanaan
                </h3>
                <p className="mt-2 text-sm text-ink/80">
                  The venue, the beds and the rules, laid out for the organiser.
                </p>
              </Link>
              <Link
                href="/blog/milestone-birthday-venues-kruger-national-park"
                className="group block rounded-2xl border border-black/5 bg-bone p-6 transition-colors hover:border-ochre/40"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-muted">
                  Guide · Celebrations
                </p>
                <h3 className="mt-3 font-display text-xl text-forest-deep group-hover:text-ochre">
                  Milestone birthday venues near Kruger
                </h3>
                <p className="mt-2 text-sm text-ink/80">
                  Five areas compared, with real 2026 prices.
                </p>
              </Link>
            </div>
          </div>
        </Section>

        <CTA />
      </article>
    </>
  );
}
