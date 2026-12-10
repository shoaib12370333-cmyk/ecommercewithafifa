// Describes every form in the admin panel. Add a field here and it appears there.

export const SETTINGS_GROUPS = [
  {
    title: "Brand",
    fields: [
      { name: "brandName", label: "Brand name", required: true },
      { name: "tagline", label: "Tagline (chhoti line)" },
    ],
  },
  {
    title: "Home page",
    fields: [
      { name: "heroTitle", label: "Bari heading", required: true },
      { name: "heroHighlight", label: "Heading ka rangeen hissa" },
      { name: "heroText", label: "Heading ke neeche text", type: "textarea" },
      { name: "platforms", label: "Platforms (comma se alag karein)" },
    ],
  },
  {
    title: "About page",
    fields: [
      { name: "aboutTitle", label: "Heading" },
      { name: "aboutText", label: "About text (naye paragraph ke liye khali line chhorein)", type: "textarea" },
    ],
  },
  {
    title: "Contact",
    fields: [
      { name: "email", label: "Email", type: "email", placeholder: "hello@example.com" },
      { name: "whatsapp", label: "WhatsApp number (country code ke saath)", placeholder: "+92 300 0000000" },
      { name: "location", label: "Location line" },
    ],
  },
  {
    title: "Social links (poora link, https:// ke saath)",
    fields: [
      { name: "instagram", label: "Instagram", type: "url" },
      { name: "facebook", label: "Facebook", type: "url" },
      { name: "linkedin", label: "LinkedIn", type: "url" },
      { name: "tiktok", label: "TikTok", type: "url" },
    ],
  },
];

export const COLLECTIONS = {
  services: {
    label: "Services",
    singular: "service",
    titleKey: "title",
    help: "Website par dikhne wali services.",
    hasSlug: true,
    fields: [
      { name: "title", label: "Service ka naam", required: true },
      { name: "summary", label: "Chhoti description", type: "textarea", required: true },
      { name: "details", label: "Poori detail", type: "textarea" },
      { name: "includes", label: "Is mein kya shamil hai (har line mein ek)", type: "textarea" },
      { name: "price", label: "Shuru ki qeemat", placeholder: "$250 (khali ho to 'Custom quote' dikhega)" },
    ],
  },
  packages: {
    label: "Pricing",
    singular: "package",
    titleKey: "name",
    help: "Pricing section ke packages.",
    fields: [
      { name: "name", label: "Package ka naam", required: true },
      { name: "price", label: "Qeemat", placeholder: "$300 / month (khali ho to 'Custom quote')" },
      { name: "description", label: "Chhoti description" },
      { name: "features", label: "Features (har line mein ek)", type: "textarea" },
      { name: "featured", label: "'Most popular' dikhana hai? (yes likhein)", placeholder: "yes" },
    ],
  },
  testimonials: {
    label: "Reviews",
    singular: "review",
    titleKey: "name",
    help: "Sirf asli clients ke reviews daalein. Jab tak koi review nahi, ye section website par chhupa rehta hai.",
    fields: [
      { name: "name", label: "Client ka naam", required: true },
      { name: "role", label: "Client ka kaam", placeholder: "eBay seller" },
      { name: "quote", label: "Review", type: "textarea", required: true },
    ],
  },
  stats: {
    label: "Numbers",
    singular: "number",
    titleKey: "label",
    help: "Jaise '3+ saal tajurba'. Sirf sahi numbers likhein. Khali ho to section chhupa rehta hai.",
    fields: [
      { name: "value", label: "Number", required: true, placeholder: "3+" },
      { name: "label", label: "Kis cheez ka", required: true, placeholder: "Years of experience" },
    ],
  },
  results: {
    label: "Results",
    singular: "result",
    titleKey: "title",
    help: "Client ke kaam ki misalein (client ki ijazat se).",
    fields: [
      { name: "title", label: "Title", required: true, placeholder: "eBay store, 3 months" },
      { name: "description", label: "Kya hua", type: "textarea" },
      { name: "image", label: "Screenshot ka link (https://...)", type: "url" },
    ],
  },
  faqs: {
    label: "FAQs",
    singular: "sawal",
    titleKey: "question",
    help: "Aam sawal aur unke jawab.",
    fields: [
      { name: "question", label: "Sawal", required: true },
      { name: "answer", label: "Jawab", type: "textarea", required: true },
    ],
  },
  posts: {
    label: "Blog",
    singular: "article",
    titleKey: "title",
    help: "Blog ke articles.",
    hasSlug: true,
    fields: [
      { name: "title", label: "Title", required: true },
      { name: "date", label: "Date", type: "date", required: true },
      { name: "excerpt", label: "Chhota khulasa", type: "textarea" },
      { name: "body", label: "Article (naye paragraph ke liye khali line chhorein)", type: "textarea", required: true, rows: 12 },
    ],
  },
};
