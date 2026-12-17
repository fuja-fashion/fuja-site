/*
  ============================================================
  SITE CONTENT: the only file you need to edit day to day.
  Change text, add products, blog posts and FAQs, and start or end promotions here.
  Save, and the website updates after the host redeploys (about a minute).
  ============================================================
*/

const SITE = {
  // Names
  business: "Fújà Fashion Co.",
  brand: "Fújà",

  // Logo: replace logo.svg with your real logo (same file name), or change this path.
  // Leave "" to show the brand name as text only.
  logo: "logo.svg",

  // Bar across the very top of the page. Leave "" to hide it.
  announcement: "",

  // Contact details. Leave any field as "" to hide it.
  contact: {
    whatsappLink: "https://wa.me/message/TZJVLIJNUB4ON1",   // opens our WhatsApp inbox
    tiktok: "https://www.tiktok.com/@obavintage",
    instagram: "https://instagram.com/obavintage",
    email: "vintagelobaloba@gmail.com",                       // to be updated
    location: ""
  },

  // Promotions. Shown only between start and end dates (YYYY-MM-DD).
  // Leave start or end as "" for open-ended. The section hides when none are active.
  promotions: [
    // { title: "Festive Sale", description: "15% off all shirts.", start: "2026-12-20", end: "2026-12-31", code: "FESTIVE15" }
  ],

  // Shop pages. The order here is the order in the menu.
  // Each page has its own hero, bestsellers, new arrivals, collections, blog and contact.
  // comingSoon: true shows a "Coming soon" badge in the hero instead of the shop button.
  // image: a photo for the hero ("" for none). collections: groups shown on that page.
  categories: [
    {
      id: "clothing",
      name: "Clothing",
      hero: {
        kicker: "",
        title: "FÚJÀ",
        text: "Be the next fashion powerhouse.",
        image: "images/print-blue-feather.png",
        comingSoon: false
      },
      collections: [
        { name: "Fújà Vintage", description: "Bold prints that sell fast on every shelf." },
        { name: "Fújà Gregs", description: "Textured knit shirts in bright, easy colours." },
        { name: "Fújà Combo", description: "Matching shirt and short sets." }
      ],
      emptyText: "Pieces are coming soon."
    },
    {
      id: "shoes",
      name: "Shoes",
      hero: {
        kicker: "Fújà Shoes",
        title: "Footwear is on its way.",
        text: "We are building our shoe line. Check back soon.",
        image: "",
        comingSoon: true
      },
      collections: [],
      emptyText: "Coming soon."
    },
    {
      id: "accessories",
      name: "Accessories",
      hero: {
        kicker: "Fújà Accessories",
        title: "The finishing touches.",
        text: "Hats, socks, jewellery and more are on the way. Check back soon.",
        image: "",
        comingSoon: true
      },
      collections: [],
      emptyText: "Coming soon."
    }
  ],

  // Products. Fields:
  //   name, price, size (text, "" to hide), category (clothing, shoes or accessories),
  //   collection (must match a collection name on that category, "" for none),
  //   image ("images/file.png" or ""), available (false shows "Sold out"),
  //   newArrival (true lists it under New arrivals), bestSeller (true lists it under Bestsellers)
  products: [
    { name: "Aqua Knit Shirt", price: "₦7,000", size: "", category: "clothing", collection: "Fújà Gregs", image: "images/shirt-aqua.png", available: true, newArrival: true, bestSeller: false },
    { name: "Yellow Knit Shirt", price: "₦7,000", size: "", category: "clothing", collection: "Fújà Gregs", image: "images/shirt-yellow.png", available: true, newArrival: true, bestSeller: false },
    { name: "White Knit Shirt", price: "₦7,000", size: "", category: "clothing", collection: "Fújà Gregs", image: "images/shirt-white.png", available: true, newArrival: true, bestSeller: false },
    { name: "Chocolate Brown Knit Shirt", price: "₦7,000", size: "", category: "clothing", collection: "Fújà Gregs", image: "images/shirt-brown.png", available: true, newArrival: true, bestSeller: true },
    { name: "Slate Grey Knit Shirt", price: "₦7,000", size: "", category: "clothing", collection: "Fújà Gregs", image: "images/shirt-slate.png", available: true, newArrival: true, bestSeller: false },
    { name: "Rust Knit Shirt", price: "₦7,000", size: "", category: "clothing", collection: "Fújà Gregs", image: "images/shirt-rust.png", available: true, newArrival: true, bestSeller: false },
    { name: "Yellow Knit Shirt and Shorts Set", price: "₦14,000", size: "X, L, XL, XXL", category: "clothing", collection: "Fújà Combo", image: "images/set-yellow-shorts.png", available: true, newArrival: true, bestSeller: false },
    { name: "Safari Print Shirt", price: "₦4,500", size: "", category: "clothing", collection: "Fújà Vintage", image: "images/print-safari-black.png", available: true, newArrival: true, bestSeller: true },
    { name: "Gold Branch Print Shirt", price: "₦4,500", size: "", category: "clothing", collection: "Fújà Vintage", image: "images/print-gold-branch.png", available: true, newArrival: true, bestSeller: false },
    { name: "Black Geometric Print Shirt", price: "₦4,500", size: "", category: "clothing", collection: "Fújà Vintage", image: "images/print-geometric-black.png", available: true, newArrival: true, bestSeller: false },
    { name: "Blue Feather Print Shirt", price: "₦4,500", size: "", category: "clothing", collection: "Fújà Vintage", image: "images/print-blue-feather.png", available: true, newArrival: true, bestSeller: false },
    { name: "Brown Abstract Print Shirt", price: "₦4,500", size: "", category: "clothing", collection: "Fújà Vintage", image: "images/print-brown-abstract.png", available: true, newArrival: true, bestSeller: false }
  ],

  // Blog. Newest first. Separate paragraphs with a blank line (\n\n).
  blog: [
    {
      title: "Welcome to Fújà",
      date: "2026-12-17",
      body: "Welcome to our online home. Here you will find new pieces, promotions and news from the studio.\n\nThis first post is a placeholder: replace the title and text in site-data.js with your own welcome note."
    }
  ],

  // FAQs. Leave the list empty to hide the FAQ section until you add questions.
  faqs: [
    // { question: "How long does delivery take?", answer: "Answer goes here." }
  ]
};
