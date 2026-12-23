# CargoRain site plan

How the public site is meant to be structured, and why. Written for whoever builds or fills the
pages next — a developer adding a section, or an admin writing the copy from the panel.

The copy itself is not here. Every text below is a field an admin fills in the admin panel, in
three languages, without a deploy. This document says which fields should exist and what each one
is for.

Status: agreed 2026-12-23. Positioning is still open — see `.agents/product-marketing.md`.

## Who the site is for

**3PL companies.** Not shippers and carriers as two separate audiences: a 3PL usually does both,
so the site speaks to one reader — a company running loads and trucks together, with dispatchers,
customers, documents and settlements to keep straight.

This decision cancels the `/for-shippers` and `/for-carriers` pages that an earlier draft had.

## Pages

Five pages on top of the single page the site has today. Each exists in `hy`, `ru` and `en`.

| Page | URL | Why it exists | Priority |
|---|---|---|---|
| Home | `/` | The whole argument, top to bottom | live |
| Contact | `/contact` | The only place a visitor can hand over their details | must |
| Thank you | `/thank-you` | Lands after the form; the only way ads and analytics can count a lead | must |
| About | `/about` | B2B buyers do not sign with a company they cannot identify | must |
| Privacy | `/privacy` | Required by the app stores and by ad review | must |
| Terms | `/terms` | Same | must |
| Blog | `/blog/...` | Only once there is someone specific to write for | later |

`/pricing` stays a section on the home page until prices are public. `/demo` stays folded into
`/contact` until there is paid traffic worth splitting.

Header navigation, four items plus the action: Solution · Pricing · About · Contact ·
**[Request a demo]**. The phone number sits in the header too, not only in the footer.

## Home page, section by section

`new` marks a section that does not exist yet. The rest are already in the schema.

| # | Section | What it does | Fields an admin fills |
|---|---|---|---|
| 1 | nav | Wayfinding and the phone number | 4 links, phone, CTA label |
| 2 | hero | Makes the offer legible in five seconds | headline (8–12 words), subhead (1–2 sentences), primary CTA, secondary CTA, 3 facts, photo |
| 3 | logo wall `new` | Proof that other companies already trust this | heading, logos |
| 4 | problem | The reader's own day, described back to them | 3–4 pains, each a title and one line |
| 5 | solution | The answer in one sentence, then three pillars | heading, line, 3 pillars |
| 6 | features | What the product actually does | 4–6 cards: name, one-line benefit, photo |
| 7 | how | How starting works | 3 steps: title, line |
| 8 | numbers `new` | Figures that make the claims credible | 3–4 metrics: number, label |
| 9 | testimonial `new` | One real customer, named | quote, name, role, company, photo |
| 10 | comparison `new` | Today versus with CargoRain | 5–6 rows, two columns |
| 11 | platforms | The mobile apps | text, store buttons, QR |
| 12 | pricing | Plans, or an invitation to ask | plans |
| 13 | faq | The objections, answered | 6–8 question and answer pairs |
| 14 | CTA band `new` | The last door, with the form in it | heading, line, form or button |
| 15 | footer | Contacts, legal, languages | contacts, links |

Three sections change:

- **early** folds into the CTA band. Asking twice for the same thing weakens both asks.
- **film** stays but becomes switchable. It is good storytelling; a logistics director does not
  read it. The toggle field type already exists.
- **trust** folds into numbers and testimonial, which say the same thing with evidence.

One rule that outranks the rest: **on a phone, before any scrolling, the promise, one proof point
and the phone number must all be visible.** Today the phone number is not there at all.

## Contact

| Block | Fields |
|---|---|
| Heading | heading, and the reply promise ("we call back within N working hours") |
| Form | 5 fields, plus the button label |
| Direct channels | phone, Telegram, email, address, working hours |
| Reassurance | one line about what happens to their data |

The form asks for five things and no more. Name, company and phone are required; fleet size or
monthly volume and a message are optional. Email is not required — in this market a 3PL is reached
by phone. Every required field costs submissions, so each one has to earn its place.

The volume field is the one that pays for itself: it is how sales decides who to call first.

Hidden with every submission: language, UTM tags, and the page the visitor came from.

## Thank you

Heading, then two or three lines saying what happens now and when, then a way back into the site.
Thin, but it is the page analytics and ad platforms count, so it cannot be skipped.

## About

Heading, two paragraphs of history, the team (photo, name, role), the legal details (tax number,
registered address), contacts. In B2B this page sells.

## Privacy and Terms

One rich-text field each, plus a last-updated date. No structure needed.

## Writing rules for whoever fills the fields

- One primary call to action per page. Everything else is secondary.
- Buttons name the outcome, not the mechanic: "Request a demo", never "Submit".
- Every claim specific and defensible: "three times faster", never "the best solution".
- Headlines carry the result, not the capability: "Close the month in a day", not "Powerful analytics".
- Use the customer's words, not our internal vocabulary.
- Pains are concrete: "The driver is not answering and the customer is calling", not "inefficient processes".

## Build order

1. Lead capture: `Leads` table, public endpoint, admin list, Telegram notification, `/contact`, `/thank-you`
2. Analytics and UTM capture, so step 1 can be measured
3. The repeating-item field types behind the four new sections (the block library)
4. The four new home sections
5. `/about`, `/privacy`, `/terms`, plus sitemap, hreflang and JSON-LD
6. Copy, rewritten in three languages against the positioning
7. Photography and motion, last

Steps 6 and 7 come last on purpose. Rewriting copy before the structure is settled means writing it
twice, and art direction is the most expensive thing on the list and the least likely to change
whether a 3PL calls.
