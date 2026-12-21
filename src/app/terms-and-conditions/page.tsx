import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PageHero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions · Kanaan Guest Farm",
  description:
    "Booking, payment, cancellation, check-in, group booking and house rule terms for guests of Kanaan Guest Farm in Hazyview, Mpumalanga.",
  alternates: { canonical: "/terms-and-conditions" },
};

type Clause = {
  title: string;
  intro?: string;
  items?: { label?: string; text: string }[];
};

// Legal wording supplied by the owners (last updated December 2026). Change it
// only on their instruction.
const clauses: Clause[] = [
  {
    title: "Bookings and payment",
    items: [
      { text: "A booking is confirmed once the booking deposit of 50% of the total amount has been received." },
      { text: "The balance is payable 30 days before arrival." },
      { text: "Rates are quoted in South African Rand (ZAR) and include VAT." },
      { text: "The number of guests may not exceed the number confirmed on the booking without prior arrangement." },
    ],
  },
  {
    title: "Cancellations",
    items: [
      { text: "Cancellations made more than 30 days before arrival: 100% of the deposit is refunded." },
      { text: "Cancellations made 7 days or less before arrival: no refund." },
      { text: "No-shows and early departures are charged in full." },
    ],
  },
  {
    title: "Check-in and check-out",
    items: [
      { text: "Check-in is from 14:00 and check-out is by 10:00." },
      { text: "Early check-in or late check-out is only possible by prior arrangement with the Lodge." },
      { text: "Guests may not arrive at the property before the agreed check-in time without the Lodge’s permission, out of respect for other guests." },
      { text: "Guests may be asked to show an ID or passport on check-in." },
    ],
  },
  {
    title: "Group bookings (more than 10 guests)",
    items: [
      { text: "The lead guest and every adult guest will be asked to sign the Lodge’s Group Indemnity, House Rules and Breakage Agreement on check-in." },
      { text: "By signing, the group accepts liability for any breakages or damage during the stay. The full cost must be paid before departure." },
      { text: "The Lodge may, at its discretion, request a refundable breakage deposit. This is refunded after a walk-through inspection at check-out, less the cost of any damage." },
      { text: "Guests who refuse to sign the agreement may be refused check-in." },
    ],
  },
  {
    title: "House rules",
    intro:
      "Our house rules exist so that every guest can feel safe, comfortable and able to enjoy themselves while respecting others. They apply to all guests and their visitors.",
    items: [
      { label: "Quiet hours", text: "22:00 to 07:00. No music may be played at the lodge during this time." },
      { label: "Events area", text: "where booked, music and gatherings are allowed in the events area. After 22:00, noise must be kept low enough that it cannot be heard at the lodge." },
      { label: "Braai", text: "fires and braais only in the designated braai areas. Fires must be supervised and put out properly." },
      { label: "Pool", text: "no alcohol at the pool, and no glass in the pool area." },
      { label: "Swimming", text: "no swimming after dark." },
      { label: "Respect for staff", text: "our staff must be treated with courtesy and respect at all times." },
      { label: "Respect for other guests", text: "guests must not disturb or interfere with other guests staying on the farm." },
      { label: "Care of property", text: "the property, furniture and equipment must be looked after and used only for their intended purpose." },
      { label: "Children", text: "children must be supervised by an adult at all times, especially at the pool and braai areas." },
      { label: "Visitors", text: "only guests on the booking may stay overnight. Day visitors must be arranged with the Lodge in advance." },
    ],
  },
  {
    title: "Breakages and damage",
    items: [
      { text: "Guests are liable for any loss of or damage to the Lodge’s buildings, furniture, equipment, linen, crockery, vehicles, plants or other property caused by them or their visitors." },
      { text: "Damage is charged at the actual cost of repair or replacement, including labour, and must be paid before departure." },
      { text: "Excessive cleaning beyond normal use is charged at cost." },
      { text: "Please report any breakage to the Lodge as soon as it happens." },
    ],
  },
  {
    title: "Right of admission and removal",
    items: [
      { text: "The Lodge reserves the right of admission." },
      { text: "The Lodge reserves the right to ask any guest, or a whole group, to leave the property if the house rules are broken or if their conduct endangers or seriously disturbs others. In that case no refund of the accommodation will be given, and any amounts owing for breakages or damage remain payable." },
    ],
  },
  {
    title: "Indemnity and assumption of risk",
    intro:
      "Guests use the Lodge and its facilities entirely at their own risk. Kanaan Guest Farm is a working farm in a natural bush environment, with uneven terrain, water and a swimming pool, fires and braai areas, insects, snakes and other wildlife, farm vehicles and equipment, and changing weather conditions.",
    items: [
      { text: "Simba Ventures (Pty) Ltd, its directors, staff and agents accept no liability for any injury, illness, death, loss, theft or damage to any guest, visitor or their personal property, including vehicles, except as set out in item 4 below." },
      { text: "Guests who consume alcohol do so at their own risk and remain responsible for their own conduct and safety." },
      { text: "Guests are responsible for their own valuables. The Lodge is not responsible for items lost, stolen or left behind." },
      { text: "Nothing in these terms excludes the Lodge’s liability for loss or harm caused by its own gross negligence, as required by the Consumer Protection Act 68 of 2008." },
    ],
  },
  {
    title: "Personal information",
    intro:
      "We collect guests’ personal information, such as names, contact details and ID numbers, only to manage bookings, meet our legal obligations and keep signed agreements on record. We handle it in line with the Protection of Personal Information Act 4 of 2013 and do not share it with third parties for marketing.",
  },
  {
    title: "Changes to these terms",
    intro:
      "We may update these Terms and Conditions from time to time. The version on our website at the time of your stay applies.",
  },
];

export default function TermsPage() {
  return (
    <>
      <Breadcrumbs
        trail={[
          { label: "Home", href: "/" },
          { label: "Terms & Conditions", href: "/terms-and-conditions" },
        ]}
      />

      <PageHero
        eyebrow="Last updated: December 2026"
        title="Terms & Conditions"
      />

      <Section>
        <div className="measure space-y-12 text-ink/85">
          <p>
            {site.name} is operated by {site.operator.legalName} (Reg.{" "}
            {site.operator.registrationNumber}), Hazyview, Mpumalanga
            (&ldquo;the Lodge&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;). By
            making a booking or staying at {site.name}, all guests agree to
            these Terms and Conditions. The lead guest who makes the booking
            accepts them on behalf of everyone in their party and must make sure
            every guest is aware of them.
          </p>

          {clauses.map((c, i) => (
            <div key={c.title}>
              <h2 className="font-display text-2xl tracking-tight text-forest-deep">
                {i + 1}. {c.title}
              </h2>
              {c.intro && <p className="mt-4">{c.intro}</p>}
              {c.items && (
                <ol className="mt-4 list-decimal space-y-3 pl-5">
                  {c.items.map((item) => (
                    <li key={item.text}>
                      {item.label && (
                        <strong className="font-medium text-forest-deep">
                          {item.label}:{" "}
                        </strong>
                      )}
                      {item.text}
                    </li>
                  ))}
                </ol>
              )}
            </div>
          ))}

          <div>
            <h2 className="font-display text-2xl tracking-tight text-forest-deep">
              {clauses.length + 1}. Contact
            </h2>
            <p className="mt-4">{site.name}, Hazyview, Mpumalanga</p>
            <p className="mt-2">
              Email:{" "}
              <a
                href={`mailto:${site.contact.email}`}
                className="underline hover:text-ochre"
              >
                {site.contact.email}
              </a>
              <br />
              Phone / WhatsApp:{" "}
              <a
                href={`https://wa.me/${site.contact.whatsapp.replace("+", "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-ochre"
              >
                {site.contact.whatsappDisplay}
              </a>
            </p>
            <p className="mt-6">
              <Link href="/contact" className="underline hover:text-ochre">
                Get in touch with us
              </Link>
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
