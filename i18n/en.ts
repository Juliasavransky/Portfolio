import type { Dictionary } from './he';

const en: Dictionary = {
  meta: {
    home: {
      title: "Custom Web Design for Creative Businesses in Israel | Web Witch",
      description: "Custom websites for creative and spiritual entrepreneurs in Israel. Design, development and automations, all in one place."
    },
    about: {
      title: "About Julia, Web Designer & Developer for Creative Businesses | Web Witch",
      description: "I'm Julia Savransky-Perl, a designer turned developer. I build websites for creative and spiritual businesses that know their vibe and just need someone to build it right."
    },
    projects: {
      title: "Portfolio: Websites for Creative & Spiritual Businesses | Web Witch",
      description: "Web Witch portfolio: websites for a numerologist, spiritual shop, Parisian atelier, workshops, and more. Every site custom-built to match the client's vibe."
    },
    contact: {
      title: "Contact: Shall We Build Something Together? | Web Witch",
      description: "Want a website that actually feels like you? Tell me about it and we'll build it together."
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
    projects: "Projects",
    contact: "Contact"
  },
  common: {
    draft: "Draft",
    whatsapp: "Message me on WhatsApp",
    newTab: "(opens in a new tab)",
    notFound: "Page not found",
    backHome: "Back to home"
  },
  home: {
    title: [
      "From dream",
      "to code"
    ],
    lead: "A website that brings clients, without explaining yourself every time. Design, development and automations in one place. You bring the vibe, I build the rest.",
    cta: "Want to see what I built?",
    seeCode: "Peek at the code",
    hideCode: "Back to the site"
  },
  testimonials: {
    title: "Kind words, no spells involved",
    placeholders: [
      "The first testimonial goes here, in the client's own words.",
      "The second one goes here. Best of all: what changed since the site went live.",
      "The third one goes here. Two or three lines are enough."
    ],
    placeholderName: "Client name",
    placeholderBusiness: "Business name"
  },
  faq: {
    title: "I get asked a lot",
    more: "Still wondering about something?",
    moreLink: "Want to write to me?",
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
        a: "You write to me here or on WhatsApp. Then we have a discovery call and work out what your business needs.",
        missing: false
      },
      {
        q: "How much does it cost?",
        a: "Waiting for Julia: how the price is set, with no amount.",
        missing: true
      },
      {
        q: "How long does it take?",
        a: "Waiting for Julia: the time from the first call to a live site.",
        missing: true
      },
      {
        q: "Can I update the site myself?",
        a: "Waiting for Julia: what a client can change alone, and how.",
        missing: true
      },
      {
        q: "What happens after launch?",
        a: "Waiting for Julia: what support comes after launch.",
        missing: true
      }
    ]
  },
  about: {
    title: "The Mind Behind",
    photoAlt: "Julia Savransky-Perl, web designer and developer",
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
        text: "Every site grows out of your own vibe, not a template.",
        strong: "From dream to code. From vibe to experience."
      },
      {
        text: "Looking for someone who gets you from the first sentence? I'm here.",
        strong: ""
      }
    ],
    tools: "Tools I Code With"
  },
  projects: {
    title: "Projects with a Pulse",
    lead: "Want to see how an idea becomes a screen?",
    visit: "Visit site"
  },
  contact: {
    title: "Got an idea?!",
    lead: "Tell me about it here, or hop over to WhatsApp. We'll build it together.",
    name: "How should I call you?",
    email: "Where can I email you back?",
    subject: "What's on your mind?",
    message: "What's your dream, question or idea?",
    send: "Shall we make magic?",
    sending: "Sending...",
    sent: "Your message is on its way. I'll be in touch soon 💌",
    errorTitle: "Oops, your message wasn't sent 🤯",
    errorSubtitle: "Could you message me on WhatsApp instead?"
  }
};

export default en;
