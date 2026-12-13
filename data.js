/* ==========================================================
   OSCAR DIRECTORY - DATA FILE  (the only file you need to edit
   to change listings, categories, or affiliate links)

   HOW TO EDIT SAFELY
   - Keep the commas and quote marks exactly as they are.
   - Text goes inside "double quotes".
   - Do NOT put passwords or secret keys in this file. It is public.
   - To add your affiliate link to a tool: paste it between the
     quotes of  affiliateUrl: ""  AND change  affiliateApproved
     from false to true. The site then shows the button for you.
   - Only add a link after the company has approved you.

   FUTURE: when you move to Supabase, this file is replaced by a
   database. script.js reads data through one function, so the
   pages will not need rewriting.
   ========================================================== */

window.OD_DATA = {

  /* ---------- Site settings ---------- */
  site: {
    name: "Oscar Directory",
    company: "Oscar Technologies",
    // Change this to your real GitHub Pages address, no slash at the end.
    // Example: "https://yourusername.github.io/oscar-directory"
    baseUrl: "https://oscarjane.github.io/oscar-directory",
    contactEmail: "",          // add your public contact email when ready
    // Forms need a free form service to actually send messages (for example
    // Formspree). Paste the https:// address it gives you between the quotes.
    // Leave empty and the forms will say they are not connected yet.
    newsletterEndpoint: "",
    contactEndpoint: "",
    tagline: "Discover the Best Digital Tools for Your Business"
  },

  /* ---------- Categories (6) ---------- */
  categories: [
    { id: "web-hosting",      name: "Web Hosting",
      description: "Hosting services for websites, from beginner plans to local providers." },
    { id: "website-builders", name: "Website Builders",
      description: "Tools for building websites without writing code." },
    { id: "seo-tools",        name: "SEO Tools",
      description: "Software for search visibility, keywords and site health." },
    { id: "graphic-design",   name: "Graphic Design",
      description: "Design tools for logos, social posts and brand material." },
    { id: "email-marketing",  name: "Email Marketing",
      description: "Platforms for newsletters, automation and sales funnels." },
    { id: "freelance-business-tools", name: "Freelance & Business Tools",
      description: "Tools that help freelancers and small businesses run day to day." }
  ],

  /* ---------- Tool listings ----------
     Fields you can fill in later (leave "" or [] if unknown):
     pricing, rating, features, officialUrl.
     We do NOT invent ratings, prices or features. Empty = "Not yet verified".
  ---------------------------------------------------------- */
  tools: [
    {
      slug: "systeme-io",
      name: "Systeme.io",
      categories: ["email-marketing", "freelance-business-tools"],   // first one = main category
      summary: "Email marketing, sales funnels and business automation.",
      description: "Systeme.io is a platform for email marketing, sales funnels and business automation. This listing is a basic overview. Detailed features, pricing and our review are still to be added after verification.",
      features: [],
      pricing: "",
      rating: null,
      officialUrl: "",
      affiliateUrl: "https://systeme.io/?sa=sa0288781155c10fef72dc3390e8ae5a594c6f4850",
      affiliateApproved: true,
      featured: true,
      dateAdded: "2026-12-13"
    },
    {
      slug: "hostinger",
      name: "Hostinger",
      categories: ["web-hosting", "website-builders"],
      summary: "Web hosting and website building.",
      description: "Hostinger offers web hosting and website building. This listing is a basic overview. Detailed features, pricing and our review are still to be added after verification.",
      features: [],
      pricing: "",
      rating: null,
      officialUrl: "",
      affiliateUrl: "",
      affiliateApproved: false,
      featured: true,
      dateAdded: "2026-12-13"
    },
    {
      slug: "hostking",
      name: "Hostking",
      categories: ["web-hosting"],
      summary: "Nigerian web hosting.",
      description: "Hostking is a Nigerian web hosting company. This listing is a basic overview. Detailed features, pricing and our review are still to be added after verification.",
      features: [],
      pricing: "",
      rating: null,
      officialUrl: "",
      affiliateUrl: "",
      affiliateApproved: false,
      featured: true,
      dateAdded: "2026-12-13"
    },
    {
      slug: "mangools",
      name: "Mangools",
      categories: ["seo-tools"],
      summary: "SEO tools, including the KWFinder keyword research tool.",
      description: "Mangools is a provider of SEO tools. The affiliate link on this listing points to its KWFinder keyword research tool. This listing is a basic overview. Detailed features, pricing and our review are still to be added after verification.",
      features: [],
      pricing: "",
      rating: null,
      officialUrl: "",
      affiliateUrl: "https://mangools.com/kwfinder#a6b1e91346aee0867886e358d",
      affiliateApproved: true,
      featured: true,
      dateAdded: "2026-12-13"
    }

  ],

  /* ---------- Popular comparisons ----------
     Use the "slug" of two tools from the list above. */
  comparisons: [
    { a: "hostinger",  b: "hostking" }
  ],

  /* ---------- Guides / articles ----------
     published: false shows "Coming soon" and does not link anywhere.
     When you write a real guide, set published: true and give it a url. */
  guides: [
    { title: "How to choose a web hosting provider",
      summary: "What to check before you pay for hosting.",
      published: false, url: "" },
    { title: "Email marketing for beginners",
      summary: "The basics of building and emailing a list.",
      published: false, url: "" },
    { title: "Sales funnels explained",
      summary: "What a funnel is and when a small business needs one.",
      published: false, url: "" }
  ]
};
     
