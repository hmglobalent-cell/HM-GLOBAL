/* HM GLOBAL — product catalogue
   Edit this file to change the shop. Nothing else needs touching.
   Each product: id, name, cat, price (BDT), old (optional, was-price),
   rating, sold, icon (emoji used as the image), badge (optional), desc. */

const CATEGORIES = [
  { id: "electronics", name: "Electronics",       icon: "📱" },
  { id: "fashion",     name: "Fashion",           icon: "👕" },
  { id: "home",        name: "Home & Kitchen",    icon: "🏠" },
  { id: "beauty",      name: "Health & Beauty",   icon: "💄" },
  { id: "grocery",     name: "Grocery",           icon: "🛒" },
  { id: "sports",      name: "Sports & Outdoor",  icon: "🏏" },
  { id: "toys",        name: "Toys & Kids",       icon: "🧸" },
  { id: "stationery",  name: "Stationery",        icon: "✏️" }
];

const PRODUCTS = [
  /* ---- Electronics ---- */
  { id:"e1", name:"Wireless Bluetooth Earbuds Pro", cat:"electronics", price:1290, old:2190, rating:4.5, sold:1240, icon:"🎧", badge:"Flash",
    desc:"True wireless earbuds with touch control, 30-hour total playtime and a charging case. Bluetooth 5.3 for a stable connection." },
  { id:"e2", name:"Smart Watch Fitness Tracker", cat:"electronics", price:2490, old:3990, rating:4.3, sold:860, icon:"⌚", badge:"Flash",
    desc:"Heart-rate and sleep tracking, 20+ sport modes, call and message alerts. IP67 splash resistant with 7-day battery." },
  { id:"e3", name:"10000mAh Power Bank", cat:"electronics", price:1150, old:1690, rating:4.6, sold:2130, icon:"🔋",
    desc:"Dual USB output with fast charge, LED charge indicator and over-current protection. Charges a phone about 2.5 times." },
  { id:"e4", name:"LED Ring Light 10 inch", cat:"electronics", price:1590, old:2450, rating:4.4, sold:540, icon:"💡",
    desc:"Three colour temperatures with 10 brightness levels, tripod stand and phone holder. Made for video calls and content." },
  { id:"e5", name:"Portable Bluetooth Speaker", cat:"electronics", price:1890, old:2790, rating:4.2, sold:720, icon:"🔊",
    desc:"10W stereo sound with deep bass, IPX6 water resistance and 12 hours of playback on a single charge." },
  { id:"e6", name:"USB-C Fast Charging Cable 3-pack", cat:"electronics", price:450, old:790, rating:4.7, sold:3410, icon:"🔌",
    desc:"Braided nylon cables rated for 3A fast charging and 480Mbps data. 1m, 1.5m and 2m in one pack." },
  { id:"e7", name:"Over-Ear Studio Headphones", cat:"electronics", price:3290, old:4990, rating:4.5, sold:310, icon:"🎵",
    desc:"40mm drivers, foldable design, 40-hour battery and a built-in mic for calls. Includes a carry pouch." },
  { id:"e8", name:"Mini Tripod & Phone Holder", cat:"electronics", price:690, old:990, rating:4.1, sold:480, icon:"📷",
    desc:"Extends to 1.1m, 360° ball head and non-slip feet. Works with any phone up to 6.9 inches." },

  /* ---- Fashion ---- */
  { id:"f1", name:"Men's Cotton Casual Shirt", cat:"fashion", price:890, old:1490, rating:4.4, sold:1520, icon:"👔", badge:"Flash",
    desc:"100% cotton, regular fit, machine washable. Available in five colours and sizes M to XXL." },
  { id:"f2", name:"Women's Printed Kurti", cat:"fashion", price:1190, old:1890, rating:4.6, sold:1980, icon:"👗",
    desc:"Soft viscose fabric with a straight cut and three-quarter sleeves. Comfortable for all-day wear." },
  { id:"f3", name:"Running Sneakers", cat:"fashion", price:2190, old:3290, rating:4.3, sold:940, icon:"👟",
    desc:"Breathable mesh upper with a cushioned EVA sole and anti-slip grip. Light enough for daily runs." },
  { id:"f4", name:"Leather Wallet for Men", cat:"fashion", price:790, old:1290, rating:4.5, sold:1260, icon:"👛",
    desc:"Genuine leather bi-fold with 8 card slots, two note compartments and a coin pocket." },
  { id:"f5", name:"Denim Jeans Slim Fit", cat:"fashion", price:1590, old:2390, rating:4.2, sold:870, icon:"👖",
    desc:"Stretch denim with a slim taper, five-pocket styling and durable stitching." },
  { id:"f6", name:"Women's Handbag", cat:"fashion", price:1490, old:2290, rating:4.4, sold:650, icon:"👜",
    desc:"Water-resistant outer with a roomy main compartment, zip pocket and adjustable shoulder strap." },
  { id:"f7", name:"Sunglasses UV400", cat:"fashion", price:590, old:990, rating:4.1, sold:1130, icon:"🕶️",
    desc:"Full UV400 protection with a lightweight frame and scratch-resistant lenses. Hard case included." },
  { id:"f8", name:"Unisex Canvas Backpack", cat:"fashion", price:1290, old:1990, rating:4.5, sold:740, icon:"🎒",
    desc:"Fits a 15-inch laptop, with a padded back panel and three separate compartments." },

  /* ---- Home & Kitchen ---- */
  { id:"h1", name:"Non-Stick Frying Pan 26cm", cat:"home", price:990, old:1590, rating:4.4, sold:1610, icon:"🍳", badge:"Flash",
    desc:"Two-layer non-stick coating, even heat distribution and a stay-cool handle. Gas and induction ready." },
  { id:"h2", name:"Electric Rice Cooker 1.8L", cat:"home", price:2290, old:3290, rating:4.5, sold:1180, icon:"🍚",
    desc:"Cooks up to 10 cups, with keep-warm mode, steamer tray and a non-stick inner pot." },
  { id:"h3", name:"Stainless Steel Water Bottle 1L", cat:"home", price:590, old:890, rating:4.7, sold:2340, icon:"🧴",
    desc:"Double-walled and leak-proof, keeps drinks cold 24 hours or hot 12. BPA free." },
  { id:"h4", name:"Cotton Bed Sheet Set", cat:"home", price:1690, old:2490, rating:4.3, sold:820, icon:"🛏️",
    desc:"King-size set with one flat sheet, one fitted sheet and two pillow covers. Colour-fast cotton." },
  { id:"h5", name:"LED Desk Lamp with USB", cat:"home", price:1090, old:1690, rating:4.4, sold:560, icon:"🕯️",
    desc:"Three colour modes and stepless dimming, with a USB port to charge your phone while you work." },
  { id:"h6", name:"Airtight Storage Container Set", cat:"home", price:1390, old:1990, rating:4.2, sold:690, icon:"🥡",
    desc:"Set of six BPA-free containers with locking lids. Stackable and microwave safe." },
  { id:"h7", name:"Wall Clock Silent Sweep", cat:"home", price:690, old:1090, rating:4.5, sold:1040, icon:"🕰️",
    desc:"12-inch dial with a genuinely silent quartz movement. Runs on one AA battery." },
  { id:"h8", name:"Microfibre Bath Towel Set", cat:"home", price:890, old:1390, rating:4.3, sold:930, icon:"🛁",
    desc:"Two bath towels plus two hand towels. Quick drying, soft after every wash." },

  /* ---- Health & Beauty ---- */
  { id:"b1", name:"Vitamin C Face Serum 30ml", cat:"beauty", price:890, old:1390, rating:4.5, sold:1450, icon:"🧪", badge:"Flash",
    desc:"10% vitamin C with hyaluronic acid to brighten dull skin. Suitable for daily morning use." },
  { id:"b2", name:"Hair Dryer 1800W", cat:"beauty", price:1590, old:2390, rating:4.3, sold:620, icon:"💇",
    desc:"Three heat and two speed settings with a cool-shot button and a concentrator nozzle." },
  { id:"b3", name:"Beard Trimmer Rechargeable", cat:"beauty", price:1290, old:1990, rating:4.4, sold:880, icon:"🧔",
    desc:"Stainless steel blades with four length combs, 90 minutes of runtime and a USB charger." },
  { id:"b4", name:"Sunscreen SPF 50 PA+++", cat:"beauty", price:690, old:990, rating:4.6, sold:1720, icon:"🧴",
    desc:"Lightweight, non-greasy formula with broad-spectrum protection. No white cast on the skin." },
  { id:"b5", name:"Digital Body Weight Scale", cat:"beauty", price:1190, old:1790, rating:4.4, sold:710, icon:"⚖️",
    desc:"Measures up to 180kg with 100g precision on tempered glass. Auto on and off." },
  { id:"b6", name:"Perfume Gift Set 3x30ml", cat:"beauty", price:1490, old:2290, rating:4.2, sold:430, icon:"🌸",
    desc:"Three long-lasting fragrances in a presentation box. A popular gift for any occasion." },

  /* ---- Grocery ---- */
  { id:"g1", name:"Premium Miniket Rice 25kg", cat:"grocery", price:2150, old:2450, rating:4.6, sold:2890, icon:"🌾",
    desc:"Long-grain aromatic rice, sorted and stone-free. Packed in a resealable sack." },
  { id:"g2", name:"Soybean Oil 5L", cat:"grocery", price:890, old:1050, rating:4.5, sold:3210, icon:"🫗",
    desc:"Fortified soybean cooking oil with vitamin A and D. Sealed 5-litre jar." },
  { id:"g3", name:"Red Lentil (Masoor Dal) 2kg", cat:"grocery", price:420, old:520, rating:4.7, sold:2640, icon:"🥣",
    desc:"Cleaned and hand-sorted red lentils. Quick cooking with a firm texture." },
  { id:"g4", name:"Tea Leaves Premium Blend 500g", cat:"grocery", price:390, old:490, rating:4.4, sold:1870, icon:"🍵",
    desc:"Strong, full-bodied black tea blended for milk tea. Airtight foil pack." },
  { id:"g5", name:"Pure Honey 500g", cat:"grocery", price:690, old:890, rating:4.5, sold:1120, icon:"🍯",
    desc:"Unfiltered natural honey with no added sugar, in a glass jar with a sealed lid." },
  { id:"g6", name:"Assorted Spice Box", cat:"grocery", price:790, old:1090, rating:4.3, sold:640, icon:"🌶️",
    desc:"Seven essential spices in separate airtight compartments. Ideal for daily cooking." },

  /* ---- Sports & Outdoor ---- */
  { id:"s1", name:"Cricket Bat English Willow", cat:"sports", price:3490, old:4990, rating:4.5, sold:340, icon:"🏏",
    desc:"Grade-4 English willow with a full cane handle and a cushioned grip. Ready to play." },
  { id:"s2", name:"Badminton Racket Pair", cat:"sports", price:1890, old:2690, rating:4.3, sold:520, icon:"🏸",
    desc:"Two lightweight rackets with carry bag and three nylon shuttlecocks included." },
  { id:"s3", name:"Yoga Mat 6mm", cat:"sports", price:890, old:1290, rating:4.6, sold:870, icon:"🧘",
    desc:"Non-slip textured surface, 6mm cushioning and a carry strap. Wipes clean easily." },
  { id:"s4", name:"Adjustable Dumbbell Set 20kg", cat:"sports", price:4290, old:5990, rating:4.4, sold:210, icon:"🏋️",
    desc:"Two bars with plates totalling 20kg, plus collars. Enough for a full home workout." },
  { id:"s5", name:"Football Size 5", cat:"sports", price:790, old:1190, rating:4.2, sold:960, icon:"⚽",
    desc:"Hand-stitched PU leather with a butyl bladder for good shape retention." },

  /* ---- Toys & Kids ---- */
  { id:"t1", name:"Building Blocks 200-Piece Set", cat:"toys", price:1190, old:1790, rating:4.6, sold:740, icon:"🧱",
    desc:"Non-toxic, smooth-edged blocks with a storage tub. Builds houses, cars and animals." },
  { id:"t2", name:"Remote Control Car", cat:"toys", price:1490, old:2190, rating:4.4, sold:610, icon:"🚗",
    desc:"Rechargeable 2.4GHz RC car with all-direction movement and rubber tyres." },
  { id:"t3", name:"Soft Plush Teddy Bear 60cm", cat:"toys", price:990, old:1490, rating:4.7, sold:1080, icon:"🧸",
    desc:"Extra-soft filling and stitched eyes, machine washable and safe for small children." },
  { id:"t4", name:"Kids' Drawing & Colour Kit", cat:"toys", price:690, old:990, rating:4.3, sold:530, icon:"🎨",
    desc:"48 colouring pencils, 24 crayons, sketchbook and sharpener in a zip case." },

  /* ---- Stationery ---- */
  { id:"n1", name:"A5 Notebook 5-Pack", cat:"stationery", price:490, old:690, rating:4.5, sold:1290, icon:"📒",
    desc:"Five ruled 120-page notebooks with a stitched spine and durable cover." },
  { id:"n2", name:"Gel Pen Set 12 Colours", cat:"stationery", price:390, old:590, rating:4.6, sold:1540, icon:"🖊️",
    desc:"Smooth 0.5mm gel ink with quick-dry, smudge-resistant writing." },
  { id:"n3", name:"Desk Organiser with Pen Holder", cat:"stationery", price:790, old:1190, rating:4.2, sold:420, icon:"🗂️",
    desc:"Five compartments for pens, cards, notes and phone. Sturdy matte plastic." },
  { id:"n4", name:"Scientific Calculator", cat:"stationery", price:1090, old:1590, rating:4.5, sold:380, icon:"🧮",
    desc:"240 functions with a two-line display. Approved for school and university exams." }
];

/* ---------- store settings — change these ---------- */
const STORE = {
  whatsapp: "8801700000000",     // checkout hands the order to WhatsApp
  deliveryFee: 60,               // BDT, inside Dhaka
  freeDeliveryOver: 1000,        // free delivery above this subtotal
  currency: "৳",
  flashCount: 6                  // how many products show in the flash-sale row
};
