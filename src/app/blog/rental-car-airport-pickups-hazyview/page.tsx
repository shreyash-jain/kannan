import Image from "next/image";
import Link from "next/link";
import { Section, H2 } from "@/components/Section";
import { CTA } from "@/components/CTA";
import { JsonLd } from "@/components/JsonLd";
import { img } from "@/lib/images";
import { articleLd, faqLd } from "@/lib/jsonld";
import { createBlogPostMetadata } from "@/lib/blog";
import { site, whatsappAbout, whatsappRideLink } from "@/lib/site";
import { pro } from "@/data/proPhotos";
import {
  TLDR,
  Callout,
  NumberedList,
  ClosingBlock,
  WhatsAppCTA,
  BlogHero,
  Sources,
} from "@/components/blog/Blocks";

// SEO focus: car hire at KMIA / Hazyview car rental, airport pickups, local
// transfers. This post leads with HIRING a car. Siblings it links to and must
// not repeat: /blog/hazyview-airport-transfer-kmia (booking our pickup),
// /blog/airport-transfers-hazyview-kruger (transfer options compared),
// /blog/getting-around-hazyview-without-a-car, /blog/cab-in-hazyview.
//
// Verified 2026-12-22: rental firms listed by kmiairport.co.za; age, licence,
// card and deposit rules from avis.co.za and firstcarrental.co.za; gate times
// from krugerpark.co.za; speed limits from sanparks.org. Distances from site.ts.

const slug = "rental-car-airport-pickups-hazyview";
const datePublished = "2026-12-22";
const headline =
  "Rental Car, No Stress: Your Complete Guide to Airport Pickups and Local Transfers in Hazyview";

const t = site.transfers;
const kmiaMin = site.distances.kmiaMinutes;
const gateMins = `${site.distances.krugerGateMinutesMin}–${site.distances.krugerGateMinutesMax}`;

const link =
  "font-medium text-ochre underline decoration-ochre/50 underline-offset-4 hover:text-ochre-deep";
const h3 = "mt-8 mb-2 font-display text-xl text-forest-deep md:text-2xl";

const urls = {
  kmiaHire: "https://www.kmiairport.co.za/car-rental-airport/",
  kmiaShuttle: "https://www.kmiairport.co.za/shuttle-service-options/",
  avis: "https://www.avis.co.za/contact-avis/faqs",
  first: "https://www.firstcarrental.co.za/faqs",
  hertz: "https://www.hertz.co.za/cross-border-policy/",
  sanparks:
    "https://www.sanparks.org/travel/plan/useful-information/rules-regulations",
  gates:
    "https://www.krugerpark.co.za/Kruger_Park_Travel_Advisory-travel/kruger-park-gate-times.html",
};

function Ext({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={link}>
      {children}
    </a>
  );
}

const faqs = [
  {
    q: "Can I hire a car at Kruger Mpumalanga International Airport?",
    a: "Yes. The airport's website lists several rental firms, including Avis, Budget, Europcar, First Car Rental, Sixt and Tempest. Book before you fly, especially for school holidays.",
  },
  {
    q: "Do I need a 4x4 for Kruger?",
    a: "Not for a standard self-drive. A normal sedan copes with the tar roads and many gravel roads in dry weather. Gravel loops can close after heavy rain.",
  },
  {
    q: "Do I need an international driving permit?",
    a: "If your licence is not in English, expect to need one or an official translation. Rules differ between rental firms, so check yours before you travel.",
  },
  {
    q: "How far is Hazyview from the airport?",
    a: `About ${t.kmiaKm} km, or roughly ${kmiaMin} minutes, mostly on the R40.`,
  },
  {
    q: "Can I get a transfer instead of hiring a car?",
    a: "Yes. Send us your flight number and landing time on WhatsApp before you fly, and we will confirm the pickup and fare.",
  },
];

export const metadata = createBlogPostMetadata({
  slug,
  title: headline,
  description:
    "Car hire at Kruger Mpumalanga Airport or a transfer to Hazyview? What to have ready at the desk, driving the R40, taking a rental into Kruger, and when to skip the car.",
  image: img.lowveldPanorama,
  datePublished,
  category: "guide",
});

// --- Infographic: rent or transfer -----------------------------------
const choices = [
  {
    name: "Hire a car",
    when: "You want to drive yourself",
    points: [
      "Several Kruger mornings on your own",
      "A free-form Panorama Route day",
      "Five or more people, or lots of luggage",
    ],
    cost: "Daily rate, fuel, a card deposit and any extras",
  },
  {
    name: "Book a transfer",
    when: "You want someone else at the wheel",
    points: [
      "Guided Kruger drives already planned",
      "A quiet stay with one or two outings",
      "A late landing, or nerves about driving on the left",
    ],
    cost: "A fare per trip, quoted before you book",
  },
];

function RentOrTransfer() {
  return (
    <figure className="not-prose mx-auto my-12 w-full max-w-5xl px-5 lg:px-0">
      <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-ochre">
        Rental car or transfer · which suits your week
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        {choices.map((c, i) => (
          <article
            key={c.name}
            className={`rounded-3xl p-6 md:p-8 ${
              i === 0 ? "bg-forest text-bone" : "bg-sand/70 text-ink"
            }`}
          >
            <h3 className="font-display text-3xl">{c.name}</h3>
            <p className={`mt-1 text-sm ${i === 0 ? "text-bone/75" : "text-ink/70"}`}>
              {c.when}
            </p>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed">
              {c.points.map((p) => (
                <li key={p} className="flex gap-3">
                  <span aria-hidden className="text-ochre">●</span>
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-current/20 pt-4 text-sm">
              <span className="font-medium">What you pay: </span>
              {c.cost}
            </p>
          </article>
        ))}
      </div>
    </figure>
  );
}

export default function RentalCarAirportPickupsHazyviewPage() {
  const gate = pro(6071);
  const view = pro(5694);
  return (
    <>
      <JsonLd
        data={articleLd({
          headline,
          description:
            "Hiring a car at Kruger Mpumalanga International Airport or booking a transfer to Hazyview: documents, deposits, the drive, self-driving Kruger and local lifts.",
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
          eyebrow="Guide · Getting around"
          title={headline}
          titleSize="compact"
          intro="Hire a car at the airport or let someone else drive? Here is how we'd decide, and how to make either one painless."
          byline="Anneli & Matthew"
          datePublished={datePublished}
          readingMinutes={7}
        />

        <Section className="pb-0!">
          <div className="prose-kanaan mx-auto max-w-5xl">
            <TLDR
              items={[
                `Kruger Mpumalanga International Airport (KMIA) is about ${t.kmiaKm} km from Hazyview, roughly ${kmiaMin} minutes.`,
                "Self-driving Kruger or the Panorama Route? Hire a car. Mostly guided drives? A transfer is simpler.",
                "Bring your licence, passport if you're visiting, and a physical credit card in the driver's name.",
                "A sedan is enough for an ordinary Kruger self-drive. Book any dawn lift a day ahead.",
              ]}
            />
            <p>
              The flight lands, the bags come round, and then comes the question
              nobody planned for: how do we get to Hazyview? There is no Uber
              here to fall back on. Settle it before you fly and the first day
              of your holiday is a pretty drive past banana plantations and
              granite hills.
            </p>
          </div>
        </Section>

        <Section className="pb-0!">
          <div className="prose-kanaan mx-auto max-w-5xl">
            <H2 className="mb-4">Do You Need a Rental Car in Hazyview?</H2>
            <p>
              It depends on your week. If you want to be at a Kruger gate when
              it opens and turn down whichever road you like, a car gives you
              that. If your days are guided safaris and afternoons at the pool,
              a hired car spends most of its life parked under a tree, still
              charging you by the day.
            </p>
          </div>
          <RentOrTransfer />
        </Section>

        <Section className="pt-0! pb-0!">
          <div className="prose-kanaan mx-auto max-w-5xl">
            <H2 className="mb-4">Car Hire at Kruger Mpumalanga International Airport</H2>
            <p>
              The airport&rsquo;s own{" "}
              <Ext href={urls.kmiaHire}>car rental page</Ext> lists a good
              spread of firms, among them Avis, Budget, Europcar, First Car
              Rental, Sixt and Tempest. Book online before you travel. It is a
              small airport, and the car you want in a school holiday may not be
              waiting.
            </p>
            <h3 className={h3}>What to have ready at the desk</h3>
            <p>
              Rules are not the same from one company to the next, which is
              where people get caught. <Ext href={urls.avis}>Avis</Ext> rents
              from age 18 with a year on your licence, and adds a young-driver
              surcharge under 25. <Ext href={urls.first}>First Car Rental</Ext>{" "}
              asks for 23 or older and two years. Read your own booking.
            </p>
          </div>
          <NumberedList
            variant="grid"
            items={[
              {
                title: "Your driving licence",
                body: "The card itself. If it isn't in English, arrange an international permit or a translation at home.",
              },
              {
                title: "Passport",
                body: "Visitors from abroad will be asked for it alongside the licence.",
              },
              {
                title: "A real credit card",
                body: "In the driver's name. First Car Rental refuses debit, virtual and digital cards.",
              },
              {
                title: "Room for the deposit",
                body: "The firm holds money on your card. Avis puts its average at about R3,500, and some branches hold more.",
              },
            ]}
          />
          <div className="prose-kanaan mx-auto max-w-5xl">
            <p>
              Before you drive off, walk round the car with your phone and film
              every scratch, the windscreen and the spare wheel. Check the fuel
              gauge. Ask what happens if your flight is late or you return the
              car after hours, and what the insurance excess is for tyres and
              glass. Five dull minutes here save an argument later.
            </p>
          </div>
        </Section>

        <Section className="pt-0! pb-0!">
          <div className="prose-kanaan mx-auto max-w-5xl">
            <h3 className={h3}>Extras to check before you book</h3>
            <p>
              The daily rate is only part of the bill. Look at the insurance
              excess, the daily kilometre limit, the charge for a second driver
              and the fee for dropping the car at a different branch. If you
              plan to drive on into Eswatini or Mozambique, ask first, because a
              hire car needs the firm&rsquo;s{" "}
              <Ext href={urls.hertz}>written permission to cross a border</Ext>. Need
              an automatic or a child seat? Request it when you book, not at the
              desk.
            </p>
          </div>
        </Section>

        <Section className="pb-0!">
          <div className="prose-kanaan mx-auto max-w-5xl">
            <H2 className="mb-4">Driving From KMIA to Hazyview</H2>
            <p>
              {`Allow about ${kmiaMin} minutes for the ${t.kmiaKm} km, and more if you stop for supplies.`}{" "}
              South Africans drive on the left. The road passes farms, villages
              and taxi stops, so watch for people and animals on the verges, and
              for potholes after summer rain. If you land late, we would rather
              you did not learn this road in the dark. Book a lift that night
              and collect a car another day, if your rental firm allows it.
            </p>
            <p>
              We are on the R40. Send us your landing time and we will tell you
              what to look out for at our gate.
            </p>
          </div>
        </Section>

        <div className="mx-auto mt-10 max-w-5xl px-5 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { photo: gate, caption: "Our gate on the R40, the end of the airport drive." },
              { photo: view, caption: "Car parked, bags down: the view from our lookout." },
            ].map(({ photo, caption }) => (
              <figure key={photo.id}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1024px) 512px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-center text-xs text-muted">
                  {caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <Section className="pb-0!">
          <div className="prose-kanaan mx-auto max-w-5xl">
            <H2 className="mb-4">Taking Your Rental Car Into Kruger</H2>
            <p>
              {`Phabeni and Numbi gates are ${gateMins} minutes from our farm. Entrance gates open at `}
              <Ext href={urls.gates}>
                05:30 from October to March and 06:00 from April to September
              </Ext>
              . Inside, SANParks sets the{" "}
              <Ext href={urls.sanparks}>speed limit</Ext> at 50 km/h on tar and
              40 km/h on gravel, and you will want to go slower than that
              anyway. Stay in the car except where signs say you may get out,
              and never leave the road.
            </p>
            <p>
              You don&rsquo;t need a 4x4. Choose a car with a bit of height if
              you can, because you see further over the grass. Fill up in
              Hazyview the afternoon before. Our{" "}
              <Link href="/blog/kruger-from-hazyview" className={link}>
                Kruger from Hazyview guide
              </Link>{" "}
              covers gates and fees.
            </p>
            <Callout eyebrow="Our honest advice">
              Self-drive one morning and book one guided drive. A ranger sees
              what most of us drive straight past.
            </Callout>
          </div>
        </Section>

        <Section className="pb-0!">
          <div className="prose-kanaan mx-auto max-w-5xl">
            <H2 className="mb-4">Airport Pickups and Local Transfers in Hazyview</H2>
            <h3 className={h3}>Airport pickups</h3>
            <p>
              Kanaan Transfers is our own lift service. The airport is just
              past our usual {t.radiusKm} km radius, so we arrange that run
              directly:{" "}
              <a href={whatsappRideLink()} className={link}>
                message Kanaan Transfers on WhatsApp
              </a>
              . Send your flight number, date, landing time,
              number of people and bags. The vehicle seats {t.seats}. Our{" "}
              <Link href="/blog/hazyview-airport-transfer-kmia" className={link}>
                airport transfer guide
              </Link>{" "}
              explains what happens when you land. For bigger groups, the
              airport also lists{" "}
              <Ext href={urls.kmiaShuttle}>shuttle operators</Ext>.
            </p>
            <h3 className={h3}>Lifts around town</h3>
            <p>
              {`Short trips start from R${t.fromZAR}, with the fare agreed before you book. That covers supper out, a supply run or an evening when nobody wants to drive home.`}{" "}
              It also works alongside a rental: leave the car and let someone
              else handle the dark roads. See{" "}
              <Link href="/blog/cab-in-hazyview" className={link}>
                how to book a cab in Hazyview
              </Link>
              , or, if you are skipping the car altogether, our{" "}
              <Link
                href="/blog/getting-around-hazyview-without-a-car"
                className={link}
              >
                car-free week guide
              </Link>
              .
            </p>
          </div>
        </Section>

        <Section className="pb-0!">
          <div className="prose-kanaan mx-auto max-w-5xl">
            <H2 className="mb-4">Getting Back to the Airport: Returning Your Rental Car</H2>
            <p>
              {`Work backwards from your flight. The drive is about ${kmiaMin} minutes, and you still have to fill the tank, hand back the car and check in. `}
              Refuel as your agreement asks and keep the slip. Check the boot,
              the cubbyhole and under the seats, then photograph the car again
              where you leave it. Taking a transfer instead? Send us your
              departure time a few days ahead and we will agree when to leave
              the farm.
            </p>
          </div>
        </Section>

        <Section className="pb-0!">
          <div className="prose-kanaan mx-auto max-w-5xl">
            <H2 className="mb-4">Arriving at Kanaan Guest Farm From the Airport</H2>
            <p>
              Kanaan is our family-run guest farm on the R40 in Hazyview. Anneli
              and Matthew here, and we took it over in {site.ownedSince}. We
              have self-catering lodge rooms, twin rooms, backpacker beds and
              campsites under the mango trees, plus a swimming pool for the
              afternoon you land. Rooms start at R{site.pricing.fromZAR} per
              person sharing for two nights or more (R
              {site.pricing.singleNightZAR} for one night), and camping is R
              {site.pricing.campingTwoZAR} a night for two. See{" "}
              <Link href="/stay" className={link}>
                the rooms
              </Link>{" "}
              and{" "}
              <Link href="/camping" className={link}>
                campsites
              </Link>
              .
            </p>
            <p>
              Check-in runs from 14:00 to 22:00, so tell us if your flight
              lands in the evening. Check-out is from 05:00 to 10:00. For rooms,
              WhatsApp {site.contact.whatsappDisplay}; for lifts, WhatsApp{" "}
              {site.contact.whatsappRideDisplay}. You can also email{" "}
              <a href={`mailto:${site.contact.email}`} className={link}>
                {site.contact.email}
              </a>
              .
            </p>
          </div>
        </Section>

        <Section className="pb-0!">
          <div className="prose-kanaan mx-auto max-w-5xl">
            <H2 className="mb-4">Frequently Asked Questions</H2>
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
              title="Before you book the flight"
              thesis="Decide who is driving, then enjoy the road."
              body={
                <>
                  Tell us your dates and what you want to see, and we will say
                  honestly whether you need the car.
                </>
              }
            />
            <p className="font-display text-base italic text-forest-deep">
              — Anneli &amp; Matthew
            </p>
          </div>
        </Section>

        <Section>
          <div className="prose-kanaan mx-auto max-w-5xl">
            <Sources
              items={[
                { label: "Kruger Mpumalanga International Airport — car rental", href: urls.kmiaHire },
                { label: "Kruger Mpumalanga International Airport — shuttle operators", href: urls.kmiaShuttle },
                { label: "Avis South Africa — rental FAQs", href: urls.avis },
                { label: "First Car Rental — FAQs", href: urls.first },
                { label: "Hertz South Africa — cross-border policy", href: urls.hertz },
                { label: "SANParks — rules and regulations", href: urls.sanparks },
                { label: "Krugerpark.co.za — gate opening times", href: urls.gates },
              ]}
            />
          </div>
        </Section>

        <WhatsAppCTA
          title="Flying into KMIA?"
          body={`Send us your dates and flight. We'll reply with what's free and help with the airport lift. Rooms from R${site.pricing.fromZAR} per person sharing for two nights or more.`}
          buttonLabel="Ask about a room and a pickup"
          href={whatsappAbout("a stay and an airport pickup")}
        />

        <CTA />
      </article>
    </>
  );
}
