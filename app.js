const businessName = "GlamNation Beauty & Salon Company";

function escapeHtml(value) {
  const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" };
  return String(value == null ? "" : value).replace(/[&<>"']/g, character => entities[character]);
}

const state = {
  screen: "dashboard",
  service: "Haircut",
  price: 500,
  time: "9:00 AM",
  date: todayISO(),
  county: "Nairobi",
  town: "",
  salon: businessName,
  dashboardMonth: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
  paymentMethod: "mpesa",
  selectedAmenity: "",
  extraOrder: "",
  extraPrice: 0,
  productOrder: "",
  productPrice: 0,
  cart: [],
  bodyLotionsOpen: false,
  stylingSeat: "",
  waitingSeat: "",
  arrived: false,
  confirmation: null,
  customerName: "",
  customerPhone: "",
  stylePreferences: "",
  specialInstructions: "",
};

const bookedSeats = {
  styling: new Set(["Chair 3"]),
  waiting: new Set(["Waiting 2", "Waiting 5"]),
};

const salonImagePool = [
  "photo-1562322140-8baeececf3df",
  "photo-1521590832167-7bcbfaa6381f",
  "photo-1560066984-138dadb4c035",
  "photo-1522337360788-8b13dee7a37e",
  "photo-1600948836101-f9ffda59d250",
  "photo-1605497788044-5a32c7078486",
  "photo-1527799820374-dcf8d9d4a388",
  "photo-1634449571010-02389ed0f9b0",
];

const amenityProducts = {
  snacks: [
    { name: "Classic chips", price: 100, image: "photo-1573080496219-bb080dd4f877" },
    { name: "Masala chips", price: 120, image: "photo-1573080496219-bb080dd4f877" },
    { name: "Crisps", price: 80, image: "photo-1573080496219-bb080dd4f877" },
  ],
  drinks: [
    { name: "Bottled water", price: 50, image: "photo-1544145945-f90425340c7e" },
    { name: "Soda", price: 80, image: "photo-1544145945-f90425340c7e" },
    { name: "Juice", price: 120, image: "photo-1551024709-8f23befc6f87" },
  ],
};

const shopProducts = [
  { name: "Moisturizing Shampoo", category: "Hair care", detail: "400 ml", price: 850, image: "photo-1608248543803-ba4f8c70ae0b" },
  { name: "Hydrating Conditioner", category: "Hair care", detail: "400 ml", price: 900, image: "photo-1611930022073-b7a4ba5fcccd" },
  { name: "Leave-in Styling Cream", category: "Hair care", detail: "250 ml", price: 750, image: "photo-1601049541289-9b1b7bbbfe19" },
  { name: "Nourishing Hair Oil", category: "Hair care", detail: "100 ml", price: 650, image: "photo-1608248543803-ba4f8c70ae0b" },
  { name: "Gentle Face Cleanser", category: "Skincare", detail: "150 ml", price: 950, image: "photo-1556228578-0d85b1a4d571" },
  { name: "Daily Face Moisturizer", category: "Skincare", detail: "50 g", price: 1200, image: "photo-1620916566398-39f1143ab7be" },
  { name: "SPF 50 Sunscreen", category: "Skincare", detail: "50 ml", price: 1450, image: "photo-1601049541289-9b1b7bbbfe19" },
  { name: "Nourishing Body Lotion", category: "Body care", detail: "250 ml", price: 1100, image: "photo-1556228720-195a672e8a03" },
  { name: "Rich Body Cream", category: "Body care", detail: "200 g", price: 1300, image: "photo-1571781926291-c477ebfd024b" },
  { name: "Glow Body Oil", category: "Body care", detail: "100 ml", price: 950, image: "photo-1608571423902-eed4a5ad8108" },
  { name: "Bio-Oil Skincare Oil", category: "Body oil", detail: "60 ml · Scar & stretch mark care", price: 745, image: "photo-1608571423902-eed4a5ad8108" },
  { name: "Bio-Oil Skincare Oil", category: "Body oil", detail: "125 ml · Scar & stretch mark care", price: 1245, image: "photo-1608571423902-eed4a5ad8108" },
  { name: "Bio-Oil Skincare Oil", category: "Body oil", detail: "200 ml · Scar & stretch mark care", price: 1745, image: "photo-1608571423902-eed4a5ad8108" },
  { name: "Bio-Oil Natural Skincare Oil", category: "Body oil", detail: "125 ml · 100% natural oils", price: 1445, image: "photo-1608571423902-eed4a5ad8108" },
  { name: "Palmer's Cocoa Butter Skin Therapy Oil", category: "Body oil", detail: "150 ml · Rosehip oil variant", price: 2400, image: "photo-1556228720-195a672e8a03" },
  { name: "Palmer's Cocoa Butter Moisturizing Body Oil", category: "Body oil", detail: "250 ml · Bath & shower oil", price: 1850, image: "photo-1556228720-195a672e8a03" },
  { name: "Vaseline Intensive Care Cocoa Radiant Body Oil", category: "Body oil", detail: "200 ml · Pure cocoa butter", price: 1595, image: "photo-1571781926291-c477ebfd024b" },
  { name: "Vaseline Vanilla Body Oil", category: "Body oil", detail: "200 ml · Shimmer & glow", price: 2595, image: "photo-1571781926291-c477ebfd024b" },
  { name: "Nice & Lovely Bio Body Oil", category: "Body oil", detail: "50 ml · 4 natural oils blend", price: 450, image: "photo-1608571423902-eed4a5ad8108" },
  { name: "Nice & Lovely Bio Body Oil", category: "Body oil", detail: "200 ml · 4 natural oils blend", price: 1200, image: "photo-1608571423902-eed4a5ad8108" },
  { name: "Aveeno Daily Moisturizing Dry Body Oil Mist", category: "Body oil", detail: "200 ml spray · Oat & jojoba oil", price: 3150, image: "photo-1556228578-0d85b1a4d571" },
  { name: "Fair & White So White Brightening Oil", category: "Body oil", detail: "250 ml · Tone-evening oil", price: 2944, image: "photo-1608248543803-ba4f8c70ae0b" },
  { name: "Cussons Baby Oil", category: "Baby oil", detail: "50 ml · Mild & gentle", price: 150, image: "photo-1608571423902-eed4a5ad8108" },
  { name: "Cussons Baby Oil", category: "Baby oil", detail: "100 ml · Mild & gentle", price: 169, image: "photo-1608571423902-eed4a5ad8108" },
  { name: "Cussons Baby Oil", category: "Baby oil", detail: "200 ml · Mild & gentle", price: 430, image: "photo-1608571423902-eed4a5ad8108" },
  { name: "Ideal Pure Glycerine", category: "Glycerine", detail: "100 ml · Pharmacy grade", price: 276, image: "photo-1556228578-0d85b1a4d571" },
  { name: "Ideal Pure Glycerine", category: "Glycerine", detail: "200 ml · Pharmacy grade", price: 415, image: "photo-1556228578-0d85b1a4d571" },
  { name: "Nice & Lovely Pure Glycerine", category: "Glycerine", detail: "65 ml · Pure glycerine", price: 115, image: "photo-1556228578-0d85b1a4d571" },
  { name: "Kapa Pure Glycerine", category: "Glycerine", detail: "100 ml · Budget pick", price: 95, image: "photo-1556228578-0d85b1a4d571" },
  { name: "Sawa Pure Glycerine", category: "Glycerine", detail: "30 ml · Small retail pack", price: 30, image: "photo-1556228578-0d85b1a4d571" },
  { name: "Sawa Pure Glycerine", category: "Glycerine", detail: "50 ml · Small retail pack", price: 50, image: "photo-1556228578-0d85b1a4d571" },
  { name: "Wholesale Coconut Oil", category: "Carrier oil", detail: "1 litre · Raw bulk oil", price: 1500, image: "photo-1608571423902-eed4a5ad8108" },
  { name: "Wholesale Castor Oil", category: "Carrier oil", detail: "1 litre · Skin & hair use", price: 1800, image: "photo-1608571423902-eed4a5ad8108" },
  { name: "Wholesale Avocado Oil", category: "Carrier oil", detail: "1 litre · Cold-pressed", price: 2800, image: "photo-1608571423902-eed4a5ad8108" },
  { name: "Wholesale Jojoba Oil", category: "Carrier oil", detail: "1 litre · Premium carrier oil", price: 4500, image: "photo-1608571423902-eed4a5ad8108" },
  { name: "Liquid Foundation", category: "Makeup", detail: "30 ml", price: 1600, image: "photo-1596462502278-27bfdc403348" },
  { name: "Moisturizing Lip Color", category: "Makeup", detail: "4 g", price: 700, image: "photo-1522335789203-aabd1fc54bc9" },
  { name: "Eyebrow Pencil", category: "Makeup", detail: "1 g", price: 450, image: "photo-1512496015851-a90fb38ba796" },
  { name: "Classic Nail Polish", category: "Nails", detail: "10 ml", price: 350, image: "photo-1604654894610-df63bc536371" },
  { name: "Detangling Brush", category: "Salon tools", detail: "1 piece", price: 500, image: "photo-1522337360788-8b13dee7a37e" },
  { name: "Satin Hair Bonnet", category: "Salon tools", detail: "1 piece", price: 450, image: "photo-1527799820374-dcf8d9d4a388" },
];

const serviceCategories = [
  {
    name: "Hair Services",
    services: [
      { name: "Haircut", price: 500 },
      { name: "Hair wash", price: 300 },
      { name: "Hair styling", price: 600 },
      { name: "Blow-drying", price: 700 },
      { name: "Hair colouring", price: 2500 },
      { name: "Hair relaxing", price: 2000 },
      { name: "Hair treatment", price: 1200 },
      { name: "Wig installation", price: 1500 },
      { name: "Wash and blow-dry", price: 700 },
    ],
  },
  {
    name: "Braiding Services",
    services: [
      { name: "Braiding", price: 800 },
      { name: "Box braids", price: 2500 },
      { name: "Knotless braids", price: 3500 },
      { name: "Cornrows", price: 1500 },
      { name: "Ghana weaving", price: 1800 },
      { name: "Twists", price: 2000 },
      { name: "Faux locs", price: 4000 },
      { name: "Dreadlocks", price: 3500 },
    ],
  },
  {
    name: "Nail Services",
    services: [
      { name: "Manicure", price: 600 },
      { name: "Pedicure", price: 800 },
      { name: "Acrylic nails", price: 1800 },
      { name: "Gel nails", price: 1500 },
      { name: "Nail extensions", price: 2500 },
      { name: "Nail art", price: 300 },
    ],
  },
  {
    name: "Facial & Skincare",
    services: [
      { name: "Facial", price: 1000 },
      { name: "Skin cleansing", price: 800 },
      { name: "Exfoliation", price: 800 },
      { name: "Face mask", price: 500 },
      { name: "Acne treatment", price: 1500 },
      { name: "Facial massage", price: 700 },
    ],
  },
  {
    name: "Makeup Services",
    services: [
      { name: "Bridal makeup", price: 5000 },
      { name: "Party makeup", price: 3000 },
      { name: "Graduation makeup", price: 2500 },
      { name: "Traditional wedding makeup", price: 5000 },
      { name: "Natural makeup", price: 2000 },
      { name: "Professional makeup", price: 3500 },
    ],
  },
  {
    name: "Eyebrow & Eyelash Services",
    services: [
      { name: "Eyebrow shaping", price: 300 },
      { name: "Eyebrow threading", price: 300 },
      { name: "Eyebrow tinting", price: 500 },
      { name: "Lash extensions", price: 3500 },
      { name: "Lash lifting", price: 2000 },
    ],
  },
  {
    name: "Waxing & Hair Removal",
    services: [
      { name: "Body waxing", price: 1000 },
      { name: "Facial waxing", price: 500 },
      { name: "Bikini waxing", price: 2000 },
    ],
  },
  {
    name: "Massage & Spa Services",
    services: [
      { name: "Body massage", price: 2500 },
      { name: "Aromatherapy", price: 3000 },
      { name: "Hot stone massage", price: 3500 },
      { name: "Body scrub", price: 1800 },
      { name: "Steam bath", price: 1500 },
    ],
  },
  {
    name: "Men's Grooming & Barbering",
    services: [
      { name: "Men's haircut", price: 500 },
      { name: "Fade haircut", price: 600 },
      { name: "Beard trimming", price: 300 },
      { name: "Shaving", price: 300 },
      { name: "Men's hairstyling", price: 600 },
    ],
  },
  {
    name: "Children's Services",
    services: [
      { name: "Kids' haircut", price: 350 },
      { name: "Kids' hair wash", price: 200 },
      { name: "Kids' braiding", price: 700 },
      { name: "Kids' styling", price: 300 },
      { name: "Kids' nail care", price: 400 },
    ],
  },
  {
    name: "Additional Beauty Services",
    services: [
      { name: "Henna", price: 1000 },
      { name: "Ear piercing", price: 1000 },
      { name: "Beauty consultation", price: 500 },
      { name: "Bridal package", price: 10000 },
    ],
  },
];

serviceCategories.forEach(category => {
  category.services.forEach(service => {
    const query = `${service.name} salon tutorial step by step`;
    service.tutorialUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
  });
});

const services = serviceCategories.flatMap(category =>
  category.services.map(service => ({ ...service, category: category.name })),
);

const counties = [
  "Mombasa", "Kwale", "Kilifi", "Tana River", "Lamu", "Taita-Taveta",
  "Garissa", "Wajir", "Mandera", "Marsabit", "Isiolo", "Meru",
  "Tharaka-Nithi", "Embu", "Kitui", "Machakos", "Makueni", "Nyandarua",
  "Nyeri", "Kirinyaga", "Murang'a", "Kiambu", "Turkana", "West Pokot",
  "Samburu", "Trans Nzoia", "Uasin Gishu", "Elgeyo-Marakwet", "Nandi",
  "Baringo", "Laikipia", "Nakuru", "Narok", "Kajiado", "Kericho",
  "Bomet", "Kakamega", "Vihiga", "Bungoma", "Busia", "Siaya", "Kisumu",
  "Homa Bay", "Migori", "Kisii", "Nyamira", "Nairobi",
];

const subCountiesByCounty = {
  "Mombasa": ["Changamwe", "Jomvu", "Kisauni", "Nyali", "Likoni", "Mvita"],
  "Kwale": ["Msambweni", "Lungalunga", "Matuga", "Kinango"],
  "Kilifi": ["Kilifi North", "Kilifi South", "Kaloleni", "Rabai", "Ganze", "Malindi", "Magarini"],
  "Tana River": ["Garsen", "Galole", "Bura"],
  "Lamu": ["Lamu East", "Lamu West"],
  "Taita-Taveta": ["Voi", "Wundanyi", "Mwatate", "Taveta"],
  "Garissa": ["Garissa Township", "Balambala", "Lagdera", "Dadaab", "Fafi", "Ijara"],
  "Wajir": ["Wajir North", "Wajir South", "Wajir East", "Wajir West", "Tarbaj", "Eldas"],
  "Mandera": ["Mandera West", "Mandera East", "Mandera North", "Mandera South", "Lafey", "Banissa"],
  "Marsabit": ["Saku", "North Horr", "Laisamis", "Moyale"],
  "Isiolo": ["Isiolo North", "Isiolo South"],
  "Meru": ["Igembe South", "Igembe Central", "Igembe North", "Tigania West", "Tigania East", "North Imenti", "Buuri", "Central Imenti", "South Imenti"],
  "Tharaka-Nithi": ["Maara", "Chuka/Igambang'ombe", "Tharaka"],
  "Embu": ["Manyatta", "Runyenjes", "Mbeere South", "Mbeere North"],
  "Kitui": ["Kitui West", "Kitui Rural", "Kitui Central", "Kitui East", "Kitui South", "Mwingi West", "Mwingi Central", "Mwingi North"],
  "Machakos": ["Masinga", "Yatta", "Kangundo", "Matungulu", "Kathiani", "Mavoko", "Machakos Town", "Mwala"],
  "Makueni": ["Mbooni", "Kilome", "Kaiti", "Makueni", "Kibwezi West", "Kibwezi East"],
  "Nyandarua": ["Kinangop", "Kipipiri", "Ol Kalou", "Ol Jorok", "Ndaragwa"],
  "Nyeri": ["Tetu", "Kieni", "Mathira", "Othaya", "Mukurweini", "Nyeri Town"],
  "Kirinyaga": ["Mwea", "Gichugu", "Ndia", "Kirinyaga Central"],
  "Murang'a": ["Kandara", "Gatanga", "Kigumo", "Maragua", "Kiharu", "Mathioya", "Kangema"],
  "Kiambu": ["Gatundu North", "Gatundu South", "Juja", "Thika Town", "Ruiru", "Githunguri", "Kiambu", "Kiambaa", "Kabete", "Kikuyu", "Limuru", "Lari"],
  "Turkana": ["Turkana North", "Turkana Central", "Turkana South", "Turkana East", "Turkana West", "Loima"],
  "West Pokot": ["Kapenguria", "Sigor", "Kacheliba", "Pokot South"],
  "Samburu": ["Samburu West", "Samburu East", "Samburu North"],
  "Trans Nzoia": ["Kwanza", "Endebess", "Saboti", "Kiminini", "Cherangany"],
  "Uasin Gishu": ["Soy", "Turbo", "Moiben", "Ainabkoi", "Kapseret", "Kesses"],
  "Elgeyo-Marakwet": ["Marakwet East", "Marakwet West", "Keiyo North", "Keiyo South"],
  "Nandi": ["Tinderet", "Aldai", "Nandi Hills", "Chesumei", "Emgwen", "Mosop"],
  "Baringo": ["Tiaty", "Baringo North", "Baringo Central", "Baringo South", "Mogotio", "Eldama Ravine"],
  "Laikipia": ["Laikipia West", "Laikipia East", "Laikipia North"],
  "Nakuru": ["Molo", "Njoro", "Naivasha", "Gilgil", "Kuresoi North", "Kuresoi South", "Subukia", "Rongai", "Bahati", "Nakuru Town East", "Nakuru Town West"],
  "Narok": ["Kilgoris", "Emurua Dikirr", "Narok North", "Narok South", "Narok East", "Narok West"],
  "Kajiado": ["Kajiado Central", "Kajiado North", "Kajiado South", "Kajiado West", "Kajiado East"],
  "Kericho": ["Kipkelion East", "Kipkelion West", "Ainamoi", "Bureti", "Belgut", "Sigowet-Soin"],
  "Bomet": ["Sotik", "Chepalungu", "Bomet East", "Bomet Central", "Konoin"],
  "Kakamega": ["Lugari", "Likuyani", "Malava", "Lurambi", "Navakholo", "Mumias West", "Mumias East", "Matungu", "Butere", "Khwisero", "Shinyalu", "Ikolomani"],
  "Vihiga": ["Vihiga", "Sabatia", "Hamisi", "Luanda", "Emuhaya"],
  "Bungoma": ["Mt. Elgon", "Sirisia", "Kabuchai", "Bumula", "Kanduyi", "Webuye East", "Webuye West", "Kimilili", "Tongaren"],
  "Busia": ["Teso North", "Teso South", "Nambale", "Matayos", "Butula", "Funyula", "Budalangi"],
  "Siaya": ["Ugenya", "Ugunja", "Alego Usonga", "Gem", "Bondo", "Rarieda"],
  "Kisumu": ["Kisumu East", "Kisumu West", "Kisumu Central", "Seme", "Nyando", "Muhoroni", "Nyakach"],
  "Homa Bay": ["Kasipul", "Kabondo Kasipul", "Karachuonyo", "Rangwe", "Homa Bay Town", "Ndhiwa", "Mbita", "Suba South"],
  "Migori": ["Rongo", "Awendo", "Suna East", "Suna West", "Uriri", "Nyatike", "Kuria West", "Kuria East"],
  "Kisii": ["Bonchari", "South Mugirango", "Bomachoge Borabu", "Bobasi", "Bomachoge Chache", "Nyaribari Masaba", "Nyaribari Chache", "Kitutu Chache North", "Kitutu Chache South"],
  "Nyamira": ["Kitutu Masaba", "West Mugirango", "North Mugirango", "Borabu"],
  "Nairobi": ["Dagoretti North", "Dagoretti South", "Embakasi Central", "Embakasi East", "Embakasi North", "Embakasi South", "Embakasi West", "Kamukunji", "Kasarani", "Kibra", "Lang'ata", "Makadara", "Mathare", "Roysambu", "Ruaraka", "Starehe", "Westlands"],
};

const app = document.querySelector("#app");

function todayISO() {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${today.getFullYear()}-${month}-${day}`;
}

function topbar(active) {
  return `
    <header class="topbar">
      <button class="brand" data-route="salons">GlamNation <span>Beauty &amp; Salon Company</span></button>
      <nav class="topnav">
        <button class="nav-btn ${active === "about" ? "active" : ""}" data-route="about">About</button>
        <button class="nav-btn ${active === "salons" ? "active" : ""}" data-route="salons">Explore</button>
        <button class="nav-btn ${active === "dashboard" ? "active" : ""}" data-route="dashboard">Appointments</button>
        <button class="nav-btn ${active === "seats" ? "active" : ""}" data-route="seats">Seats</button>
        <button class="nav-btn ${active === "products" ? "active" : ""}" data-route="products">Products</button>
        <button class="nav-btn ${active === "other-services" ? "active" : ""}" data-route="other-services">Other services</button>
        <button class="nav-btn ${active === "contact" ? "active" : ""}" data-route="contact">Contact</button>
        <button class="avatar" data-route="dashboard" aria-label="Open owner dashboard">SO</button>
      </nav>
    </header>
  `;
}

function footer() {
  return `
    <footer class="site-footer">
      <div class="footer-bottom">
        <div class="footer-bottom-inner">
          <span>&copy; ${new Date().getFullYear()} ${businessName}. All rights reserved.</span>
        </div>
      </div>
    </footer>
  `;
}

function aboutPage() {
  app.innerHTML = `
    <div class="app-shell">
      ${topbar("about")}
      <main class="page about-page">
        <div class="eyebrow">About ${businessName}</div>
        <h1 class="page-title">A simpler way to feel your best.</h1>
        <p class="page-subtitle">${businessName} makes it easier to discover salon services and plan your next appointment.</p>
        <figure class="about-hero-image">
          <div class="about-image-scene">
            <img class="about-image-photo" src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=1800&q=85" data-fallback-src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1800&q=85" alt="A welcoming, modern beauty salon representing the services available at ${businessName}." />
            <div class="about-image-overlay">
              <span class="about-image-kicker">YOUR BEAUTY, ALL IN ONE PLACE</span>
              <h2>From fresh braids to a little self-care.</h2>
              <p>Explore the salon services that make you feel like you.</p>
              <div class="about-service-tags" aria-label="Service categories">
                <button type="button" data-service-category="Hair Services">Hair</button>
                <button type="button" data-service-category="Braiding Services">Braids</button>
                <button type="button" data-service-category="Nail Services">Nails</button>
                <button type="button" data-service-category="Facial &amp; Skincare">Skin</button>
                <button type="button" data-service-category="Makeup Services">Makeup</button>
                <button type="button" data-service-category="Men's Grooming &amp; Barbering">Barbering</button>
                <button type="button" data-service-category="Massage &amp; Spa Services">Spa</button>
              </div>
            </div>
          </div>
          <figcaption>Discover services, choose a time, and book your visit at ${businessName}.</figcaption>
        </figure>
        <section class="about-details">
          <button class="about-detail-card" type="button" data-route="salons">
            <span class="about-step">01</span>
            <h2>Explore salons and services</h2>
            <p>Browse salon listings by county and sub-county, then explore beauty services across hair, nails, skincare, makeup, barbering, and more.</p>
            <span class="about-card-link">Find a salon <span aria-hidden="true">→</span></span>
          </button>
          <button class="about-detail-card" type="button" data-route="services">
            <span class="about-step">02</span>
            <h2>Browse the service menu</h2>
            <p>See the salon's service categories, explore options, and choose the treatment you want.</p>
            <span class="about-card-link">View services <span aria-hidden="true">→</span></span>
          </button>
          <button class="about-detail-card" type="button" data-route="booking">
            <span class="about-step">03</span>
            <h2>Book a visit</h2>
            <p>Pick an appointment date and time, review your booking, and continue to the deposit step.</p>
            <span class="about-card-link">Start booking <span aria-hidden="true">→</span></span>
          </button>
          <button class="about-detail-card" type="button" data-route="dashboard">
            <span class="about-step">04</span>
            <h2>Manage appointments</h2>
            <p>Salon owners can review the appointment schedule and keep paid bookings in view.</p>
            <span class="about-card-link">Open appointments <span aria-hidden="true">→</span></span>
          </button>
        </section>
        <button class="primary-btn about-explore" data-route="salons">Explore salons</button>
      </main>
      ${footer()}
    </div>
  `;

  const image = app.querySelector(".about-image-photo");
  image.addEventListener("error", () => {
    image.src = image.dataset.fallbackSrc;
  }, { once: true });
}

function contactPage() {
  app.innerHTML = `
    <div class="app-shell">
      ${topbar("contact")}
      <main class="page contact-page">
        <div class="eyebrow">We're here to help</div>
        <h1 class="page-title">Contact us</h1>
        <p class="page-subtitle">Questions about a salon, service, or booking? Choose the best way to reach us.</p>
        <section class="contact-grid" aria-label="Contact options">
          <a class="contact-card" href="https://wa.me/254797753845?text=Hello%2C%20I%20have%20a%20question%20about%20GlamNation%20Beauty%20%26%20Salon%20Company." target="_blank" rel="noopener noreferrer">
            <img class="contact-card-icon whatsapp-icon" src="whatsapp-icon.svg" alt="" />
            <span class="contact-card-label">WhatsApp</span>
            <strong>0797753845</strong>
            <span class="contact-card-note">Message us, or start a voice/video call in WhatsApp.</span>
            <span class="contact-card-action">Open WhatsApp <span aria-hidden="true">→</span></span>
          </a>
          <a class="contact-card" href="tel:+254745900143" aria-label="Call the GlamNation manager at 0745900143">
            <img class="contact-card-icon image-icon" src="phone-icon.svg" alt="" />
            <span class="contact-card-label">Call the manager</span>
            <strong>0745900143</strong>
            <span class="contact-card-action">Call manager now <span aria-hidden="true">→</span></span>
          </a>
          <a class="contact-card" href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=felixodero23%40gmail.com&amp;su=GlamNation%20Booking%20Enquiry&amp;body=Hello%2C%20I%20have%20a%20question%20about%20GlamNation%20Beauty%20%26%20Salon%20Company." target="_blank" rel="noopener noreferrer">
            <img class="contact-card-icon image-icon" src="gmail-icon.svg" alt="" />
            <span class="contact-card-label">Email</span>
            <strong>felixodero23@gmail.com</strong>
            <span class="contact-card-action">Send an email <span aria-hidden="true">→</span></span>
          </a>
        </section>
      </main>
      ${footer()}
    </div>
  `;
}

function productsPage() {
  app.innerHTML = `
    <div class="app-shell">
      ${topbar("products")}
      <main class="page products-page">
        <div class="eyebrow">GlamNation shop</div>
        <h1 class="page-title">Beauty and salon essentials</h1>
        <p class="page-subtitle">Browse a sample range of hair care, skincare, body care, makeup, nail, and salon-use products.</p>
        <p class="product-price-disclaimer">Sample products and estimated prices in KSh only. Confirm product availability and the final price with GlamNation before ordering. Photos are representative stock images.</p>
        <section class="product-grid" aria-label="Sample products">
          ${shopProducts.filter(product => !isGroupedBodyOil(product)).map(productCard).join("")}
          ${bodyLotionsCard()}
        </section>
        ${bodyLotionsDetails()}
        ${productCart()}
      </main>
      ${footer()}
    </div>
  `;

  app.querySelectorAll(".product-image").forEach(image => {
    image.addEventListener("error", () => {
      if (image.src !== image.dataset.fallbackSrc) {
        image.src = image.dataset.fallbackSrc;
      }
    }, { once: true });
  });
}

function oilContainerVisual(product, cartId) {
  const palettes = [
    ["#8e4f38", "#f1c4a8", "#fff6ec"],
    ["#315d50", "#b9d8ca", "#f6fbf8"],
    ["#7a4f87", "#dbc2df", "#fff8ff"],
    ["#2d6680", "#b8dce9", "#f7fcfe"],
    ["#a56a24", "#efd29a", "#fffaf0"],
    ["#9a3d63", "#dfadc1", "#fff7fa"],
  ];
  const hash = [...cartId].reduce((total, character) => ((total * 31) + character.charCodeAt(0)) >>> 0, 7);
  const palette = palettes[hash % palettes.length];
  const shape = ["round", "tall", "pump"][hash % 3];
  const sizeLabel = product.detail.split(" · ")[0];
  const shortName = product.name.replace("Skincare Oil", "").replace("Pure Glycerine", "Glycerine").replace("Wholesale ", "");

  return `
    <div class="oil-container-stage" style="--bottle-color:${palette[0]};--bottle-light:${palette[1]};--bottle-label:${palette[2]}">
      <div class="oil-bottle oil-bottle-${shape}" aria-label="${escapeHtml(product.name)} ${escapeHtml(sizeLabel)} container">
        <span class="oil-bottle-cap"></span>
        <span class="oil-bottle-body">
          <span class="oil-bottle-brand">${escapeHtml(shortName)}</span>
          <span class="oil-bottle-size">${escapeHtml(sizeLabel)}</span>
        </span>
      </div>
    </div>
  `;
}

function isGroupedBodyOil(product) {
  return ["Body oil", "Baby oil", "Glycerine", "Carrier oil"].includes(product.category)
    || (product.category === "Body care" && /oil|lotion|cream/i.test(product.name));
}

function bodyLotionsCard() {
  const products = shopProducts.filter(isGroupedBodyOil);
  const lowestPrice = Math.min(...products.map(product => product.price));

  return `
    <article class="product-card body-lotions-card">
      <div class="body-lotions-cover" aria-hidden="true">
        <span class="body-lotions-bottle bottle-one"></span>
        <span class="body-lotions-bottle bottle-two"></span>
        <span class="body-lotions-bottle bottle-three"></span>
      </div>
      <div class="product-card-copy">
        <span class="product-category">Body care collection</span>
        <span class="product-name">Body Lotions &amp; Oils</span>
        <span class="product-detail">${products.length} body care choices</span>
        <span class="product-price">From KSh ${lowestPrice.toLocaleString("en-KE")}</span>
        <button class="add-to-cart-btn" type="button" data-open-body-lotions aria-expanded="${state.bodyLotionsOpen}">
          ${state.bodyLotionsOpen ? "Hide oils" : "View all oils"}
        </button>
      </div>
    </article>
  `;
}

function bodyLotionsDetails() {
  if (!state.bodyLotionsOpen) return "";

  const products = shopProducts.filter(isGroupedBodyOil);
  return `
    <section class="amenity-details body-lotions-details" id="body-lotions-details">
      <div class="amenity-details-heading">
        <div>
          <div class="eyebrow">Body care collection</div>
          <h2>Body lotions, oils &amp; glycerine</h2>
          <p>Choose a size or formulation, then add it directly to your cart.</p>
        </div>
        <button class="nav-btn" type="button" data-close-body-lotions>Close</button>
      </div>
      <div class="body-lotion-options">
        ${products.map(product => {
          const cartId = `${product.name}|${product.detail}`;
          return `
            <article class="body-lotion-option">
              ${oilContainerVisual(product, cartId)}
              <div class="body-lotion-option-copy">
                <span class="product-category">${product.category}</span>
                <strong>${escapeHtml(product.name)}</strong>
                <small>${escapeHtml(product.detail)}</small>
                <span class="product-price">Estimated KSh ${product.price.toLocaleString("en-KE")}</span>
                <button class="add-to-cart-btn" type="button" data-add-to-cart="${escapeHtml(cartId)}" data-product-name="${escapeHtml(product.name)}" data-product-detail="${escapeHtml(product.detail)}" data-product-price="${product.price}">Add to cart</button>
              </div>
            </article>
          `;
        }).join("")}
      </div>
    </section>
  `;
}

function productCard(product) {
  const image = `https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=800&q=80`;
  const fallbackImage = "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=80";
  const cartId = `${product.name}|${product.detail}`;
  const isOilContainer = /oil|glycerine/i.test(`${product.category} ${product.name}`);
  const containerVisual = isOilContainer ? oilContainerVisual(product, cartId) : "";
  return `
    <article class="product-card">
      ${isOilContainer
        ? containerVisual
        : `<img class="product-image" src="${image}" data-fallback-src="${fallbackImage}" alt="${product.name} representative stock photo" loading="lazy" />`}
      <div class="product-card-copy">
        <span class="product-category">${product.category}</span>
        <span class="product-name">${product.name}</span>
        <span class="product-detail">${product.detail}</span>
        <span class="product-price">Estimated KSh ${product.price.toLocaleString("en-KE")}</span>
        <button class="add-to-cart-btn" type="button" data-add-to-cart="${escapeHtml(cartId)}" data-product-name="${escapeHtml(product.name)}" data-product-detail="${escapeHtml(product.detail)}" data-product-price="${product.price}">Add to cart</button>
      </div>
    </article>
  `;
}

function productCart() {
  const quantity = state.cart.reduce((total, item) => total + item.quantity, 0);
  const total = state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return `
    <section class="panel product-cart" aria-label="Shopping cart">
      <div class="product-cart-heading">
        <h2>Your cart</h2>
        <span>${quantity} ${quantity === 1 ? "item" : "items"}</span>
      </div>
      ${state.cart.length ? `
        <div class="product-cart-items">
          ${state.cart.map(item => `
            <div class="product-cart-item">
              <span><strong>${item.name}</strong><small>${item.detail} · Qty ${item.quantity} · KSh ${(item.price * item.quantity).toLocaleString("en-KE")}</small></span>
              <button class="cart-remove-btn" type="button" data-remove-from-cart="${escapeHtml(item.id)}" aria-label="Remove ${escapeHtml(item.name)} ${escapeHtml(item.detail)} from cart">Remove</button>
            </div>
          `).join("")}
        </div>
      ` : `<p class="product-cart-empty">Your cart is empty. Add products above to build your order.</p>`}
      <div class="product-cart-total"><span>Estimated total</span><strong>KSh ${total.toLocaleString("en-KE")}</strong></div>
    </section>
    <div class="product-order-footer">
      <button class="primary-btn product-place-order" type="button" data-place-order ${quantity ? "" : "disabled"}>Place order</button>
    </div>
  `;
}

function otherServicesPage() {
  const wifiQr = "https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=12&data=WIFI%3AT%3Anopass%3BS%3AGlamNation-Guest-Demo%3B%3B";

  app.innerHTML = `
    <div class="app-shell">
      ${topbar("other-services")}
      <main class="page other-services-page">
        <div class="eyebrow">The little extras</div>
        <h1 class="page-title">Make yourself at home.</h1>
        <p class="page-subtitle">Enjoy complimentary Wi-Fi, something to watch, and refreshments while you’re at the salon.</p>

        <section class="amenity-grid" aria-label="Salon amenities">
          <button class="amenity-card amenity-wifi ${state.selectedAmenity === "wifi" ? "selected" : ""}" type="button" data-amenity="wifi" aria-pressed="${state.selectedAmenity === "wifi"}">
            <img src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=1000&q=80" alt="Welcoming salon reception and guest waiting area." />
            <div class="amenity-copy">
              <span class="amenity-label">COMPLIMENTARY</span>
              <h2>Free guest Wi-Fi</h2>
              <p>Get comfortable, connect your device, and browse while you wait for your appointment.</p>
              <span class="amenity-action">See how to connect <span aria-hidden="true">→</span></span>
            </div>
          </button>
          <button class="amenity-card amenity-tv ${state.selectedAmenity === "tv" ? "selected" : ""}" type="button" data-amenity="tv" aria-pressed="${state.selectedAmenity === "tv"}">
            <img src="https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=1000&q=80" alt="Television ready to provide entertainment in the salon waiting area." />
            <div class="amenity-copy">
              <span class="amenity-label">WHILE YOU WAIT</span>
              <h2>Entertainment on TV</h2>
              <p>Relax with videos, music, and beauty inspiration playing on the salon TV during your visit.</p>
              <span class="amenity-action">See what you can enjoy <span aria-hidden="true">→</span></span>
            </div>
          </button>
          <button class="amenity-card ${state.selectedAmenity === "snacks" ? "selected" : ""}" type="button" data-amenity="snacks" aria-pressed="${state.selectedAmenity === "snacks"}">
            <img src="https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=1000&q=80" alt="A serving of crispy chips available as a salon snack." />
            <div class="amenity-copy">
              <span class="amenity-label">SNACKS FOR SALE</span>
              <h2>Chips and light bites</h2>
              <p>Feeling peckish? Ask the salon team what snacks are available to purchase.</p>
              <span class="amenity-action">Choose a snack <span aria-hidden="true">→</span></span>
            </div>
          </button>
          <button class="amenity-card ${state.selectedAmenity === "drinks" ? "selected" : ""}" type="button" data-amenity="drinks" aria-pressed="${state.selectedAmenity === "drinks"}">
            <img src="https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=1000&q=80" alt="Colorful cold drinks served with ice." />
            <div class="amenity-copy">
              <span class="amenity-label">DRINKS FOR SALE</span>
              <h2>Drinks and refreshments</h2>
              <p>Pick up a refreshing drink from the salon. Ask staff for available options and prices.</p>
              <span class="amenity-action">Choose a drink <span aria-hidden="true">→</span></span>
            </div>
          </button>
        </section>

        ${amenityDetails()}

        <section class="wifi-checkin panel">
          <div class="wifi-checkin-copy">
            <div class="eyebrow">For booked clients</div>
            <h2>Arrived? Scan at reception.</h2>
            <p>After checking in with the salon team, scan the guest Wi-Fi code displayed at reception or in the waiting area to connect your phone.</p>
            <ol class="guest-steps">
              <li><span>1</span> Arrive for your appointment and check in.</li>
              <li><span>2</span> Open your phone camera and scan the Wi-Fi QR code.</li>
              <li><span>3</span> Join the salon’s guest network and enjoy your wait.</li>
            </ol>
            <p class="demo-note">Demo QR preview only. Each salon must configure its own guest Wi-Fi network and QR code for a real connection.</p>
          </div>
          <div class="wifi-qr-card">
            <span class="qr-location">SALON RECEPTION</span>
            <img src="${wifiQr}" alt="Demo QR code preview for salon guest Wi-Fi." />
            <strong>Scan to join guest Wi-Fi</strong>
            <span class="qr-network-name">GlamNation-Guest-Demo · sample network</span>
          </div>
        </section>

        <section class="waiting-seat-section panel">
          <div class="eyebrow">When you arrive</div>
          <h2>Choose a waiting-area seat</h2>
          <p>Check in with salon staff, then choose a place to sit while you wait for any service.</p>
          ${state.arrived ? `
             <p class="seat-selection-note">${state.waitingSeat ? `You selected ${state.waitingSeat}.` : "You're checked in. Choose your waiting seat on the Seats page."}</p>
             <button class="outline-btn" type="button" data-route="seats">Choose waiting seat</button>
          ` : `
            <button class="primary-btn" type="button" data-check-in>I've arrived - check in</button>
             <p class="seat-selection-note">Tell salon staff your appointment details before choosing a seat.</p>
          `}
        </section>

        <section class="customer-journey">
          <h2>Enjoy your visit, from check-in to your new look.</h2>
          <p>Check in, connect to Wi-Fi, catch a video, and ask the team for a snack or drink while your salon service is underway.</p>
          <button class="primary-btn" data-route="salons">Explore salons</button>
        </section>
      </main>
      ${footer()}
    </div>
  `;
}

function amenityDetails() {
  if (!state.selectedAmenity) {
    return "";
  }

  const products = amenityProducts[state.selectedAmenity];
  if (products) {
    const title = state.selectedAmenity === "snacks" ? "Choose a snack" : "Choose a drink";
    return `
      <section class="amenity-details" id="amenity-details">
        <div class="amenity-details-heading">
          <div>
            <div class="eyebrow">Available at the salon</div>
            <h2>${title}</h2>
            <p>Sample prices shown. Select an item to continue to payment.</p>
          </div>
          <button class="nav-btn" type="button" data-close-amenity>Close</button>
        </div>
        <div class="amenity-product-grid">
          ${products.map(product => `
            <button class="amenity-product" type="button" data-extra-item="${product.name}" data-extra-price="${product.price}">
              <img src="https://images.unsplash.com/${product.image}?auto=format&fit=crop&w=600&q=75" alt="${product.name}" />
              <span class="amenity-product-name">${product.name}</span>
              <span class="amenity-product-price">Select · KSh ${product.price}</span>
            </button>
          `).join("")}
        </div>
      </section>
    `;
  }

  const freeAmenity = state.selectedAmenity === "wifi"
    ? {
      title: "Connect to the guest Wi-Fi",
      description: "After checking in, scan the QR code at reception or in the waiting area. Wi-Fi is complimentary for salon clients.",
      details: ["Check in with the salon team", "Open your phone camera", "Scan the reception QR code"],
    }
    : {
      title: "Relax with salon TV",
      description: "Take a seat in the waiting area and enjoy videos, music, and beauty inspiration on the salon TV. This amenity is complimentary.",
      details: ["Beauty tips and inspiration", "Music and entertainment", "Enjoy while you wait for your appointment"],
    };

  return `
    <section class="amenity-details free-amenity-details" id="amenity-details">
      <div class="amenity-details-heading">
        <div>
          <div class="eyebrow">Complimentary amenity</div>
          <h2>${freeAmenity.title}</h2>
          <p>${freeAmenity.description}</p>
        </div>
        <button class="nav-btn" type="button" data-close-amenity>Close</button>
      </div>
      <ul>${freeAmenity.details.map(detail => `<li>${detail}</li>`).join("")}</ul>
      ${state.selectedAmenity === "wifi" ? `<button class="outline-btn" type="button" data-scroll-qr>See reception QR instructions</button>` : ""}
    </section>
  `;
}

function salons() {
  const selectedPlace = state.town ? `${state.town}, ${state.county}` : state.county;
  const countyIndex = Math.max(0, counties.indexOf(state.county));
  const countyHash = Array.from(state.county).reduce(
    (hash, character) => (hash * 31 + character.charCodeAt(0)) >>> 0,
    0,
  );
  const countyHue = Math.round((countyHash * 137.508) % 360);
  const cardLayout = ["airy", "editorial", "cozy"][countyIndex % 3];
  const imageHeight = 165 + ((countyIndex * 11) % 72);
  const cardRadius = 10 + ((countyIndex * 7) % 18);
  const imageSets = [];
  for (let first = 0; first < salonImagePool.length - 2; first++) {
    for (let second = first + 1; second < salonImagePool.length - 1; second++) {
      for (let third = second + 1; third < salonImagePool.length; third++) {
        imageSets.push([salonImagePool[first], salonImagePool[second], salonImagePool[third]]);
      }
    }
  }
  const countyImages = imageSets[countyIndex] || imageSets[0];
  const townOffset = Math.max(0, (subCountiesByCounty[state.county] || []).indexOf(state.town));
  const featuredSalons = [
    { name: businessName, rating: "4.9" },
    { name: "Crown & Co.", rating: "4.8" },
    { name: "Luxe Studio", rating: "4.7" },
  ].map((salon, index) => ({
    ...salon,
    image: `https://images.unsplash.com/${countyImages[(index + townOffset) % countyImages.length]}?auto=format&fit=crop&w=900&q=80`,
  }));

  app.innerHTML = `
    <div class="app-shell">
      ${topbar("salons")}
      <main class="page">
        <div class="eyebrow">Find your look</div>
        <h1 class="page-title">Beautiful hair starts here.</h1>
        <p class="page-subtitle">Discover trusted salons and book your next appointment.</p>
        <div class="hero-search">
          <label class="search-box">
            <span aria-hidden="true">⌕</span>
            <input type="search" placeholder="Search salon or service" />
          </label>
          <label class="search-box">
            <select id="county-select" aria-label="County">
              ${counties.map(county => `<option${county === state.county ? " selected" : ""}>${county}</option>`).join("")}
            </select>
          </label>
          <label class="search-box">
            <select id="town-select" aria-label="Sub-county or town">
              <option value="">Select a sub-county or town</option>
              ${(subCountiesByCounty[state.county] || []).map(town => `<option${town === state.town ? " selected" : ""}>${town}</option>`).join("")}
            </select>
          </label>
        </div>
        <div class="results-heading">
          <div>
            <h2>Salons in ${selectedPlace}</h2>
            <p>Sample salon listings for your selected place.</p>
          </div>
        </div>
        <section class="salon-grid" data-layout="${cardLayout}" style="--county-hue:${countyHue};--place-image-height:${imageHeight}px;--place-card-radius:${cardRadius}px">
          ${featuredSalons.map(salon => salonCard(salon.name, selectedPlace, salon.rating, salon.image)).join("")}
        </section>
      </main>
      ${footer()}
    </div>
  `;
}

function salonCard(name, location, rating, image) {
  return `
    <article class="salon-card">
      <div class="salon-image" style="background-image:url('${image}')"></div>
      <div class="salon-card-body">
        <h3>${name} <span class="rating">★ ${rating}</span></h3>
        <div class="salon-meta">${location}</div>
        <button class="primary-btn" data-route="services" data-salon="${name}">View services</button>
      </div>
    </article>
  `;
}

function servicesPage() {
  app.innerHTML = `
    <div class="app-shell">
      ${topbar("salons")}
      <main class="page">
        <button class="nav-btn" data-route="salons">← Back to salons</button>
        <div class="eyebrow" style="margin-top:18px">Salon menu</div>
        <h1 class="page-title">${state.salon}</h1>
        <p class="page-subtitle">Browse services and select one to continue booking.</p>
        <p class="sample-price-note">Sample prices shown; confirm final rates with the salon.</p>
        <section class="service-catalog">
          ${serviceCategories.map((category, categoryIndex) => `
            <article class="service-category-card" data-category-index="${categoryIndex}">
              <h2>${category.name}</h2>
              <div class="category-service-grid">
                ${category.services.map((service, serviceIndex) => serviceMediaCard(service, categoryIndex, serviceIndex)).join("")}
              </div>
            </article>
          `).join("")}
        </section>
      </main>
      ${footer()}
    </div>
  `;

  app.querySelectorAll(".service-media-image").forEach(image => {
    image.addEventListener("error", () => {
      image.src = image.dataset.fallbackSrc;
    }, { once: true });
  });
}

function seatSelectionPage() {
  app.innerHTML = `
    <div class="app-shell">
      ${topbar("seats")}
      <main class="page seat-selection-page">
        <button class="nav-btn" data-route="booking">← Back to booking</button>
        <div class="eyebrow" style="margin-top:18px">Booking step</div>
        <h1 class="page-title">Choose your salon chair</h1>
        <p class="page-subtitle">Choose where you would like to receive your service at ${state.salon}.</p>
        <section class="panel seat-status-key" aria-label="Seat status key">
          <h2>Seat key</h2>
          <div class="seat-status-legend">
            <span class="seat-status-item"><span class="seat-status-swatch booked" aria-hidden="true"></span>Already booked</span>
            <span class="seat-status-item"><span class="seat-status-swatch available" aria-hidden="true"></span>Available</span>
            <span class="seat-status-item"><span class="seat-status-swatch selected" aria-hidden="true"></span>Selected, not booked</span>
          </div>
        </section>
        <section class="panel seat-selection-panel">
          <h2>Styling chairs</h2>
          <p>Choose a chair for your appointment. Red seats are sample booked seats; confirm availability with the salon.</p>
          <div class="seat-map styling-seat-map" aria-label="Sample salon styling chairs">
            ${["Chair 1", "Chair 2", "Chair 3", "Chair 4"].map(seat => seatCard(seat, "styling")).join("")}
          </div>
          <p class="seat-selection-note">${state.stylingSeat && bookedSeats.styling.has(state.stylingSeat) ? `${state.stylingSeat} is booked for your confirmed appointment.` : state.stylingSeat ? `${state.stylingSeat} selected. Selection does not reserve the seat; the salon will confirm it.` : "Your chair choice will appear in the booking summary. Selection does not reserve the seat."}</p>
        </section>
        <section class="panel waiting-seat-section">
          <h2>Waiting-area seat</h2>
          <p>After you arrive, check in with salon staff, then choose a place to sit while you wait.</p>
          ${state.arrived ? `
            <div class="seat-map" aria-label="Sample waiting-area seating">
              ${["Waiting 1", "Waiting 2", "Waiting 3", "Waiting 4", "Waiting 5", "Waiting 6"].map(seat => seatCard(seat, "waiting")).join("")}
            </div>
            <p class="seat-selection-note">${state.waitingSeat ? `You selected ${state.waitingSeat}. Selection does not reserve the seat; confirm it with salon staff.` : "Sample seats only; confirm availability with salon staff."}</p>
          ` : `
            <button class="primary-btn" type="button" data-check-in>I've arrived - check in</button>
            <p class="seat-selection-note">Check in with salon staff before selecting a waiting seat.</p>
          `}
        </section>
        <p class="seat-page-help">These sample seats do not show live availability. Salon staff will confirm your choices.</p>
      </main>
      ${footer()}
    </div>
  `;
}

function seatCard(seat, type) {
  const selectedSeat = type === "styling" ? state.stylingSeat : state.waitingSeat;
  const isBooked = bookedSeats[type].has(seat);
  const isSelected = !isBooked && selectedSeat === seat;
  const status = isBooked ? "booked" : isSelected ? "selected" : "available";
  const statusLabel = isBooked ? "Already booked" : isSelected ? "Selected · not booked" : "Available";

  return `
    <button class="seat-option ${status}" type="button" data-${type}-seat="${seat}" aria-pressed="${isSelected}" ${isBooked ? "disabled" : ""}>
      <svg class="seat-icon" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
        <path class="seat-back" d="M16 5h16a4 4 0 0 1 4 4v13H12V9a4 4 0 0 1 4-4Z" />
        <path class="seat-arm" d="M8 21h4v8H8zM36 21h4v8h-4z" />
        <path class="seat-cushion" d="M10 23h28v8H10z" />
        <path class="seat-stem" d="M21 31h6v7h-6z" />
        <path class="seat-base" d="M14 42h20" />
      </svg>
      <span>${seat}</span>
      <small>${statusLabel}</small>
    </button>
  `;
}

function serviceMediaCard(service, categoryIndex, serviceIndex) {
  const imageIndex = (categoryIndex * 3 + serviceIndex) % salonImagePool.length;
  const fallbackImage = `https://images.unsplash.com/${salonImagePool[(imageIndex + 1) % salonImagePool.length]}?auto=format&fit=crop&w=600&q=75`;
  const image = `https://images.unsplash.com/${salonImagePool[imageIndex]}?auto=format&fit=crop&w=600&q=75`;

  return `
    <article class="service-media-card">
      <img class="service-media-image" src="${image}" data-fallback-src="${fallbackImage}" alt="${service.name} example" loading="lazy" />
      <div class="service-media-body">
        <h3>${service.name}</h3>
        <p>From KSh ${service.price}</p>
        <div class="service-media-actions">
          <a class="outline-btn" href="${service.tutorialUrl}" target="_blank" rel="noopener noreferrer">Watch tutorial</a>
          <button class="primary-btn" type="button" data-service="${service.name}" data-price="${service.price}">Book</button>
        </div>
      </div>
    </article>
  `;
}

function booking() {
  const today = todayISO();
  app.innerHTML = `
    <div class="app-shell">
      ${topbar("salons")}
      <main class="page">
        <button class="nav-btn" data-route="services">← Back to services</button>
        <h1 class="page-title" style="margin-top:14px">${state.salon}</h1>
        <p class="page-subtitle">Choose a date and available time for your service.</p>
        <div class="booking-layout" style="margin-top:28px">
          <div>
            <section class="panel">
              <h2>1. Your service</h2>
              <div class="selected-service">
                <div>
                  <strong>${state.service}</strong>
                  <span>Sample price · KSh ${state.price}</span>
                </div>
                <button class="nav-btn" data-route="services">Change</button>
              </div>
            </section>
            <section class="panel customer-details-panel" style="margin-top:16px">
              <h2>Your details</h2>
              <label for="booking-customer-name">Customer name</label>
              <input class="customer-field" id="booking-customer-name" type="text" autocomplete="name" value="${escapeHtml(state.customerName)}" data-booking-customer="customerName" required />
              <label for="booking-customer-phone">Customer phone</label>
              <input class="customer-field" id="booking-customer-phone" type="tel" autocomplete="tel" value="${escapeHtml(state.customerPhone)}" data-booking-customer="customerPhone" required />
              <label for="style-preferences">Hair/style preferences</label>
              <textarea class="customer-textarea" id="style-preferences" data-booking-customer="stylePreferences" rows="3">${escapeHtml(state.stylePreferences)}</textarea>
              <label for="special-instructions">Special instructions</label>
              <textarea class="customer-textarea" id="special-instructions" data-booking-customer="specialInstructions" rows="3">${escapeHtml(state.specialInstructions)}</textarea>
            </section>
            <section class="panel seat-selection-panel" style="margin-top:16px">
              <h2>2. Salon chair</h2>
              <p>${state.stylingSeat ? `${state.stylingSeat} selected.` : "Choose the chair where you would like to receive your service."}</p>
              <button class="outline-btn" type="button" data-route="seats">${state.stylingSeat ? "Change chair" : "Choose a chair"}</button>
              <p class="seat-selection-note">Sample seat layout; the salon will confirm chair availability.</p>
            </section>
            <section class="panel" style="margin-top:16px">
              <h2>3. Choose a date</h2>
              <label class="date-picker">
                <span aria-hidden="true">▦</span>
                <input id="appointment-date" type="date" min="${today}" value="${state.date}" aria-label="Appointment date" />
              </label>
              <h2 class="time-heading">4. Pick a time</h2>
              <div class="time-grid">
                ${["9:00 AM", "10:30 AM", "12:00 PM", "2:00 PM", "4:00 PM", "5:30 PM"].map(time => `
                  <button class="time-option ${state.time === time ? "selected" : ""}" data-time="${time}">${time}</button>
                `).join("")}
              </div>
            </section>
          </div>
          ${summaryPanel()}
        </div>
      </main>
      ${footer()}
    </div>
  `;

  document.querySelector("#appointment-date").addEventListener("change", event => {
    if (event.target.value) {
      state.date = event.target.value;
      booking();
    }
  });

  app.querySelectorAll("[data-booking-customer]").forEach(field => {
    field.addEventListener("input", event => {
      state[field.dataset.bookingCustomer] = event.target.value;
      const customerReady = state.customerName.trim() && state.customerPhone.trim();
      const canContinue = Boolean(state.stylingSeat && customerReady);
      app.querySelector(".summary-panel [data-route='payment']").disabled = !canContinue;
      const requirementNote = app.querySelector(".booking-requirement-note");
      if (requirementNote) {
        requirementNote.hidden = canContinue;
      }
    });
  });
}

function formattedDate(date) {
  return new Date(`${date}T12:00:00`).toLocaleDateString("en-KE", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function summaryPanel() {
  const deposit = Math.round(state.price * 0.25);
  const canContinue = Boolean(state.stylingSeat && state.customerName.trim() && state.customerPhone.trim());
  return `
    <aside class="panel summary-panel">
      <h2>Booking summary</h2>
      <div class="summary-row"><span>Salon</span><strong>${state.salon}</strong></div>
      <div class="summary-row"><span>Service</span><strong>${state.service}</strong></div>
      <div class="summary-row"><span>Salon chair</span><strong>${state.stylingSeat || "Select a chair"}</strong></div>
      <div class="summary-row"><span>Date</span><strong>${formattedDate(state.date)}</strong></div>
      <div class="summary-row"><span>Time</span><strong>${state.time}</strong></div>
      <div class="summary-row"><span>Service total</span><strong>KSh ${state.price}</strong></div>
      <div class="summary-total"><span>Deposit</span><strong>KSh ${deposit}</strong></div>
      <button class="primary-btn" data-route="payment" ${canContinue ? "" : "disabled"}>Pay deposit</button>
      ${canContinue ? "" : `<p class="seat-selection-note booking-requirement-note">Enter your name and phone number and select a salon chair to continue.</p>`}
    </aside>
  `;
}

function payment() {
  const deposit = Math.round(state.price * 0.25);
  const isExtraOrder = Boolean(state.extraOrder);
  const isProductOrder = Boolean(state.productOrder);
  const isOrder = isExtraOrder || isProductOrder;
  const amount = isProductOrder ? state.productPrice : isExtraOrder ? state.extraPrice : deposit;
  app.innerHTML = `
    <div class="app-shell">
      ${topbar(isProductOrder ? "products" : isExtraOrder ? "other-services" : "salons")}
      <main class="page">
        <button class="nav-btn" data-route="${isProductOrder ? "products" : isExtraOrder ? "other-services" : "booking"}">← Back to ${isProductOrder ? "products" : isExtraOrder ? "other services" : "booking"}</button>
        <h1 class="page-title" style="margin-top:14px">${isProductOrder ? "Review your order" : isExtraOrder ? "Pay for your order" : "Pay your deposit"}</h1>
        <p class="page-subtitle">${isProductOrder ? "Review your selected products and choose a payment method." : isExtraOrder ? "Review your selected refreshments and choose how to pay." : "Review the deposit amount. This demo does not process payments or confirm appointments."}</p>
        <div class="payment-layout" style="margin-top:28px">
          <section class="panel">
            <h2>Payment method</h2>
            ${isOrder ? `
              <div class="order-customer-fields">
                <h3>Customer details</h3>
                <label for="order-customer-name">Customer name</label>
                <input class="customer-field" id="order-customer-name" type="text" autocomplete="name" value="${escapeHtml(state.customerName)}" data-order-customer="customerName" required />
                <label for="order-customer-phone">Customer phone</label>
                <input class="customer-field" id="order-customer-phone" type="tel" autocomplete="tel" value="${escapeHtml(state.customerPhone)}" data-order-customer="customerPhone" required />
              </div>
            ` : ""}
            <div class="payment-method-options" role="group" aria-label="Choose payment method">
              <button class="payment-method ${state.paymentMethod === "mpesa" ? "selected" : ""}" type="button" data-payment-method="mpesa" aria-pressed="${state.paymentMethod === "mpesa"}">
                <span class="mpesa-mark">M</span><span>M-Pesa</span>
              </button>
              <button class="payment-method ${state.paymentMethod === "visa" ? "selected" : ""}" type="button" data-payment-method="visa" aria-pressed="${state.paymentMethod === "visa"}">
                <span class="visa-mark">VISA</span><span>Visa card</span>
              </button>
            </div>
            <div class="payment-fields" ${state.paymentMethod === "mpesa" ? "" : "hidden"}>
              <label for="phone">M-Pesa phone number</label>
              <input class="phone-field" id="phone" type="tel" value="0712 345 678" inputmode="tel" autocomplete="tel" required />
            </div>
            <div class="payment-fields" ${state.paymentMethod === "visa" ? "" : "hidden"}>
              <label for="cardholder">Name on card</label>
              <input class="card-field" id="cardholder" type="text" autocomplete="cc-name" placeholder="Cardholder name" required />
              <label for="card-number">Card number</label>
              <input class="card-field" id="card-number" type="text" inputmode="numeric" autocomplete="cc-number" placeholder="1234 5678 9012 3456" pattern="[0-9 ]{13,23}" required />
              <div class="card-details-row">
                <div>
                  <label for="card-expiry">Expiry date</label>
                  <input class="card-field" id="card-expiry" type="text" inputmode="numeric" autocomplete="cc-exp" placeholder="MM/YY" pattern="(0[1-9]|1[0-2])\/[0-9]{2}" required />
                </div>
                <div>
                  <label for="card-cvv">Security code</label>
                  <input class="card-field" id="card-cvv" type="password" inputmode="numeric" autocomplete="cc-csc" placeholder="CVV" pattern="[0-9]{3,4}" required />
                </div>
              </div>
            </div>
            <button class="primary-btn" id="pay-now" style="width:100%">Pay KSh ${amount}</button>
            <p class="demo-note">${isOrder ? "Demo checkout only. No real payment is processed." : "Demo checkout only. No deposit is collected; your appointment request remains pending."}</p>
          </section>
          <aside class="panel">
            ${isProductOrder ? `
              <h2>Product order</h2>
              ${state.cart.map(item => `
                <div class="summary-row"><span>${item.name} × ${item.quantity}</span><strong>KSh ${(item.price * item.quantity).toLocaleString("en-KE")}</strong></div>
              `).join("")}
              <div class="summary-row"><span>Salon</span><strong>${state.salon}</strong></div>
              <div class="summary-total"><span>Estimated total</span><strong>KSh ${amount}</strong></div>
              <p class="demo-note">Estimated sample prices. Confirm availability and the final total before ordering.</p>
            ` : isExtraOrder ? `
              <h2>Your order</h2>
              <div class="summary-row"><span>Item</span><strong>${state.extraOrder}</strong></div>
              <div class="summary-row"><span>Salon</span><strong>${state.salon}</strong></div>
              <div class="summary-total"><span>Sample total</span><strong>KSh ${amount}</strong></div>
              <p class="demo-note">Sample price only. Confirm availability and final price with salon staff.</p>
            ` : `
              <h2>Appointment</h2>
              <div class="summary-row"><span>Service</span><strong>${state.service}</strong></div>
              <div class="summary-row"><span>Salon chair</span><strong>${state.stylingSeat || "Not selected"}</strong></div>
              <div class="summary-row"><span>Date</span><strong>${formattedDate(state.date)}</strong></div>
              <div class="summary-row"><span>Time</span><strong>${state.time}</strong></div>
              <div class="summary-row"><span>Deposit</span><strong>KSh ${deposit}</strong></div>
              <div class="summary-total"><span>Total</span><strong>KSh ${state.price}</strong></div>
            `}
          </aside>
        </div>
      </main>
      ${footer()}
    </div>
  `;

  app.querySelectorAll("[data-order-customer]").forEach(field => {
    field.addEventListener("input", event => {
      state[field.dataset.orderCustomer] = event.target.value;
    });
  });

  document.querySelector("#pay-now").addEventListener("click", () => {
    const selectedFields = app.querySelector(".payment-fields:not([hidden])");
    const orderFields = Array.from(app.querySelectorAll(".order-customer-fields input"));
    const paymentInputs = Array.from(selectedFields.querySelectorAll("input"));
    const invalidField = [...orderFields, ...paymentInputs].find(input => !input.reportValidity());
    if (invalidField) {
      return;
    }
    if (!isOrder && state.stylingSeat) {
      bookedSeats.styling.add(state.stylingSeat);
    }
    const items = isProductOrder
      ? state.cart.map(item => ({ ...item }))
      : isExtraOrder
        ? [{ name: state.extraOrder, price: state.extraPrice, quantity: 1 }]
        : [];
    const reference = `GN-${Date.now().toString(36).toUpperCase()}`;
    const selectedCategory = serviceCategories.find(category =>
      category.services.some(service => service.name === state.service),
    );
    state.confirmation = {
      type: isProductOrder ? "product-order" : isExtraOrder ? "refreshment-order" : "booking",
      reference,
      issuedAt: new Date(),
      salon: state.salon,
      branchLocation: state.town ? `${state.town}, ${state.county}` : state.county,
      customerName: state.customerName.trim(),
      customerPhone: state.customerPhone.trim(),
      servedBy: "To be recorded by staff",
      paymentMethod: state.paymentMethod,
      amount,
      items,
      service: state.service,
      serviceCategory: selectedCategory ? selectedCategory.name : "Beauty service",
      servicePrice: state.price,
      stylePreferences: state.stylePreferences.trim(),
      specialInstructions: state.specialInstructions.trim(),
      estimatedDuration: "To be confirmed by salon",
      deposit: isOrder ? 0 : deposit,
      appointmentDate: state.date,
      appointmentTime: state.time,
      stylingSeat: state.stylingSeat,
      discount: 0,
      amountPaid: 0,
      transactionReference: "Not generated (demo)",
      paymentStatus: "Unpaid (demo only)",
    };
    state.productOrder = "";
    state.productPrice = 0;
    state.cart = [];
    state.extraOrder = "";
    state.extraPrice = 0;
    state.selectedAmenity = "";
    confirmationPage();
  });
}

function confirmationPage() {
  const confirmation = state.confirmation;
  if (!confirmation) {
    salons();
    return;
  }

  const isBooking = confirmation.type === "booking";
  const isProductOrder = confirmation.type === "product-order";
  const activePage = isBooking ? "dashboard" : isProductOrder ? "products" : "other-services";
  const returnRoute = isBooking ? "salons" : isProductOrder ? "products" : "other-services";
  const returnLabel = isBooking ? "Book another appointment" : "Continue shopping";
  const issuedAt = confirmation.issuedAt.toLocaleString("en-KE", {
    dateStyle: "medium",
    timeStyle: "short",
  });
  const money = value => `KSh ${Number(value || 0).toLocaleString("en-KE")}`;
  const providedOrRecorded = value => value ? escapeHtml(value) : "Not provided";
  const branchLocation = confirmation.branchLocation || "To be confirmed";
  const itemSubtotal = (confirmation.items || []).reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  app.innerHTML = `
    <div class="app-shell">
      ${topbar(activePage)}
      <main class="page confirmation-page">
        <div class="eyebrow">${isBooking ? "Appointment request created" : "Order recorded (demo)"}</div>
        <h1 class="page-title">${isBooking ? "Your appointment ticket" : "Your order receipt"}</h1>
        <p class="page-subtitle">${isBooking ? "Keep this ticket and contact the salon to confirm your appointment." : "Keep this receipt for your order. No payment was processed."}</p>
        <section class="confirmation-sheet">
          <header class="confirmation-header">
            <div class="confirmation-brand">
              <img class="confirmation-logo" src="glamnation-logo.svg" alt="GlamNation monogram" />
              <div>
                <div class="confirmation-business">${businessName}</div>
                <h2>${isBooking ? "Appointment ticket" : "Sales receipt"}</h2>
              </div>
            </div>
            <span class="confirmation-status">DEMO · ${isBooking ? "PENDING" : "UNPAID"}</span>
          </header>
          <section class="confirmation-contact">
            <div><strong>Branch:</strong> ${escapeHtml(confirmation.salon)} · ${escapeHtml(branchLocation)}</div>
            <div><strong>Contact:</strong> <a href="tel:0745900143">0745 900 143</a> · <a href="mailto:felixodero23@gmail.com">felixodero23@gmail.com</a></div>
          </section>
          <section class="confirmation-block">
            <h3>${isBooking ? "Ticket details" : "Receipt details"}</h3>
            <div class="confirmation-grid">
              <div><span>${isBooking ? "Ticket / appointment number" : "Receipt number"}</span><strong>${escapeHtml(confirmation.reference)}</strong></div>
              <div><span>Created</span><strong>${escapeHtml(issuedAt)}</strong></div>
              <div><span>Customer</span><strong>${providedOrRecorded(confirmation.customerName)}</strong></div>
              <div><span>Customer phone</span><strong>${providedOrRecorded(confirmation.customerPhone)}</strong></div>
              <div><span>${isBooking ? "Branch" : "Served by"}</span><strong>${isBooking ? `${escapeHtml(confirmation.salon)} · ${escapeHtml(branchLocation)}` : escapeHtml(confirmation.servedBy || "To be recorded by staff")}</strong></div>
              ${!isBooking ? `<div><span>Payment method selected</span><strong>${confirmation.paymentMethod === "visa" ? "Visa" : "M-Pesa"}</strong></div>` : ""}
            </div>
          </section>
          ${isBooking ? `
            <section class="confirmation-block">
              <h3>Service ticket</h3>
              <div class="confirmation-grid">
                <div><span>Service category</span><strong>${escapeHtml(confirmation.serviceCategory || "Beauty service")}</strong></div>
                <div><span>Service description</span><strong>${escapeHtml(confirmation.service)}</strong></div>
                <div><span>Assigned employee</span><strong>To be assigned by the salon</strong></div>
                <div><span>Service status</span><strong>Pending — demo request; confirm with salon</strong></div>
                <div><span>Scheduled date</span><strong>${escapeHtml(formattedDate(confirmation.appointmentDate))}</strong></div>
                <div><span>Start time</span><strong>${escapeHtml(confirmation.appointmentTime)}</strong></div>
                <div><span>Completion time</span><strong>To be recorded by staff</strong></div>
                <div><span>Estimated duration</span><strong>${escapeHtml(confirmation.estimatedDuration || "To be confirmed by salon")}</strong></div>
                <div><span>Salon chair</span><strong>${escapeHtml(confirmation.stylingSeat || "To be confirmed")}</strong></div>
                <div><span>Service price</span><strong>${money(confirmation.servicePrice)}</strong></div>
                <div><span>Products used</span><strong>To be recorded during service</strong></div>
                <div><span>Deposit requested</span><strong>${money(confirmation.deposit)} — not collected in demo</strong></div>
                <div class="confirmation-wide"><span>Hair/style preferences</span><strong>${providedOrRecorded(confirmation.stylePreferences)}</strong></div>
                <div class="confirmation-wide"><span>Special instructions</span><strong>${providedOrRecorded(confirmation.specialInstructions)}</strong></div>
              </div>
              <div class="confirmation-signature">
                <div><span>Customer confirmation / signature</span><i></i></div>
                <div><span>Staff signature</span><i></i></div>
              </div>
            </section>
          ` : `
            <section class="confirmation-block">
              <h3>Items</h3>
              <div class="receipt-items">
                <div class="receipt-item receipt-item-heading"><span>Item</span><span>Qty</span><span>Unit price</span><span>Total</span></div>
                ${(confirmation.items || []).map(item => `
                  <div class="receipt-item">
                    <span>${escapeHtml(item.name)}</span>
                    <span>${Number(item.quantity)}</span>
                    <span>${money(item.price)}</span>
                    <strong>${money(item.price * item.quantity)}</strong>
                  </div>
                `).join("")}
              </div>
              <div class="receipt-totals">
                <div><span>Subtotal</span><strong>${money(itemSubtotal)}</strong></div>
                <div><span>Discount</span><strong>${money(confirmation.discount)}</strong></div>
                <div><span>Tax / VAT</span><strong>Not calculated in this demo</strong></div>
                <div><span>Grand total</span><strong>${money(confirmation.amount)}</strong></div>
                <div><span>Amount paid</span><strong>${money(confirmation.amountPaid)} — no payment processed</strong></div>
                <div><span>Balance</span><strong>${money(confirmation.amount)}</strong></div>
                <div><span>Transaction reference</span><strong>${escapeHtml(confirmation.transactionReference || "Not generated")}</strong></div>
                <div><span>Payment status</span><strong>${escapeHtml(confirmation.paymentStatus || "Unpaid (demo only)")}</strong></div>
              </div>
            </section>
          `}
          <section class="confirmation-block confirmation-footer">
            ${isBooking
              ? `<p>Customer approval: Please review the service details and confirm any changes with salon staff.</p>`
              : `<p>Thank you for choosing ${businessName}.</p><p>Return policy: Please contact the salon to confirm return eligibility; no return policy is configured in this demo.</p>`}
          </section>
          <div class="confirmation-reference">
            <span>Document created</span>
            <strong>${escapeHtml(issuedAt)}</strong>
          </div>
          <p class="confirmation-note">${isBooking ? "Demo ticket only: this is a pending request, not a confirmed appointment. No deposit was collected." : "Demo receipt only: no real payment was processed. Confirm product availability and final prices with the salon."}</p>
        </section>
        <div class="confirmation-actions">
          <button class="primary-btn" type="button" data-print-confirmation>Print ${isBooking ? "ticket" : "receipt"}</button>
          <button class="outline-btn" type="button" data-route="${returnRoute}">${returnLabel}</button>
        </div>
      </main>
      ${footer()}
    </div>
  `;
}

function dashboard() {
  state.screen = "dashboard";
  const monthLabel = state.dashboardMonth.toLocaleDateString("en-KE", {
    month: "long",
    year: "numeric",
  });
  app.innerHTML = `
    <div class="app-shell">
      ${topbar("dashboard")}
      <main class="page dashboard-page">
        <div class="dashboard-header">
          <h1 class="page-title" style="font-family:'DM Sans',sans-serif;font-size:28px">Today</h1>
          <div class="date-nav">
            <button type="button" data-month-change="-1" aria-label="Previous month">‹</button>
            <span class="month-label">${monthLabel}</span>
            <button type="button" data-month-change="1" aria-label="Next month">›</button>
          </div>
        </div>
        <section class="booking-list">
          ${dashboardCard("9:00", "Haircut", "Brian", "KSh 100")}
          ${dashboardCard("10:00", "Braiding", "Jane", "KSh 300")}
          ${dashboardCard("2:00", "Manicure", "Faith", "KSh 200")}
          ${dashboardCard("4:00", "Wash and blow-dry", "Mercy", "KSh 100")}
        </section>
        <button class="outline-btn dashboard-add" id="walk-in">Add walk-in booking</button>
      </main>
      ${footer()}
    </div>
  `;

  document.querySelector("#walk-in").addEventListener("click", () => {
    showToast("Walk-in booking form opened.");
  });
}

function dashboardCard(time, service, client, deposit) {
  return `
    <button class="booking-card" type="button" data-open-service="${service}">
      <div>
        <h3>${time} · ${service}</h3>
        <p>${client} · ${deposit} paid</p>
      </div>
    </button>
  `;
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

app.addEventListener("click", event => {
  const printConfirmation = event.target.closest("[data-print-confirmation]");
  if (printConfirmation) {
    window.print();
    return;
  }

  const openBodyLotions = event.target.closest("[data-open-body-lotions]");
  if (openBodyLotions) {
    state.bodyLotionsOpen = !state.bodyLotionsOpen;
    productsPage();
    if (state.bodyLotionsOpen) {
      app.querySelector("#body-lotions-details")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    return;
  }

  const closeBodyLotions = event.target.closest("[data-close-body-lotions]");
  if (closeBodyLotions) {
    state.bodyLotionsOpen = false;
    productsPage();
    app.querySelector(".body-lotions-card")?.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  const amenityCard = event.target.closest("[data-amenity]");
  if (amenityCard) {
    state.selectedAmenity = amenityCard.dataset.amenity;
    otherServicesPage();
    const details = app.querySelector("#amenity-details");
    if (details) {
      details.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    return;
  }

  const closeAmenity = event.target.closest("[data-close-amenity]");
  if (closeAmenity) {
    state.selectedAmenity = "";
    otherServicesPage();
    return;
  }

  const qrLink = event.target.closest("[data-scroll-qr]");
  if (qrLink) {
    app.querySelector(".wifi-checkin").scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  const checkInButton = event.target.closest("[data-check-in]");
  if (checkInButton) {
    state.arrived = true;
    seatSelectionPage();
    app.querySelector(".waiting-seat-section").scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  const waitingSeat = event.target.closest("[data-waiting-seat]");
  if (waitingSeat) {
    state.waitingSeat = waitingSeat.dataset.waitingSeat;
    seatSelectionPage();
    app.querySelector(".waiting-seat-section").scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  const stylingSeat = event.target.closest("[data-styling-seat]");
  if (stylingSeat) {
    state.stylingSeat = stylingSeat.dataset.stylingSeat;
    booking();
    return;
  }

  const addToCart = event.target.closest("[data-add-to-cart]");
  if (addToCart) {
    const cartId = addToCart.dataset.addToCart;
    const productName = addToCart.dataset.productName;
    const productDetail = addToCart.dataset.productDetail;
    const productPrice = Number(addToCart.dataset.productPrice);
    const cartItem = state.cart.find(item => item.id === cartId);
    if (cartItem) {
      cartItem.quantity += 1;
    } else {
      state.cart.push({ id: cartId, name: productName, detail: productDetail, price: productPrice, quantity: 1 });
    }
    productsPage();
    showToast(`${productName} added to your cart.`);
    return;
  }

  const removeFromCart = event.target.closest("[data-remove-from-cart]");
  if (removeFromCart) {
    state.cart = state.cart.filter(item => item.id !== removeFromCart.dataset.removeFromCart);
    productsPage();
    return;
  }

  const placeProductOrder = event.target.closest("[data-place-order]");
  if (placeProductOrder) {
    if (!state.cart.length) {
      return;
    }
    state.productOrder = "cart";
    state.productPrice = state.cart.reduce((total, item) => total + item.price * item.quantity, 0);
    state.extraOrder = "";
    state.extraPrice = 0;
    payment();
    return;
  }

  const extraItem = event.target.closest("[data-extra-item]");
  if (extraItem) {
    state.extraOrder = extraItem.dataset.extraItem;
    state.extraPrice = Number(extraItem.dataset.extraPrice);
    payment();
    return;
  }

  const paymentMethod = event.target.closest("[data-payment-method]");
  if (paymentMethod) {
    state.paymentMethod = paymentMethod.dataset.paymentMethod;
    payment();
    return;
  }

  const categoryTag = event.target.closest("[data-service-category]");
  if (categoryTag) {
    const categoryIndex = serviceCategories.findIndex(category => category.name === categoryTag.dataset.serviceCategory);
    if (categoryIndex !== -1) {
      servicesPage();
      app.querySelector(`[data-category-index="${categoryIndex}"]`).scrollIntoView({ behavior: "smooth", block: "start" });
    }
    return;
  }

  const monthButton = event.target.closest("[data-month-change]");
  if (monthButton) {
    state.dashboardMonth = new Date(
      state.dashboardMonth.getFullYear(),
      state.dashboardMonth.getMonth() + Number(monthButton.dataset.monthChange),
      1,
    );
    dashboard();
    return;
  }

  const appointment = event.target.closest("[data-open-service]");
  if (appointment) {
    const selectedService = services.find(service => service.name === appointment.dataset.openService);
    if (selectedService) {
      state.service = selectedService.name;
      state.price = selectedService.price;
      booking();
    }
  }

  const route = event.target.closest("[data-route]");
  if (route) {
    const name = route.dataset.route;
    if (name === "services") {
      state.salon = route.dataset.salon || state.salon;
      servicesPage();
    } else if (name === "booking") {
      state.salon = route.dataset.salon || state.salon;
      booking();
    } else if (name === "seats") {
      seatSelectionPage();
    } else if (name === "products") {
      state.extraOrder = "";
      state.extraPrice = 0;
      productsPage();
    } else if (name === "payment") {
      payment();
    } else if (name === "confirmation") {
      confirmationPage();
    } else if (name === "dashboard") {
      dashboard();
    } else if (name === "about") {
      aboutPage();
    } else if (name === "contact") {
      contactPage();
    } else if (name === "other-services") {
      state.extraOrder = "";
      state.extraPrice = 0;
      state.productOrder = "";
      state.productPrice = 0;
      otherServicesPage();
    } else {
      salons();
    }
  }

  const service = event.target.closest("[data-service]");
  if (service) {
    state.service = service.dataset.service;
    state.price = Number(service.dataset.price);
    booking();
  }

  const time = event.target.closest("[data-time]");
  if (time) {
    state.time = time.dataset.time;
    booking();
  }
});

app.addEventListener("change", event => {
  if (event.target.id === "county-select") {
    state.county = event.target.value;
    state.town = "";
    salons();
  } else if (event.target.id === "town-select") {
    state.town = event.target.value;
    salons();
  }
});

dashboard();
