/*
  ============================================================
  SITE CONTENT: the only file you need to edit day to day.
  Change text, add products, blog posts and FAQs, and start or end promotions here.
  Save, and the website updates after the host redeploys (about a minute).
  ============================================================
*/

const SITE = {
  // Names
  business: "Fújà Fashion Co",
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
    location: "Ede, Osun State, Nigeria"
  },

  // About page: a short story shown on its own page, reached from the About menu link.
  about: {
        title: "About Fújà",
        text: "Fújà is a Nigerian fashion brand based in Ede, Osun State. In Yorùbá, fújà means abundance, flamboyance and enjoyment, and that is how we do business. We bring Nigeria's fashion resources to market and keep our own gain small, so our customers can make big profits. We started as House of Roy Exquisite and Oba Vintage on TikTok, and we are now growing into a full fashion brand. Our current range includes vintage print shirts and knit Greg shirts, sold wholesale in bundles, and we plan to add more product lines over time. One bundle contains 10 units. Customers can collect in Ede or have orders delivered across Nigeria and many African countries. Start small, go big."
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
  // about (optional): a short "About" block shown under the hero. Leave it out to hide it.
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
      name: "Footwear",
      hero: {
        kicker: "Fújà Footwear",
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
      title: "Welcome to Fújà: Wholesale Fashion from Ede, Osun State",
      date: "2026-12-17",
      body: "Fújà is the new name for House of Roy Exquisite, the brand many of you know as Oba Vintage on TikTok. We are growing from a shirt seller into a full fashion brand, and this is where that journey is recorded.\n\nFújà is a Yorùbá word. Among the Yorùbá people of Nigeria, it means abundance, flamboyance and enjoyment. Our motive is to tap into Nigeria's rich fashion resources and share the goodness around. That is why we keep our margins low and let our customers take the big profits. We want resellers, market traders and new entrepreneurs to start small and go big.\n\nToday we are wholesalers. Our vintage print shirts sell fast on every shelf, and our knit Greg shirts come in bright, easy colours. Orders come in bundles, and one bundle contains 10 units, which is the minimum order. Footwear and accessories are coming next.\n\nBuyers can reach us on WhatsApp, TikTok or Instagram. Customers close to Ede can collect their orders in person. Everyone else can have orders delivered across Nigeria and many African countries. Our products have already planted the Nigerian flag in Ghana, Sierra Leone, The Gambia and Cameroon, and we are working to reach more.\n\nWelcome to Fújà. Let's enjoy the abundance together."
    }
  ],

  // FAQs. Leave the list empty to hide the FAQ section until you add questions.
  faqs: [
    // { question: "How long does delivery take?", answer: "Answer goes here." }
  ]
};
