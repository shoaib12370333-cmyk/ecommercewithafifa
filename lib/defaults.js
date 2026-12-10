// Starting content. Everything here can be changed from the admin panel.
// Testimonials, stats and results start empty on purpose: add only real ones.
import { DEFAULT_THEME } from "./theme.js";

const service = (slug, title, summary, details, includes) => ({
  id: slug,
  slug,
  title,
  summary,
  details,
  includes: includes.join("\n"),
  price: "",
});

export const defaultContent = {
  theme: DEFAULT_THEME,

  settings: {
    brandName: "Ecommerce with Afifa",
    tagline: "Online store management",
    heroTitle: "Grow your online store",
    heroHighlight: "with Afifa by your side",
    heroText:
      "I help sellers set up, manage and grow their stores on eBay, Amazon, Shopify and more, so you can spend your time on products and customers.",
    platforms: "eBay, Amazon, Shopify, Walmart, TikTok Shop",
    aboutTitle: "Hi, I'm Afifa",
    aboutText:
      "I run Ecommerce with Afifa to give online sellers a hands-on partner for the daily work of running a store.\n\nFrom finding products and writing listings to handling orders and buyer messages, I take care of the details and keep you updated in plain language.",
    email: "",
    whatsapp: "",
    location: "Working online with sellers worldwide",
    instagram: "",
    facebook: "",
    linkedin: "",
    tiktok: "",
  },

  services: [
    service(
      "ebay-store-management",
      "eBay Store Management",
      "Daily care for your eBay store: listings, orders, buyer messages and account health.",
      "Running an eBay store takes steady attention. I handle the daily routine so your listings stay live, buyers get answers and problems are caught early.",
      ["Store setup and policies", "New listings and updates", "Order processing and tracking", "Seller performance checks"],
    ),
    service(
      "product-research",
      "Product Research",
      "Find products with real demand before you spend money on stock.",
      "I look at what is selling, at what price and how crowded the competition is, then give you a shortlist with the reasons behind each pick.",
      ["Demand and price check", "Competitor review", "Shortlist with notes"],
    ),
    service(
      "listing-optimization",
      "Listing Optimization",
      "Clear titles, complete item details and tidy descriptions that help buyers find you.",
      "A good listing answers a buyer's questions before they ask. I rewrite titles, fill in item details and organise descriptions and photos.",
      ["Keyword-friendly titles", "Complete item specifics", "Clean descriptions", "Photo order and quality check"],
    ),
    service(
      "amazon-support",
      "Amazon Seller Support",
      "Help with listings, catalog and day-to-day operations on Amazon.",
      "Whether you are new to Amazon or already selling, I help keep your catalog accurate and your account in good shape.",
      ["Product listings", "Catalog updates", "Order and message handling"],
    ),
    service(
      "shopify-store",
      "Shopify Store Setup",
      "Your own branded online shop, set up properly and ready to take orders.",
      "I set up your Shopify store with a clean theme, organised collections and the pages customers expect, then show you how to run it.",
      ["Theme and branding", "Products and collections", "Payments and shipping setup", "Handover walkthrough"],
    ),
    service(
      "walmart-marketplace",
      "Walmart Marketplace",
      "Get started on Walmart Marketplace and keep your catalog organised.",
      "I help you prepare your account and product data, publish listings and keep stock and orders up to date.",
      ["Account setup help", "Catalog upload", "Stock and order updates"],
    ),
    service(
      "tiktok-shop",
      "TikTok Shop Support",
      "Product listings and order support so you can focus on your videos.",
      "You create the content that sells. I keep the shop behind it tidy: listings, stock and orders.",
      ["Shop setup help", "Product listings", "Order support"],
    ),
    service(
      "customer-support",
      "Orders & Customer Support",
      "Friendly, timely replies to buyers, plus order and return handling.",
      "Quick and polite replies protect your reputation. I handle questions, tracking requests and returns following your store rules.",
      ["Buyer messages", "Tracking updates", "Returns and refunds follow-up"],
    ),
  ],

  packages: [
    {
      id: "listing",
      name: "Product Listing",
      price: "",
      description: "You run the store, I add and polish your products.",
      features: "Product research for your niche\nOptimized titles and item details\nPhoto and description check",
      featured: "",
    },
    {
      id: "management",
      name: "Store Management",
      price: "",
      description: "I look after the daily work of one store.",
      features: "Everything in Product Listing\nOrder processing and tracking\nBuyer messages and returns\nRegular progress updates",
      featured: "yes",
    },
    {
      id: "growth",
      name: "Multi-Platform",
      price: "",
      description: "For sellers ready to sell on more than one marketplace.",
      features: "Management on two or more platforms\nSetup on a new marketplace\nMonthly growth review",
      featured: "",
    },
  ],

  stats: [],
  testimonials: [],
  results: [],

  faqs: [
    {
      id: "guarantee",
      question: "Do you guarantee sales?",
      answer: "No. Sales depend on your product, price and market. I focus on what can be controlled: good listings, quick replies and a healthy account.",
    },
    {
      id: "start",
      question: "How do we get started?",
      answer: "Send a message from the contact page with your store link (if you have one) and your goals. We agree on the work and the price before anything starts.",
    },
    {
      id: "shipping",
      question: "Do you source or ship products?",
      answer: "I handle the online side of your store. Buying stock and shipping stay with you or your supplier.",
    },
  ],

  posts: [
    {
      id: "before-you-list",
      slug: "before-you-list-a-product",
      title: "5 things to check before you list a product",
      date: "2026-12-10",
      excerpt: "A short checklist that saves returns, complaints and wasted time.",
      body: "1. Demand. Search for the product and see whether similar items are actually selling, not just listed.\n\n2. Margin. Add up the cost, marketplace fees, shipping and packaging before you pick a price.\n\n3. Rules. Check that the product and brand are allowed on the marketplace you are using.\n\n4. Supply. Make sure you can get more of it, and know how long that takes.\n\n5. Details. Gather size, material, model numbers and clear photos before you write the listing.",
    },
    {
      id: "healthy-account",
      slug: "keep-your-seller-account-healthy",
      title: "How to keep your seller account healthy",
      date: "2026-12-10",
      excerpt: "Small daily habits that protect your store from restrictions.",
      body: "Ship when you say you will, and add tracking to every order.\n\nReply to buyer messages the same day, even if the answer is that you are still checking.\n\nKeep stock counts accurate so you never have to cancel an order.\n\nLook at your account health page every week and fix small warnings before they grow.",
    },
  ],
};
