export const DESIGNS = [
  {
    key: "chest_logo",
    label: "Left chest logo",
    image: "/images/hoodie-openplay/01_chest_logo_black_hoodie.png",
  },
  {
    key: "front_crest",
    label: "Full front crest",
    image: "/images/hoodie-openplay/02_front_crest_black_hoodie.png",
  },
  {
    key: "dink_responsibly",
    label: "Dink Responsibly",
    image: "/images/hoodie-openplay/03_dink_responsibly_black_hoodie.png",
  },
  {
    key: "founding_dinker",
    label: "Founding Dinker",
    image: "/images/hoodie-openplay/04_founding_dinker_black_hoodie.png",
  },
  {
    key: "kitchen_access",
    label: "24/7 Kitchen Access",
    image: "/images/hoodie-openplay/05_kitchen_access_black_hoodie.png",
  },
] as const;

export type DesignKey = (typeof DESIGNS)[number]["key"];

export const SIZES = [
  { key: "s", label: "S" },
  { key: "m", label: "M" },
  { key: "l", label: "L" },
  { key: "xl", label: "XL" },
  { key: "xxl", label: "XXL" },
] as const;

export type SizeKey = (typeof SIZES)[number]["key"];

export type VolunteerCount = {
  taken: number;
  cap: number;
  spotsLeft: number;
  full: boolean;
};

export function designByKey(key: string) {
  return DESIGNS.find((design) => design.key === key) ?? null;
}

export function spotsLabel(count: VolunteerCount | null) {
  if (!count) return "10 spots. Date TBA.";
  if (count.full) return "All 10 spots are taken";
  if (count.taken === 0) return `${count.cap} spots left`;

  return `${count.spotsLeft} of ${count.cap} left`;
}
