/**
 * Every product in the shop. Prices are in Sri Lankan rupees.
 * Text comes from the original website. Edit freely.
 *
 * cut    = picture without background, in public/cut
 * photos = studio photos, in public/photos
 */
export type Category = "creams" | "serums" | "toner" | "soap" | "hair-mask" | "slim-tea" | "sets";

export type Goal = "glow" | "spots" | "hydrate" | "firm" | "pores" | "sun" | "hair" | "cleanse" | "inside";

export type Option = { id: string; label: string; price: number; was?: number; cut?: string; photo?: string };

export type Product = {
  slug: string;
  name: string;
  size?: string;
  category: Category;
  isNew?: boolean;
  optionName?: string;
  options: Option[];
  cut: string;
  /** width / height of the cut-out picture */
  ratio: number;
  photos: string[];
  ground: string;
  ink: string;
  blurb: string;
  description: string[];
  how?: string;
  care?: string;
  ingredients?: string;
  includes?: { slug: string; text: string }[];
  goals: Goal[];
  area: ("face" | "body" | "hair" | "inside")[];
};

export const categories: { id: Category; label: string; photo: string; line: string }[] = [
  { id: "creams", label: "Creams", photo: "night200", line: "Night creams, gels and sun cream" },
  { id: "serums", label: "Serums", photo: "face100", line: "Face, dark spot, collagen and body" },
  { id: "toner", label: "Toner", photo: "toner100", line: "The Mirror Toner" },
  { id: "soap", label: "Soap", photo: "soap", line: "The beauty bar" },
  { id: "hair-mask", label: "Hair mask", photo: "batana", line: "Batana oil" },
  { id: "slim-tea", label: "Slim tea", photo: "tea", line: "Herbs and flowers" },
  { id: "sets", label: "Sets", photo: "vvip", line: "The Fullset and VVIP" },
];

const PLUM = "#2b0b22";
const PALE = "#fff3f5";

export const products: Product[] = [
  {
    slug: "be-beautiful-by-ishanio-face-night-cream-50-g",
    name: "Face Night Cream",
    size: "50 g",
    category: "creams",
    isNew: true,
    options: [{ id: "50g", label: "50 g", price: 4999, was: 6000 }],
    cut: "night50",
    ratio: 721 / 853,
    photos: ["night50"],
    ground: "#ff9db4",
    ink: PLUM,
    blurb: "A little self-care to end your day, in a convenient 50 g jar.",
    description: [
      "A little self-care to end your day. Our Face Night Cream now comes in a convenient, budget-friendly 50 g jar, perfect for adding to your nightly skincare routine, at home or on the go.",
    ],
    how: "Apply a small amount to clean, dry skin at night, avoiding the eye area.",
    care: "Patch test before use. If irritation occurs, stop use. Store in a cool, dry place away from direct sunlight.",
    goals: ["glow", "hydrate"],
    area: ["face"],
  },
  {
    slug: "face-body-night-cream",
    name: "Face & Body Night Cream",
    size: "200 g",
    category: "creams",
    options: [{ id: "200g", label: "200 g", price: 10500, was: 11500 }],
    cut: "night200",
    ratio: 646 / 667,
    photos: ["night200"],
    ground: "#e9b6e2",
    ink: PLUM,
    blurb: "Hydrates and restores your skin's softness while you sleep.",
    description: [
      "Wake up with naturally glowing, nourished skin every morning. Our Face & Body Night Cream deeply hydrates and restores your skin's softness while you sleep.",
      "It helps reduce dullness, improves texture, and leaves your skin feeling smooth, refreshed and radiant.",
    ],
    how: "Apply the Night Beauty Cream onto your face, neck and whole body before going to sleep. Wash it off the next day and continue with the day serum and SPF sunscreen.",
    ingredients:
      "Aqua, Palmitic Acid & Stearic Acid, Ethylhexyl Methoxycinnamate & BHT, Laureth-23, Niacinamide, Butyl Methoxydibenzoylmethane, Glycerin, Cetearyl Ethylhexanoate & Isopropyl Myristate, Titanium Dioxide & Aluminium Hydroxide & Stearic Acid, Cetyl Alcohol, Dimethicone, Potassium Hydroxide, Phenoxyethanol, Perfume, Titanium Dioxide & Aluminium Hydroxide & Dimethicone, Ammonium Acryloyldimethyltaurate/Beheneth-25, Methylparaben, Tocopheryl Acetate, Allantoin, Propylparaben, Disodium EDTA, Hydroxy Stearic Acid & Palmitic Acid & Stearic Acid, Acrylate/Steareth-20 Methacrylate Copolymer, Sodium Ascorbyl Phosphate, Pyridoxine HCL, Alpha-Isomethyl Ionone, Benzyl Alcohol, Benzyl Benzoate, Benzyl Salicylate, Citronellol, Geraniol, Hexyl Cinnamal, Limonene, Linalool, CI 47000.",
    goals: ["glow", "hydrate"],
    area: ["face", "body"],
  },
  {
    slug: "batana-hair-mask",
    name: "Batana Hair Mask",
    size: "100 g",
    category: "hair-mask",
    options: [{ id: "100g", label: "100 g", price: 7500, was: 8900 }],
    cut: "batana",
    ratio: 859 / 1271,
    photos: ["batana"],
    ground: "#5cc5e6",
    ink: "#05263a",
    blurb: "Batana oil for healthy, fuller and thicker hair.",
    description: [
      "Batana oil is a natural ingredient derived from the American oil palm nut, known for its powerful hair-restoring properties.",
      "Packed with essential oils, vitamins and minerals, it helps promote healthy, fuller and thicker hair while repairing damaged strands and reviving your hair's natural shine and strength.",
    ],
    how: "Take a small amount of Batana oil and rub it between your hands to liquefy it. Apply throughout the hair, focusing on the scalp and any areas with thinning hair. Massage into your scalp in gentle circular motions and leave on for at least 20 minutes, or overnight. Rinse out with a mild shampoo. Repeat every other day, or three to four times per week.",
    ingredients: "100% raw and unrefined Batana oil.",
    goals: ["hair"],
    area: ["hair"],
  },
  {
    slug: "bebeautiful-by-ishani-beauty-soap",
    name: "Beauty Soap",
    category: "soap",
    options: [{ id: "bar", label: "One bar", price: 3000, was: 3800 }],
    cut: "soap",
    ratio: 727 / 739,
    photos: ["soap"],
    ground: "#d9a2e6",
    ink: PLUM,
    blurb: "A gentle cleansing bar that leaves your skin fresh and smooth.",
    description: [
      "A gentle cleansing bar that leaves your skin fresh, smooth and naturally radiant.",
      "This beauty soap helps remove impurities while maintaining your skin's natural moisture balance, revealing a soft and healthy glow after every wash.",
    ],
    how: "Gently massage the soap into your skin and rinse with water.",
    ingredients:
      "Cocos Nucifera (Coconut) Oil, Water, Sodium Hydroxide, Fragrance, Kojic Acid, Glycerin, Xanthan Gum, Caprylyl Glycol, Phenoxyethanol, Glucose, Chondrus Crispus (Carrageenan) Extract, Ethylhexylglycerin, Cocamide DEA, Paraffinum Liquidum, Melaleuca Alternifolia (Tea Tree) Oil, CI 15985, CI 19140, BHT.",
    goals: ["cleanse", "glow"],
    area: ["face", "body"],
  },
  {
    slug: "collagen-gel",
    name: "Collagen Gel",
    size: "50 g",
    category: "creams",
    options: [{ id: "50g", label: "50 g", price: 8500, was: 9200 }],
    cut: "gel",
    ratio: 905 / 1314,
    photos: ["gel"],
    ground: "#ffc2c9",
    ink: PLUM,
    blurb: "A light, oil-free gel that leaves skin plump and glowing.",
    description: [
      "A transparent collagen open gel that provides anti-aging benefits to enhance facial contours, promote firmness, renew damaged skin and achieve a polished and glowing complexion.",
      "The advanced dual gel is a lightweight and oil-free formula for day and night that leaves your skin plump and glowing.",
    ],
    how: "Apply a generous amount of gel morning or evening to cleansed face and body as a moisturizer, base or mask. Allow it to fully absorb into your skin before going to bed or continuing with other applications or make up.",
    ingredients:
      "Water, Propanediol, Dipropylene Glycol, Butylene Glycol, Methylpropanediol, Betaine, Methyl Gluceth-25, Niacinamide, 1,2-Hexanediol, Chloris Vulgaria Extract, Collagen, Hydrolyzed Collagen, Glycyrrhiza Glabra (Licorice) Root Extract, Aloe Vera Leaf Extract, Althaea Rosea Flower Extract, Soluble Collagen, Allantoin, Panthenol, Sodium Hyaluronate, Vaccinium Angustifolium (Blueberry) Fruit Extract, Solanum Lycopersicum (Tomato) Fruit Extract, Brassica Oleracea (Broccoli) Extract, Spinacia Oleracea (Spinach) Leaf Extract, Camellia Sinensis (Green Tea) Seed Extract, Avena Sativa (Oat) Kernel Extract, Bulb Extract, Salmon Egg Extract, Garlic Extract, Cynanchum Atratum Extract, Tocopheryl Acetate, Fructooligosaccharides, Sodium DNA, Hydrolyzed Elastin, Fructose, Glucose, Adenosine, Sodium Hyaluronate Crosspolymer, Hydroxypropyltrimonium Hyaluronate, Soluble Proteoglycan, Sodium Acetylated Hyaluronate, Hydrolyzed Hyaluronic Acid, Hyaluronate Crosspolymer, Caprylyl Glycol, Xanthan Gum.",
    goals: ["firm", "glow", "hydrate"],
    area: ["face", "body"],
  },
  {
    slug: "ishanio-collagen-serum",
    name: "Collagen Serum",
    size: "30 ml",
    category: "serums",
    options: [{ id: "30ml", label: "30 ml", price: 4500, was: 6000 }],
    cut: "cserum",
    ratio: 202 / 373,
    photos: ["cserum"],
    ground: "#ffb4a8",
    ink: PLUM,
    blurb: "Firms the skin and enhances elasticity for a glass-skin glow.",
    description: [
      "The Ishanio Collagen Serum boosts collagen production, firms the skin and enhances elasticity. It soothes and protects the skin barrier while reducing fine lines and supporting face contouring for a youthful, glass-skin glow.",
      "Works effectively as a dark spot remover and is suitable for all skin types: combination, dry, normal, oily and sensitive.",
    ],
    how: "Apply two to three drops to cleansed skin morning and evening. Gently pat into the face and neck using upward motions. Follow with a moisturizer to seal in the benefits.",
    ingredients:
      "Water, Glycerin, Dipropylene Glycol, Isopropyl Myristate, Glycareth-26, Niacinamide, 1,2-Hexanediol, Sodium DNA, Butylene Glycol, Polyglyceryn-3, Sodium Acrylate/Sodium Acryloyldimethyl Taurate Copolymer, Polyisobutene, Acrylates/C10-30 Alkyl Acrylate Crosspolymer, Methyl Paraben, Triethanolamine, Glycerin Acrylate/Acrylic Acid Copolymer, PVM/MA Copolymer, Ethylhexylglycerin, Caprylyl Glycol, Fragrance, Melia Azadirachta Leaf Extract, Adenosine, Caprylyl/Capryl Glucoside, Sorbitan Oleate, Melia Azadirachta Flower Extract, Sodium Hyaluronate, Disodium EDTA, Curcuma Longa (Turmeric) Root Extract, Cyanocobalamin, Hydrolyzed Collagen, Ubiquinone, Ocimum Sanctum Leaf Extract, Corallina Officinalis Extract, Palmitoyl Pentapeptide-4, Palmitoyl Tripeptide-1, Palmitoyl Tetrapeptide-7, Copper Tripeptide-1, Acetyl Hexapeptide-8, Salmon Egg Extract, Abscollagen.",
    goals: ["firm", "spots", "glow"],
    area: ["face"],
  },
  {
    slug: "ishanio-dark-spot-serum",
    name: "Dark Spot Serum",
    category: "serums",
    optionName: "Size",
    options: [
      { id: "30ml", label: "30 ml", price: 4500, was: 5500, cut: "dark30", photo: "dark" },
      { id: "100ml", label: "100 ml", price: 11500, was: 12200, cut: "dark100", photo: "dark100" },
    ],
    cut: "dark100",
    ratio: 423 / 1400,
    photos: ["dark", "dark100"],
    ground: "#471240",
    ink: PALE,
    blurb: "Niacinamide and arbutin for dullness, uneven tone and dark spots.",
    description: [
      "The Ishanio Dark Spot Serum helps reduce dullness, uneven tone and visible dark spots, revealing a clearer and more radiant complexion.",
      "It nourishes and rejuvenates the skin overnight, helping it appear smoother, healthier and more luminous. With consistent use, your skin feels hydrated, balanced and beautifully even-toned.",
    ],
    how: "Treat skin at night by dispensing 2 to 4 pearl-sized drops of serum into the palm of your hand. Then apply the serum evenly to areas of discoloration such as sunspots and dark spots.",
    ingredients: "Water, Niacinamide, Arbutin, Glycerin, Sodium Hyaluronate.",
    goals: ["spots", "glow", "hydrate"],
    area: ["face"],
  },
  {
    slug: "ishanio-face-serum",
    name: "Face Serum",
    category: "serums",
    optionName: "Size",
    options: [
      { id: "30ml", label: "30 ml", price: 3000, was: 4200, cut: "face30", photo: "face30" },
      { id: "100ml", label: "100 ml", price: 10500, was: 12400, cut: "face100", photo: "face100" },
    ],
    cut: "face100",
    ratio: 930 / 1400,
    photos: ["face100", "face30"],
    ground: "#7a46bd",
    ink: "#ffffff",
    blurb: "A brightening, hydrating serum with hyaluronic acid and vitamin E.",
    description: [
      "This powerful brightening and hydrating serum works to rejuvenate your skin from within. It helps smooth fine lines, improve elasticity and deeply moisturize to reveal a youthful glow.",
      "Packed with antioxidants, it protects your skin from dullness and environmental stress, leaving it firmer, fresher and more radiant with every use.",
    ],
    how: "Apply a few pumps of the serum onto the cleansed face and neck. Follow the application with sunscreen for extra protection.",
    ingredients:
      "Hyaluronic Acid & Vitamin E, Aqua, Glycerin, Propylene Glycol, Dimethicone, Glyceryl Palmitate, Corn Gluten Amino Acids, Glycereth-26, Cetearyl Alcohol, Glyceryl Stearate, PEG PPG-40 Sorbitan Stearate, Potassium Cetyl Phosphate.",
    goals: ["hydrate", "glow", "firm"],
    area: ["face"],
  },
  {
    slug: "all-in-one-skincare-ritual",
    name: "Ishanio Fullset",
    category: "sets",
    options: [{ id: "set", label: "Set of four", price: 15500, was: 16000 }],
    cut: "fullset",
    ratio: 1085 / 957,
    photos: ["fullset"],
    ground: "#f6a9bd",
    ink: PLUM,
    blurb: "Soap, toner, face serum and night cream: your day-to-night ritual.",
    description: [
      "Our Full Set is your all-in-one skincare ritual designed to nourish, brighten and rejuvenate your skin from day to night. Each product works in harmony to reveal a soft, radiant and youthful glow.",
      "Indulge in the luxury of self-care with every step, because glowing skin is always in style.",
    ],
    includes: [
      { slug: "bebeautiful-by-ishani-beauty-soap", text: "Gently cleanses and refreshes your skin." },
      { slug: "mirror-toner", text: "Tightens pores and gives an instant glass-skin glow." },
      { slug: "ishanio-face-serum", text: "Deeply hydrates and enhances skin elasticity." },
      { slug: "face-body-night-cream", text: "Restores and nourishes your skin overnight." },
    ],
    goals: ["glow", "hydrate", "cleanse", "pores"],
    area: ["face", "body"],
  },
  {
    slug: "mirror-toner",
    name: "Mirror Toner",
    category: "toner",
    optionName: "Size",
    options: [
      { id: "30ml", label: "30 ml", price: 3000, was: 4200, cut: "toner30", photo: "toner30" },
      { id: "100ml", label: "100 ml", price: 10500, was: 12400, cut: "toner100", photo: "toner100" },
    ],
    cut: "toner100",
    ratio: 561 / 1188,
    photos: ["toner", "toner100", "toner30"],
    ground: "#dcc3ee",
    ink: PLUM,
    blurb: "A hydrated, glowing finish for that mirror-like glass-skin effect.",
    description: [
      "The Mirror Toner gives your skin a hydrated, revitalized and glowing finish, helping you achieve that mirror-like glass skin effect.",
      "It refreshes, balances and tightens the pores while adding a natural radiance to your complexion. With daily use, your skin feels soft, dewy and deeply rejuvenated.",
    ],
    how: "After cleansing your face at night, spray the Mirror Toner onto your face, keeping your eyes closed. Spread evenly using fingertips. We recommend following up with the Ishanio Night Cream.",
    ingredients:
      "Aqua, Aloe Vera Leaf Ext., Hamamelis Virginiana (Witch Hazel) Leaf Extract, Maris Sal (Sea Minerals), Glycerine Alcohol Denat, Polyquaternium-26, Phenoxyethanol, Permitted Fragrance, Permitted Dye.",
    goals: ["pores", "glow", "hydrate"],
    area: ["face"],
  },
  {
    slug: "shanio-sunscreem-spf-50",
    name: "Sun Cream",
    size: "50 ml",
    category: "creams",
    options: [{ id: "50ml", label: "50 ml", price: 13500, was: 14800 }],
    cut: "sun",
    ratio: 215 / 191,
    photos: ["sun"],
    ground: "#ffb65c",
    ink: PLUM,
    blurb: "Lightweight, non-greasy protection against UVA and UVB rays.",
    description: [
      "A lightweight, non-greasy sunscreen that provides broad-spectrum protection against harmful UVA and UVB rays.",
      "Enriched with moisturizing and skin-soothing ingredients, it helps prevent sun damage, dark spots and premature aging while keeping your skin smooth, radiant and hydrated throughout the day. Perfect for daily use under makeup or alone for a natural glow.",
    ],
    how: "Apply evenly to cleansed face and neck 15 to 20 minutes before sun exposure. Reapply every 2 to 3 hours, especially after sweating or swimming. For best protection, use daily as the last step of your skincare routine.",
    goals: ["sun", "spots"],
    area: ["face"],
  },
  {
    slug: "the-vvip-set-is-a-luxury-all-in-one-skincare-collection",
    name: "VVIP Face Pack",
    category: "sets",
    optionName: "Choose",
    options: [
      { id: "full", label: "VVIP set", price: 35500, was: 37000 },
      { id: "bleach", label: "Healthy bleaching with powder", price: 8500, was: 9500 },
      { id: "pack", label: "Face pack", price: 8500, was: 9500 },
      { id: "gel", label: "Face gel", price: 8500, was: 9500 },
      { id: "scrub", label: "Face scrub", price: 8500, was: 9500 },
    ],
    cut: "vvip",
    ratio: 1600 / 815,
    photos: ["vvip"],
    ground: "#e7aede",
    ink: PLUM,
    blurb: "The luxury set: four products to hydrate, brighten, repair and protect.",
    description: [
      "The VVIP Set is a luxury all-in-one skincare collection designed to give your skin the ultimate glow-up experience.",
      "This exclusive set includes four premium products that work together to hydrate, brighten, repair and protect your skin, day and night. Perfect for those who want healthy, radiant and youthful-looking skin with a touch of elegance in every step.",
    ],
    goals: ["glow", "hydrate"],
    area: ["face"],
  },
  {
    slug: "rose-gel-cream",
    name: "Rose Gel Cream",
    size: "50 ml",
    category: "creams",
    options: [{ id: "50ml", label: "50 ml", price: 7500, was: 8900 }],
    cut: "rosegel",
    ratio: 873 / 786,
    photos: ["rosegel"],
    ground: "#bcd6f2",
    ink: PLUM,
    blurb: "A lightweight rose gel for radiance and a smoother complexion.",
    description: [
      "Rose Gel helps to improve skin radiance and skin elasticity while leading to a smoother complexion.",
      "This lightweight gel helps to reduce rough skin texture and prevents moisture loss while maintaining supple skin.",
    ],
    ingredients:
      "Water, Glycerin, Niacinamide, Propylene Glycol, Rosa Damascena Flower Water, Hydrolyzed Collagen, Arbutin, Rosa Rugosa Flower Oil, Carbomer, Sodium Hyaluronate.",
    goals: ["glow", "hydrate", "pores"],
    area: ["face"],
  },
  {
    slug: "rose-glow-body-serum",
    name: "Rose Glow Body Serum",
    size: "80 ml",
    category: "serums",
    options: [{ id: "80ml", label: "80 ml", price: 8500, was: 10200 }],
    cut: "roseglow",
    ratio: 376 / 1400,
    photos: ["roseglow"],
    ground: "#ff8fa9",
    ink: PLUM,
    blurb: "Moisturizes and repairs for a brighter, more radiant complexion.",
    description: [
      "Rose Glow Body Serum with Vitamin E helps to moisturize and repair the skin for a younger, more vibrant look.",
      "When used daily, this serum enhances your skin's natural glow and delivers a brighter, more radiant complexion.",
    ],
    ingredients:
      "Water, Glycerin, Niacinamide, Propylene Glycol, Rosa Damascena Flower Water, Hydrolyzed Collagen, Arbutin, Rosa Rugosa Flower Oil, Carbomer, Sodium Hyaluronate.",
    goals: ["glow", "hydrate"],
    area: ["body"],
  },
  {
    slug: "slimming-tea",
    name: "Slimming Tea",
    size: "150 g, 40 bags",
    category: "slim-tea",
    options: [{ id: "150g", label: "150 g", price: 10500, was: 11500 }],
    cut: "tea",
    ratio: 646 / 919,
    photos: ["tea"],
    ground: "#ffa58f",
    ink: PLUM,
    blurb: "A herbal blend with green tea, rose petals, lemongrass and hibiscus.",
    description: [
      "An all-natural herbal beverage made with 100% natural ingredients and no preservatives or artificial colours or flavours.",
      "It nourishes the body, promotes internal cleansing and enhances metabolism to help you stay slim, light and healthy. The Slimming Tea supports digestion, relieves bloating and promotes overall well-being with every sip.",
    ],
    how: "Use 3 cups of water or boiling water (preferably room temperature) and let it soak for 30 minutes. Drink the Slim Tea following dinner, before bedtime, for best results.",
    ingredients:
      "Blend of traditional herbs and flowers including Green Tea, Rose Petals, Lemongrass, Senna Leaves, Hibiscus and Garcinia Cambogia.",
    goals: ["inside"],
    area: ["inside"],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getOption = (p: Product, id?: string) => p.options.find((o) => o.id === id) ?? p.options[0];
export const fromPrice = (p: Product) => Math.min(...p.options.map((o) => o.price));
export const money = (n: number) => `Rs. ${n.toLocaleString("en-US")}`;
export const categoryLabel = (id: Category) => categories.find((c) => c.id === id)?.label ?? id;
