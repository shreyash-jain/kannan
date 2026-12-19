import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Section, Eyebrow, H2 } from "@/components/Section";
import { CTA } from "@/components/CTA";
import { JsonLd } from "@/components/JsonLd";
import { img } from "@/lib/images";
import { articleLd, faqLd } from "@/lib/jsonld";
import { createBlogPostMetadata } from "@/lib/blog";
import { site } from "@/lib/site";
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
// SEO focus (search-optimised Guide):
//   • Focus keyword:  affordable camping near Kruger National Park
//   • Secondary:      cheap camping near Kruger · camping vs resort near
//                     Kruger · Hazyview camping · budget Kruger holiday
// H1 and tab title are the brief's topic line verbatim (standing marketing
// rule: exact supplied topic).
//
// SIBLING: /blog/camping-near-kruger-national-park already covers camping
// INSIDE vs OUTSIDE the park, with Kruger campsite rates. This post is the
// other question: why pay for a resort at all? It links across to that one
// for the inside-vs-outside sums and does not repeat them.
//
// Figures (all checked 2026-12-18):
//   • Kruger Park Lodge, three-bedroom chalet, "from R 5 437 /night", max 6
//     guests: legacyhotels.co.za/kruger-park-lodge (the property's own page).
//     Price basis (per unit) is implied, not stated. Hazyview Cabanas and
//     ANEW Hazyview publish no nightly rate on their own sites, so they are
//     not quoted. Aggregator listings are not a primary source.
//   • Sabi Sabi Bush Lodge R29,600 pps + R450 reserve levy, valid 1 Mar 2026
//     to 28 Feb 2027: sabisabi.com/rates (see CLIENT.md).
//   • Camping R250 for two / R180 for one: site.pricing (marketing,
//     2026-10-22). No gear hire is published, so none is claimed.
//   • No Kruger daily conservation fee is quoted here: the new rates need
//     Anneli's confirmation (CLIENT.md, 2026-11-03).
//
// Images: real farm photographs only (CLIENT.md, 2026-11-03).
// ---------------------------------------------------------------------

const datePublished = "2026-12-18";
const headline =
  "Forget Expensive Resorts: Affordable Camping Experiences Near Kruger National Park";

const gateMin = site.distances.krugerGateMinutesMin;
const gateMax = site.distances.krugerGateMinutesMax;
const campTwo = site.pricing.campingTwoZAR;
const campSolo = site.pricing.campingSoloZAR;
const roomOne = site.pricing.singleNightZAR;
const roomTwoPlus = site.pricing.fromZAR;
const pitches = site.capacity.campsitePitches;

// Kruger Park Lodge's own site: three-bedroom chalet, from, sleeps six.
const resortChalet = 5437;
const resortGuests = 6;
const resortEach = Math.round(resortChalet / resortGuests);

const r = (n: number) => `R${n.toLocaleString("en-US")}`;

const linkClass =
  "font-medium text-ochre underline decoration-ochre/50 underline-offset-4 hover:text-ochre-deep";

const faqs = [
  {
    q: "How much is affordable camping near Kruger National Park at Kanaan?",
    a: `${r(campTwo)} a night for two people sharing a pitch, or ${r(campSolo)} a night on your own. Each pitch has its own power point and tap. Ask us about pensioner and long-stay discounts.`,
  },
  {
    q: "Is camping really cheaper than a resort near Kruger?",
    a: `On the nightly rate, by a long way: ${r(campTwo)} for two on a pitch, against ${r(resortChalet)} from for a three-bedroom resort chalet. You bring your own tent and kit, though, and the Kruger daily fee is the same whichever way you sleep.`,
  },
  {
    q: "Can I leave my tent up while I'm in Kruger?",
    a: "Yes. The farm is fenced, with a motorised gate, so your tent and chairs stay put while you're out on a game drive.",
  },
  {
    q: "What if I don't own camping gear?",
    a: `Then a room is the better fit. Rooms are ${r(roomTwoPlus)} per person sharing a night for two nights or more (${r(roomOne)} for a single night), which is still a fraction of a resort chalet. Message us and we'll say what's free.`,
  },
];

const baseMetadata = createBlogPostMetadata({
  slug: "affordable-camping-near-kruger-national-park",
  title: headline,
  description: `Affordable camping near Kruger National Park, in Hazyview, from ${r(campTwo)} a night for two: what a resort charges for, what a pitch under the mango trees gives you, and when to book a room instead.`,
  image: img.campingAvenue,
  datePublished,
  category: "guide",
});

export const metadata: Metadata = {
  ...baseMetadata,
  // This page's own keywords, replacing the site-wide set (which carries
  // wedding and backpacker terms that don't belong on a camping post).
  keywords: [
    "affordable camping near Kruger National Park",
    "cheap camping near Kruger",
    "camping vs resort near Kruger",
    "budget Kruger holiday",
    "Hazyview camping",
    "campsites near Kruger",
  ],
};

function Figure({
  image,
  caption,
}: {
  image: { src: string; alt: string };
  caption: string;
}) {
  return (
    <figure>
      <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 1024px) 512px, 100vw"
          className="object-cover"
        />
      </div>
      <figcaption className="mt-3 text-center text-xs text-muted">
        {caption}
      </figcaption>
    </figure>
  );
}

export default function AffordableCampingNearKrugerPage() {
  return (
    <>
      <JsonLd
        data={articleLd({
          headline,
          description:
            "Why pay for a resort on a Kruger holiday? What a resort charges for, what a camping pitch in Hazyview gives you, where camping is the worse choice, and what camping at Kanaan Guest Farm costs.",
          path: "/blog/affordable-camping-near-kruger-national-park",
          image: img.campingAvenue.src,
          datePublished,
        })}
      />
      <JsonLd data={faqLd(faqs)} />

      <article>
        <BlogHero
          image={img.campingAvenue.src}
          alt={img.campingAvenue.alt}
          eyebrow="Guide · Affordable camping near Kruger"
          title={headline}
          titleSize="compact"
          intro="Most of a Kruger holiday happens outside your room. So what, exactly, is a resort charging you for?"
          byline="Anneli & Matthew"
          datePublished={datePublished}
          readingMinutes={5}
        />

        <Section>
          <div className="prose-kanaan mx-auto max-w-prose">
            <TLDR
              items={[
                `A pitch is ${r(campTwo)} a night for two. The one Hazyview resort we found publishing a rate starts at ${r(resortChalet)} for a three-bedroom chalet.`,
                "On a Kruger trip you're in the park from dawn, so most of what a resort charges for goes unused.",
                "Camping isn't for everyone. Summer rain and heat are real, and we say when a room is the better call.",
              ]}
            />

            <p>
              {r(resortChalet)}. That is the &ldquo;from&rdquo; price for one
              night in a three-bedroom chalet at a Hazyview resort, read off the
              resort&rsquo;s own website. It sleeps six, so shared out fairly
              it&rsquo;s about {r(resortEach)} each. Fair enough.
            </p>
            <p>
              Now think about what a Kruger holiday looks like. Out of bed in
              the dark, in the car, back after lunch hot and dusty and hungry.
              The chalet is where you sleep. That is why we think{" "}
              <strong>affordable camping near Kruger National Park</strong>{" "}
              deserves a fairer hearing than &ldquo;the cheap option&rdquo;,
              and why we&rsquo;ll also tell you where it loses.
            </p>

            <H2 className="mb-4 mt-12">Camping vs a resort near Kruger: what you&rsquo;re paying for.</H2>
            <p>
              Reception, a restaurant, a room made up every morning, air
              conditioning, a pool bar, someone to carry the bags. Some of that
              is lovely. With a grandmother and a toddler in January, the
              air-con alone might settle it, and we wouldn&rsquo;t argue.
            </p>
            <p>
              But on a Kruger trip most of it sits idle while you&rsquo;re in
              the park. And you can&rsquo;t easily compare prices: several
              Hazyview resorts show no rate on their own sites until you pick
              dates in a booking engine, so we&rsquo;ve quoted only the one that
              does (
              <a
                href="https://www.legacyhotels.co.za/kruger-park-lodge/"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                Kruger Park Lodge
              </a>
              ). The private reserves are a different product altogether: Sabi
              Sabi&rsquo;s Bush Lodge is{" "}
              <a
                href="https://www.sabisabi.com/rates"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                R29,600 per person a night
              </a>
              , with the game drives in that price.
            </p>
          </div>

          <StatGrid
            stats={[
              {
                value: r(resortChalet),
                label: "Resort chalet, from, a night",
                body: "Three bedrooms, sleeps six. Kruger Park Lodge's own site.",
              },
              {
                value: r(campTwo),
                label: "A pitch for two, a night",
                body: `${r(campSolo)} if you're on your own.`,
              },
              {
                value: `${gateMin}–${gateMax} min`,
                label: "To Phabeni gate",
                body: "From our gate, one way.",
              },
            ]}
          />

          <div className="prose-kanaan mx-auto max-w-prose">
            <H2 className="mb-4">What cheap camping near Kruger gets you at Kanaan.</H2>
            <p>
              Less than a resort, and exactly what you use. We have {pitches}{" "}
              pitches under forty-year-old mango trees, and the shade matters
              more than you&rsquo;d think when a Lowveld afternoon sits at
              thirty-odd degrees.
            </p>
          </div>

          <div className="prose-kanaan mx-auto mt-10 max-w-prose">
            <H2 className="mb-4">A camping day near Kruger, start to finish.</H2>
            <p>
              Picture a June morning. The alarm goes in the dark, the kettle
              boils on your own power point, and the car is rolling before the
              light is. Phabeni gate is {gateMin} to {gateMax}{" "}
              minutes away, so
              you&rsquo;re inside the park while the animals are still on the
              move. By lunch you&rsquo;re back, dusty and hungry, with the pool
              and the shade of the mango trees waiting. Come evening it&rsquo;s
              the communal fire. That is the whole holiday, and the bed for it
              cost {r(campTwo)}.
            </p>
          </div>

          <NumberedList
            variant="grid"
            items={[
              {
                title: "Power and water at your pitch",
                body: "Every pitch has its own power point and tap. Kettle, fan, phone charger, done.",
              },
              {
                title: "Hot showers, properly",
                body: "A timber ablution block with hot showers, basins and private toilet cubicles.",
              },
              {
                title: "A fire to end the day",
                body: "The communal fire is where most evenings land, usually with a stranger who becomes a friend by nine.",
              },
              {
                title: "A pool for the afternoon",
                body: "After a dawn drive, cold water and a chair in the shade. Walking and mountain-biking trails start at our gate.",
              },
              {
                title: "Hosts, not a front desk",
                body: "Anneli or Matthew will welcome you, and there's free WiFi around the main areas when you need to ring home.",
              },
              {
                title: "Your tent stays put",
                body: "The farm is fenced with a motorised gate, so camp stays pitched while you're in the park.",
              },
            ]}
          />
        </Section>

        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <div className="grid gap-4 md:grid-cols-2">
            <Figure
              image={img.campingGround}
              caption="Open pitches in the dappled shade of the mango trees."
            />
            <Figure
              image={img.campfire}
              caption="Open grass ringed by old mango trees, where evening braais happen."
            />
          </div>
        </div>

        <Section>
          <div className="prose-kanaan mx-auto max-w-prose">
            <H2 className="mb-4">When camping is the worse choice.</H2>
            <p>
              Summer here is hot and humid, and the afternoon storms roll in
              between about December and March. A tent in a proper thunderstorm
              is a long evening. There&rsquo;s no air conditioning under a mango
              tree, and no one turns down your bed.
            </p>
            <p>
              You bring your own tent, bedding and cooking kit, and with only{" "}
              {pitches} pitches the school holidays fill. We&rsquo;re also not
              the cheapest campsite around Hazyview; some caravan parks charge
              less. What we&rsquo;d point to is what&rsquo;s around the pitch.
            </p>
            <p>
              If that list put you off, take a room instead. They&rsquo;re{" "}
              {r(roomTwoPlus)} per person sharing a night for two nights or
              more, {r(roomOne)} for a single night, so a couple pays{" "}
              {r(roomTwoPlus * 2)} to {r(roomOne * 2)}. Still a fraction of the
              chalet above, and a roof.
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-5xl px-5 lg:px-8">
            <div className="grid gap-4 md:grid-cols-2">
              <Figure
                image={img.hilltopViewpoint}
                caption="A shady lookout on the trails above the farm, with a fire grate on the rocks."
              />
              <Figure
                image={img.poolReal}
                caption="The pool, for the afternoon after a dawn drive."
              />
            </div>
          </div>
        </Section>

        <Section className="pt-0!">
          <div className="prose-kanaan mx-auto max-w-prose">
            <H2 className="mb-4">What to bring.</H2>
          </div>
          <NumberedList
            items={[
              {
                title: "A tent you've pitched before",
                body: "Do it once in the garden. A dark, windy first attempt is a poor way to start a holiday.",
              },
              {
                title: "Your own cooking kit and a cooler",
                body: "Hazyview's supermarkets are a short drive away, so you can shop on the way in.",
              },
              {
                title: "Something for the rain",
                body: "A tarp or gazebo turns a wet afternoon into a card game.",
              },
            ]}
          />
          <div className="prose-kanaan mx-auto mt-6 max-w-prose">
            <p>
              For the Kruger side of the plan, our{" "}
              <Link href="/blog/kruger-from-hazyview" className={linkClass}>
                guide to Kruger from Hazyview
              </Link>{" "}
              has the gates and the half-day loops. If you&rsquo;re still
              weighing a campsite inside the park against one outside it, the{" "}
              <Link
                href="/blog/camping-near-kruger-national-park"
                className={linkClass}
              >
                camping inside or outside Kruger
              </Link>{" "}
              comparison has the rates. And there&rsquo;s more about the
              pitches on our{" "}
              <Link href="/camping" className={linkClass}>
                camping page
              </Link>
              .
            </p>
          </div>
        </Section>

        <Section className="pt-0!">
          <div className="prose-kanaan mx-auto max-w-prose">
            <H2 className="mb-4">
              Questions about affordable camping near Kruger.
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

        <Section>
          <div className="prose-kanaan mx-auto max-w-prose">
            <ClosingBlock
              title="In closing: pay for what you'll use"
              thesis="On a Kruger holiday the place you sleep has a small job: a good night, a hot shower, somewhere safe for your kit. Pay for that, and spend the rest on the park."
              body={
                <>
                  Send us your dates and what you&rsquo;re sleeping in, and
                  we&rsquo;ll reply personally.
                </>
              }
            />
            <p className="font-display text-base italic text-forest-deep">
              — Anneli &amp; Matthew
            </p>
          </div>
        </Section>

        <Section className="pt-0!">
          <div className="prose-kanaan mx-auto max-w-prose">
            <Sources
              items={[
                {
                  label: "Kruger Park Lodge: chalet rates, from the property's own page",
                  href: "https://www.legacyhotels.co.za/kruger-park-lodge/",
                },
                {
                  label: "Sabi Sabi: rates, 1 March 2026 to 28 February 2027",
                  href: "https://www.sabisabi.com/rates",
                },
                {
                  label: "SANParks: Kruger rates and entry fees",
                  href: "https://www.sanparks.org/parks/kruger/rates-entry-fees",
                },
              ]}
            />
          </div>
        </Section>

        <WhatsAppCTA
          title="Affordable camping near Kruger? Pick your pitch."
          body={`A shaded pitch in Hazyview, ${gateMin}–${gateMax} minutes from Phabeni gate. ${r(campTwo)} a night for two, ${r(campSolo)} on your own.`}
          buttonLabel="Book a pitch on WhatsApp"
          pageKey="camping"
        />

        <Section>
          <div className="mx-auto max-w-3xl">
            <Eyebrow>Keep reading</Eyebrow>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <Link
                href="/blog/camping-near-kruger-national-park"
                className="group block rounded-2xl border border-black/5 bg-bone p-6 transition-colors hover:border-ochre/40"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-muted">
                  Guide · Camping
                </p>
                <h3 className="mt-3 font-display text-xl text-forest-deep group-hover:text-ochre">
                  Camping inside Kruger or just outside it
                </h3>
                <p className="mt-2 text-sm text-ink/80">
                  Kruger campsite rates and a worked cost example.
                </p>
              </Link>
              <Link
                href="/blog/cost-of-a-kruger-lowveld-week-2026"
                className="group block rounded-2xl border border-black/5 bg-bone p-6 transition-colors hover:border-ochre/40"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-muted">
                  Guide · Budget
                </p>
                <h3 className="mt-3 font-display text-xl text-forest-deep group-hover:text-ochre">
                  The cost of a Kruger and Lowveld week
                </h3>
                <p className="mt-2 text-sm text-ink/80">
                  What a week here really adds up to.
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
