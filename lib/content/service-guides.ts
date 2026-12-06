// Answer-first guide content for each service page (AEO): a "how to choose"
// comparison, what affects the cost (no prices), what to prepare, and FAQs.
// Only facts already true for the business; anything that still needs the
// owner's confirmation (timelines, ownership terms, support period) is left
// out until confirmed. FAQs are also output as FAQPage structured data.

export type Faq = { q: string; a: string };

export type ServiceGuide = {
  compare: {
    heading: string;
    intro: string;
    columns: [string, string];
    rows: { label: string; values: [string, string] }[];
    rule: string;
  };
  costFactors: { heading: string; intro: string; items: string[]; outro: string };
  prepare: string[];
  faqs: Faq[];
};

export const serviceGuides: Record<string, ServiceGuide> = {
  "website-development": {
    compare: {
      heading: "Custom-coded or WordPress: how to choose",
      intro: "Both make a good business website. The right one depends on how often you'll update it and what it needs to do.",
      columns: ["Custom-coded (Next.js)", "WordPress"],
      rows: [
        { label: "Best for", values: ["Speed, unique design and custom features", "Content-heavy sites your team edits often"] },
        { label: "Speed", values: ["Fastest; our own site scores 100 for performance on Lighthouse desktop", "Fast with good hosting and setup"] },
        { label: "Editing", values: ["An admin panel for the parts you change, like services, gallery and enquiries", "The familiar WordPress dashboard for every page"] },
        { label: "Upkeep", values: ["Low: no plugins to update", "Regular plugin and core updates"] },
      ],
      rule: "Simple rule: if you'll update a few things and want the fastest site, choose custom. If you'll publish lots of pages or posts yourself, choose WordPress.",
    },
    costFactors: {
      heading: "What affects the cost of a website",
      intro: "Every business is different, so we quote after understanding what you need. These are the things that change the work involved:",
      items: [
        "Number of pages and how much content each one needs",
        "Custom features such as bookings, payments, logins or multiple languages",
        "Whether you provide the text and photos, or need them written and shot",
        "Integrations with a CRM, WhatsApp, a payment gateway or other software",
        "Design depth: a refined template or a fully custom design",
      ],
      outro: "Running costs to plan for: a domain (your web address, renewed yearly) and hosting (where the site lives).",
    },
    prepare: [
      "Your logo and brand colours, if you have them",
      "A list of your services and the areas you serve",
      "Photos of your work, team or shop",
      "Two or three websites you like, and why",
      "Who should receive enquiries: email and WhatsApp number",
    ],
    faqs: [
      { q: "How much does a website cost?", a: "It depends on the number of pages, the features, the content and any integrations you need. We give a clear quote after a short call, so you know the full cost before work starts." },
      { q: "Should I choose a custom website or WordPress?", a: "Choose custom if you want the fastest site and will mostly update a few things such as services, gallery and enquiries. Choose WordPress if your team will publish lots of pages or posts. We recommend one after hearing what you need." },
      { q: "Can I update the website myself?", a: "Yes. WordPress sites use the WordPress dashboard, and custom sites get an admin panel for the parts you change often, as we built for Lakshraj Enterprise." },
      { q: "Is SEO included?", a: "Every website we build is set up for Google from day one: page titles and descriptions, a sitemap, structured data, speed and Google Search Console. Ongoing SEO is a separate service." },
      { q: "What is the difference between a domain and hosting?", a: "The domain is your address on the internet, like electrondevelopers.com, renewed every year. Hosting is the server that stores your website and shows it to visitors. You need both, and the domain should be registered in your name." },
      { q: "Do you work with clients outside Ahmedabad and Pune?", a: "Yes. We work with businesses across India and abroad over calls, WhatsApp and shared preview links." },
    ],
  },

  "e-commerce-development": {
    compare: {
      heading: "Shopify or custom: how to choose",
      intro: "Both can sell well. The choice depends on how standard your catalogue is and what your store needs to connect to.",
      columns: ["Shopify", "Custom store"],
      rows: [
        { label: "Best for", values: ["Getting selling fast with a standard catalogue", "Unique features, an app, multiple branches, links to billing or CRM"] },
        { label: "Running costs", values: ["Shopify plan and apps, paid to Shopify", "Hosting and maintenance"] },
        { label: "Flexibility", values: ["Large app store, within Shopify's limits", "Built for exactly how your business works"] },
        { label: "Ownership", values: ["Your store on Shopify's platform", "Code and data fully yours"] },
        { label: "Example", values: ["Hellem Diam, a diamond jewellery store", "GUJJUBAZAR: website, Android app and CRM"] },
      ],
      rule: "Simple rule: start on Shopify if you want to sell quickly and your process is standard. Go custom when Shopify would force workarounds, such as multi-branch stock, showroom pricing or your own app.",
    },
    costFactors: {
      heading: "What affects the cost of an online store",
      intro: "We quote after understanding your products and how you deliver. These change the work involved:",
      items: [
        "Platform: Shopify, WooCommerce or a custom build",
        "Catalogue size: number of products and variants, and who uploads them",
        "Features such as EMI, store pickup, video shopping, referrals or wholesale pricing",
        "Integrations with billing and stock software, delivery partners, WhatsApp or a CRM",
        "A mobile app alongside the store",
      ],
      outro: "Running costs to plan for: the platform plan and apps (on Shopify), payment gateway fees per order, hosting (custom stores) and the domain.",
    },
    prepare: [
      "Product photos on a clean background, plus lifestyle shots",
      "Prices, variants and stock for each product",
      "Delivery areas, charges and timelines",
      "Return, refund and warranty policies",
      "A payment gateway account, which we help you set up",
    ],
    faqs: [
      { q: "How much does an online store cost?", a: "It depends on the platform, the size of your catalogue, the features and the integrations. We give a clear quote after understanding your products and delivery, including the running costs you'd pay to Shopify or a payment gateway." },
      { q: "Should I choose Shopify or a custom store?", a: "Shopify if you want to start selling quickly with a standard catalogue. Custom if you need multi-branch stock, links to your billing or CRM, or your own app." },
      { q: "What is a payment gateway?", a: "A payment gateway is the service that lets customers pay online by UPI, card or net banking and sends the money to your bank account. It charges a small fee per transaction." },
      { q: "Can the store connect to my billing or stock software?", a: "Yes, where your software allows it, or with a CRM and billing system built to work with the store, as we did for GUJJUBAZAR." },
      { q: "Will my store show up on Google?", a: "Every store we build includes SEO setup for categories and products, a sitemap, structured data and Google Search Console. Ongoing SEO helps it grow." },
    ],
  },

  "custom-business-software": {
    compare: {
      heading: "CRM, ERP, billing and inventory: what's the difference?",
      intro: "These names get mixed up. Here's what each one does and when you need it.",
      columns: ["What it does", "You need it when"],
      rows: [
        { label: "CRM", values: ["Keeps customers, enquiries, follow-ups and sales in one place", "Leads get lost or follow-ups are missed"] },
        { label: "Billing software", values: ["Creates bills and invoices, tracks payments and dues", "Billing is manual, slow or different in each branch"] },
        { label: "Inventory", values: ["Tracks stock in each warehouse or showroom", "You don't know what's in stock where"] },
        { label: "ERP", values: ["Connects purchasing, stock, production, sales and accounts", "Departments work from different numbers"] },
        { label: "Dashboards", values: ["Show sales, profit and performance at a glance", "Decisions take too long or rely on guesswork"] },
      ],
      rule: "Most growing businesses start with one or two of these, often CRM and billing, and add the rest over time. A custom system is built so each new part connects to what you already have.",
    },
    costFactors: {
      heading: "What affects the cost of custom software",
      intro: "We map how your business works first, then quote. These change the work involved:",
      items: [
        "Which modules you need: CRM, billing, inventory, ERP, reports",
        "How many people use it, and what each role can see and do",
        "Number of branches and locations",
        "Integrations with accounting, payment gateways, WhatsApp, your website or store",
        "Whether your team needs a mobile app as well as the browser",
      ],
      outro: "Ready-made tools like Zoho or Tally are great when they fit; we'll tell you honestly if one is enough.",
    },
    prepare: [
      "The forms, bills and reports you use today (photos or files are fine)",
      "Who uses what: owner, managers, salesmen, accounts",
      "Your branches, warehouses and showrooms",
      "The three biggest problems you want the software to solve",
    ],
    faqs: [
      { q: "How much does custom CRM or billing software cost?", a: "It depends on the modules, users, branches and integrations you need. We map your process first and then give a clear quote." },
      { q: "What is the difference between a CRM and an ERP?", a: "A CRM manages customers, enquiries and sales. An ERP connects the whole business: purchasing, stock, production, sales and accounts. Many businesses start with a CRM and billing, then add ERP features as they grow." },
      { q: "Why not use ready-made software like Zoho or Tally?", a: "Ready-made software is great when it fits your process. Custom software makes sense when your process is different, such as multi-branch billing, referrals or custom approvals, or when you'd otherwise pay for several tools that don't connect." },
      { q: "Can our team use it on mobile?", a: "Yes. The systems work in a mobile browser, and an Android app can be built when needed, as we did for GUJJUBAZAR." },
      { q: "What did you build for GUJJUBAZAR?", a: "A CRM for their furniture showrooms: billing with branch, salesman, advance and delivery date in one form, a Command Center showing revenue, costs and profit by branch, customer and salesman management, feedback insights and a referral partner portal." },
    ],
  },

  "seo-and-analytics": {
    compare: {
      heading: "SEO, AEO and GEO: what's the difference?",
      intro: "Search has more than one results page now. Here's what each term means and how they fit together.",
      columns: ["What it means", "Where you show up"],
      rows: [
        { label: "SEO", values: ["Search engine optimisation: making your site the best result for a search", "Google's results and Google Maps"] },
        { label: "AEO", values: ["Answer engine optimisation: giving clear, direct answers to questions", "\"People also ask\", featured answers, Google's AI Overviews"] },
        { label: "GEO", values: ["Generative engine optimisation: being quoted and recommended by AI tools", "ChatGPT, Gemini, Perplexity and Google AI Mode"] },
        { label: "Local SEO", values: ["Appearing for \"near me\" and city searches", "Google Maps and the local map pack"] },
      ],
      rule: "They build on each other: AI answers draw on pages that already rank well and answer clearly, so good SEO comes first, then answer-shaped content and a clear, trusted business identity.",
    },
    costFactors: {
      heading: "What affects the scope of SEO work",
      intro: "We start with an audit and recommend a plan that fits your goals. These change the work involved:",
      items: [
        "Competition: how many businesses target the same searches in your city",
        "Starting point: a new site, or an existing site with issues to fix",
        "Areas you serve: one city, several cities, or all of India",
        "Content needed: pages and articles to cover your services",
      ],
      outro: "We don't sell guaranteed rankings, bought links or fake reviews.",
    },
    prepare: [
      "Your website address and Google Business Profile, if you have one",
      "The services and cities you most want to be found for",
      "Two or three competitors you see on Google",
      "Access to Google Search Console and Analytics, or we set them up",
    ],
    faqs: [
      { q: "What is SEO?", a: "SEO, search engine optimisation, is the work of making your website the best answer Google can show when someone searches for what you offer: a fast, readable site, pages that answer the search, and trust from reviews and links." },
      { q: "What are AEO and GEO?", a: "AEO, answer engine optimisation, is shaping your content to give direct answers that appear in Google's answer boxes and AI Overviews. GEO, generative engine optimisation, is helping AI tools like ChatGPT and Perplexity understand and recommend your business. Both build on good SEO." },
      { q: "How long does SEO take to work?", a: "Technical fixes and Google Business Profile changes can show within weeks. Rankings for competitive searches usually take months of steady work." },
      { q: "Do you guarantee first-page rankings?", a: "No. Google decides rankings, and agencies that promise them often use risky tactics. We commit to the work, the reporting and the enquiries we track." },
      { q: "Do I need SEO if I run Google Ads?", a: "Ads stop the moment you stop paying, while SEO builds traffic that keeps coming. Many businesses use ads for quick results while SEO grows." },
      { q: "What is local SEO?", a: "Local SEO helps you appear in Google Maps and \"near me\" searches, through your Google Business Profile, reviews, location pages and consistent business details across the web." },
    ],
  },
  "startup-launch": {
    compare: {
      heading: "Website, online store or app first?",
      intro: "Most new businesses ask this first. The answer depends on how customers will find you and what they do next.",
      columns: ["Website or online store first", "App first"],
      rows: [
        { label: "Best for", values: ["Being found on Google, taking enquiries and selling online", "Customers who come back often, like orders, bookings or tracking"] },
        { label: "Reach", values: ["Anyone with a browser, from search, ads and social links", "People who install it, usually after they already know you"] },
        { label: "Time to launch", values: ["Usually the faster way to go live", "Takes longer: design and build for phones, then store approval"] },
        { label: "Grows into", values: ["An app later, using the same admin panel and data", "Still needs a website to be found"] },
      ],
      rule: "Simple rule: start with a website or store so people can find and buy from you. Add an app when customers keep coming back and ask for one.",
    },
    costFactors: {
      heading: "What affects the cost of a first version",
      intro: "We quote after the planning session. These change the work involved:",
      items: [
        "What the first version must do on day one",
        "Website, online store, web app, or more than one",
        "Number of pages, products or screens",
        "Payments, bookings, logins or other features",
        "Whether you need an admin panel to run it",
      ],
      outro: "Starting small keeps the first budget low, and everything is built so it can grow.",
    },
    prepare: [
      "Your idea in a few lines: who it's for and what problem it solves",
      "Two or three businesses or apps you like, and why",
      "Your logo and brand colours, if you have them",
      "What you want customers to do first: call, enquire, book or buy",
    ],
    faqs: [
      { q: "I only have an idea. Can you help?", a: "Yes. We start with a planning session to turn the idea into a first version: who it's for, what it must do on day one and what can wait. Then we give you a clear plan and quote." },
      { q: "What is an MVP?", a: "An MVP, minimum viable product, is the smallest version of your product that real customers can use. It lets you launch sooner, learn what people want and spend the rest of your budget on that." },
      { q: "Should I build a website or an app first?", a: "For most new businesses a website or online store comes first, because that's how people find you on Google and social media. An app makes sense once customers come back often." },
      { q: "Will I be able to update it myself?", a: "Yes. We build an admin panel for the parts you change, like products, prices, services and enquiries." },
      { q: "Can you show work like this?", a: "Yes. Our work page has the online stores, admin panels, ERP and CRM we built for Electronic Wala, AstroTimex and GUJJUBAZAR." },
    ],
  },
};
