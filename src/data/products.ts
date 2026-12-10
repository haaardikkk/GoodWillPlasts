export type Colour = "blue" | "green" | "yellow" | "orange" | "red" | "white";
export type GroupSlug = "drums" | "cans" | "jars-and-preforms";

export type Product = {
  id: string;
  slug: string;
  name: string;
  /** Number shown large behind the product. */
  litres: string;
  /** Human-readable capacity. */
  size: string;
  group: GroupSlug;
  defaultColour: Colour;
  blurb: string;
  specs: [string, string][];
  uses: string[];
  benefits: string[];
  /** Empty when the product is shown as a photo with no colour choice. */
  colours: Colour[];
};

import petPhoto from "@/assets/pet-jars.webp";

const cutouts = import.meta.glob("../assets/containers/*.webp", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

export const PRODUCTS: Product[] = [
  {
    id: "open",
    slug: "open-mouth-drum",
    name: "Open Mouth Drum",
    litres: "50",
    size: "50 L",
    group: "drums",
    defaultColour: "yellow",
    blurb: "A 280 mm mouth and a gasket lid. Fills fast, empties completely.",
    specs: [
      ["Mouth", "280 mm"],
      ["Base", "380 mm"],
      ["Material", "Virgin HDPE"],
      ["Certification", "ISO 9001:2015"]
    ],
    uses: ["Powders and granules", "Food ingredients", "Chemical mixing", "Waste and recycling"],
    benefits: ["Wide opening for quick filling", "Stacks to save floor space", "Stands up to chemicals", "Easy to move by forklift"],
    colours: ["blue", "green", "yellow", "orange", "red", "white"]
  },
  {
    id: "rocket",
    slug: "rocket-drum",
    name: "Rocket Drum",
    litres: "50",
    size: "50 L",
    group: "drums",
    defaultColour: "blue",
    blurb: "Narrow mouth, side handle and tamper-evident cap for liquids.",
    specs: [
      ["Wall", "4.0 mm"],
      ["Temperature", "−40 to +60 °C"],
      ["Material", "Virgin HDPE"],
      ["Certification", "ISO 9001:2015"]
    ],
    uses: ["Industrial chemicals", "Lubricants and oils", "Water and utilities", "Agricultural inputs"],
    benefits: ["Secure seal cuts leakage", "Tough in rough handling", "Easy to grip and pour", "Stackable"],
    colours: ["blue", "green", "yellow", "red", "white"]
  },
  {
    id: "taper",
    slug: "taper-drum",
    name: "Taper Drum",
    litres: "50",
    size: "50 L",
    group: "drums",
    defaultColour: "orange",
    blurb: "Tapered walls, so powders slide out and nothing is left behind.",
    specs: [
      ["Wall", "4 mm"],
      ["Taper", "15°"],
      ["Material", "Virgin HDPE"],
      ["Grade", "Food grade"]
    ],
    uses: ["Powders and granules", "Food ingredients", "Pharmaceutical powders", "Chemical intermediates"],
    benefits: ["Empties completely", "Saves storage space", "Steady, hard to tip", "Quick to clean"],
    colours: ["blue", "green", "yellow", "orange"]
  },
  {
    id: "double",
    slug: "double-layered-drum",
    name: "Double Layered Drum",
    litres: "50",
    size: "50 L",
    group: "drums",
    defaultColour: "red",
    blurb: "Two layers of wall for outdoor storage and long journeys.",
    specs: [
      ["Wall", "Inner + outer"],
      ["Mouth", "50 mm"],
      ["Outdoor life", "8 years"],
      ["Certification", "ISO 9001:2015"]
    ],
    uses: ["Industrial chemicals", "Long outdoor storage", "Food processing", "Speciality liquids"],
    benefits: ["Extra strength", "Resists knocks and punctures", "Leak-proof seal", "UV protected"],
    colours: ["blue", "green", "orange", "red"]
  },
  {
    id: "glossy",
    slug: "glossy-open-mouth-drum",
    name: "Glossy Open Mouth",
    litres: "35",
    size: "35 L",
    group: "drums",
    defaultColour: "green",
    blurb: "A mirror-gloss drum that looks good on display.",
    specs: [
      ["Finish", "High gloss"],
      ["Outdoor life", "8 years"],
      ["Material", "UV-stabilised HDPE"],
      ["Grade", "Food grade"]
    ],
    uses: ["Premium food packing", "Cosmetics and personal care", "Retail display", "Industrial storage"],
    benefits: ["Looks premium", "Holds its colour in sun", "Wipes clean", "Resists chemicals"],
    colours: ["green", "yellow", "orange", "red", "white"]
  },
  {
    id: "mauser",
    slug: "mauser-jerry-can",
    name: "Mauser Jerry Can",
    litres: "35",
    size: "35 L",
    group: "cans",
    defaultColour: "green",
    blurb: "Narrow Mauser neck and a stable base that stacks.",
    specs: [
      ["Neck", "Mauser, narrow"],
      ["Wall", "3.5 mm"],
      ["Material", "Virgin HDPE"],
      ["Certification", "ISO 9001:2015"]
    ],
    uses: ["Chemicals and solvents", "Lubricants and oils", "Water", "Agricultural inputs"],
    benefits: ["Secure, tamper-evident seal", "Clean, easy pouring", "Stackable", "Takes standard fittings"],
    colours: ["blue", "green", "orange", "red", "white"]
  },
  {
    id: "deluxe",
    slug: "deluxe-can",
    name: "Deluxe Can",
    litres: "35",
    size: "35 L",
    group: "cans",
    defaultColour: "red",
    blurb: "A three-layer wall that protects high-value liquids.",
    specs: [
      ["Wall", "3 layers"],
      ["Static", "Anti-static"],
      ["Material", "Premium HDPE"],
      ["Certification", "ISO 9001:2015"]
    ],
    uses: ["High-value chemicals", "Pharma intermediates", "Electronics solvents", "Precision coatings"],
    benefits: ["Keeps product pure", "No static build-up", "Blocks permeation", "Lasts longer"],
    colours: ["blue", "green", "yellow", "orange", "red"]
  },
  {
    id: "jerry",
    slug: "jerry-can",
    name: "Jerry Can",
    litres: "20",
    size: "20 L",
    group: "cans",
    defaultColour: "yellow",
    blurb: "Comfortable handle and an anti-glug spout for a steady pour.",
    specs: [
      ["Handle load", "Up to 25 kg"],
      ["Drop test", "1.8 m"],
      ["Material", "Virgin HDPE"],
      ["Certification", "ISO 9001:2015"]
    ],
    uses: ["Fuel transport", "Emergency water", "Chemicals and solvents", "Marine and automotive"],
    benefits: ["Less tiring to carry", "No spills", "Strong corners", "Stackable"],
    colours: ["green", "yellow", "red", "white"]
  },
  {
    id: "narrow",
    slug: "narrow-mouth-edible-oil-can",
    name: "Narrow Mouth Can",
    litres: "5",
    size: "5 L",
    group: "cans",
    defaultColour: "orange",
    blurb: "Food-grade can made for edible oil.",
    specs: [
      ["Mouth", "38 mm"],
      ["Handle load", "Up to 8 kg"],
      ["Material", "Food-grade HDPE"],
      ["Closure", "Tamper-evident"]
    ],
    uses: ["Edible oil", "Food ingredients", "Drink concentrates", "Condiments"],
    benefits: ["Safe for food", "Pours without mess", "Shows if it was opened", "Comfortable handle"],
    colours: ["green", "yellow", "orange", "red", "white"]
  },
  {
    id: "sauce",
    slug: "sauce-can",
    name: "Sauce Can",
    litres: "5",
    size: "5 L",
    group: "cans",
    defaultColour: "yellow",
    blurb: "For sauces, cleaners and disinfectants.",
    specs: [
      ["Chemicals", "pH 1 to 14"],
      ["Closure", "15 to 20 Nm"],
      ["Material", "Chemical-grade HDPE"],
      ["Option", "Child-resistant cap"]
    ],
    uses: ["Household cleaners", "Disinfectants", "Sauces", "Farm chemicals"],
    benefits: ["Stores safely", "Pours precisely", "Child-resistant option", "Leak-proof"],
    colours: ["green", "yellow", "orange"]
  },
  {
    id: "pet",
    slug: "pet-jar-and-preform",
    name: "PET Jar and Preform",
    litres: "5",
    size: "250 ml to 5 L",
    group: "jars-and-preforms",
    defaultColour: "white",
    blurb: "Clear jars from 250 ml to 5 L, plus preforms if you blow your own.",
    specs: [
      ["Sizes", "250 ml to 5 L"],
      ["Clarity", "Over 95%"],
      ["Material", "Virgin PET"],
      ["Barrier", "O₂ and CO₂"]
    ],
    uses: ["Food and drinks", "Pharma and nutrition", "Personal care", "Household products"],
    benefits: ["Shows off your product", "Light to ship", "Keeps contents fresh", "Recyclable"],
    colours: []
  }
];

export const GROUPS: {
  slug: GroupSlug;
  tab: string;
  title: string;
  seoTitle: string;
  intro: string;
  description: string;
}[] = [
  {
    slug: "drums",
    tab: "Drums",
    title: "HDPE drums",
    seoTitle: "HDPE Drums 35 L & 50 L Manufacturer, Haryana | GoodWill Plast",
    intro:
      "Five plastic drums of 35 and 50 litres for powders, chemicals, food ingredients and liquids. Moulded in Sonepat, Haryana and supplied in bulk.",
    description:
      "Open mouth, rocket, taper and double layered HDPE drums, 35 L and 50 L. Made in Sonepat, Haryana and supplied in bulk across India. Ask for a quote.",
  },
  {
    slug: "cans",
    tab: "Cans",
    title: "HDPE cans and jerry cans",
    seoTitle: "HDPE Jerry Cans 5 L to 35 L Manufacturer | GoodWill Plast",
    intro:
      "Five plastic cans from 5 to 35 litres for edible oil, chemicals, lubricants, cleaners and sauces. Moulded in Sonepat, Haryana and supplied in bulk.",
    description:
      "HDPE jerry cans, Mauser cans, edible oil cans and sauce cans, 5 L to 35 L. Made in Sonepat, Haryana and supplied in bulk across India. Ask for a quote.",
  },
  {
    slug: "jars-and-preforms",
    tab: "PET jars",
    title: "PET jars and preforms",
    seoTitle: "PET Jars & Preforms Manufacturer, Sonepat | GoodWill Plast",
    intro:
      "Clear PET jars from 250 ml to 5 litres for food, personal care and household products, plus preforms if you blow your own.",
    description:
      "Clear PET jars from 250 ml to 5 L, plus preforms, for food, pharma and personal care. Made in Sonepat, Haryana and supplied in bulk across India.",
  },
];

export const HEX: Record<Colour, string> = { blue: "#1450D2", green: "#2FA84F", yellow: "#F2C21A", orange: "#F0800F", red: "#D8262C", white: "#FFFFFF" };
/** Tile background behind a product of this colour. */
export const TINT: Record<Colour, string> = { blue: "#CFE0FF", green: "#CDEFD0", yellow: "#FFEBA6", orange: "#FFDDB8", red: "#FFD3CE", white: "#BFCEE0" };
/** Colour of the large capacity number on that tile. */
export const DEEP: Record<Colour, string> = { blue: "#1450D2", green: "#1E7A3A", yellow: "#946C00", orange: "#B85C00", red: "#C21F26", white: "#41566F" };

const byId = new Map(PRODUCTS.map((p) => [p.id, p]));
export const product = (id: string) => byId.get(id)!;
export const inGroup = (g: GroupSlug) => PRODUCTS.filter((p) => p.group === g);
export const group = (g: GroupSlug) => GROUPS.find((x) => x.slug === g)!;
export const productPath = (p: Product) => `/products/${p.slug}`;
export const groupPath = (g: GroupSlug) => `/products/${g}`;

export const photo = (p: Product, colour: Colour = p.defaultColour): string =>
  p.colours.length ? cutouts[`../assets/containers/${p.id}_${p.colours.includes(colour) ? colour : p.defaultColour}.webp`] : petPhoto;
export const photos = (p: Product): string[] => (p.colours.length ? p.colours.map((c) => photo(p, c)) : [petPhoto]);

export const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
export const altText = (p: Product, colour: Colour = p.defaultColour) =>
  p.colours.length ? `${cap(colour)} ${p.name}, ${p.size} HDPE container` : "Clear PET jars and preforms";
