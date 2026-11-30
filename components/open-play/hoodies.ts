export const HOODIES = [
  {
    id: "chest_logo",
    label: "Left chest logo",
    src: "/images/hoodies/chest_logo.png",
    width: 712,
    height: 883,
  },
  {
    id: "front_crest",
    label: "Full front crest",
    src: "/images/hoodies/front_crest.png",
    width: 712,
    height: 883,
  },
  {
    id: "dink_responsibly",
    label: "Dink Responsibly",
    src: "/images/hoodies/dink_responsibly.png",
    width: 712,
    height: 883,
  },
  {
    id: "founding_dinker",
    label: "Founding Dinker",
    src: "/images/hoodies/founding_dinker.png",
    width: 702,
    height: 892,
  },
  {
    id: "kitchen_access",
    label: "24/7 Kitchen Access",
    src: "/images/hoodies/kitchen_access.png",
    width: 702,
    height: 892,
  },
] as const;

export type HoodieId = (typeof HOODIES)[number]["id"];

export const HOODIE_SIZES = [
  { id: "s", label: "S" },
  { id: "m", label: "M" },
  { id: "l", label: "L" },
  { id: "xl", label: "XL" },
  { id: "xxl", label: "XXL" },
] as const;

export type HoodieSize = (typeof HOODIE_SIZES)[number]["id"];

export type OpenPlaySpots = {
  taken: number;
  cap: number;
  spotsLeft: number;
  full: boolean;
};
