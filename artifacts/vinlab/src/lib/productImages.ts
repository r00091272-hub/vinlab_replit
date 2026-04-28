// Map product image filenames (stored in DB) to bundled asset URLs.
// New uploads can also be plain URLs (https://...) and will pass through.
import productMicroscope from "@/assets/images/product-microscope.png";
import productCentrifuge from "@/assets/images/product-centrifuge.png";
import productBalance from "@/assets/images/product-balance.png";
import productSkeleton from "@/assets/images/product-skeleton.png";
import productCpr from "@/assets/images/product-cpr.png";
import productHeart from "@/assets/images/product-heart.png";
import productGlobe from "@/assets/images/product-globe.png";
import productMap from "@/assets/images/product-map.png";

const bundledImages: Record<string, string> = {
  "product-microscope.png": productMicroscope,
  "product-centrifuge.png": productCentrifuge,
  "product-balance.png": productBalance,
  "product-skeleton.png": productSkeleton,
  "product-cpr.png": productCpr,
  "product-heart.png": productHeart,
  "product-globe.png": productGlobe,
  "product-map.png": productMap,
};

const PLACEHOLDER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'>
      <defs>
        <linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0' stop-color='#e0f2fe'/>
          <stop offset='1' stop-color='#dbeafe'/>
        </linearGradient>
      </defs>
      <rect width='400' height='300' fill='url(#g)'/>
      <text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle'
        font-family='ui-sans-serif,system-ui,sans-serif' font-size='18' fill='#64748b'>
        No image
      </text>
    </svg>`,
  );

export function resolveProductImage(image: string | null | undefined): string {
  if (!image) return PLACEHOLDER;
  if (/^(https?:|data:|\/)/.test(image)) return image;
  return bundledImages[image] ?? PLACEHOLDER;
}
