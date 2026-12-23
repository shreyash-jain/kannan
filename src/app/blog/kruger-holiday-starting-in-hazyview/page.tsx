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
  Callout,
  NumberedList,
  ClosingBlock,
  WhatsAppCTA,
  BlogHero,
  Sources,
} from "@/components/blog/Blocks";

// ---------------------------------------------------------------------
// SEO focus (Guide, marketing topic 2026-12-22):
//   • Focus keyword:  Kruger holiday from Hazyview
//   • Secondary:      how to plan a Kruger holiday · KMIA to Hazyview ·
//                     Kruger gate times · Kruger itinerary from Hazyview
// H1 is the supplied topic, verbatim. "Seamless" is on the banned list, so
// it appears in the headline only.
// Angle: plan backwards from two clocks (flight landing, gate closing).
// Transfer detail lives in /blog/hazyview-airport-transfer-kmia, gate detail
// in /blog/kruger-from-hazyview. Link to them, do not repeat them.
//
// Checked 2026-12-22:
//   Entrance gates open 05:30 Oct–Mar, 06:00 Apr–Sep; close 18:30 Nov–Feb,
//     18:00 Mar–Apr and Aug–Oct, 17:30 May–Jul (krugerpark.co.za, SANParks)
//   No late admission at Phabeni (SANParks entrance gates page)
//   Daily conservation fee R140 SA / R692 international adult, 1 Nov 2026 to
//     31 Oct 2027 (SANParks rate card, as recorded in CLIENT.md)
//   Airlink and FlySafair fly JNB–KMIA, about an hour
// ---------------------------------------------------------------------

const slug = "kruger-holiday-starting-in-hazyview";
const datePublished = "2026-12-22";
const headline =
  "From Airport to Adventure: How to Plan a Seamless Kruger Holiday Starting in Hazyview";

const link =
  "font-medium text-ochre underline decoration-ochre/50 underline-offset-4 hover:text-ochre-deep";

const gateMin = `${site.distances.krugerGateMinutesMin}–${site.distances.krugerGateMinutesMax} minutes`;
const kmiaMin = site.distances.kmiaMinutes;
const kmiaKm = site.transfers.kmiaKm;

const gateTimesUrl =
  "https://www.krugerpark.co.za/Kruger_Park_Travel_Advisory-travel/kruger-park-gate-times.html";
const sanparksGatesUrl =
  "https://www.sanparks.org/parks/kruger/travel/entrance-gates";
const feesUrl =
  "https://www.sanparks.org/wp-content/uploads/2026/02/daily_conservation_fees_2026_27.pdf";

const faqs = [
  {
    q: "Which airport should I fly into for a Kruger holiday from Hazyview?",
    a: `Kruger Mpumalanga International (KMIA, airport code MQP), ${kmiaKm} km and about ${kmiaMin} minutes from Hazyview.`,
  },
  {
    q: "Can I go into Kruger on the day I land?",
    a: "You can if you land early, but we'd wait. Use arrival day to settle in, shop and sleep, then be at the gate when it opens.",
  },
  {
    q: "Do I need a hire car?",
    a: "For self-driving in Kruger, yes. Without one, book an airport transfer and a guided drive.",
  },
  {
    q: "How many nights do I need in Hazyview?",
    a: "Three is our suggestion: arrival, one Kruger day and one Panorama Route day, with the drive out on the fourth morning.",
  },
];

export const metadata = createBlogPostMetadata({
  slug,
  title: headline,
  description:
    "Plan a Kruger holiday from Hazyview: flights into KMIA, getting from the airport, gate opening times, 2026/27 park fees and a simple four-day itinerary.",
  image: img.lowveldPanorama,
  datePublished,
  category: "guide",
});

// --- Gate hours by season --------------------------------------------
const gateHours = [
  { months: "November – February", open: "05:30", close: "18:30" },
  { months: "March", open: "05:30", close: "18:00" },
  { months: "April", open: "06:00", close: "18:00" },
  { months: "May – July", open: "06:00", close: "17:30" },
  { months: "August – September", open: "06:00", close: "18:00" },
  { months: "October", open: "05:30", close: "18:00" },
];

function GateHours() {
  return (
    <figure className="not-prose mx-auto my-12 w-full max-w-5xl px-5 lg:px-0">
      <div className="rounded-3xl bg-forest p-6 text-bone md:p-10">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-ochre">
          Kruger entrance gates, by month
        </p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
          {gateHours.map((g) => (
            <li key={g.months} className="rounded-2xl bg-forest-deep/60 p-5">
              <p className="text-sm text-bone/75">{g.months}</p>
              <p className="mt-2 font-display text-3xl leading-none">
                {g.open}–{g.close}
              </p>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="mt-3 text-center text-xs text-muted">
        Times can change without notice. Check before you set out.
      </figcaption>
    </figure>
  );
}

function Photo({
  slot,
  caption,
}: {
  slot: { src: string; alt: string };
  caption: string;
}) {
  return (
    <figure className="mx-auto max-w-5xl px-5 lg:px-8">
      <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
        <Image
          src={slot.src}
          alt={slot.alt}
          fill
          sizes="(min-width: 1024px) 1024px, 100vw"
          className="object-cover"
        />
      </div>
      <figcaption className="mt-3 text-center text-xs text-muted">
        {caption}
      </figcaption>
    </figure>
  );
}

export default function KrugerHolidayFromHazyviewPage() {
  return (
    <>
      <JsonLd
        data={articleLd({
          headline,
          description:
            "How to plan a Kruger holiday starting in Hazyview, from the family who run Kanaan Guest Farm: flights into KMIA, the arrival day, gate times, park fees, a four-day itinerary and what to book first.",
          path: `/blog/${slug}`,
          image: img.lowveldPanorama.src,
          datePublished,
        })}
      />
      <JsonLd data={faqLd(faqs)} />

      <article>
        <BlogHero
          image={img.lowveldPanorama.src}
          alt={img.lowveldPanorama.alt}
          eyebrow="Guide · Planning"
          title={headline}
          titleSize="compact"
          intro="Two clocks shape the first day of a Kruger trip: the time your flight lands and the time the park gate shuts. Plan around both and the rest is easy."
          byline="Anneli & Matthew"
          datePublished={datePublished}
          readingMinutes={6}
        />

        <Section>
          <div className="prose-kanaan mx-auto max-w-prose">
            <TLDR
              items={[
                `Fly into KMIA: ${kmiaKm} km and about ${kmiaMin} minutes from Hazyview.`,
                "Keep arrival day for settling in. Go into Kruger the next morning.",
                "Gates open at 05:30 or 06:00, depending on the month.",
                "Daily park fee to 31 October 2027: R140 for South African adults, R692 for international adults.",
              ]}
            />
            <p>
              Most first-time plans we hear about start the same way: land at
              lunchtime, collect the car, go straight into the park. It can be
              done. It also means meeting your first elephant through a haze
              of travel tiredness, with one eye on the closing time.
            </p>
            <p>
              Here is how we would plan a{" "}
              <strong>Kruger holiday starting in Hazyview</strong> if you were
              our own family flying in.
            </p>
          </div>
        </Section>

        <Section className="pt-0!">
          <div className="prose-kanaan mx-auto max-w-prose">
            <H2 className="mb-4">Which airport do you fly into for Kruger?</H2>
            <p>
              For Hazyview it&rsquo;s{" "}
              <a
                href="https://en.wikipedia.org/wiki/Kruger_Mpumalanga_International_Airport"
                target="_blank"
                rel="noopener noreferrer"
                className={link}
              >
                Kruger Mpumalanga International
              </a>
              , usually shortened to KMIA and booked as <strong>MQP</strong>.
              It sits outside Mbombela (Nelspruit). Airlink and FlySafair fly
              in from Johannesburg in about an hour, and from Cape Town.
              Airlink also flies from Durban.
            </p>
            <p>
              Coming from overseas, connect through OR Tambo and leave a
              generous gap between flights. If you book the two legs
              separately, the second airline won&rsquo;t wait for a late first
              one.
            </p>
            <p>
              Book the earliest arrival that doesn&rsquo;t wreck your night.
              Landing by early afternoon gets you here in daylight, with time
              for groceries and a swim. Rather drive down? Read our{" "}
              <Link
                href="/blog/johannesburg-to-kruger-national-park-hazyview"
                className={link}
              >
                Johannesburg to Kruger road trip guide
              </Link>
              .
            </p>
          </div>
        </Section>

        <Section className="pt-0!">
          <div className="prose-kanaan mx-auto max-w-prose">
            <H2 className="mb-4">How do you get from KMIA to Hazyview?</H2>
            <p>
              Don&rsquo;t count on tapping an app at arrivals. Uber and Bolt
              haven&rsquo;t built a driver network in Hazyview, so decide this
              before you fly.
            </p>
          </div>
          <div className="mx-auto my-12 grid w-full max-w-5xl gap-4 px-5 md:grid-cols-2 lg:px-0">
            <div className="rounded-2xl bg-sand/70 p-6 md:p-7">
              <h3 className="font-display text-xl text-forest-deep">
                Hire a car
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/85">
                The rental desks are in the terminal. Choose this if you want
                to drive yourself through Kruger. Ask for a little boot space
                and working air conditioning.
              </p>
            </div>
            <div className="rounded-2xl border border-ochre/40 bg-bone p-6 md:p-7">
              <h3 className="font-display text-xl text-forest-deep">
                Book a transfer
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/85">
                {`${site.transfers.name} takes up to ${site.transfers.seats} passengers. Send us your flight details on WhatsApp and you're quoted a fare before anything is confirmed.`}
              </p>
            </div>
          </div>
          <div className="prose-kanaan mx-auto max-w-prose">
            <p>
              The details are in our{" "}
              <Link href="/blog/hazyview-airport-transfer-kmia" className={link}>
                KMIA airport transfer guide
              </Link>
              , and if you won&rsquo;t be driving at all, start with{" "}
              <Link
                href="/blog/getting-around-hazyview-without-a-car"
                className={link}
              >
                getting around Hazyview without a car
              </Link>
              .
            </p>
          </div>
        </Section>

        <Section className="pt-0!">
          <div className="prose-kanaan mx-auto max-w-prose">
            <H2 className="mb-4">What should arrival day look like?</H2>
            <p>
              Slow, on purpose. Here is an example for a flight that lands at
              noon.
            </p>
          </div>
          <NumberedList
            variant="timeline"
            items={[
              {
                time: "12:00",
                title: "Land at KMIA",
                body: "Collect your bags, then your car keys or your driver.",
              },
              {
                time: "13:00",
                title: "Head for Hazyview",
                body: `About ${kmiaMin} minutes by road. We're on the R40.`,
              },
              {
                time: "14:30",
                title: "Shop once",
                body: "Buy breakfast things, braai meat and water in town, enough for your whole stay.",
              },
              {
                time: "16:00",
                title: "Swim and unpack",
                body: "The pool, the mango trees, and nowhere you have to be.",
              },
              {
                time: "19:00",
                title: "Braai, then bed",
                body: "Pack the cooler box and set the alarm before you sit down.",
              },
            ]}
          />
          <div className="prose-kanaan mx-auto max-w-prose">
            <p>
              Delayed flight? Tell us. The one thing we&rsquo;d avoid is
              arriving late and tired on an unfamiliar road, because the R40
              has people and animals on the verges after dark.
            </p>
          </div>
        </Section>

        <Photo slot={img.gateSign} caption="Where arrival day ends: our gate on the R40." />

        <Section>
          <div className="prose-kanaan mx-auto max-w-prose">
            <H2 className="mb-4">What time do the Kruger gates open?</H2>
            <p>
              This is the second clock, and it moves with the season. From
              Kanaan, the Phabeni and Numbi gates are {gateMin} away, so work
              backwards from opening time and give yourself a margin.
            </p>
          </div>
          <GateHours />
          <div className="prose-kanaan mx-auto max-w-prose">
            <p>
              Mind the other end of the day too. SANParks does not offer{" "}
              <a
                href={sanparksGatesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={link}
              >
                late admission at Phabeni
              </a>
              , and day visitors need to be out before closing. School holidays
              and long weekends bring daily gate quotas, so ask SANParks about
              booking your entry ahead. Which gate suits which morning is in
              our{" "}
              <Link href="/blog/kruger-from-hazyview" className={link}>
                first-timer&rsquo;s guide to Kruger from Hazyview
              </Link>
              .
            </p>
          </div>
          <Callout eyebrow="Our rule for the first morning">
            Be in the queue before the gate opens. Coffee can wait until the
            first picnic spot.
          </Callout>
        </Section>

        <Section className="pt-0!">
          <div className="prose-kanaan mx-auto max-w-prose">
            <H2 className="mb-4">How much are Kruger park fees in 2026/27?</H2>
            <p>
              You pay a daily conservation fee per person, each day you go in.
              From 1 November 2026 to 31 October 2027 it is{" "}
              <a
                href={feesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={link}
              >
                R140 for a South African adult and R692 for an international
                adult
              </a>
              . Children pay less, and there is a separate rate for SADC
              visitors. Carry your ID or passport, because the gate decides
              your rate from it.
            </p>
            <p>
              The fee sits on top of your accommodation, car and fuel. Our{" "}
              <Link
                href="/blog/cost-of-a-kruger-lowveld-week-2026"
                className={link}
              >
                Lowveld week cost guide
              </Link>{" "}
              shows how a whole trip adds up, though it was written before the
              November fee change.
            </p>
          </div>
        </Section>

        <Section className="pt-0!">
          <div className="prose-kanaan mx-auto max-w-prose">
            <H2 className="mb-4">A four-day Kruger itinerary from Hazyview</H2>
            <p>
              Three nights, one bed. Add a second Kruger day if you can, since
              no morning in the park repeats itself.
            </p>
          </div>
          <NumberedList
            items={[
              {
                title: "Day 1 · Airport to farm",
                body: "Land, drive over, shop, swim, braai.",
              },
              {
                title: "Day 2 · Kruger",
                body: "In at opening time. Drive slowly, stop often, and leave when you're tired rather than at the last minute.",
              },
              {
                title: "Day 3 · Panorama Route",
                body: "God's Window, Bourke's Luck Potholes and a waterfall or two.",
              },
              {
                title: "Day 4 · Homeward",
                body: "Breakfast, a short walk on the farm, then back to KMIA with time to spare.",
              },
            ]}
          />
          <div className="prose-kanaan mx-auto max-w-prose">
            <p>
              The mountain day has its own{" "}
              <Link href="/blog/panorama-route-from-hazyview" className={link}>
                Panorama Route guide
              </Link>
              . If the mist is down when you wake, swap days 2 and 3.
            </p>
          </div>
        </Section>

        <Photo slot={img.poolReal} caption="The afternoon of day one." />

        <Section>
          <div className="prose-kanaan mx-auto max-w-prose">
            <H2 className="mb-4">What should you book first?</H2>
          </div>
          <NumberedList
            variant="grid"
            items={[
              {
                title: "Flights",
                body: "Everything else hangs on your landing time. December and school holidays go early.",
              },
              {
                title: "Your bed",
                body: "Pick one base near the gates and unpack once.",
              },
              {
                title: "Car or transfer",
                body: "Reserve it for your exact flight, and share the flight number.",
              },
              {
                title: "Guided drive",
                body: "If you want a ranger's eyes on one morning, ask ahead.",
              },
            ]}
          />
          <div className="prose-kanaan mx-auto max-w-prose">
            <p>
              Pack layers. Winter mornings in an open window are cold, and
              summer afternoons can end in a hard storm. Add binoculars, a
              hat, sunscreen and a printed or downloaded park map.
            </p>
          </div>
        </Section>

        <Section className="pt-0!">
          <div className="prose-kanaan mx-auto max-w-prose">
            <H2 className="mb-4">Why start your holiday at Kanaan?</H2>
            <p>
              We are a family-run farm with self-catering lodge rooms,
              backpacker beds and campsites under forty-year-old mango trees.
              Rooms are R{site.pricing.singleNightZAR} per person sharing for a
              single night, or R{site.pricing.fromZAR} a night for two nights
              or more. A continental breakfast is R
              {site.meals.breakfast.pricePerPersonZAR} a head on request.
            </p>
            <p>
              Honestly, if your dream is to hear lions from your bed, book a
              camp inside the park. We are outside it. What you get here is a
              kitchen, a pool, room for children to run and a lower nightly
              bill. See{" "}
              <Link href="/stay" className={link}>
                our rooms
              </Link>
              .
            </p>
          </div>
        </Section>

        <Section className="pt-0! pb-10!">
          <div className="prose-kanaan mx-auto max-w-prose">
            <H2 className="mb-4">Questions we get before people fly in</H2>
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

        <Section className="pt-0! pb-0!">
          <div className="prose-kanaan mx-auto max-w-prose">
            <ClosingBlock
              title="Before you book the flight"
              thesis="Give arrival day to arriving. The animals will still be there in the morning, and you'll be awake enough to see them."
              body={<>Send us your flight time and we&rsquo;ll help you plan around it.</>}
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
                { label: "SANParks — Kruger entrance gates", href: sanparksGatesUrl },
                { label: "krugerpark.co.za — gate opening and closing times", href: gateTimesUrl },
                { label: "SANParks — conservation fees, November 2026 to October 2027", href: feesUrl },
                {
                  label: "Kruger Mpumalanga International Airport — airlines and destinations",
                  href: "https://en.wikipedia.org/wiki/Kruger_Mpumalanga_International_Airport",
                },
              ]}
            />
          </div>
        </Section>

        <WhatsAppCTA
          title="Flying into KMIA?"
          body="Tell us your dates and landing time. We'll reply personally with what's free and how to get you here."
          buttonLabel="Plan your arrival on WhatsApp"
          pageKey="stay"
        />

        <Section>
          <div className="mx-auto max-w-3xl">
            <Eyebrow>Keep reading</Eyebrow>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <Link
                href="/blog/kruger-from-hazyview"
                className="group block rounded-2xl border border-black/5 bg-bone p-6 transition-colors hover:border-ochre/40"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-muted">
                  Guide · Kruger
                </p>
                <h3 className="mt-3 font-display text-xl text-forest-deep group-hover:text-ochre">
                  Kruger from Hazyview
                </h3>
                <p className="mt-2 text-sm text-ink/80">
                  Which gate to use and how a good first morning runs.
                </p>
              </Link>
              <Link
                href="/blog/hazyview-airport-transfer-kmia"
                className="group block rounded-2xl border border-black/5 bg-bone p-6 transition-colors hover:border-ochre/40"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-muted">
                  Guide · Airport
                </p>
                <h3 className="mt-3 font-display text-xl text-forest-deep group-hover:text-ochre">
                  Hazyview airport transfer
                </h3>
                <p className="mt-2 text-sm text-ink/80">
                  What to send us before you land at KMIA.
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
