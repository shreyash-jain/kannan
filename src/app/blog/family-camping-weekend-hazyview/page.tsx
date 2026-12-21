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
//   • Focus keyword:  family camping in Hazyview
//   • Secondary:      family camping weekend · camping with kids near
//                     Kruger · Hazyview camping
// H1 and tab title are the brief's topic line verbatim.
//
// SIBLINGS: camping-near-kruger-national-park (inside vs outside the park)
// and the affordable-camping post (camping vs resort) own the price
// comparisons. This one is the weekend itself, Friday to Sunday.
//
// Figures (checked 2026-12-21):
//   • Kruger daily conservation fee, SA with ID, 1 Nov 2026–31 Oct 2027:
//     R140 adult, R70 child under 12. krugerpark.co.za conservation-fees.
//   • Gate times: krugerpark.co.za kruger-park-gate-times.
//   • Camping R250 for two / R180 for one: site.pricing. NO child rate has
//     been given; the post says "ask us" until Anneli confirms one.
//
// Images: real farm photographs only.
// ---------------------------------------------------------------------

const slug = "family-camping-weekend-hazyview";
const datePublished = "2026-12-21";
const headline =
  "One Weekend, Endless Memories: Planning the Perfect Family Camping Escape in Hazyview";

const gateMin = site.distances.krugerGateMinutesMin;
const gateMax = site.distances.krugerGateMinutesMax;
const campTwo = site.pricing.campingTwoZAR;
const roomTwoPlus = site.pricing.fromZAR;
const pitches = site.capacity.campsitePitches;
const breakfast = site.meals.breakfast.pricePerPersonZAR;

// SANParks daily conservation fee, South Africans with ID.
const feeAdult = 140;
const feeChild = 70;
const feeFamily = feeAdult * 2 + feeChild * 2;

const r = (n: number) => `R${n.toLocaleString("en-US")}`;

const linkClass =
  "font-medium text-ochre underline decoration-ochre/50 underline-offset-4 hover:text-ochre-deep";

const feesUrl =
  "https://www.krugerpark.co.za/Kruger_Park_Travel_Advisory-travel/conservation-fees.html";
const gatesUrl =
  "https://www.krugerpark.co.za/Kruger_Park_Travel_Advisory-travel/kruger-park-gate-times.html";

const faqs = [
  {
    q: "What does family camping in Hazyview cost at Kanaan?",
    a: `A pitch is ${r(campTwo)} a night for two people. For children, message us with their ages and we'll give you the figure for your family.`,
  },
  {
    q: "Is there power and water for campers?",
    a: "Yes. Every pitch has its own power point and tap, and the ablution block has hot showers.",
  },
  {
    q: "Can we leave the tent up while we're in Kruger?",
    a: "Yes. The farm is fenced, with a motorised gate, so your tent and chairs wait for you.",
  },
  {
    q: "Can we do Kruger on a one-weekend trip?",
    a: `Yes, as a morning. Phabeni gate is ${gateMin}–${gateMax} minutes from our gate, so you can be in the park early and back in time for a swim.`,
  },
];

const baseMetadata = createBlogPostMetadata({
  slug,
  title: headline,
  description: `Planning a family camping weekend in Hazyview: when to arrive, a Saturday morning in Kruger, the afternoon at the pool, what to pack for children and what it costs.`,
  image: img.campingAvenueWide,
  datePublished,
  category: "guide",
});

export const metadata: Metadata = {
  ...baseMetadata,
  keywords: [
    "family camping in Hazyview",
    "family camping weekend",
    "camping with kids near Kruger",
    "Hazyview camping",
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

export default function FamilyCampingWeekendPage() {
  return (
    <>
      <JsonLd
        data={articleLd({
          headline,
          description:
            "A Friday-to-Sunday family camping plan in Hazyview: arrival, a Kruger morning, the pool, the fire, packing for children and honest advice on when to book a room instead.",
          path: `/blog/${slug}`,
          image: img.campingAvenueWide.src,
          datePublished,
        })}
      />
      <JsonLd data={faqLd(faqs)} />

      <article>
        <BlogHero
          image={img.campingAvenueWide.src}
          alt={img.campingAvenueWide.alt}
          eyebrow="Guide · Family camping in Hazyview"
          title={headline}
          titleSize="compact"
          intro="Two nights under the mango trees, one morning in Kruger, and nowhere you have to be on Saturday afternoon."
          byline="Anneli & Matthew"
          datePublished={datePublished}
          readingMinutes={6}
        />

        <Section>
          <div className="prose-kanaan mx-auto max-w-prose">
            <TLDR
              items={[
                "Arrive Friday while it's light, so the tent goes up without a torch in anyone's mouth.",
                `Give Saturday morning to Kruger. Phabeni gate is ${gateMin}–${gateMax} minutes away.`,
                "Keep Saturday afternoon empty: pool, shade, fire.",
                "Summer storms are real. We say below when a room is the better call.",
              ]}
            />

            <p>
              Somewhere around the third tent peg, a child will tell you they
              need the toilet. Somebody will have packed the gas cooker and no
              gas. Then the kettle boils, the little one finds a stick that is
              clearly the best stick in Mpumalanga, and the weekend starts.
            </p>
            <p>
              A good <strong>family camping weekend in Hazyview</strong>{" "}
              doesn&rsquo;t
              need much of a plan. It needs one big outing, plenty of slack
              around it, and a base where the basics already work. Here is how
              we would spend ours.
            </p>

            <H2 className="mb-4 mt-12">Friday: arrive while it&rsquo;s still light.</H2>
            <p>
              Check-in runs {site.policies.checkIn}, but with children the early
              end of that is the kind one. Phone us from the gate and we&rsquo;ll
              let you in. Do your shopping in Hazyview on the way, including
              wood for the braai, so nobody has to get back in the car.
            </p>
            <p>
              Pitch first, eat second. We have {pitches}{" "}
              pitches under
              forty-year-old mango trees, each with its own power point and tap,
              so there&rsquo;s no lead running across the grass and no walking
              to fill the kettle. Coming from Gauteng? Our{" "}
              <Link href="/blog/johannesburg-to-kruger-national-park-hazyview" className={linkClass}>
                road trip from Johannesburg
              </Link>{" "}
              guide will tell you where to stop along the way.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-5xl gap-4 md:grid-cols-2">
            <Figure image={img.campingPowerWater} caption="A tap and a power point at every pitch." />
            <Figure image={img.campingAblutionsExterior} caption="The timber ablution block, tucked under the trees." />
          </div>
        </Section>

        <Section className="pt-0!">
          <div className="prose-kanaan mx-auto max-w-prose">
            <H2 className="mb-4">Saturday: Kruger early, then nothing much.</H2>
            <p>
              This is the one alarm of the weekend. From October to March the
              Kruger entrance gates{" "}
              <a href={gatesUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                open at 05:30
              </a>
              , and from April to September at 06:00. Animals tend to be busier
              while it is cool, and children are usually more patient before
              lunch than after it.
            </p>
            <p>
              Keep it to a morning. A car is a small place by eleven
              o&rsquo;clock in a Lowveld summer, and you may only get out at
              picnic sites and camps, so plan one of those as your halfway stop.
            </p>
          </div>

          <NumberedList
            variant="timeline"
            items={[
              {
                time: "04:45",
                title: "Children into the car in pyjamas",
                body: "Rusks, fruit, water and a jersey. Real breakfast comes later.",
              },
              {
                time: "05:30",
                title: "Through Phabeni gate",
                body: "Summer opening time. In winter aim for 06:00.",
              },
              {
                time: "08:30",
                title: "Breakfast at a picnic spot",
                body: "Legs get stretched and the list of animals seen gets argued over.",
              },
              {
                time: "12:00",
                title: "Back at your tent",
                body: "Lunch in the shade, then the pool. Small people may sleep. So may you.",
              },
              {
                time: "17:30",
                title: "Light the fire",
                body: "Braai early, while there is still light to find the tongs.",
              },
            ]}
          />

          <div className="prose-kanaan mx-auto mt-10 max-w-prose">
            <p>
              On long weekends and in school holidays, day visitors are limited
              at each gate and{" "}
              <a
                href="https://www.krugerpark.co.za/Kruger_Park_Travel_Advisory-travel/gate-quota-system.html"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                entry is first come, first served
              </a>
              , so arrive early and check whether you can book your day visit
              ahead. Carry ID for the local rate. For routes and what to look
              for, see our{" "}
              <Link href="/blog/kruger-from-hazyview" className={linkClass}>
                guide to Kruger from Hazyview
              </Link>{" "}
              and our ideas for{" "}
              <Link href="/blog/things-to-do-with-kids-hazyview-kruger" className={linkClass}>
                things to do with kids
              </Link>
              .
            </p>
            <p>
              Would rather not drive at all? Stay on the farm. Walk the trails
              from our gate, swim, and let the children discover how long a
              mango tree can keep them busy.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-5xl gap-4 md:grid-cols-2">
            <Figure image={img.poolReal} caption="The pool, for the afternoon after Kruger." />
            <Figure image={img.viewpointGazebo} caption="The viewpoint above the farm, with picnic tables and the valley below." />
          </div>
        </Section>

        <Section className="pt-0!">
          <div className="prose-kanaan mx-auto max-w-prose">
            <H2 className="mb-4">Sunday: a slow breakfast and a dry tent.</H2>
            <p>
              Check-out is by 10:00. Let the sun dry the flysheet while you eat,
              because a wet tent packed on Sunday is a mouldy tent by the next
              trip. If you&rsquo;d rather not wash up, ask us the day before for
              a continental breakfast at {r(breakfast)} a person. A braai dinner
              can be arranged the same way.
            </p>
            <H2 className="mb-4 mt-12">What to pack when children are coming.</H2>
            <p>You know your tent. These are the things parents tend to forget.</p>
          </div>

          <NumberedList
            variant="grid"
            items={[
              {
                title: "Hats and sunscreen",
                body: "Lowveld sun is strong, even through patchy cloud. Put a water bottle in each child's hand too.",
              },
              {
                title: "A headlamp each",
                body: "It settles the walk to the ablutions after dark, and doubles as the evening's entertainment.",
              },
              {
                title: "A tarp or gazebo",
                body: "Somewhere dry to sit when the afternoon storm arrives.",
              },
              {
                title: "A warm layer",
                body: "Early starts can be cool, and winter nights more so.",
              },
              {
                title: "Closed shoes",
                body: "For the trails and the grass at night.",
              },
              {
                title: "Cards and one ball",
                body: "Enough for a wet hour. Leave the rest at home.",
              },
            ]}
          />

          <div className="prose-kanaan mx-auto mt-10 max-w-prose">
            <p>
              One house rule worth agreeing before you arrive: nobody goes near
              the pool without a grown-up watching.
            </p>
          </div>
        </Section>

        <Section className="pt-0!">
          <div className="prose-kanaan mx-auto max-w-prose">
            <H2 className="mb-4">When a tent isn&rsquo;t the right choice.</H2>
            <p>
              From December to March it is hot and humid, and storms can roll in
              hard in the afternoon. There is no air conditioning under a mango
              tree. With a young baby, or a grandparent who sleeps badly on the
              ground, take a room. Rooms start at {r(roomTwoPlus)} per person
              sharing for two nights or more, and you still have the same pool
              and the same fire. You can see them on our{" "}
              <Link href="/stay" className={linkClass}>
                stay page
              </Link>
              . The cooler months, roughly May to August, are the gentler time
              for a first family camp.
            </p>
            <H2 className="mb-4 mt-12">What the weekend costs.</H2>
          </div>

          <StatGrid
            stats={[
              {
                value: r(campTwo * 2),
                label: "Two nights, two people",
                body: "Ask us what to add for your children.",
              },
              {
                value: r(feeFamily),
                label: "One Kruger day, family of four",
                body: `Two adults at ${r(feeAdult)}, two under-12s at ${r(feeChild)}. South Africans with ID.`,
              },
              {
                value: `${gateMin}–${gateMax} min`,
                label: "To Phabeni gate",
                body: "From our gate, one way.",
              },
            ]}
          />

          <div className="prose-kanaan mx-auto max-w-prose">
            <p>
              The Kruger figures are the{" "}
              <a href={feesUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                daily conservation fees
              </a>{" "}
              from 1 November 2026 to 31 October 2027. International visitors
              pay considerably more. Fuel, food and wood are on top. If you are
              still deciding whether to camp inside the park, we&rsquo;ve set
              out{" "}
              <Link href="/blog/camping-near-kruger-national-park" className={linkClass}>
                camping inside or outside Kruger
              </Link>{" "}
              side by side.
            </p>
          </div>
        </Section>

        <Section className="pt-0!">
          <div className="prose-kanaan mx-auto max-w-prose">
            <H2 className="mb-4">Questions parents ask us about camping.</H2>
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

        <Section className="pt-0!">
          <div className="prose-kanaan mx-auto max-w-prose">
            <ClosingBlock
              title="In closing: leave some of it unplanned"
              thesis="Children rarely remember the itinerary. They remember the torch, the stick, the elephant and the night it rained."
              body={
                <>
                  Send us your dates, how many are coming and how old the
                  children are, and we&rsquo;ll reply personally.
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
                { label: "Kruger Park: daily conservation fees 2026/27", href: feesUrl },
                { label: "Kruger Park: gate opening and closing times", href: gatesUrl },
                {
                  label: "Kruger Park: day visitor quotas",
                  href: "https://www.krugerpark.co.za/Kruger_Park_Travel_Advisory-travel/gate-quota-system.html",
                },
              ]}
            />
          </div>
        </Section>

        <WhatsAppCTA
          title="Planning a family camping weekend?"
          body={`A shaded pitch in Hazyview, ${gateMin}–${gateMax} minutes from Phabeni gate. Tell us your dates and your children's ages.`}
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
                href="/blog/things-to-do-with-kids-hazyview-kruger"
                className="group block rounded-2xl border border-black/5 bg-bone p-6 transition-colors hover:border-ochre/40"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-muted">
                  Guide · Family
                </p>
                <h3 className="mt-3 font-display text-xl text-forest-deep group-hover:text-ochre">
                  Hazyview and Kruger with kids
                </h3>
                <p className="mt-2 text-sm text-ink/80">
                  What to do with children, one big thing a day.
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
