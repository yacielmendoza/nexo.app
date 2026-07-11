// AI-generated showcase imagery (Higgsfield / Marketing Studio), served from
// the platform CDN and optimized by next/image. To localize an asset, download
// the URL into public/work/ and swap the reference. Regenerate any image from
// the prompt log in business/brand/image-prompts.md.
const CDN = "https://d8j0ntlcm91z4.cloudfront.net/user_3FwCO6aDTaOvKGwa1JgjzrtS44u";

export const IMAGES = {
  hero: `${CDN}/hf_20260711_000637_5538079a-0014-42bf-92a1-83da88bd7582.png`,
  productSkincare: `${CDN}/hf_20260710_154412_d3e5ff37-7012-4a54-b421-330812851455.png`,
  restaurantDish: `${CDN}/hf_20260711_000744_bbbed35e-b4d5-4be1-84df-772eedad7761.png`,
  remodelAfter: `${CDN}/hf_20260711_000849_a5db902e-8057-4166-bc98-b56e6ceab9c5.png`,
  virtualStaging: `${CDN}/hf_20260711_000943_ac5f8ec8-2b10-43f7-8591-b31d10d2b6dd.png`,
  lifestyleScene: `${CDN}/hf_20260711_001044_2b2e4e30-1aa4-4902-8bed-c514b0ab904b.png`,
  brandingFlatlay: `${CDN}/hf_20260711_001130_817500cf-3ab4-48f0-b21e-ec6768dba8ad.png`,
  socialContent: `${CDN}/hf_20260711_001236_5574b229-cc5c-498b-bb87-985eb9dbc36d.png`,
  adCreative: `${CDN}/hf_20260711_001330_2ac8a13f-908b-4065-ae93-7c1586ea7fab.png`,
  dentalClinic: `${CDN}/hf_20260711_001424_b1246625-785b-40e8-84e6-95776592488c.png`,
} as const;

export const SERVICE_IMAGES: Record<string, string> = {
  "meta-ads": IMAGES.adCreative,
  "product-photography": IMAGES.productSkincare,
  branding: IMAGES.brandingFlatlay,
  "social-content": IMAGES.socialContent,
  "remodel-visualization": IMAGES.remodelAfter,
};

export const NICHE_IMAGES: Record<string, string> = {
  realtors: IMAGES.virtualStaging,
  dental: IMAGES.dentalClinic,
  contractors: IMAGES.remodelAfter,
  ecommerce: IMAGES.lifestyleScene,
  restaurants: IMAGES.restaurantDish,
};
