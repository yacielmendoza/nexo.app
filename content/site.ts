import { IMAGES } from "./images";

export const SITE = {
  name: "Nexoz Studio",
  legalName: "Nexoz Digital Solutions",
  parentBrand: "Nexoz Digital",
  domain: "studio.nexozdigital.com",
  url: "https://studio.nexozdigital.com",
  tagline: "AI-powered visuals that win customers",
  description:
    "Nexoz Studio is the AI-powered visual production team at Nexoz Digital. Ad creatives, product photography, branding, and social content for US small businesses — delivered in days, not weeks.",
  email: "hello@nexozdigital.com",
  bookingUrl: "https://calendly.com/yaciel-nexozdigital/30min",
  cta: "Get your free visual audit",
};

export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  name: string;
  navLabel: string;
  headline: string;
  subheadline: string;
  problem: string;
  outcome: string;
  deliverables: string[];
  pricing: { label: string; price: string; detail: string }[];
  faqs: Faq[];
  emoji: string;
};

export const SERVICES: Service[] = [
  {
    slug: "meta-ads",
    name: "Meta Ads Creative",
    navLabel: "Meta Ads Creative",
    emoji: "🎯",
    headline: "Ad creatives built to stop the scroll — and convert",
    subheadline:
      "High-converting static creatives for Facebook and Instagram, with unlimited variations for A/B testing. Fresh angles every week so your ads never fatigue.",
    problem:
      "Most small-business ads fail before anyone reads the offer: generic stock photos, cluttered layouts, no hook. Agencies charge $150+ per creative and take a week to deliver two options. When an ad fatigues, you wait another week.",
    outcome:
      "A steady pipeline of thumb-stopping creatives — 10, 20, 40 variations per campaign — so you can test hooks, formats, and offers continuously and scale the winners. Delivered in 48–72 hours, on brand, sized for every placement.",
    deliverables: [
      "10–40 static ad creatives per month (feed, story, and reel cover formats)",
      "Hook and angle variations for structured A/B testing",
      "Copy overlay options: headline, benefit, offer, urgency",
      "All Meta placements: 1:1, 4:5, 9:16",
      "Refreshes on demand when creative fatigue sets in",
      "Organized delivery in a shared drive, named for your ad manager",
    ],
    pricing: [
      { label: "Test Pack", price: "$300", detail: "10 creatives, one campaign, one-time" },
      { label: "Growth", price: "$750/mo", detail: "20 creatives/month + 2 refresh cycles" },
      { label: "Scale", price: "$1,500/mo", detail: "40 creatives/month, priority 48h turnaround" },
    ],
    faqs: [
      {
        q: "Do you also run the ad campaigns?",
        a: "We focus on creative — the highest-leverage part of Meta performance. We deliver ready-to-launch assets and naming conventions your media buyer (or you) can plug straight into Ads Manager. We can recommend media buying partners if you need one.",
      },
      {
        q: "How fast is delivery?",
        a: "First batch within 72 hours of your intake call. Refreshes and variations within 48 hours on Growth and Scale plans.",
      },
      {
        q: "What if a creative doesn't fit our brand?",
        a: "Every plan includes unlimited revisions on delivered concepts. We build a brand profile during onboarding so creatives land on-brand from the first batch.",
      },
    ],
  },
  {
    slug: "product-photography",
    name: "AI Product Photography",
    navLabel: "Product Photography",
    emoji: "📦",
    headline: "Studio-quality product photos. No studio required.",
    subheadline:
      "Amazon-ready main images, premium lifestyle scenes, and infographics — generated from your existing product shots. The look of a $5,000 photoshoot at a fraction of the cost.",
    problem:
      "A professional product shoot costs $2,000–$10,000, takes weeks to book, and locks you into one set of images. Ecommerce moves faster than that: new listings, seasonal campaigns, marketplace requirements, endless A/B tests.",
    outcome:
      "Send us your basic product photos. Get back white-background main images, premium lifestyle scenes with AI-generated models and environments, and conversion-focused infographics — the visual quality of Apple or Nike product pages, in days.",
    deliverables: [
      "White/context background main images (Amazon and Shopify compliant)",
      "Lifestyle scenes: your product in realistic use, any setting",
      "AI-generated models and environments — no casting, no location fees",
      "Listing infographics: features, dimensions, comparisons",
      "Seasonal and campaign variants (holiday, sale, launch)",
      "High-resolution files for web, marketplace, and print",
    ],
    pricing: [
      { label: "Single Product", price: "$500", detail: "1 product, 8 finished images" },
      { label: "Catalog", price: "$1,500", detail: "5 products, 30 finished images" },
      { label: "Full Store", price: "$3,500+", detail: "15+ products, custom scope" },
    ],
    faqs: [
      {
        q: "What do you need from me to start?",
        a: "Clear photos of your product from a few angles — phone photos work. We handle lighting, backgrounds, scenes, and retouching from there.",
      },
      {
        q: "Are the images compliant with Amazon's requirements?",
        a: "Yes. Main images follow Amazon's white-background and framing rules; we deliver the full image stack (main, lifestyle, infographic) sized for each slot.",
      },
      {
        q: "Will the product look exactly like my product?",
        a: "Yes — we composite from your actual product photography, so the product itself is real. AI generates the scene, lighting, and context around it. You approve every image before final delivery.",
      },
    ],
  },
  {
    slug: "branding",
    name: "Brand Identity",
    navLabel: "Branding",
    emoji: "✨",
    headline: "A brand that looks bigger than your business",
    subheadline:
      "Logo, visual identity, brand guide, and launch assets — a complete, professional brand system delivered in one week.",
    problem:
      "New businesses face a bad trade-off: a $99 logo mill that makes you look like a side project, or a $10,000 branding agency with an 8-week timeline. Meanwhile, customers judge your credibility in the first five seconds.",
    outcome:
      "A complete brand system — logo suite, colors, typography, mockups, and a usage guide — that makes a 2-person business look like an established company. Delivered in 5–7 business days with concepts to choose from.",
    deliverables: [
      "3 distinct logo concepts, refined to a final logo suite (primary, mark, wordmark)",
      "Color system and typography with usage rules",
      "Brand guide (PDF): voice, dos and don'ts, applications",
      "Real-world mockups: signage, vehicle, packaging, storefront, social",
      "Social media kit: profile images, cover images, post templates",
      "Business card and letterhead designs",
    ],
    pricing: [
      { label: "Launch", price: "$750", detail: "Logo suite + colors + type + mini guide" },
      { label: "Complete", price: "$1,800", detail: "Full identity + brand guide + mockups + social kit" },
      { label: "Premium", price: "$3,500", detail: "Complete + messaging framework + launch content pack" },
    ],
    faqs: [
      {
        q: "How is this different from a $99 logo site?",
        a: "Logo mills give you a mark. We build a system: how your brand looks and sounds everywhere a customer meets it — plus the strategy behind why. The output is agency-grade because a senior creative directs every AI-assisted concept.",
      },
      {
        q: "What if I don't like any of the concepts?",
        a: "The Complete and Premium packages include two full revision rounds, and we don't close the project until you sign off. Our intake process (positioning, competitors, taste references) makes misses rare.",
      },
      {
        q: "Do I own the final brand?",
        a: "Fully. You receive all source files and full commercial rights on final payment.",
      },
    ],
  },
  {
    slug: "social-content",
    name: "Monthly Social Content",
    navLabel: "Social Content",
    emoji: "📅",
    headline: "A month of scroll-worthy content, delivered every month",
    subheadline:
      "30–100 branded images per month with a complete visual calendar. Consistent, professional presence on Instagram, Facebook, and LinkedIn — without a content team.",
    problem:
      "Posting consistently is the #1 thing SMBs know they should do and don't. Hiring a social media manager costs $3,000+/month; doing it yourself costs the hours you don't have. So the feed goes quiet, and quiet feeds lose customers to competitors who show up.",
    outcome:
      "Your feed, handled. Every month you receive a full visual calendar — branded graphics, promos, tips, product features, seasonal posts — ready to schedule. Your business looks active, professional, and worth buying from, every single day.",
    deliverables: [
      "30, 60, or 100 branded images per month depending on plan",
      "Monthly content calendar mapped to your promotions and seasons",
      "Mix of formats: single posts, carousels, story graphics, quote cards",
      "Captions and hashtag sets included",
      "Branded templates so everything is unmistakably yours",
      "Delivered 5 business days before the month starts",
    ],
    pricing: [
      { label: "Presence", price: "$500/mo", detail: "30 images + calendar + captions" },
      { label: "Momentum", price: "$1,200/mo", detail: "60 images + carousels + stories" },
      { label: "Omnipresent", price: "$2,500/mo", detail: "100 images, multi-platform, priority" },
    ],
    faqs: [
      {
        q: "Do you also post the content for us?",
        a: "We deliver ready-to-schedule content with captions and a calendar. Posting via a scheduler (Buffer, Later, Meta Business Suite) takes about 30 minutes a month — or we'll set up the scheduler automation for you on Momentum and Omnipresent plans.",
      },
      {
        q: "How do you know what to post about?",
        a: "Onboarding covers your offers, promotions, seasonality, and voice. Each month we send a one-page plan for approval before production, so the calendar always matches what's happening in your business.",
      },
      {
        q: "Can you match our existing brand?",
        a: "Yes — send your logo and colors and we build templates around them. No brand yet? Pair this with our Brand Identity package.",
      },
    ],
  },
  {
    slug: "remodel-visualization",
    name: "Remodel Visualization",
    navLabel: "Remodel Visualization",
    emoji: "🏠",
    headline: "Show the after. Close the deal.",
    subheadline:
      "Photorealistic before/after visualizations for roofers, contractors, remodelers, and landscapers. Help homeowners see the finished project — and say yes faster.",
    problem:
      "Homeowners hesitate because they can't picture the result. A $30,000 roof or kitchen is hard to approve from a verbal description and a materials list. Traditional 3D renders cost thousands and take weeks — nobody does them for routine bids.",
    outcome:
      "Send a photo of the property; get back a photorealistic visualization of the finished project — new roof, new siding, remodeled kitchen, transformed yard. Attach it to your proposal and let the customer fall in love with the after. Contractors using visual proposals report dramatically higher close rates.",
    deliverables: [
      "Photorealistic 'after' renderings from your job-site photos",
      "Before/after presentation slides for proposals",
      "Material and color variations (show 3 shingle colors, 2 siding options)",
      "Exterior: roofing, siding, painting, landscaping, hardscaping",
      "Interior: kitchens, baths, basements, flooring",
      "48–72 hour turnaround per visualization",
    ],
    pricing: [
      { label: "Single Project", price: "$150", detail: "1 property, 3 visualizations" },
      { label: "Sales Kit", price: "$500/mo", detail: "5 projects/month, proposal templates" },
      { label: "Pro Volume", price: "$1,200/mo", detail: "15 projects/month, 48h priority" },
    ],
    faqs: [
      {
        q: "How accurate are the visualizations?",
        a: "They're sales visualizations, not construction documents — accurate enough that the homeowner recognizes their house and sees a realistic result with your specified materials and colors. We include a disclaimer footer for your proposals.",
      },
      {
        q: "What photos do you need?",
        a: "One or two clear, straight-on photos from your phone. Daylight exterior shots or well-lit interior shots work best.",
      },
      {
        q: "Can you show specific products, like a GAF shingle color?",
        a: "Yes — tell us the manufacturer, product line, and color, and we match it in the render.",
      },
    ],
  },
];

export type Niche = {
  slug: string;
  name: string;
  audience: string;
  emoji: string;
  headline: string;
  subheadline: string;
  pains: { title: string; body: string }[];
  solutions: { service: string; serviceSlug: string; pitch: string }[];
  offer: string;
  proofPoint: string;
};

export const NICHES: Niche[] = [
  {
    slug: "realtors",
    name: "Realtors",
    audience: "real estate agents and teams",
    emoji: "🔑",
    headline: "Win more listings with visuals that sell the lifestyle",
    subheadline:
      "Virtual staging, listing graphics, personal-brand content, and just-listed/just-sold creatives — everything a modern agent needs to look like the top producer in their market.",
    pains: [
      {
        title: "Empty rooms don't sell",
        body: "Vacant listings sit longer and photograph cold. Traditional staging costs $2,000–$6,000 per home.",
      },
      {
        title: "Your personal brand is the product",
        body: "Buyers and sellers choose agents who look established. An inconsistent Instagram and DIY flyers undercut your commission conversations.",
      },
      {
        title: "Every listing needs content — fast",
        body: "Just-listed posts, open house graphics, price-reduced creatives, sold announcements. Multiply by every listing, every week.",
      },
    ],
    solutions: [
      {
        service: "Virtual staging & listing visuals",
        serviceSlug: "product-photography",
        pitch: "Photorealistic virtual staging from your listing photos — furnished, styled, and ready for MLS in 48 hours at a fraction of physical staging cost.",
      },
      {
        service: "Monthly social content",
        serviceSlug: "social-content",
        pitch: "A month of branded market updates, listing features, tips, and personal-brand posts — so your feed builds trust while you're out showing homes.",
      },
      {
        service: "Meta ads for listings",
        serviceSlug: "meta-ads",
        pitch: "Scroll-stopping listing ads and lead-gen creatives for buyer and seller campaigns in your farm area.",
      },
    ],
    offer: "Free sample: send us one vacant listing photo and we'll virtually stage it — no charge, no commitment.",
    proofPoint: "Staged listings sell faster and for more — virtual staging delivers the effect for ~5% of the cost.",
  },
  {
    slug: "dental",
    name: "Dental & Aesthetic Clinics",
    audience: "dentists, orthodontists, and medspa owners",
    emoji: "🦷",
    headline: "Fill your chair with patients who already trust you",
    subheadline:
      "Premium visual content for dental and aesthetic practices: treatment education graphics, promotional campaigns, and a social presence that matches the quality of your clinical work.",
    pains: [
      {
        title: "High-value patients judge by the feed",
        body: "Implants, aligners, and aesthetic treatments are considered purchases. Patients research you on Instagram first — a sparse feed reads as a sparse practice.",
      },
      {
        title: "Clinical photos aren't marketing",
        body: "You have great results, but raw before/afters and stocky smile photos don't build a premium brand or comply cleanly with ad policies.",
      },
      {
        title: "No time, high compliance stakes",
        body: "You're running a practice, not a design studio. And health advertising has rules a generic freelancer won't know to respect.",
      },
    ],
    solutions: [
      {
        service: "Monthly social content",
        serviceSlug: "social-content",
        pitch: "Educational graphics, treatment spotlights, patient-journey posts, and seasonal promos — a premium presence, delivered monthly, written for health-ad compliance.",
      },
      {
        service: "Meta ads for treatments",
        serviceSlug: "meta-ads",
        pitch: "Campaign creatives for your high-margin services — whitening, aligners, implants, injectables — with variations to test offers and hooks.",
      },
      {
        service: "Practice brand refresh",
        serviceSlug: "branding",
        pitch: "A modern identity for your practice: logo, colors, signage mockups, and templates your front office can actually use.",
      },
    ],
    offer: "Free visual audit: we review your current social and ads, and send back 3 sample creatives made for your practice.",
    proofPoint: "Practices that post consistently and run creative-led campaigns book more high-value consultations at lower cost per lead.",
  },
  {
    slug: "contractors",
    name: "Roofers & Contractors",
    audience: "roofers, remodelers, and home-service contractors",
    emoji: "🛠️",
    headline: "Close bigger jobs by showing the finished project first",
    subheadline:
      "Photorealistic remodel visualizations, before/after proposals, and job-site content that turns estimates into signed contracts.",
    pains: [
      {
        title: "Homeowners can't picture the after",
        body: "A $30,000 decision from a materials list and a handshake is a hard yes. Hesitant homeowners collect more bids — and price-shop you.",
      },
      {
        title: "Your competitors all look the same",
        body: "Every roofer's ad is a stock photo of shingles. Nothing differentiates the bid that arrives with a rendering of the customer's own house, finished.",
      },
      {
        title: "Referrals aren't a growth plan",
        body: "Word of mouth caps your pipeline. A professional visual presence turns your finished jobs into a lead engine.",
      },
    ],
    solutions: [
      {
        service: "Remodel visualization",
        serviceSlug: "remodel-visualization",
        pitch: "Send a photo of the customer's house; attach a photorealistic 'after' to your bid. Show three shingle colors. Let them fall in love before they sign.",
      },
      {
        service: "Meta ads with your real work",
        serviceSlug: "meta-ads",
        pitch: "Local campaign creatives built from your before/afters — the highest-converting content a contractor owns and rarely uses.",
      },
      {
        service: "Monthly social content",
        serviceSlug: "social-content",
        pitch: "Project showcases, crew spotlights, and seasonal maintenance content that keeps you top-of-mind in your service area.",
      },
    ],
    offer: "Free demo render: send one job-site photo and the material you'd install — we'll send back the 'after' visualization free.",
    proofPoint: "Contractors who bid with visual proposals report meaningfully higher close rates and fewer price objections.",
  },
  {
    slug: "ecommerce",
    name: "Ecommerce & Amazon Sellers",
    audience: "DTC brands and Amazon sellers",
    emoji: "🛒",
    headline: "Listing images that convert like the top 1% of sellers",
    subheadline:
      "Main images, lifestyle scenes, and infographics engineered for click-through and conversion — plus ad creatives to scale what works. No photoshoot required.",
    pains: [
      {
        title: "Your images are your salesperson",
        body: "On Amazon and in the feed, the image does 80% of the selling. Competitors with better visuals win the click even with a worse product.",
      },
      {
        title: "Photoshoots don't scale",
        body: "Every new SKU, seasonal campaign, and A/B test needs images. At $2,000+ per shoot, testing image variations is unaffordable — so you never find the winner.",
      },
      {
        title: "Ad creative fatigues weekly",
        body: "Scaling paid traffic requires a constant stream of fresh creatives. Most brands starve their best campaigns because production can't keep up.",
      },
    ],
    solutions: [
      {
        service: "AI product photography",
        serviceSlug: "product-photography",
        pitch: "Amazon-compliant main images, premium lifestyle scenes with AI models, and conversion infographics — full listing stacks from your basic product photos.",
      },
      {
        service: "Meta ads creative",
        serviceSlug: "meta-ads",
        pitch: "20–40 fresh ad creatives a month so your winning campaigns never fatigue and every hook gets tested.",
      },
      {
        service: "Brand identity",
        serviceSlug: "branding",
        pitch: "Packaging-ready brand systems for new lines and rebrands that need to look premium on a crowded shelf.",
      },
    ],
    offer: "Free listing makeover: send one ASIN or product URL and we'll redesign the main image free — see the difference before you spend a dollar.",
    proofPoint: "Better main images lift click-through rate, which compounds into ranking and sales on Amazon's flywheel.",
  },
  {
    slug: "restaurants",
    name: "Restaurants",
    audience: "restaurant owners and operators",
    emoji: "🍽️",
    headline: "Food photography that fills tables",
    subheadline:
      "Hyperrealistic dish photography, digital menus, and delivery-app images that make people order — without ever closing your kitchen for a photoshoot.",
    pains: [
      {
        title: "People eat with their eyes first",
        body: "On DoorDash, Uber Eats, and Instagram, the photo decides the order. Dark phone photos of great food lose to bright photos of mediocre food, every time.",
      },
      {
        title: "Professional food photography is disruptive",
        body: "A shoot means a food stylist, a photographer, and a service you can't afford to interrupt — $2,000+ for a menu that changes next season.",
      },
      {
        title: "Delivery apps punish weak images",
        body: "Listings with poor photos get fewer taps, worse placement, and lower ticket sizes across every delivery platform.",
      },
    ],
    solutions: [
      {
        service: "AI dish photography",
        serviceSlug: "product-photography",
        pitch: "Send phone photos of your dishes; get back bright, styled, appetizing images for menus, delivery apps, and social — every dish, every season.",
      },
      {
        service: "Monthly social content",
        serviceSlug: "social-content",
        pitch: "Daily-special graphics, event promos, seasonal campaigns, and dish features that keep your tables and your delivery queue full.",
      },
      {
        service: "Menu & promo design",
        serviceSlug: "branding",
        pitch: "Digital menus, QR menus, table tents, and promo materials designed as one appetizing, consistent brand.",
      },
    ],
    offer: "Free dish makeover: send one phone photo of your best seller and we'll transform it free — use it anywhere.",
    proofPoint: "Delivery listings with professional photos see significantly more orders and higher average tickets.",
  },
];

export type Tier = {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted: boolean;
  cta: string;
};

export const TIERS: Tier[] = [
  {
    name: "Starter",
    price: "$497",
    period: "/month",
    description: "For businesses that need a consistent, professional visual presence.",
    features: [
      "30 branded social images per month",
      "Monthly content calendar + captions",
      "2 promo campaign designs per month",
      "1 active request at a time",
      "5-business-day turnaround",
      "Unlimited revisions",
      "Cancel anytime",
    ],
    highlighted: false,
    cta: "Start with Starter",
  },
  {
    name: "Growth",
    price: "$997",
    period: "/month",
    description: "For businesses actively running ads and promotions. Our most popular plan.",
    features: [
      "Everything in Starter",
      "15 Meta ad creatives per month",
      "60 branded social images per month",
      "Email & promo campaign graphics",
      "2 active requests at a time",
      "72-hour turnaround",
      "Dedicated creative director",
    ],
    highlighted: true,
    cta: "Start with Growth",
  },
  {
    name: "Scale",
    price: "$2,497",
    period: "/month",
    description: "A full creative department for growing brands and multi-location businesses.",
    features: [
      "Everything in Growth",
      "40 ad creatives per month",
      "100 social images per month",
      "Product photography (up to 4 products/mo)",
      "Landing page & web visuals",
      "3 active requests, 48-hour priority",
      "Quarterly creative strategy review",
    ],
    highlighted: false,
    cta: "Start with Scale",
  },
];

export const HOME_FAQS: Faq[] = [
  {
    q: "Is this just AI-generated images?",
    a: "No — it's AI-powered production with human creative direction. A senior creative directs every project: strategy, art direction, brand fit, and quality control are human; AI is the production engine that makes agency-level output fast and affordable. You get finished, on-brand assets, not raw generations.",
  },
  {
    q: "How fast do I get my first deliverables?",
    a: "Most clients receive their first batch within 72 hours of the onboarding call. Subscriptions run on 48–120 hour turnarounds depending on plan.",
  },
  {
    q: "What if I don't like what you make?",
    a: "Unlimited revisions on every plan. We iterate until it's right — and because our production engine is fast, revision rounds take hours, not weeks.",
  },
  {
    q: "Do I own the work?",
    a: "Yes. You receive full commercial usage rights to all final delivered assets.",
  },
  {
    q: "Can I pause or cancel my subscription?",
    a: "Anytime. Subscriptions are month-to-month with no long-term contracts. Pause when things are slow, resume when you need us.",
  },
  {
    q: "How is this so much cheaper than an agency?",
    a: "Traditional agencies bill for photographers, studios, stock licenses, and layers of project management. Our AI production engine eliminates most of that cost, and we pass the difference to you while a human creative keeps the quality bar high.",
  },
];

export type WorkItem = {
  slug: string;
  title: string;
  category: string;
  description: string;
  image: string;
  serviceSlug: string;
};

export const WORK: WorkItem[] = [
  {
    slug: "skincare-product",
    title: "Premium skincare product photography",
    category: "Product Photography",
    description:
      "Amazon-ready hero images with premium studio lighting — generated from basic phone photos, no studio booked.",
    image: IMAGES.productSkincare,
    serviceSlug: "product-photography",
  },
  {
    slug: "restaurant-dish",
    title: "Hyperrealistic dish photography",
    category: "Restaurants",
    description:
      "Delivery-app and menu photography that makes people order — shot by AI, styled by a human, no kitchen downtime.",
    image: IMAGES.restaurantDish,
    serviceSlug: "product-photography",
  },
  {
    slug: "exterior-remodel",
    title: "Exterior remodel visualization",
    category: "Contractors",
    description:
      "Photorealistic 'after' renderings for roofing and siding bids — homeowners see their finished house before they sign.",
    image: IMAGES.remodelAfter,
    serviceSlug: "remodel-visualization",
  },
  {
    slug: "meta-ad-creative",
    title: "Meta ad creative — fitness offer",
    category: "Ad Creative",
    description:
      "Scroll-stopping campaign creative with bold hook and clean offer hierarchy, delivered as one of 20 test variations.",
    image: IMAGES.adCreative,
    serviceSlug: "meta-ads",
  },
  {
    slug: "lifestyle-scene",
    title: "Lifestyle product scene with AI model",
    category: "Ecommerce",
    description:
      "Product-in-use lifestyle photography with an AI-generated model and environment — no casting, no location fees.",
    image: IMAGES.lifestyleScene,
    serviceSlug: "product-photography",
  },
  {
    slug: "virtual-staging",
    title: "Virtual staging for a vacant listing",
    category: "Real Estate",
    description:
      "Empty living rooms staged into warm, styled spaces for MLS — 48-hour turnaround at ~5% of physical staging cost.",
    image: IMAGES.virtualStaging,
    serviceSlug: "product-photography",
  },
];

export const PROCESS = [
  {
    step: "01",
    title: "Tell us what you need",
    body: "A 20-minute onboarding call (or an async brief). We learn your brand, your offers, and what winning looks like.",
  },
  {
    step: "02",
    title: "We produce with AI + human direction",
    body: "Our creative directors drive an AI production engine — concepts in hours, finished assets in days, always on brand.",
  },
  {
    step: "03",
    title: "Review, refine, launch",
    body: "You review in a shared workspace. Unlimited revisions until it's right, then launch-ready files land in your drive.",
  },
];
