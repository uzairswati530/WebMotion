/* =========================================================
   THE VALLEY — Abbottabad, Pakistan
   Single source of truth for all content, prices, hours,
   dishes, cocktails, offers, nights and booking zones.
   ========================================================= */

window.VALLEY_DATA = {
  brand: {
    name: "The Valley",
    tagline: "Mountain Kitchen & Lounge",
    location: "Supply Bazaar Road, Abbottabad, Pakistan",
    shortLocation: "Abbottabad, Pakistan",
    phone: "+92 311 555 0194",
    email: "reservations@thevalleyabbottabad.pk",
    currency: "Rs.",
    hours: {
      // 0 = Sun, 1 = Mon, ... 6 = Sat
      0: { open: "12:00", close: "23:30", label: "Sun" },
      1: { open: "13:00", close: "23:00", label: "Mon" },
      2: null, // Closed Tuesdays for deep prep & sourcing
      3: { open: "13:00", close: "23:00", label: "Wed" },
      4: { open: "13:00", close: "23:30", label: "Thu" },
      5: { open: "13:00", close: "23:59", label: "Fri" },
      6: { open: "12:00", close: "23:59", label: "Sat" }
    }
  },

  // 8 Signature dishes for the Hero Rotating Table
  signatureDishes: [
    {
      id: "xlb",
      name: "Truffle Steam Momos",
      native: "سردی کے موموز",
      price: 1150,
      category: "starters",
      veg: false,
      desc: "Six hand-pleated dumplings steamed in cedar baskets with rich broth, charred chilli oil, and mountain herbs.",
      img: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=900&q=80",
      props: ["🌶️", "🧄", "🌿", "🍋", "⭐", "🧅"]
    },
    {
      id: "wontons",
      name: "Chilli Oil Wontons",
      native: "چلی آئل وانٹونز",
      price: 980,
      category: "starters",
      veg: false,
      desc: "Silky parcels drenched in house-steeped crimson chilli oil, roasted peanuts, black vinegar, and spring onion.",
      img: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=900&q=80",
      props: ["🌶️", "🥜", "🧅", "✨", "🌿", "🧄"]
    },
    {
      id: "kungpao",
      name: "Kung Pao Prawns",
      native: "کنگ پاؤ جھینگے",
      price: 1890,
      category: "wok",
      veg: false,
      desc: "Wok-seared tiger prawns tossed with dried red chillies, toasted cashews, crisp bell peppers, and smoky glaze.",
      img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80",
      props: ["🦐", "🌶️", "🥜", "🍋", "🌿", "🧄"]
    },
    {
      id: "greens",
      name: "Charred Pak Choi",
      native: "گارلک پاک چوئی",
      price: 750,
      category: "wok",
      veg: true,
      desc: "Fire-kissed baby pak choi with golden crispy garlic, sesame oil, and a hint of toasted chilli flake.",
      img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
      props: ["🥬", "🧄", "🌶️", "🌿", "✨", "🍋"]
    },
    {
      id: "duck",
      name: "Highland Roast Platter",
      native: "روسٹ پلیٹر",
      price: 2650,
      category: "roast",
      veg: false,
      desc: "Slow-roasted glazed poultry carved tableside with plum sauce, crisp cucumber batons, and warm pancakes.",
      img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80",
      props: ["🔥", "🧅", "🥒", "⭐", "🌿", "🌶️"]
    },
    {
      id: "dandan",
      name: "Dan Dan Noodles",
      native: "ڈین ڈین نوڈلز",
      price: 1190,
      category: "noodles",
      veg: false,
      desc: "Hand-pulled wheat noodles swimming in velvety sesame-chilli sauce, spiced chicken mince, and greens.",
      img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=80",
      props: ["🍜", "🌶️", "🥜", "🧅", "🥬", "🧄"]
    },
    {
      id: "friedrice",
      name: "Valley Wok Fried Rice",
      native: "فرائیڈ رائس",
      price: 1090,
      category: "noodles",
      veg: false,
      desc: "Smoky jasmine rice flash-tossed over open flame with free-range egg, prawns, spring onion, and XO glaze.",
      img: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=900&q=80",
      props: ["🍚", "🥚", "🧅", "🌶️", "🌿", "✨"]
    },
    {
      id: "mango",
      name: "Mango Cream Sago",
      native: "مینگو ساگو",
      price: 690,
      category: "sweet",
      veg: true,
      desc: "Chilled Pakistani Chaunsa mango velvet layered with chewy sago pearls, fresh pomelo, and garden mint.",
      img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80",
      props: ["🥭", "🌿", "✨", "🍋", "❄️", "🍯"]
    }
  ],

  // Full menu categories for "Set your own table" & Menu Book
  categories: [
    { id: "starters", label: "To start", native: "آغاز" },
    { id: "wok", label: "From the wok", native: "ووک سے" },
    { id: "roast", label: "From the roast", native: "روسٹ" },
    { id: "noodles", label: "Noodles & rice", native: "نوڈلز اور چاول" },
    { id: "sweet", label: "Something sweet", native: "میٹھا" }
  ],

  menuItems: [
    // Starters
    { id: "xlb", name: "Truffle Steam Momos", native: "موموز", price: 1150, category: "starters", veg: false, desc: "Six hand-pleated dumplings with rich broth and charred chilli oil." },
    { id: "wontons", name: "Chilli Oil Wontons", native: "وانٹونز", price: 980, category: "starters", veg: false, desc: "Silky parcels in crimson chilli oil, peanuts, and black vinegar." },
    { id: "springrolls", name: "Crisp Pine-Nut Rolls", native: "اسپرنگ رولز", price: 790, category: "starters", veg: true, desc: "Golden pastry filled with shiitake, cabbage, glass noodles, and pine nuts." },
    { id: "cornsoup", name: "Smoky Sweetcorn Soup", native: "کارن سوپ", price: 650, category: "starters", veg: true, desc: "Charred highland corn, silky egg ribbon, white pepper, toasted sesame." },

    // Wok
    { id: "kungpao", name: "Kung Pao Prawns", native: "کنگ پاؤ جھینگے", price: 1890, category: "wok", veg: false, desc: "Tiger prawns, dried chillies, roasted cashews, smoky glaze." },
    { id: "greens", name: "Charred Pak Choi", native: "پاک چوئی", price: 750, category: "wok", veg: true, desc: "Baby pak choi, golden fried garlic, sesame oil." },
    { id: "beefchilli", name: "Crispy Chilli Beef", native: "چلی بیف", price: 1750, category: "wok", veg: false, desc: "Shredded tenderloin, caramelised ginger-chilli glaze, sesame seeds." },
    { id: "manchurian", name: "Valley Chicken Manchurian", native: "منچورین", price: 1450, category: "wok", veg: false, desc: "House classic in tangy tomato-garlic broth with spring onion." },

    // Roast
    { id: "duck", name: "Highland Roast Platter", native: "روسٹ پلیٹر", price: 2650, category: "roast", veg: false, desc: "Slow-roasted glazed poultry, plum sauce, crisp cucumber, warm pancakes." },
    { id: "lambribs", name: "Honey-Pepper Lamb Ribs", native: "لیمب ربز", price: 2490, category: "roast", veg: false, desc: "Six-hour braised ribs finished over coals with wildflower honey." },
    { id: "chargrilled", name: "Ember Paneer Skewers", native: "پنیر ٹکا", price: 1290, category: "roast", veg: true, desc: "House cottage cheese brushed with Sichuan pepper oil and mint chutney." },

    // Noodles & Rice
    { id: "dandan", name: "Dan Dan Noodles", native: "ڈین ڈین نوڈلز", price: 1190, category: "noodles", veg: false, desc: "Hand-pulled noodles in sesame-chilli sauce with spiced mince." },
    { id: "friedrice", name: "Valley Wok Fried Rice", native: "فرائیڈ رائس", price: 1090, category: "noodles", veg: false, desc: "Smoky jasmine rice, egg, prawns, spring onion, XO sauce." },
    { id: "chowmein", name: "Highland Veg Chowmein", native: "چاؤمین", price: 890, category: "noodles", veg: true, desc: "Wok-tossed noodles with crisp seasonal vegetables and dark soy." },
    { id: "garlicrice", name: "Burnt Garlic Rice", native: "گارلک رائس", price: 690, category: "noodles", veg: true, desc: "Fragrant basmati tossed with golden garlic chips and scallions." },

    // Sweet
    { id: "mango", name: "Mango Cream Sago", native: "مینگو ساگو", price: 690, category: "sweet", veg: true, desc: "Chaunsa mango velvet, sago pearls, pomelo, garden mint." },
    { id: "chocolava", name: "Cardamom Molten Cake", native: "لاوا کیک", price: 850, category: "sweet", veg: true, desc: "Warm dark chocolate cake infused with green cardamom and vanilla cream." },
    { id: "lycheetart", name: "Rose & Lychee Panna Cotta", native: "پینا کوٹا", price: 790, category: "sweet", veg: true, desc: "Silky chilled cream crowned with chilled lychee and pistachio dust." }
  ],

  // Combos under the Kitchen section
  combos: [
    {
      tag: "Chef's pick",
      title: "The Valley Party Box",
      desc: "Momos, Chilli Wontons, Kung Pao Prawns, Fried Rice & 4 house coolers.",
      rating: "4.9",
      oldPrice: 6800,
      price: 5490,
      img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=700&q=80"
    },
    {
      tag: "Signature",
      title: "Highland Roast Feast",
      desc: "Full Roast Platter, pancakes, plum glaze, Charred Pak Choi & Dan Dan.",
      rating: "4.8",
      oldPrice: 5400,
      price: 4290,
      img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80"
    },
    {
      tag: "Date night",
      title: "Wok & Spritz for Two",
      desc: "Any 2 starters, 2 wok mains, burnt garlic rice & 2 botanical spritzes.",
      rating: "5.0",
      oldPrice: 4600,
      price: 3690,
      img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=700&q=80"
    },
    {
      tag: "Group",
      title: "Sunset Table for Six",
      desc: "A grand mountain spread with roast, wok platters, noodles & dessert.",
      rating: "4.9",
      oldPrice: 12900,
      price: 9990,
      img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=700&q=80"
    }
  ],

  // Dining at The Valley expanding strips
  diningStrips: [
    { title: "Roast Station", subtitle: "Glazed over pine & applewood", img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80" },
    { title: "Steam Bar", subtitle: "Hand-pleated momos to order", img: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=900&q=80" },
    { title: "Wok Fire", subtitle: "Fierce 400°C flame every night", img: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=80" },
    { title: "Noodle Craft", subtitle: "Freshly pulled every morning", img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=80" },
    { title: "Tea Service", subtitle: "Kashmiri kahwa & oolong pours", img: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=900&q=80" },
    { title: "The Lounge", subtitle: "Warm lights & mountain breeze", img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=900&q=80" },
    { title: "Terrace Deck", subtitle: "Pine-scented Abbottabad evenings", img: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80" }
  ],

  // 8 Drinks for the Cocktail / Mocktail Reel
  drinks: [
    { num: "01", name: "Pine Smoke Spritz", note: "Rosemary · Blood Orange · Fizz", price: 650, img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=700&q=80" },
    { num: "02", name: "Abbottabad Mist", note: "Cucumber · Mint · Elderflower", price: 590, img: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=700&q=80" },
    { num: "03", name: "Crimson Lychee", note: "Lychee · Hibiscus · Lime", price: 620, img: "https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=700&q=80" },
    { num: "04", name: "Spiced Peach Mule", note: "Swat Peach · Ginger · Basil", price: 640, img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=700&q=80" },
    { num: "05", name: "Saffron Kahwa Tonic", note: "Kashmiri Tea · Cardamom · Citrus", price: 550, img: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=700&q=80" },
    { num: "06", name: "Chaunsa Velvet", note: "Mango · Coconut · Chilli Rim", price: 680, img: "https://images.unsplash.com/photo-1546171753-97d7676e4602?auto=format&fit=crop&w=700&q=80" },
    { num: "07", name: "Midnight Espresso", note: "Cold Brew · Vanilla · Cocoa", price: 720, img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=700&q=80" },
    { num: "08", name: "Valley Berry Smash", note: "Blackberry · Sage · Soda", price: 590, img: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=700&q=80" }
  ],

  // Offers Slider
  offers: [
    {
      badge: "Save 30%",
      title: "Weekend Steam & Dim Sum Brunch",
      subtitle: "Saturday & Sunday · 12:00 PM – 4:00 PM",
      desc: "Unlimited hand-pleated momos, wontons, crispy rolls, and bottomless Kashmiri kahwa or citrus spritzes.",
      cta: "Reserve Brunch",
      img: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=900&q=80"
    },
    {
      badge: "Golden Hour",
      title: "Buy 1 Get 1 House Mocktails",
      subtitle: "Wed – Fri · 4:30 PM – 7:00 PM",
      desc: "Watch the Abbottabad sun dip behind the hills from our terrace deck with two-for-one botanical coolers.",
      cta: "Book the Terrace",
      img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=900&q=80"
    },
    {
      badge: "Family Table",
      title: "Complimentary Dessert Platter",
      subtitle: "Groups of 5 or more · Any evening",
      desc: "Gather the family and receive our signature Mango Cream Sago and Cardamom Lava Cake on the house.",
      cta: "Claim Offer",
      img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80"
    }
  ],

  // Menu Book Chapters (used by the 3D scroll-driven book)
  bookChapters: [
    { id: "cover", title: "Cover", subtitle: "Autumn · Winter Edition", img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80" },
    { id: "starters", title: "To Start", subtitle: "Steam & Small Plates", img: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80" },
    { id: "wok", title: "From the Wok", subtitle: "High Flame · Bold Spice", img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80" },
    { id: "roast", title: "From the Roast", subtitle: "Slow Glaze & Smoke", img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80" },
    { id: "noodles", title: "Noodles & Rice", subtitle: "Hand-Pulled & Wok-Tossed", img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80" },
    { id: "sweet", title: "Something Sweet", subtitle: "Chilled & Warm Finishes", img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80" }
  ],

  // Every Night Has a Mood (auto-scrolling strip)
  nights: [
    { day: "Monday", title: "Acoustic Pines", when: "Mon · 7:30 PM", desc: "Soft live guitar and warm lanterns on the heated terrace deck.", img: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=700&q=80" },
    { day: "Wednesday", title: "Steam & Kahwa", when: "Wed · 6:00 PM", desc: "Half-price bamboo steamer baskets paired with bottomless saffron tea.", img: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=700&q=80" },
    { day: "Thursday", title: "Sunset Sessions", when: "Thu · 5:30 PM", desc: "Golden hour mocktails, vinyl grooves, and panoramic ridge views.", img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=700&q=80" },
    { day: "Friday", title: "Highland Nights", when: "Fri · 8:00 PM", desc: "Our busiest night—roaring woks, glowing fire pits, and late pours.", img: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=700&q=80" },
    { day: "Saturday", title: "Live Fire Feast", when: "Sat · 7:00 PM", desc: "Chef's whole-roast carving live at the courtyard hearth.", img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80" },
    { day: "Sunday", title: "Family Table", when: "Sun · 12:00 PM", desc: "Relaxed dim sum brunch with generous sharing platters for all ages.", img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=700&q=80" }
  ],

  // Booking seating zones
  zones: [
    { id: "terrace", name: "Pine Terrace", desc: "Open-air ridge view", img: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=500&q=80" },
    { id: "hearth", name: "Wok Counter", desc: "Front row to the fire", img: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=500&q=80" },
    { id: "lounge", name: "Indoor Lounge", desc: "Cozy booth seating", img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=500&q=80" },
    { id: "deck", name: "Sunset Deck", desc: "Golden hour favorite", img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=500&q=80" }
  ],

  timeSlots: ["1:00 PM", "2:30 PM", "5:30 PM", "7:00 PM", "8:15 PM", "9:30 PM"]
};
