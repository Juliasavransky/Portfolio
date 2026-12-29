import type { Dictionary } from './he';

/** Shown with the coupon in the hut and on the terms page. */
const couponTerms = [
  "The discount is on my design and development, for one new project.",
  "It doesn't cover domains, hosting or services from others.",
  "The discount comes off the offer you get at the end of the discovery process.",
  "The code is good for 60 days. Running late? You can still write to me.",
  "One coupon per client, not combined with other discounts.",
];

const en: Dictionary = {
  meta: {
    home: {
      title: "Custom Web Design for Creative Businesses in Israel | Web Witch",
      description: "Custom websites for creative and spiritual entrepreneurs in Israel. Design, development and automations, all in one place."
    },
    about: {
      title: "Julia Savransky-Perl, Web Designer & Developer | Web Witch",
      description: "I'm Julia, a designer turned developer. I build websites for creative and spiritual businesses in Israel that already know their vibe."
    },
    projects: {
      title: "Portfolio: Websites, Shops and Apps I Built | Web Witch",
      description: "A parent coach's site, a spiritual shop, landing pages for numerology workshops and a dressmaker's site. Want to see how each one looks?"
    },
    process: {
      title: "How a Business Website Gets Built, Step by Step | Web Witch",
      description: "From the first call to after the launch. Usually up to a month, with two rounds of changes. Each step says what I do and what I need from you."
    },
    contact: {
      title: "Contact and Discovery Call for a New Website | Web Witch",
      description: "Want a website that actually feels like you? Write to me in the form or on WhatsApp, or book a short discovery call."
    },
    accessibility: {
      title: "Accessibility Statement | Web Witch",
      description: "What I did to make this site comfortable for everyone, and how to reach me if something doesn't work."
    },
    privacy: {
      title: "Privacy Policy | Web Witch",
      description: "What information this site collects, why, where it goes and what you can ask for."
    },
    terms: {
      title: "Terms of Use | Web Witch",
      description: "The short rules of this site: what is allowed, what belongs to whom and which law applies."
    },
    faq: {
      title: "Questions and Answers About Building a Website | Web Witch",
      description: "What it costs, how long it takes, who owns the site and what happens after launch. My answers to the questions I get most."
    },
    sitemap: {
      title: "Site Map | Web Witch",
      description: "All the pages of Web Witch in one place, with a few words about each."
    }
  },
  nav: {
    label: "Main navigation",
    menu: "Menu",
    close: "Close",
    skip: "Skip to content",
    otherLang: "עברית",
    home: "Home",
    about: "About",
    process: "How it works",
    projects: "Projects",
    contact: "Contact"
  },
  common: {
    draft: "Draft",
    whatsapp: "Message me on WhatsApp",
    whatsappText: "Hi Julia, I came from your website and I have an idea.",
    newTab: "(opens in a new tab)",
    notFound: "This page got lost in the woods",
    notFoundHint: "The witch's hut knows the way home. Want to wake it up? Just touch it.",
    notFoundLink: "404, back to home",
    backHome: "Back to home"
  },
  tools: {
    label: "Quick tools",
    share: "Share this page",
    copied: "Link copied",
    top: "Back to top",
    menu: "Accessibility menu",
    close: "Close",
    read: "Shall I read the page to you?",
    readNote: "You can also select some text, and only that is read.",
    noVoice: "There is no English voice here. Maybe another browser, or your phone?",
    shrink: "Shrink the button",
    enlarge: "Back to full size",
    buttons: "Are the buttons in your way?",
    buttonsNote: "You can drag each button, or shrink it with the X. On a phone, press and hold.",
    otherSide: "Move them to the other side?",
    restoreButtons: "Put the buttons back?",
    pause: "Pause",
    resume: "Resume",
    stop: "Stop",
    textSize: "Text size",
    smaller: "Smaller text",
    larger: "Larger text",
    sizes: ["Normal", "112%", "125%", "150%", "175%"],
    options: {
      font: "Readable font",
      spacing: "Wide spacing",
      contrast: "High contrast",
      light: "Light background",
      grey: "Greyscale",
      links: "Highlight links",
      headings: "Highlight headings",
      focus: "Highlight keyboard position",
      center: "Centre the text",
      end: "Align right",
      still: "Stop animations",
      cursor: "Large cursor",
      guide: "Reading ruler"
    },
    reset: "Reset all",
    statement: "Accessibility statement"
  },
  footer: {
    line: "Websites in every color of magic",
    site: "Where to now?",
    talk: "Feel like talking?",
    info: "Out in the open",
    faq: "Questions and answers",
    accessibility: "Accessibility statement",
    privacy: "Privacy policy",
    terms: "Terms of use",
    sitemap: "Site map",
    consent: "Change my answer about measuring"
  },
  consent: {
    label: "Permission to count visits",
    text: "May I count your visit with Google Analytics? It helps me improve the site. No is a fine answer too.",
    yes: "Yes, sure",
    no: "No, thanks"
  },
  home: {
    topic: "Custom websites for creative businesses",
    title: [
      "From dream",
      "to code"
    ],
    lead: "A website that brings clients, without explaining yourself every time. Design, development and automations in one place. You bring the vibe, I build the rest.",
    cta: "Shall we book a first call?",
    work: "Want to see what I built?",
    phrases: [
      "WebWitch\nCreative Design",
      "I build\nwebsites",
      "I build\nshops",
      "I build\napps",
      "From vibe\nto life"
    ],
    skip: "Skip the typing?",
    again: "Type it again?",
    hint: "Your turn. Want some confetti?",
    more: "Want to try another key?",
    keys: {
      escape: "Esc",
      confetti: "Confetti",
      lens: "Magnifier",
      mail: "@",
      control: "Ctrl+Z",
      space: "Space",
      paint: "Doodle"
    },
    offers: {
      escape: { text: "I ran off to the projects. Coming?", page: "projects" },
      mail: { text: "Got something to tell me too?", page: "contact" }
    },
    confettiDone: "Party time. Another key?",
    floating: "Oops, no gravity. Ctrl+Z fixes it",
    undone: "Everything is back in place",
    putDown: "Put the glass down?",
    behind: "This is the code behind the screen",
    toKeyboard: "Back to the keyboard?",
    secrets: [
      "You are in the right place",
      "The choice that fits you best",
      "Your vibe is already here",
      "Digital, but human",
      "No need to explain yourself here",
      "One more click and it happens"
    ]
  },
  work: {
    title: "Already live",
    all: "Want to see them all?"
  },
  letter: {
    hello: "Hi you,",
    first: "You know exactly how your business feels.",
    hard: "But when you have to explain it for a website,",
    stroke: "the words disappear.",
    comfort: "Sound familiar? It's not you. Nobody taught us to speak website.",
    ask: "So I don't start with the website. I start with you, and I ask:",
    questions: [
      "Why do your clients choose you?",
      "And who is definitely not your client?",
      "If anything is possible, what is your wildest vision?"
    ],
    start: "Then you talk, and I mostly listen. Now and then I'll guide you with another question. You can also start from a song or a color you love.",
    wish: "It usually starts with \"I want a beautiful website\". I want yours to be beautiful, striking and cool too.",
    need: "Then we find out together what else it can do for you. Maybe answer the question you've heard a hundred times. Maybe help someone who hesitates to finally write to you.",
    result: "That's how a website is born that doesn't feel like everyone else's. It feels like you.",
    name: "Julia",
    role: "Designer and developer, WebWitch",
    reply: "Want to tell me about your business?"
  },
  clients: {
    title: "Already under the spell",
    hint: "Want to pop a bubble?",
    pause: "Pause the bubbles?",
    resume: "Let them float again?"
  },
  testimonials: {
    title: "Kind words, no spells involved",
    phoneTitle: "What my WhatsApp looks like",
    previous: "Previous testimonial",
    next: "Next testimonial",
    translated: "Translated from Hebrew"
  },
  faq: {
    // Only on the page of its own.
    topic: "Questions about building a website",
    title: "I get asked a lot",
    more: "Still wondering about something?",
    moreLink: "Want to write to me?",
    // Under the few questions of the process page, which are marked "short".
    all: "Want to see all the questions?",
    // "missing" answers wait for facts from Julia and show only as drafts.
    items: [
      {
        q: "Is it a template?",
        a: "No. Every site is built for one business, from the design to the code.",
        missing: false
      },
      {
        q: "What if I can't explain what I want?",
        a: "That's fine. Tell me about your business and your clients. Leave the translating to me.",
        missing: false
      },
      {
        q: "What is an automation, anyway?",
        a: "Something that happens by itself. For example, a client fills in a form and gets an email from you right away.",
        missing: false
      },
      {
        q: "How do we start?",
        a: "We book a short discovery call, 15 minutes. You can also write to me here or on WhatsApp. In the call we work out what your business needs.",
        missing: false
      },
      {
        q: "What should I prepare before we start?",
        a: "For the discovery call? Nothing. Just tell me about your business.\nAfter it I send you a questionnaire. Have a logo, pictures or texts? That's the time to send them. No texts yet? I can help you write them.",
        missing: false
      },
      {
        q: "How much does it cost?",
        short: true,
        a: "It depends on what your business needs. Every type of site has a base price.\nFrom there it changes with the number of pages and what the site has to do. A shop, for example, is a very different job from a landing page.\nYou can know your price after a discovery call.",
        book: "Want to book one?",
        missing: false
      },
      {
        q: "What else will I pay for, besides building the site?",
        a: "Every site needs a domain, which is its address, and hosting, the place where it lives.\nSometimes it also needs card payments, an automation or an add-on from another company.\nNone of these are part of the building price. Before we start, we'll go over what your site needs.",
        missing: false
      },
      {
        q: "How long does it take?",
        a: "Usually up to a month. It depends on many things, and we'll talk about them in the discovery call.",
        missing: false
      },
      {
        q: "What if I already have an old site?",
        a: "We can take the good parts with us. First we look at what's there together. In most cases I can move the content to the new site.\nThe old site can stay live until the new one is ready.\nPages that already appear on Google can lead to the new pages. Your place on Google may move a little at first, and that's normal.",
        missing: false
      },
      {
        q: "Can I keep the address of my old site?",
        a: "Yes, if the address is yours. I connect it to the new site, and anyone who knows it will still find you.\nSometimes the address is registered to whoever built the old site. Then it has to be moved to you first. Not sure? We can check it together.",
        missing: false
      },
      {
        q: "Can I update the site myself?",
        short: true,
        a: "Yes, if we plan for it. And if you'd rather not, you can leave it to me.\nOn your own: I build you one more system, a kind of back room for your site, at an extra charge. You use it to change what the site shows. It mostly suits shops with up to 100 or 200 products. It also suits talks, workshops and anything with a changing price or date.\nWith me: you write to me what to change, and I change it. The price is by the hour.",
        missing: false
      },
      {
        q: "What happens after launch?",
        short: true,
        a: "I don't disappear. I'm still here when the site is live, and I reply within 24 hours on working days.\nSomething isn't working in the first month? I fix it, free of charge.\nSomething stopped working for a technical reason later on? I make sure the site works again. Changes made to the site without me aren't part of the support.\nWant to upgrade or add something? You can always ask me. Changes and additions are priced by the hour.",
        missing: false
      },
      {
        q: "Will the site be mine in the end?",
        short: true,
        a: "Yes. The site is yours, and so is the domain.\nWant the code too, for example to move to another developer? I'll give it to you.",
        missing: false
      }
    ]
  },
  about: {
    topic: "Who builds your website",
    title: "The Mind Behind",
    photoAlt: "Julia Savransky-Perl, web designer and developer",
    xray: "Want to see what I am made of?",
    parts: [
      {
        text: "I'm Julia, an industrial designer turned web developer.",
        strong: "You won't have to explain your vibe to me twice."
      },
      {
        text: "You already know what your business is. I build its home online.",
        strong: "One that feels like you, and like no one else."
      },
      {
        text: "Every site starts from an empty page, not a template.",
        strong: "Custom made, down to the last pixel."
      },
      {
        text: "One more small thing about me.",
        strong: "I take it very seriously that things don't have to be taken seriously."
      },
      {
        text: "Looking for someone who gets you from the first sentence? I'm here.",
        strong: ""
      }
    ],
    tools: "Tools I Code With",
    tidy: "Shall we tidy up?",
    mess: "Shall we make a mess?"
  },
  process: {
    topic: "Building a business website, step by step",
    title: ["How a website", "is born"],
    lead: "No website starts with code. Each step says what I do, and what I need from you.",
    facts: ["Usually up to a month, depending on the project", "Two rounds of changes", "Two or three payments, your choice"],
    sketch: {
      hint: "Want to sweep?",
      label: "A broom that turns a sketch into a website",
      value: "{n} percent website, the rest is a sketch",
    },
    compare: { label: "Which site the pictures show", current: "Current site", next: "New site" },
    body: ["idea", "skeleton", "veins", "organs", "muscles", "skin", "life"],
    me: "Me",
    you: "You",
    // Shows only as a draft. The steps themselves also wait for Julia's approval.
    missing: [
      "The steps and their descriptions are waiting for Julia's approval.",
    ],
    steps: [
      {
        title: "Discovery call",
        note: "",
        me: "I ask a lot and listen even more.",
        you: "You tell me about your business, your clients and what is missing today."
      },
      {
        title: "The plan",
        note: "This is the plan of the site, before a single line is drawn.",
        me: "I send you a questionnaire and work out which pages the site will have.",
        you: "You answer it and send your logo, pictures and first texts."
      },
      {
        title: "UX/UI design",
        note: "UX is how easy the site is to use. UI is how it looks.",
        me: "I design only the home page first, and show it to you.",
        you: "You say what feels like you, and what really doesn't. We go on only when you approve."
      },
      {
        title: "Development",
        note: "This is where the design turns into code.",
        me: "I build a site that is comfortable on phones and computers, with a keyboard or a screen reader too.",
        you: "You fill in the texts and pictures that are still missing."
      },
      {
        title: "Checks",
        note: "",
        me: "I check every button and get the site ready for Google search.",
        you: "You go over everything and mark what to fix."
      },
      {
        title: "Going live",
        note: "",
        me: "I connect your address and launch the site.",
        you: "You give the last OK, then tell everyone 🎉"
      },
      {
        title: "And then?",
        note: "",
        me: "I hand over the access, and a week later I come back to ask how it's going. Something isn't working in the first month? I fix it, free of charge.",
        you: "You write to me if something isn't working, or if you have a new idea."
      },
    ],
    paymentsTitle: "When do I pay?",
    payments: "In two or three payments, whichever suits you. The first before we start, and the last before we go live. Chose three? The middle one comes after the first round of changes.",
    end: "There are buoys in this sea of technology. The first one is only a conversation.",
    cta: "Want to start with a discovery call?"
  },
  projects: {
    topic: "Websites, shops and apps I built",
    title: "Projects with a Pulse",
    lead: "Want to see how an idea becomes a screen?",
    filter: "Filter by type",
    categories: {
      all: "All",
      site: "Business sites and landing pages",
      shop: "Shops",
      app: "Apps and games",
    },
    count: "{n} projects shown",
    visit: "Want to take a peek?",
    previous: "Previous project",
    next: "Next project",
    pick: "Move between projects"
  },
  contact: {
    topic: "Contact and discovery call",
    title: "Got an idea?!",
    lead: "Digital, but human: you write, and I'm the one who answers. WhatsApp works too.",
    to: "To: Julia, Web Witch",
    stamp: "Air mail",
    dear: "Hi Julia,",
    name: "How should I call you?",
    email: "Where can I email you back?",
    message: "What's your dream, question or idea?",
    notice: "Your details reach my inbox, Julia at Web Witch, only so I can answer you. They pass through Vercel and Gmail. The law doesn't require you to give them, but without them I can't get back to you. You can ask me to show, correct or delete them.",
    required: "Something is missing here",
    badEmail: "This address looks incomplete. Could you check it again?",
    send: "Shall we fold and send?",
    again: "Want to write another letter?",
    sentTitle: "Your letter is in the air!",
    sending: "Sending...",
    sent: "Your message is on its way. I'll be in touch soon 💌",
    errorTitle: "Oops, your message wasn't sent 🤯",
    errorSubtitle: "Could you message me on WhatsApp instead?"
  },
  booking: {
    note: "15 minutes, just to meet.",
    soft: "It starts with a 15 minute call, just to meet.",
    cta: "Shall we book a first call?",
    title: "When suits you for a chat?",
    frame: "Google Calendar for booking a first call",
    fallback: "The calendar didn't load?",
    open: "You can open it in a new window"
  },
  play: {
    paper: "Drawing paper",
    hint: "Start anywhere you like",
    keys: "With a keyboard: the arrows move the broom, and Space starts or ends a line.",
    penDown: "The broom is drawing",
    penUp: "The broom is in the air",
    drawers: { brush: "Brush", mirror: "Repeats", colors: "Colors", stickers: "Stickers" },
    brush: "Draw with what?",
    brushes: { ink: "Ink", sparks: "Sparks", code: "Code", bubbles: "Bubbles", eraser: "Eraser" },
    ink: "Color",
    colors: { yellow: "Yellow", white: "White", purple: "Purple", black: "Black", grey: "Grey" },
    background: "Paper",
    mirror: "How many times?",
    mirrors: { 1: "One line", 2: "Mirror", 8: "Star", 14: "Flower" },
    stickers: "Stickers",
    kinds: { hut: "Hut", cat: "Cat", potion: "Potion", moon: "Moon", star: "Star", mushroom: "Mushroom", hat: "Hat", tag: "Code tag", site: "Website", hand: "Cursor" },
    added: "Added: {name}. The arrows move it, plus and minus change its size, R turns it and Delete removes it.",
    removed: "The sticker is gone",
    bigger: "Make bigger",
    smaller: "Make smaller",
    turn: "Turn",
    remove: "Remove",
    undo: "One step back",
    clear: "New paper",
    cleared: "The paper is empty. One step back brings your drawing back.",
    conjure: "Let the broom draw?",
    conjured: "The broom drew a flower of lines",
    toCode: "Turn it into code?",
    toPicture: "Back to the drawing?",
    codeView: "Your drawing, written in code",
    save: "Save the picture?",
    saved: "The picture is saved",
    failed: "The picture wasn't saved. Try again?",
    privacy: "Your drawing stays with you. I can't see it."
  },
  crystals: {
    names: { bolt: "Lightning", star: "Star", spiral: "Spiral" },
    secret: "Secret crystal",
    // Only in trial versions.
    again: "Trial version: start the game over?",
    collect: "Want to collect me?",
    count: "You have {n} of 3 crystals",
    full: "You have them all! Want to see what's waiting?",
    hint: "A secret crystal hides here. Want to collect it?",
    hintClose: "Close the hint",
    // One, two or three crystals are missing.
    missing: [
      "One more crystal and a surprise is yours. Want to collect it?",
      "Two more crystals and a surprise is yours. Want to collect them?",
      "A surprise is waiting here. Want to collect the three crystals?"
    ],
    giftTitle: "You collected all the crystals. A surprise is yours!",
    giftText: "It's waiting inside the box.",
    unwrap: "Want to open it?",
    wrap: "Close the box?",
    seeAgain: "See the surprise again?",
    sealed: "You collected all the crystals. What waits under the grey layer?",
    gift: "You get 10% off working with me.",
    write: "The code is in the letter. Shall we go on?",
    letter: "I found the three crystals. My code: {code}",
    mailSubject: "I opened the hut",
    mailBody: "Hi Julia, I found the three crystals. My code: {code}",
    address: "Email works too:",
    scratch: "Feel like scratching?",
    reveal: "Reveal without scratching?",
    code: "Your code",
    until: "Good until {date}",
    copy: "Copy the code?",
    copied: "Code copied",
    termsTitle: "Good to know",
    terms: couponTerms
  },
  sitemap: {
    title: "Site map",
    lead: "Every page in one place. Where would you like to go?"
  },
  accessibility: {
    title: "Accessibility statement",
    lead: "A good site is comfortable for everyone. Here is what I did, and what isn't perfect yet.",
    sections: [
      {
        title: "Which standard?",
        items: [
          { text: "The goal is Israeli Standard 5568, level AA.", missing: false },
          { text: "I also aimed for newer rules, WCAG 2.2 level AA.", missing: false }
        ]
      },
      {
        title: "What does the site have?",
        items: [
          { text: "The whole site works from the keyboard.", missing: false },
          { text: "Images that carry information have a text description.", missing: false },
          { text: "Headings, forms and buttons are marked for screen readers.", missing: false },
          { text: "The site respects the \"reduce motion\" setting on your device.", missing: false },
          { text: "The accessibility menu offers reading aloud, larger text, spacing, contrast, a reading ruler and more.", missing: false },
          { text: "The floating buttons can be moved or shrunk.", missing: false }
        ]
      },
      {
        title: "How do I open the accessibility menu?",
        items: [{ text: "Press the round button with the figure, at the bottom of the screen.", missing: false }]
      },
      {
        title: "What isn't perfect yet?",
        items: [
          { text: "Reading aloud depends on the voices installed on your device.", missing: false },
          { text: "The booking calendar is Google's, and I can't control how accessible it is. WhatsApp works too.", missing: false },
          { text: "Client sites linked from here were not checked as part of this site.", missing: false },
          { text: "Missing: a check with screen readers, and which ones.", missing: true }
        ]
      },
      {
        title: "Something doesn't work for you?",
        items: [
          { text: "Tell me which page it was and what you tried to do.", missing: false },
          { text: "Julia Savransky-Perl takes care of these requests.", missing: false },
          { text: "The phone number and email are at the bottom of the page.", missing: false }
        ]
      }
    ],
    contact: "Want to write to me?",
    updated: "Updated 24 December 2026"
  },
  privacy: {
    title: "Privacy policy",
    lead: "What I know about you, why, and what you can ask of me. No small print.",
    sections: [
      {
        title: "Who is responsible for the information?",
        items: [
          { text: "Julia Savransky-Perl, WebWitch Creative Design. You can reach me through the form or on WhatsApp.", missing: false },
          { text: "The phone number and email are at the bottom of the page.", missing: false },
        ]
      },
      {
        title: "What do you give me in the form?",
        items: [
          { text: "Your name, email and the message you wrote.", missing: false },
          { text: "I need them only to answer you.", missing: false },
          { text: "The law doesn't require you to give them. Without them I just can't get back to you.", missing: false },
          { text: "Filling in the form won't bring you any ads from me.", missing: false },
        ]
      },
      {
        title: "Where does the message go?",
        items: [
          { text: "To my Gmail inbox, run by Google.", missing: false },
          { text: "The site itself doesn't keep it in a database.", missing: false },
          { text: "The site runs on Vercel's servers. As on any site, the server receives an IP address and browser type.", missing: false },
          { text: "The servers of Google and Vercel may be outside Israel.", missing: false },
          { text: "I don't sell your information or pass it to advertisers.", missing: false },
        ]
      },
      {
        // Shows once the site has a booking link.
        booking: true,
        title: "What if you book a call?",
        items: [
          { text: "The calendar on the \"How it works\" page is Google Calendar, loaded straight from Google.", missing: false },
          { text: "When it loads, Google receives your IP address and browser type, and may store cookies.", missing: false },
          { text: "Your name, email and anything you write there are kept in my Google calendar.", missing: false },
          { text: "I need them only for the call.", missing: false },
        ]
      },
      {
        title: "And WhatsApp?",
        items: [
          { text: "The button opens WhatsApp. From there, WhatsApp's own rules apply.", missing: false },
        ]
      },
      {
        title: "What about cookies?",
        items: [
          { text: "A cookie is a small file that the browser keeps.", missing: false },
          { text: "Only if you agreed, Google Analytics counts visits with cookies.", missing: false },
          { text: "It sees, for example, which pages you visited, on what device and from what area.", missing: false },
          { text: "You said no? It doesn't load at all.", missing: false },
          { text: "Changed your mind? When visits are measured, a link at the bottom of every page lets you choose again.", missing: false },
        ]
      },
      {
        title: "What stays on your device?",
        items: [
          { text: "Your choices: accessibility, where the buttons sit, and your answer about measuring.", missing: false },
          { text: "They stay in your browser and aren't sent to me.", missing: false },
          { text: "A drawing from the drawing board isn't saved on the site or sent to me.", missing: false },
          { text: "Crystals you collected and your coupon also stay only with you.", missing: false },
          { text: "The code isn't tied to your name. I know it's yours only if you send it to me.", missing: false },
        ]
      },
      {
        title: "How long is it kept?",
        items: [
          { text: "Up to two years, or until you ask me to delete them. Whichever comes first.", missing: false },
          { text: "If the law requires me to keep something for a different time, I follow the law.", missing: false },
        ]
      },
      {
        title: "What can you ask for?",
        items: [
          { text: "To see what I have about you.", missing: false },
          { text: "To correct something wrong.", missing: false },
          { text: "To delete it.", missing: false },
        ]
      },
      {
        title: "Legal review",
        items: [
          { text: "Missing: a lawyer to go over this page before the site goes live.", missing: true },
        ]
      },
    ],
    contact: "Want to ask something?",
    updated: "Updated 28 December 2026"
  },
  terms: {
    title: "Terms of use",
    lead: "A few short rules, so we both know where we stand.",
    sections: [
      {
        title: "Whose site is this?",
        items: [
          { text: "It belongs to Julia Savransky-Perl, WebWitch Creative Design.", missing: false },
        ]
      },
      {
        title: "What is allowed?",
        items: [
          { text: "Browse, read, share a link and write to me.", missing: false },
          { text: "The design, texts, logo and code are mine. Want to use something? Ask me first.", missing: false },
          { text: "Clients' testimonials, logos and pictures belong to them.", missing: false },
        ]
      },
      {
        title: "Can I buy something here?",
        items: [
          { text: "No. The site tells you about my service and doesn't sell anything.", missing: false },
          { text: "Working together starts only after a separate agreement between us.", missing: false },
        ]
      },
      {
        title: "Found a coupon in the hut?",
        items: ["The coupon is worth 10% off.", ...couponTerms].map((text) => ({ text, missing: false }))
      },
      {
        title: "Links to other sites",
        items: [
          { text: "Some links lead to sites I don't run. Their owners are responsible for what is there.", missing: false },
        ]
      },
      {
        title: "What if something here is wrong?",
        items: [
          { text: "I try to keep everything correct and current, but mistakes happen. Found one? Tell me.", missing: false },
        ]
      },
      {
        title: "Which law applies?",
        items: [
          { text: "Israeli law.", missing: false },
        ]
      },
      {
        title: "Legal review",
        items: [
          { text: "Missing: a lawyer to go over this page before the site goes live.", missing: true },
        ]
      },
    ],
    contact: "Want to ask something?",
    updated: "Updated 28 December 2026"
  }
};

export default en;
