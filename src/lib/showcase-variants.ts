/**
 * Per-product settings for the Showcase section.
 *
 * - `frame`: which device frame the product photo is shown in.
 *     "laptop"  - laptop lid + base (customer is looking at a laptop)
 *     "desktop" - monitor + tower (customer is looking at a PC)
 *     "tablet"  - neutral display frame (services, parts, CCTV, accessories)
 * - `colors`: ONLY add this for products that really come in several colours.
 *   Products without `colors` show no colour picker (SSD, RAM, chips, repairs...).
 *   The chosen colour tints the device frame and is added to the WhatsApp order message.
 *
 * Key = product `id` from data/data.json. Edit this list to match your real stock.
 */

export type FrameKind = "laptop" | "desktop" | "tablet";

export interface ColorOption {
  id: string;
  label: string;
  /** Gradient start / end for the device body (also used for the swatch). */
  from: string;
  to: string;
  /** Soft glow behind the device. */
  glow: string;
}

export interface ShowcaseVariant {
  frame: FrameKind;
  colors?: ColorOption[];
}

const BLACK: ColorOption = { id: "black", label: "Black", from: "#4b5563", to: "#09090b", glow: "rgba(148,163,184,0.28)" };
const SILVER: ColorOption = { id: "silver", label: "Silver", from: "#f1f5f9", to: "#94a3b8", glow: "rgba(226,232,240,0.30)" };
const GREY: ColorOption = { id: "grey", label: "Space Grey", from: "#94a3b8", to: "#334155", glow: "rgba(100,116,139,0.35)" };
const WHITE: ColorOption = { id: "white", label: "White", from: "#ffffff", to: "#cbd5e1", glow: "rgba(241,245,249,0.30)" };

export const showcaseVariants: Record<string, ShowcaseVariant> = {
  "refurb-business-laptop": { frame: "laptop", colors: [BLACK, SILVER, GREY] },
  "custom-gaming-workstation-pc": { frame: "desktop", colors: [BLACK, WHITE] },
  "laptop-screen-replacement": { frame: "laptop" },
  "laptop-battery-charger-replacement": { frame: "laptop" },
};

export const defaultVariant: ShowcaseVariant = { frame: "tablet" };

export function getVariant(productId: string): ShowcaseVariant {
  return showcaseVariants[productId] ?? defaultVariant;
}

/** Used when a product has no colour options. */
export const NEUTRAL_COLOR: ColorOption = {
  id: "neutral",
  label: "Standard",
  from: "#475569",
  to: "#0f172a",
  glow: "rgba(14,165,233,0.35)",
};
