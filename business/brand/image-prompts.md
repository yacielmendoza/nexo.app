# Showcase Image Prompt Log

Every AI image on the site, with the exact prompt used — regenerate or iterate any of them with these as the base. Model: Higgsfield Marketing Studio (image), 1k resolution. URLs live in `content/images.ts`.

| Asset | Aspect | Prompt |
|---|---|---|
| hero | 16:9 | Cinematic hero banner for a premium AI visual studio: dark navy creative studio space with several large floating framed commercial photographs glowing softly — a luxury product shot, gourmet food photography, modern architecture render — violet and cyan rim lighting, subtle volumetric light, ultra realistic, high-end advertising campaign quality, cinematic composition with copy space on the left |
| productSkincare | 4:3 | Premium skincare product photography: amber glass serum bottle with gold dropper cap standing on a wet slate stone pedestal, soft diffused studio lighting, delicate water droplets, warm beige minimalist background, luxury cosmetics advertising style, ultra realistic, Amazon hero image quality |
| restaurantDish | 4:3 | Hyperrealistic gourmet food photography: artisan smash burger with melted aged cheddar, caramelized onions and fresh arugula on a rustic ceramic plate, gentle steam rising, bright airy natural window light, shallow depth of field, vibrant appetizing colors, professional restaurant menu and delivery app photography |
| remodelAfter | 4:3 | Photorealistic architectural photography of a beautifully renovated suburban American house exterior: brand new charcoal asphalt shingle roof, crisp white board-and-batten siding, black framed windows, fresh landscaping with green shrubs, warm golden hour sunlight, professional real estate photography, ultra realistic |
| virtualStaging | 4:3 | Bright professionally staged living room interior for real estate listing: modern neutral linen sofa, oak coffee table with styled books, layered wool rugs, warm decorative accents, large windows with soft natural daylight, wide angle professional real estate photography, inviting and aspirational, ultra realistic |
| lifestyleScene | 4:3 | Lifestyle product photography: young woman in a linen shirt holding a matte white insulated water bottle while hiking on a sunlit coastal trail at golden hour, natural candid feel, product clearly visible and in focus, warm backlight, commercial ecommerce advertising photography, ultra realistic |
| brandingFlatlay | 4:3 | Elegant brand identity flat lay photography: premium stationery mockup on a warm concrete surface — embossed business cards, letterhead, kraft packaging box with a minimal geometric logo, soft directional daylight with gentle shadows, sophisticated neutral palette with one deep violet accent, professional branding agency portfolio photography, ultra realistic |
| socialContent | 4:3 | Vibrant social media content creation scene: modern smartphone on a stylish desk displaying a colorful branded Instagram feed grid, surrounded by coffee cup, notebook and ring light bokeh, shallow depth of field, energetic warm tones with violet accents, professional commercial photography for a marketing agency, ultra realistic |
| adCreative | 4:3 | High-impact fitness advertising photography: athletic woman mid-workout with battle ropes in a moody industrial gym, dramatic teal and violet rim lighting, dynamic motion, sweat detail, high contrast cinematic commercial photography with clean negative space on the left side for ad copy, ultra realistic |
| dentalClinic | 4:3 | (see content/images.ts once generated) Modern aesthetic dental clinic interior: minimalist treatment room with warm wood accents, soft indirect lighting, spotless equipment, calming premium spa-like atmosphere, architectural interior photography, ultra realistic |

Ops notes:
- Images are served from the Higgsfield CDN; to localize, download each URL into `public/work/` and update `content/images.ts`.
- The QA gate in `business/operations/sops.md` applies to any new public image.
- Local SVG-based fallbacks can be regenerated with `node scripts/generate-work-images.mjs`.
