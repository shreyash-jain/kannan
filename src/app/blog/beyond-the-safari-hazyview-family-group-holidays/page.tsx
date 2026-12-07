import Link from "next/link";
import Image from "next/image";
import { Section, Eyebrow, H2 } from "@/components/Section";
import { CTA } from "@/components/CTA";
import { JsonLd } from "@/components/JsonLd";
import { img, type Img } from "@/lib/images";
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

const slug = "beyond-the-safari-hazyview-family-group-holidays";
const datePublished = "2026-12-07";
const headline =
  "Beyond the Safari: Why Hazyview Is Perfect for Family Holidays, Group Trips and Outdoor Experiences";
const description =
  "Discover why Hazyview is perfect for family holidays, group trips and outdoor adventures. Explore local attractions and stay at Kanaan Guest Farm.";

const linkClass =
  "font-medium text-ochre underline decoration-ochre/50 underline-offset-4 hover:text-ochre-deep";
const h3Class = "mt-10 mb-3 font-display text-2xl text-forest-deep";

const faqs = [
  {
    q: "Is Hazyview a good destination for family holidays?",
    a: "Yes, particularly for mixed ages. Kruger and the Sabie waterfalls are both day trips from here, so nobody has to repack, and a day that is too long for the youngest can be swapped for a morning in the pool.",
  },
  {
    q: "What can groups do in Hazyview besides going on safari?",
    a: "On our farm: walk the marked trails, spend a morning at the waterfall and rock pool, ride bikes you bring with you, swim, and braai. Further out there are the Panorama Route viewpoints and the waterfalls around Sabie.",
  },
  {
    q: "Where can large groups stay near Kruger National Park?",
    a: `Look for somewhere with more than one kind of bed. At Kanaan we have lodge rooms, twin rooms, an ${site.capacity.backpackersBeds}-bed wooden house and camping for up to ${site.capacity.campingPeople} people, about ${site.distances.krugerGateMinutesMin} to ${site.distances.krugerGateMinutesMax} minutes from the Kruger gates.`,
  },
  {
    q: "How many days should you spend in Hazyview?",
    a: "Four nights is a comfortable minimum. That gives you one Kruger day, one Panorama Route or waterfall day, and a day on the farm with nowhere to be.",
  },
  {
    q: "Is camping available in Hazyview for families and groups?",
    a: `Yes. We have ${site.capacity.campsitePitches} shaded pitches under mango trees, each with power and water, and a shared ablution block with hot showers. A pitch is R${site.pricing.campingTwoZAR} a night for two people or R${site.pricing.campingSoloZAR} for one. For group rates, ask us.`,
  },
];

export const metadata = createBlogPostMetadata({
  slug,
  title: headline,
  description,
  image: img.lowveldViewReal,
  datePublished,
  category: "guide",
});

function Figure({ image, caption }: { image: Img; caption: string }) {
  return (
    <div className="mx-auto max-w-5xl px-5 lg:px-8">
      <figure>
        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="object-cover"
          />
        </div>
        <figcaption className="mt-3 text-center text-xs text-muted">
          {caption}
        </figcaption>
      </figure>
    </div>
  );
}

export default function BeyondTheSafariPage() {
  return (
    <>
      <JsonLd
        data={articleLd({
          headline,
          description,
          path: `/blog/${slug}`,
          image: img.lowveldViewReal.src,
          datePublished,
        })}
      />
      <JsonLd data={faqLd(faqs)} />

      <article>
        <BlogHero
          image={img.lowveldViewReal.src}
          alt={img.lowveldViewReal.alt}
          eyebrow="Guide · Families and groups"
          title={headline}
          titleSize="compact"
          intro="Not everyone in your car wants to be up before five. Here is how we would plan the rest of the holiday."
          byline="Anneli & Matthew"
          datePublished={datePublished}
          readingMinutes={7}
        />

        <Section>
          <div className="prose-kanaan mx-auto max-w-prose">
            <TLDR
              items={[
                "Plan one or two Kruger days, not a week of them.",
                "Our waterfall, rock pool, walking trails and swimming pool need no driving and no entry ticket for guests.",
                
                `Schools, reunions and teams can mix rooms, dorm beds and camping. School groups start at R${site.pricing.schoolGroupFromZAR} per learner per night.`,
                "Coming in December? Book your Kruger day visit online before you travel.",
              ]}
            />

            <p>
              Picture the second morning of a family trip. The alarm goes at
              half past four. One grandparent is delighted, the teenager is not
              speaking to anyone, and the five-year-old has lost a shoe.
            </p>
            <p>
              Kruger is wonderful, and you should go. We just don&rsquo;t think it should be the whole holiday. Good Hazyview family holidays have a rhythm to them: a big day, then an easy one. 
            </p>
            <p>
              We run{" "}
              <Link href="/" className={linkClass}>
                Kanaan Guest Farm
              </Link>
              , on the R40, so we are hardly neutral. Still, we would argue that the days needing the least planning are often the ones people remember.
            </p>

            <H2 className="mt-12 mb-4">
              Hazyview is more than the road to Kruger.
            </H2>
            <p>
              Hazyview sits in the Mpumalanga Lowveld, among banana and
              macadamia farms, with the escarpment rising to the west and the
              park to the east. That position is the whole point. You can watch
              elephant one day and stand on the edge of a canyon the next, and
              sleep in the same bed both nights.
            </p>
          </div>
        </Section>

        <StatGrid
          stats={[
            {
              value: `${site.distances.krugerGateMinutesMin}–${site.distances.krugerGateMinutesMax} min`,
              label: "To the Kruger gates",
              body: "From the farm. We usually point guests to Phabeni.",
            },
            {
              value: `${site.distances.kmiaMinutes} min`,
              label: "From the airport",
              body: "Kruger Mpumalanga International.",
            },
            {
              value: "~40 min",
              label: "To the Panorama Route",
              body: "Up the escarpment to the first big viewpoints.",
            },
          ]}
        />

        <Section className="pt-0!">
          <div className="prose-kanaan mx-auto max-w-prose">
            <H2 className="mb-4">
              Outdoor activities in Hazyview that start at your door.
            </H2>
            
            <h3 className={h3Class}>The waterfall and rock pool</h3>
            <p>
              On the far side of the farm the water slides over broad, smooth
              rock, with the valley opening out below. Take a picnic and a
              camera. Wet rock is slippery, so children need an adult with them,
              and it is worth asking us about the water level after heavy rain.
            </p>
          </div>
        </Section>

        <Figure
          image={img.waterfall}
          caption="The rock shelves above the waterfall on Kanaan, with the Lowveld beyond."
        />

        <Section>
          <div className="prose-kanaan mx-auto max-w-prose">
            <h3 className="mb-3 font-display text-2xl text-forest-deep">
              Hiking and mountain biking
            </h3>
            <p>
              Marked trails run from our gate, out through the macadamias and
              into the bushveld. Mountain bikers get single-track and farm
              roads. One catch: we don&rsquo;t hire bikes, so bring your own.
            </p>
            <h3 className={h3Class}>Swimming, games and the braai</h3>
            <p>
              The pool earns its keep after a hot morning. The entertainment
              room has a pool table and foosball, which is where the teenagers
              tend to resurface. By evening most people have drifted to the
              fire. Free WiFi covers the property, for better or worse. The full
              list is on our{" "}
              <Link href="/facilities" className={linkClass}>
                farm facilities page
              </Link>
              .
            </p>
          </div>
        </Section>

        <Figure
          image={img.poolReal}
          caption="The swimming pool at Kanaan."
        />

        <Section>
          <div className="prose-kanaan mx-auto max-w-prose">
            <H2 className="mb-4">
              Things to do in Hazyview when you do head out.
            </H2>
            <h3 className="mb-3 font-display text-2xl text-forest-deep">
              Kruger National Park
            </h3>
            <p>
              This is the Big Five day, and an early start is worth it because
              animals move while it is cool. In December and January the{" "}
              <a
                href="https://www.sanparks.org/parks/kruger/get_there/gates.php"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                entrance gates open at 05:30 and close at 18:30
              </a>
              . With small children, half a day is plenty.
            </p>
            <p>
              Budget for the{" "}
              <a
                href="https://www.sanparks.org/wp-content/uploads/2026/02/daily_conservation_fees_2026_27.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                daily conservation fee
              </a>
              : R140 per South African adult and R692 per international adult,
              until 31 October 2027. For twenty South African adults that is
              R2,800 each time you go in, which is another reason to choose your
              park days. Over the December holidays the number of day visitors
              at each gate is capped, so book online first. Our guide to{" "}
              <Link href="/blog/kruger-from-hazyview" className={linkClass}>
                Kruger from Hazyview
              </Link>{" "}
              covers the morning itself.
            </p>
            <h3 className={h3Class}>Sabie waterfalls and the Panorama Route</h3>
            <p>
              Lisbon, Berlin and Mac Mac Falls each need only a short walk from
              the parking area, which suits grandparents and prams better than a
              long hike. Further along are God&rsquo;s Window, Bourke&rsquo;s
              Luck Potholes and the Three Rondavels. Trying to see all of it in
              one go makes for a very long day, and each paid stop charges per
              person. Check the cloud before you leave, too. A white-out at
              God&rsquo;s Window is a real thing. Our{" "}
              <Link
                href="/blog/panorama-route-from-hazyview"
                className={linkClass}
              >
                Panorama Route guide
              </Link>{" "}
              helps you pick.
            </p>

            <H2 className="mt-12 mb-4">
              Hazyview family holidays: a four-night plan.
            </H2>
            
          </div>
        </Section>

        <NumberedList
          items={[
            {
              title: "Arrive and do nothing much",
              body: "Check-in is from 14:00. Shop in Hazyview on the way, swim, light the fire.",
            },
            {
              title: "Kruger",
              body: "Leave early, and come back when the youngest has had enough. Tell us the evening before what time you are heading out.",
            },
            {
              title: "Stay on the farm",
              body: "Sleep in. Walk to the waterfall, take the photographs, let the children win at foosball.",
            },
            {
              title: "Waterfalls and viewpoints",
              body: "Choose two or three stops rather than all of them, and be back for supper.",
            },
          ]}
        />

        <Section className="pt-0!">
          <div className="prose-kanaan mx-auto max-w-prose">
            <H2 className="mb-4">Group trips: schools, reunions and teams.</H2>
            <p>
              The farm is fenced, with a motorised gate, and you can ask about having the whole place to yourselves.
            </p>
            <h3 className={h3Class}>School trips</h3>
            <p>
              The trails, the water and a day in Kruger give teachers plenty to build lessons around. We don&rsquo;t run a teaching programme, so
              the learning is yours to lead. Rates start at R
              {site.pricing.schoolGroupFromZAR} per learner per night, and our{" "}
              <Link
                href="/blog/affordable-school-trip-lowveld"
                className={linkClass}
              >
                school trip guide
              </Link>{" "}
              goes further.
            </p>
            <h3 className={h3Class}>Family reunions and friends</h3>
            <p>
              Put the grandparents in a lodge room and the cousins in tents.
              Everyone meets at the braai and nobody has to share a bathroom with
              an uncle who showers for forty minutes.
            </p>
            <h3 className={h3Class}>Work retreats and team weekends</h3>
            <p>
              The covered venue seats {site.capacity.wedding.indoor} and is open
              to the valley on its sides. Bring your own facilitator or
              activities; what we offer is the space and the quiet. See{" "}
              <Link href="/group-functions" className={linkClass}>
                group functions and family gatherings
              </Link>
              .
            </p>
          </div>
        </Section>

        <Figure
          image={img.viewpointGazebo}
          caption="The picnic gazebo at the viewpoint above the farm."
        />

        <Section>
          <div className="prose-kanaan mx-auto max-w-prose">
            <H2 className="mb-4">
              Family and group accommodation in Hazyview.
            </H2>
            <p>
              Count heads, then mix and match. There are photographs of each on our page of{" "}
              <Link href="/stay" className={linkClass}>
                accommodation in Hazyview
              </Link>
              .
            </p>
          </div>
        </Section>

        <NumberedList
          variant="grid"
          items={[
            {
              title: "Lodge rooms, sleeping 2 to 7",
              body: "Private en-suite and kitchenette. R300 to R350 per person sharing. The easy choice for a family.",
            },
            {
              title: "Twin rooms",
              body: `Two single beds and a private bathroom, from R${site.pricing.fromZAR} per person sharing on stays of two nights or more.`,
            },
            {
              title: "The backpacker house",
              body: `${site.capacity.backpackersBeds} beds, with a shared bathroom, kitchen and lounge. Good for a team or a bunch of friends.`,
            },
            {
              title: "Camping",
              body: `R${site.pricing.campingTwoZAR} a pitch a night for two, R${site.pricing.campingSoloZAR} for one. Room for up to ${site.capacity.campingPeople} people.`,
            },
          ]}
        />

        <Section className="pt-0!">
          <div className="prose-kanaan mx-auto max-w-prose">
            <h3 className="mb-3 font-display text-2xl text-forest-deep">
              Camping in Hazyview under the mango trees
            </h3>
            <p>
              Our mango trees are forty years old, and their shade matters in
              January. There are {site.capacity.campsitePitches} pitches with
              power and water at each, and a shared ablution block with hot
              showers a short walk away. Details are on the{" "}
              <Link href="/camping" className={linkClass}>
                camping page
              </Link>
              .
            </p>
          </div>
        </Section>

        <Figure
          image={img.campingAvenueWide}
          caption="The camping ground, under the mango avenue."
        />

        <Section>
          <div className="prose-kanaan mx-auto max-w-prose">
            <H2 className="mb-4">Before you book.</H2>
            <h3 className="mb-3 font-display text-2xl text-forest-deep">
              Self-catering or cooked meals?
            </h3>
            <p>
              Self-catering is cheaper and bends around early starts. Cooking for
              thirty is also nobody&rsquo;s idea of a holiday. We can do a
              continental breakfast and a South African dinner if you tell us in
              advance. We don&rsquo;t offer a halaal option, so groups who need
              one should plan their own catering.
            </p>
            <h3 className={h3Class}>When should you come?</h3>
            <p>
              May to September is dry, with thinner bush and easier game
              viewing; mornings can be properly cold in an open vehicle. October
              to April is hot and green, with fuller waterfalls and afternoon
              storms. That is the swimming season. Or read our{" "}
              <Link
                href="/blog/when-to-visit-kruger-hazyview-month-by-month"
                className={linkClass}
              >
                month-by-month guide
              </Link>
              .
            </p>
          </div>
          
        </Section>

        <Figure
          image={img.entertainmentPoolTable}
          caption="The entertainment room, for the hours between things."
        />

        <Section>
          <div className="prose-kanaan mx-auto max-w-prose">
            <ClosingBlock
              title="Beyond the safari"
              thesis="See Kruger. Then give everyone a day that asks nothing of them."
              body="That is the secret of good Hazyview family holidays. If we could change one thing about most itineraries, we would add a night and give it to the farm."
            />
            <p className="font-display text-base italic text-forest-deep">
              — Anneli &amp; Matthew
            </p>

            <H2 className="mt-12 mb-4">Questions families and groups ask us.</H2>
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

            <Sources
              items={[
                {
                  label: "SANParks · Kruger gate times",
                  href: "https://www.sanparks.org/parks/kruger/get_there/gates.php",
                },
                {
                  label:
                    "SANParks · daily conservation fees, 1 November 2026 to 31 October 2027",
                  href: "https://www.sanparks.org/wp-content/uploads/2026/02/daily_conservation_fees_2026_27.pdf",
                },
              ]}
            />
          </div>
        </Section>

        <WhatsAppCTA
          title="Planning a family holiday or group getaway?"
          body="Tell Anneli or Matthew how many are coming, what sort of beds you need and your dates. We will tell you honestly what fits."
          buttonLabel="Ask about your dates on WhatsApp"
          pageKey="stay"
        />

        <Section>
          <div className="mx-auto max-w-3xl">
            <Eyebrow>Keep reading</Eyebrow>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <Link
                href="/blog/things-to-do-around-hazyview"
                className="group block rounded-2xl border border-black/5 bg-bone p-6 transition-colors hover:border-ochre/40"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-muted">
                  Guide · Things to do
                </p>
                <h3 className="mt-3 font-display text-xl text-forest-deep group-hover:text-ochre">
                  Things to do around Hazyview
                </h3>
              </Link>
              <Link
                href="/blog/things-to-do-with-kids-hazyview-kruger"
                className="group block rounded-2xl border border-black/5 bg-bone p-6 transition-colors hover:border-ochre/40"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-muted">
                  Guide · With children
                </p>
                <h3 className="mt-3 font-display text-xl text-forest-deep group-hover:text-ochre">
                  Things to do with kids around Hazyview
                </h3>
              </Link>
            </div>
          </div>
        </Section>

        <CTA />
      </article>
    </>
  );
}
