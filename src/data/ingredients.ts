/**
 * What is inside, and which products list it. Built from the published ingredient lists.
 */
export type Ingredient = { name: string; found: string[]; color: string };

export const ingredients: Ingredient[] = [
  { name: "Niacinamide", color: "#ff5c93", found: ["face-body-night-cream", "ishanio-dark-spot-serum", "collagen-gel", "rose-gel-cream", "rose-glow-body-serum", "ishanio-collagen-serum"] },
  { name: "Hyaluronic acid", color: "#8fd6f5", found: ["ishanio-face-serum", "ishanio-dark-spot-serum", "collagen-gel", "rose-gel-cream", "rose-glow-body-serum", "ishanio-collagen-serum"] },
  { name: "Hydrolyzed collagen", color: "#ffb39c", found: ["collagen-gel", "rose-gel-cream", "rose-glow-body-serum", "ishanio-collagen-serum"] },
  { name: "Rose flower water", color: "#ff8fb4", found: ["rose-gel-cream", "rose-glow-body-serum"] },
  { name: "Arbutin", color: "#c79bff", found: ["ishanio-dark-spot-serum", "rose-gel-cream", "rose-glow-body-serum"] },
  { name: "Aloe vera", color: "#9fe0a4", found: ["mirror-toner", "collagen-gel"] },
  { name: "Witch hazel", color: "#ffe07a", found: ["mirror-toner"] },
  { name: "Kojic acid", color: "#f2c9ff", found: ["bebeautiful-by-ishani-beauty-soap"] },
  { name: "Vitamin E", color: "#ffc24d", found: ["ishanio-face-serum", "face-body-night-cream", "collagen-gel"] },
  { name: "Batana oil", color: "#54c8ee", found: ["batana-hair-mask"] },
];
