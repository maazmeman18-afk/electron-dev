// Case studies shown on the site. Only real, owner-confirmed work goes here.
//
// Sources for the facts below:
// - GUJJUBAZAR: the live site gujjubazar.com (categories, showrooms, app
//   benefits), website and app screenshots supplied by the owner. The CRM
//   screens are not published (client's sales and profit data): the case
//   study draws a blanked-out layout instead (components/work/PrivateScreen).
//   Same for Lakshraj's admin panel (customer enquiries).
// - Lakshraj Enterprise: the previous site's project data; the owner confirmed
//   Electron Developers built both the front end and the back end.
// - Electronic Wala and AstroTimex: the live sites (screenshots of public
//   pages only). Their ERP/CRM and admin panels stay private (orders,
//   customers, birth details) and are drawn as blanked-out layouts. Module
//   lists still need the owner's confirmation.
//
// Rules: no invented results, numbers or quotes. Leave `tech` empty to hide
// technology pills. Testimonials live in lib/testimonials.ts.

export type ImageAsset = { src: string; width: number; height: number };

/** Which animated mock-up the home and work showcases draw for a part. */
export type PartVisual = "store" | "app" | "crm" | "site" | "admin";

export type ProjectPart = {
  title: string;
  /** Short line for the showcase heading stack. */
  headline: string;
  text: string;
  points: string[];
  visual: PartVisual;
  /** Short labels shown inside the mock-up. Illustrative UI, not data. */
  highlights: string[];
  /**
   * Set when the real screens stay private (client data). The case study then
   * shows a redrawn layout with these menu names instead of screenshots.
   */
  modules?: string[];
  /** Card names in the redrawn screen (figures are blanked out). */
  stats?: string[];
  /** Title of the shape-only chart in the redrawn screen. */
  chart?: string;
  /** Why the screens aren't shown. A default sentence is used when empty. */
  privateNote?: string;
};

export type GalleryImage = ImageAsset & {
  alt: string;
  caption: string;
  /** Which product the screen belongs to; the case study groups by this. */
  group: "Website" | "Android app" | "CRM" | "Admin panel";
};

export type Project = {
  slug: string;
  title: string;
  /** Short label, e.g. "Business website with admin panel". */
  type: string;
  /** One or two sentences; also used as the page's meta description. */
  description: string;
  /** Technology pills. Leave empty to hide them. */
  tech: string[];
  url: string;
  /** Cover image for cards and related-project lists. */
  image: ImageAsset;
  featured?: boolean;
  client: string;
  industry: string;
  locations?: string;
  /** Opening paragraph of the case study. */
  summary: string;
  deliverables: string[];
  links: { label: string; href: string }[];
  parts: ProjectPart[];
  /** SEO and analytics work done for this client. Confirm before launch. */
  seo: string[];
  gallery?: GalleryImage[];
  /** Search title and description set in the admin (API only). */
  seoTitle?: string;
  seoDescription?: string;
};

export const projects: Project[] = [
  {
    slug: "gujjubazar",
    title: "GUJJUBAZAR",
    type: "Furniture e-commerce: website, app and CRM",
    description:
      "Website, Android app and CRM for Gujju Bazar Furniture, a factory-direct furniture brand with showrooms across Gujarat and in Bangalore.",
    tech: [],
    url: "https://gujjubazar.com/",
    image: { src: "/work/gujjubazar-website-home.webp", width: 1788, height: 989 },
    featured: true,
    client: "Gujju Bazar Furniture",
    industry: "Furniture retail",
    locations: "Showrooms in Ahmedabad, Surat, Vadodara and Bangalore",
    summary:
      "Gujju Bazar Furniture sells factory-direct furniture through showrooms in Ahmedabad, Surat, Vadodara and Bangalore. We built the digital side of the business: the gujjubazar.com website, the Gujju Bazar Android app, and the CRM the team uses to run billing, customers and referrals across branches.",
    deliverables: ["Website", "Android app", "CRM", "SEO & analytics"],
    links: [
      { label: "Visit gujjubazar.com", href: "https://gujjubazar.com/" },
      // Add the Play Store link here when ready, e.g.
      // { label: "Get the Android app", href: "https://play.google.com/store/apps/details?id=..." },
    ],
    parts: [
      {
        title: "Website",
        headline: "A storefront built for browsing",
        visual: "store",
        highlights: ["Beds", "Wardrobes", "Sofas", "Dining", "Office", "Pooja mandirs"],
        text: "A catalogue built around how people shop for furniture, with every showroom one tap away.",
        points: [
          "Products organised by category, room, budget and collection",
          "Best sellers and new launches up front",
          "Video filter to browse products in motion",
          "A WhatsApp contact for every showroom",
          "EMI, delivery and warranty details where buyers look for them",
        ],
      },
      {
        title: "Android app",
        headline: "An app that brings customers back",
        visual: "app",
        highlights: ["App-only price", "Your order is on its way", "Showroom rates updated"],
        text: "The Gujju Bazar app gives regular customers a reason to come back.",
        points: [
          "App-only prices",
          "Live order tracking",
          "Showroom rates in the app",
        ],
      },
      {
        title: "CRM",
        headline: "A CRM every branch runs on",
        visual: "crm",
        highlights: ["Bill added", "Referral payout sent", "Feedback received"],
        modules: ["Dashboard", "Billing", "Customers", "Referrals", "Command Center", "Store analytics", "Feedback"],
        stats: ["Sales", "Customers", "Referrals", "Profit"],
        chart: "Sales by branch",
        privateNote:
          "The CRM runs on Gujju Bazar's own sales, customer and profit data, so its screens stay private. Here is the layout redrawn, with every figure blanked out.",
        text: "One system for billing, customers and referrals across every branch.",
        points: [
          "Billing with branch, salesman, advance payment and delivery date",
          "Dashboard: sales by branch and where customers come from",
          "Manage customers, salesmen, admins and references",
          "Command Center: revenue, costs and profit by branch with a live P&L",
          "Store analytics for website and app traffic and the checkout funnel",
          "Customer feedback insights",
          "Referral partner portal with rewards, payouts and shareable promotions",
        ],
      },
    ],
    // Confirm with the owner before launch.
    seo: [
      "Keyword research for furniture searches in each showroom city",
      "Technical SEO: speed, mobile, sitemap and structured data",
      "On-page SEO for category and product pages",
      "Local SEO so every showroom can be found on Google",
      "Google Analytics 4 and Search Console, with enquiry tracking",
    ],
    gallery: [
      {
        src: "/work/gujjubazar-website-home.webp",
        width: 1788,
        height: 989,
        group: "Website",
        alt: "gujjubazar.com home page with the book-for-1000-rupees offer, returns, EMI and WhatsApp video consultation highlights",
        caption: "Home page: book furniture for ₹1,000 and pay the rest on delivery",
      },
      {
        src: "/work/gujjubazar-website-categories.webp",
        width: 1569,
        height: 988,
        group: "Website",
        alt: "Shop by category and shop by room sections on gujjubazar.com with starting prices",
        caption: "Shop by category or by room, with starting prices up front",
      },
      {
        src: "/work/gujjubazar-website-collection.webp",
        width: 1740,
        height: 993,
        group: "Website",
        alt: "Living room furniture collection page with a showroom city filter and product cards showing GST pricing",
        caption: "Collections filtered by showroom city, with market price and GST shown",
      },
      {
        src: "/work/gujjubazar-website-showrooms.webp",
        width: 1750,
        height: 998,
        group: "Website",
        alt: "Showroom finder listing Gujju Bazar experience centres in Ahmedabad, Surat, Vadodara and Bangalore",
        caption: "Showroom finder: every experience centre with opening hours and directions",
      },
      {
        src: "/work/gujjubazar-app-home.webp",
        width: 718,
        height: 1599,
        group: "Android app",
        alt: "Gujju Bazar Android app home screen with location, showroom finder, search and categories",
        caption: "App home: location, showroom finder, search and categories",
      },
      {
        src: "/work/gujjubazar-app-category.webp",
        width: 718,
        height: 1599,
        group: "Android app",
        alt: "Gujju Bazar Android app bed category screen with budget stores, filters and prices",
        caption: "Category screens with budget stores, sort and filter",
      },
    ],
  },
  {
    slug: "electronic-wala",
    title: "Electronic Wala",
    type: "Electronics e-commerce with ERP and CRM",
    description:
      "Online store, ERP and CRM for Electronic Wala, a Pune electronics components seller: a catalogue for makers and engineers, and one back office for the whole business.",
    tech: [],
    url: "https://www.electronicwala.com/",
    image: { src: "/work/electronicwala-website-home.webp", width: 1440, height: 900 },
    client: "Embrion Electronicwala Pvt Ltd",
    industry: "Electronics components retail",
    locations: "Pimpri-Chinchwad, Pune; delivers across India",
    summary:
      "Electronic Wala sells electronic components, development boards, sensors, tools and DIY kits to students, hobbyists and engineers. We built the electronicwala.com store and the ERP and CRM the team uses to run the business behind it, from the catalogue and orders to customers.",
    deliverables: ["E-commerce website", "ERP", "CRM", "Admin panel"],
    links: [{ label: "Visit electronicwala.com", href: "https://www.electronicwala.com/" }],
    parts: [
      {
        title: "Website",
        headline: "A components store makers can search",
        visual: "store",
        highlights: ["Sensors", "Development boards", "Batteries", "Tools"],
        text: "A catalogue of small parts, organised so a student or an engineer finds the right one quickly.",
        points: [
          "Categories from basic components to development boards and DIY kits",
          "Search across products, components and modules",
          "Offer prices and out-of-stock labels on every product",
          "Cart, account and checkout",
          "Shipping, returns and refund policies where buyers look for them",
        ],
      },
      {
        title: "ERP and CRM",
        headline: "One back office for the whole business",
        visual: "crm",
        highlights: ["Order received", "Stock updated", "Customer follow-up"],
        // Confirm the module list with the owner before launch.
        modules: ["Dashboard", "Orders", "Products", "Stock", "Purchases", "Customers", "Reports"],
        stats: ["Orders", "Products", "Customers", "Sales"],
        chart: "Sales by category",
        privateNote:
          "The ERP and CRM hold Electronic Wala's own orders, stock and customer data, so the screens stay private. This is the layout redrawn with every figure blanked out.",
        text: "The team runs the store, the stock and their customers from one panel.",
        points: [
          "Manage the catalogue, categories and prices",
          "Orders from the website in one place",
          "Stock and purchases tracked with the catalogue",
          "Customer records and follow-ups",
          "Reports on sales and products",
        ],
      },
    ],
    seo: [],
    gallery: [
      {
        src: "/work/electronicwala-website-home.webp",
        width: 1440,
        height: 900,
        group: "Website",
        alt: "electronicwala.com home page with product categories and banners for development boards, DIY kits, sensors and robotics parts",
        caption: "Home page: categories first, then the ranges makers shop for",
      },
      {
        src: "/work/electronicwala-website-categories.webp",
        width: 1440,
        height: 900,
        group: "Website",
        alt: "All categories page on electronicwala.com: DIY projects, modules and sensors, tools, displays, boards, wires, motors, batteries and more",
        caption: "Every category on one page",
      },
      {
        src: "/work/electronicwala-website-category.webp",
        width: 1440,
        height: 900,
        group: "Website",
        alt: "Module and Sensor category page on electronicwala.com with product cards, offer prices and an out-of-stock label",
        caption: "Category pages with offer prices and stock labels",
      },
    ],
  },
  {
    slug: "astrotimex",
    title: "AstroTimex",
    type: "Spiritual products store with online puja booking",
    description:
      "Website and admin panel for AstroTimex: rudraksha, yantras and bracelets, online pujas booked in the customer's name, and handwritten Kundli reports.",
    tech: [],
    url: "https://astrotimex.com/",
    image: { src: "/work/astrotimex-website-pujas.webp", width: 1440, height: 900 },
    client: "AstroTimex",
    industry: "Spiritual products and services",
    locations: "Delivers across India",
    summary:
      "AstroTimex sells Vedic remedies online: natural rudraksha, bracelets and Navgraha yantras, online pujas performed by pandits in the customer's name, and handwritten Kundli reports. We built the website and the admin panel the team uses to run products, bookings and orders.",
    deliverables: ["E-commerce website", "Online booking", "Admin panel"],
    links: [{ label: "Visit astrotimex.com", href: "https://astrotimex.com/" }],
    parts: [
      {
        title: "Website",
        headline: "A store that sells products and services",
        visual: "store",
        highlights: ["Online pujas", "Rudraksha", "Kundli"],
        text: "Products, bookable pujas and a personal report in one store, each with the steps a buyer needs.",
        points: [
          "Shop by need, by planet or by rashi, with filters for type and price",
          "Online puja booking with names and gotra for the sankalp",
          "Handwritten Kundli order with birth details at checkout",
          "Guides that explain each remedy before people buy",
          "Order tracking, WhatsApp help and secure UPI payment",
        ],
      },
      {
        title: "Admin panel",
        headline: "An admin panel for products and bookings",
        visual: "admin",
        highlights: ["Puja booked", "Kundli order received", "Guide published"],
        // Confirm the module list with the owner before launch.
        modules: ["Dashboard", "Orders", "Puja bookings", "Kundli orders", "Products", "Guides", "Customers"],
        stats: ["Orders", "Bookings", "Products", "Customers"],
        privateNote:
          "The admin panel holds AstroTimex customers' names, gotra and birth details, so its screens stay private. This is the layout redrawn with every entry blanked out.",
        text: "The team manages the catalogue, bookings and orders themselves.",
        points: [
          "Add products, pujas and categories",
          "Puja bookings with the sankalp details",
          "Kundli orders with birth details",
          "Orders and delivery status",
          "Publish guides",
        ],
      },
    ],
    seo: [],
    gallery: [
      {
        src: "/work/astrotimex-website-pujas.webp",
        width: 1440,
        height: 900,
        group: "Website",
        alt: "Online pujas page on astrotimex.com with puja categories and filters for need, planet, rashi, type and price",
        caption: "Online pujas by category, with filters for need, planet and rashi",
      },
      {
        src: "/work/astrotimex-website-kundli.webp",
        width: 1440,
        height: 900,
        group: "Website",
        alt: "Handwritten Kundli product page on astrotimex.com with price, order button and a four-step process",
        caption: "Kundli report page: how it works in four steps",
      },
      {
        src: "/work/astrotimex-website-shop.webp",
        width: 1440,
        height: 900,
        group: "Website",
        alt: "AstroTimex shop filtered by the need Wealth, showing online pujas",
        caption: "Shop by what matters: here, pujas for wealth",
      },
    ],
  },
  {
    slug: "lakshraj-enterprise",
    title: "Lakshraj Enterprise",
    type: "Business website with admin panel",
    description:
      "Website and admin panel for Lakshraj Enterprise, a construction company: services, portfolio, testimonials and enquiries managed in one place, built for search.",
    tech: [],
    url: "https://lakshrajenterprise.in/",
    image: { src: "/work/lakshraj-enterprise.webp", width: 1280, height: 995 },
    client: "Lakshraj Enterprise",
    industry: "Construction",
    summary:
      "Lakshraj Enterprise is a construction company. We designed and built their website, front end and back end, with an admin panel so the team can update services, portfolio and testimonials and handle enquiries without a developer.",
    deliverables: ["Website", "Admin panel", "SEO"],
    links: [{ label: "Visit lakshrajenterprise.in", href: "https://lakshrajenterprise.in/" }],
    parts: [
      {
        title: "Website",
        headline: "A site that shows the work",
        visual: "site",
        highlights: ["New enquiry received"],
        text: "A clear site that shows what the company builds and makes it easy to get in touch.",
        points: [
          "Pages for services, portfolio and testimonials",
          "Enquiry form connected to the admin panel",
          "Works on phones, tablets and desktops",
        ],
      },
      {
        title: "Admin panel",
        headline: "An admin panel the team runs",
        visual: "admin",
        highlights: ["Enquiry answered", "Service added", "Portfolio updated", "Testimonial published"],
        modules: ["Dashboard", "Enquiries", "Services", "Portfolio", "Reviews", "Client logos", "Admins"],
        stats: ["Enquiries", "Services", "Portfolio", "Reviews"],
        privateNote:
          "The admin panel holds Lakshraj Enterprise's enquiries, with their customers' names and numbers, so its screens stay private. Here is the layout redrawn, with every entry blanked out.",
        text: "The team updates the site themselves.",
        points: [
          "Manage enquiries",
          "Add and edit services",
          "Update the portfolio",
          "Publish testimonials",
          "Manage client logos and admin users",
        ],
      },
    ],
    // Confirm with the owner before launch.
    seo: [
      "On-page SEO: titles, descriptions and headings for every page",
      "Technical SEO basics: sitemap, mobile and speed",
    ],
    gallery: [
      {
        src: "/work/lakshraj-website-about.webp",
        width: 1585,
        height: 1005,
        group: "Website",
        alt: "Lakshraj Enterprise About page: Building Ahmedabad with trust since 2010",
        caption: "About page: the company story, team and promise",
      },
      {
        src: "/work/lakshraj-website-services.webp",
        width: 1241,
        height: 991,
        group: "Website",
        alt: "Lakshraj Enterprise services page listing construction materials such as high-grade sand with a quote button",
        caption: "Services: each material with details and a Get a Quote button",
      },
    ],
  },
];

/** Old case-study URLs that now redirect to /work. */
export const retiredProjectSlugs = [
  "crm-manager",
  "ecommerce-anon",
  "build-state",
  "electron-real-estate",
  "cake-bakery",
  "earth-movers",
  "graphic-designer-portfolio",
  "car-rental",
  "beat-buzz",
];

export const featuredProject = projects.find((p) => p.featured) ?? projects[0];
export const otherProjects = projects.filter((p) => p.slug !== featuredProject.slug);
