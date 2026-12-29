# CLAUDE.md: Web Witch (webwitch.click)

Website of Web Witch, the web studio of Julia Savransky-Perl. Hebrew (`/he/*`, default) and English (`/en/*`).

This branch is a rebuild from scratch, started 2026-12-24. `main` is the old site, which stays live until Julia approves this one.

## Behavior rules (from Julia)

- **Auto-fix without asking:** changes visitors cannot see (technical files, meta tags, JSON, configuration).
- **Ask first:** changes to what visitors see (layout, colors, fonts, text, animations, components). Format:
  > 🎨 **שינוי ויזואלי נדרש:** [תיאור קצר]
  > **למה:** [הסבר]
  > **מה ישתנה:** [לפני / אחרי]
  > האם להמשיך?
- **No prices** anywhere on the site, including meta tags and structured data, until Julia finalizes them.

## Structure

- Next.js 16, Pages Router, static pages per language. Metadata goes through `components/Seo.tsx`.
- Copy: `i18n/he.ts` and `i18n/en.ts` (en is typed from he). Read it with `useT()` and `useLang()` from `lib/i18n.ts`.
- Voice: smart, warm, playful. Short sentences (about 12 words), no dashes, at most one emoji per line at its end. Hebrew speaks to one client in the feminine ("את"). Calls to action are an offer or a question, not an order.
- Each main page's `h1` starts with a small plain line (`topic` in `i18n/`, class `topic`) that says what the page is about, so the playful titles can stay playful.
- The headline (`home.title`) may change: Julia has not chosen a slogan yet.
- Styling: CSS Modules. Colors in `styles/global.css` are Julia's five brand colors only. Use logical properties so RTL works.
- Logo: `components/Logo.tsx` (long logo, `public/images/logo-long.svg`). The short logo is only for places too small for the long one, such as the favicon.
- Header logo: `components/NavLogo.tsx`, Julia's exception to that rule. The short logo opens like an automatic door into the long one and the broom wags. It opens once by itself per visit. Its parts are in `public/images/logo-parts.svg`, cut from the long logo.
- 404 page (`components/NotFound.tsx`): the witch's hut on chicken legs (Izbushka) stands in place of the 0. Under `/he` and `/en` it is served by `pages/[lang]/[...missing].tsx`, so it has the right language. The hut (`components/Hut.tsx`, `lib/hut.ts`, an original 2D canvas drawing) stands alone and can be used elsewhere. With `playful`, as beside the coupon, each hover or tap turns the open hut 180 degrees (Julia found a full circle annoying). Hover, focus or a first tap plays it, a click goes home.
- Opening of the home page: `components/TypingHero.tsx`, Julia's idea. Paper hands type on a screen what Web Witch does (`home.phrases`), delete, and stop at the title. Then the confetti key leads, and after any first press the other six picture keys wake up too (`components/MagicKey.tsx`, `components/HeroShow.tsx`, `lib/confetti.ts`): Esc and @ end with a link and never change the page by themselves, Space takes the gravity away, Ctrl+Z puts everything back, and the pencil key turns the screen into the drawing board (`Doodle`, loaded only then) while the keyboard shrinks into a way back. The magnifying glass shows the code behind the windows (`Code`, a second copy laid out in the same places) and the `secrets` everywhere else. It is put down with its key, Esc, a click or the button under the screen. They are drawn keys only, because the visitor's real space bar and Esc have jobs of their own. The real `h1` and text are always in the page, the typed copy is decoration. After replacing a hand picture, update its fingertips in `lib/keyboard.ts`. Every motion respects `prefers-reduced-motion`.
- Testimonials: `data/testimonials.ts`, real client words only, shortened but never reworded. Home shows the WhatsApp screenshots in phones (`PhoneTestimonials`), About shows them as text (`Testimonials`, which can move). This repository is public: add a client only after they agree to publication.
- FAQ answers with `missing: true` wait for facts from Julia and are also hidden in production (`lib/drafts.ts`).
- Projects: `data/projects.ts`. Each has one or more categories, chosen by Julia, like the filter itself.
- Home shows three projects (`components/Work.tsx`), and the booklet stays out of it until the municipality approves. Julia asked that it look like a direct continuation of the opening: the same desk, the title on paper keys that cover the sleeves of the hands, and each site on the same screen with a key to press. That world ends there: the desk dissolves in printed dots into `--next` in `Work.module.css`, the background of the section after it. The screens stack while scrolling (`position: sticky`), and a covered screen scrolls back into sight on keyboard focus. The projects page hangs them as polaroids on a string (`components/PolaroidLine.tsx`): Julia asked for the format of "Hanging Polaroid Image Carousel" by Kedhareswer Naidu on 21st.dev. It does not play by itself.
- The letter after the projects (`components/ClientLetter.tsx`, texts under `letter` in `i18n/`): Julia speaks to the client about what is hard for her, with her photo and name. Julia approved the idea, taken from the landing pages of Josh W. Comeau. She asks questions there, and what the client needs comes out of them, so the letter never says that the client does not know. The words are a draft until Julia approves them. It shares the yellow background of the testimonials.
- About page: Julia's skills (`components/Toolbox.tsx`) fall into a pile that can be thrown around (`lib/toolPile.ts`, `matter-js`, loaded only when the box is on the screen). Tags turn upright to stay readable. Julia asked for the format of "Physics Tags" by ReactHive on 21st.dev.
- The photo there (`components/CodePortrait.tsx`): a lens follows the cursor and shows Julia drawn in code. The drawing is made from the photo, so after replacing `myProfile.jpg` run `node scripts/code-portrait.mjs`.
- `@property` in CSS is global, also inside a CSS Module: a registered name changes that variable in every component. Registered names carry their component's name (`--lens-x`), never a short one such as `--x`.
- Scroll effects are CSS scroll-driven animations, with no library. The page must be complete without them.
- Page edges: `--gutter` in `styles/global.css`. On wide screens it leaves room for the floating buttons, so nothing sits under them.
- Goal of the site: a booked first call. The hero's main button, the header link and `Closing` lead to the contact page. WhatsApp links open with a first line written (`whatsappUrl`).
- Contact form: `components/ContactForm.tsx`, a letter that folds into a paper plane after it is sent (`lib/paperPlane.ts`, 2D canvas, no library). What should appear on the folded paper carries `data-ink`. With reduced motion the thank-you note simply appears. Julia asked for the format of "Paper Plane" by Aashir Zayd on 21st.dev.
- Drawing board: `components/Doodle.tsx` (`lib/doodle.ts`, `lib/stickers.ts`), opened only by the pencil key of the home page. Julia decided that it has no page of its own and no part in the easter egg. The drawing stays on the visitor's device. On a phone its tools are four buttons (`DRAWERS`) that show the present choice, one group open at a time, and starting to draw folds it. A wide screen shows them all.
- Easter egg, as Julia decided on 2026-12-29: three crystals (`components/HiddenCrystal.tsx`, `lib/crystals.ts`, drawn in `components/Crystal.tsx`) hide on About, Process and Projects. Hover, a tap or Enter makes one fly into its slot in the header (`components/CrystalSlots.tsx`), which slides in when the header is scrolled away. Movement that starts by itself stays under five seconds. Trial versions have a button in the footer that starts the game over, and so does a link that ends in `?crystals=new` (`components/PlayAgain.tsx`). After `PATIENCE` seconds an arrow points at the crystal, once per visit, and it stays away from every way to contact Julia.
- The contact page shows a banner to everyone (`components/GiftBox.tsx`), because Julia wants also those who skip the game to get the coupon. The missing crystals can be collected in it, and with all three it becomes a gift box. It opens in place above the form on wide screens and as a window (`dialog`) on phones, never on a page of its own, so nobody is taken away from writing to Julia. Julia chose this on 2026-12-29. Inside: the hut and a 10% coupon (`components/HutGift.tsx`). A scratched code is written into the letter by itself until it was sent once. Julia approved the coupon terms on 2026-12-29: several clients may use the same code, and a late client is still welcome.
- The coupon is a scratch card (`components/ScratchCard.tsx`), Julia's idea: the cursor is a coin, passing over the card scratches it, and at 60% (`ENOUGH`) the rest fades. The button beside it reveals the code without scratching, and the terms stay readable outside the card.
- Coupon code: one fixed code for everyone, `COUPON_CODE` in `lib/myCoupon.ts`, Julia's choice on 2026-12-29. Sharing it is fine, so nothing checks it. The end date is counted on the visitor's device. `couponTerms` in `i18n/` and `COUPON_DAYS` change together.
- `components/Closing.tsx`: the large link to the contact page at the end of a page.
- Client logos: `data/clients.ts`, on the home page. Use the client's own file, never a redrawn logo. They float in small bubbles (`components/Clients.tsx`), grey until popped. They drift slowly all over the white box and bounce off its edges and each other (`lib/bubbles.ts`, elements with `data-solid` are never covered). The broom (`public/images/broom.svg`, cut from the logo) is the cursor there. Julia removed the broom that swept past by itself. Hover, focus or a first tap pops a bubble; the next click opens the client's site.
- Process page: `pages/[lang]/process.tsx`. The steps wait for Julia's approval. `components/ProcessPicture.tsx` draws them.
- Booking a first call: `BOOKING_URL` in `lib/site.ts`. Empty hides the button (`components/BookingLink.tsx`), the calendar on the process page (`components/BookingCalendar.tsx`, `BOOKING_EMBED_URL`) and the privacy section. Never write that slots are taken or running out.
- Accessibility statement, privacy policy, terms: texts in `i18n/`, shown by `components/InfoPage.tsx`. `missing: true` lines are drafts. Update the privacy policy whenever the site collects or sends something new.
- Accessibility menu: `lib/a11y.ts` (settings on `<html>`, rules in `styles/global.css`), `lib/readAloud.ts`. The menu does not replace accessible pages: target is WCAG 2.2 AA.
- Floating buttons: `components/FloatingTool.tsx` (drag, shrink), `lib/toolbox.ts` (saved choices). The accessibility menu can also move them, for visitors who cannot drag. On a phone they shrink towards the edge while the keyboard of the home page is under them (`data-under-tools`).
- Google Analytics loads only after the visitor agrees (`lib/consent.ts`, `components/ConsentBar.tsx`).
- Canonical URLs use `www`, because the bare domain redirects there.
- Add new pages to `public/sitemap.xml`. This is the Pages Router, so `app/sitemap.ts` and `export const metadata` do nothing here.
- Page titles and descriptions (`meta` in `i18n/`) use the words clients search for, such as "בניית אתר", and are unique per page. Every project has an `alt` that says what its picture shows.
- Contact mail: `EMAIL_USERNAME`, `EMAIL_PASSWORD`. Google: `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_GSC_VERIFICATION`.
- Vercel deploys `main` to production and other branches to a preview.
