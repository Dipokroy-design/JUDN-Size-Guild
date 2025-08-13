// Standard Size Chart Data for Thrift Shirt Size Guide Tool

const SIZE_CHART = [
  {
    size: "XS",
    chest: 34,
    length: 26,
    sleeve: 23,
    fit: "Slim Fit",
    description: "Extra Small - Perfect for petite frames",
  },
  {
    size: "S",
    chest: 36,
    length: 27,
    sleeve: 24,
    fit: "Slim Fit",
    description: "Small - Ideal for slim builds",
  },
  {
    size: "M",
    chest: 38,
    length: 28,
    sleeve: 25,
    fit: "Regular Fit",
    description: "Medium - Standard fit for most body types",
  },
  {
    size: "L",
    chest: 40,
    length: 29,
    sleeve: 26,
    fit: "Regular Fit",
    description: "Large - Comfortable fit with room to move",
  },
  {
    size: "XL",
    chest: 42,
    length: 30,
    sleeve: 27,
    fit: "Relaxed Fit",
    description: "Extra Large - Roomy fit for larger frames",
  },
  {
    size: "XXL",
    chest: 44,
    length: 31,
    sleeve: 28,
    fit: "Relaxed Fit",
    description: "2X Large - Spacious fit for bigger builds",
  },
  {
    size: "3XL",
    chest: 46,
    length: 32,
    sleeve: 29,
    fit: "Oversized Fit",
    description: "3X Large - Extra spacious for comfort",
  },
  {
    size: "4XL",
    chest: 48,
    length: 33,
    sleeve: 30,
    fit: "Oversized Fit",
    description: "4X Large - Maximum comfort and room",
  },
];

// Measurement guidelines and tips
const MEASUREMENT_TIPS = {
  chest: {
    title: "Chest Width",
    description:
      "Measure around the fullest part of your chest, keeping the tape horizontal",
    tips: [
      "Stand naturally with arms at your sides",
      "Don't pull the tape too tight",
      "Measure at the widest point, usually around the nipples",
      "Keep the tape parallel to the ground",
    ],
  },
  length: {
    title: "Shirt Length",
    description:
      "Measure from the top of your shoulder to where you want the shirt to end",
    tips: [
      "Start from the base of your neck/shoulder",
      "Measure to your desired length (hip, mid-thigh, etc.)",
      "Consider your height and preferred fit",
      "Add 1-2 inches for a more relaxed fit",
    ],
  },
  sleeve: {
    title: "Sleeve Length",
    description:
      "Measure from the top of your shoulder to your desired cuff length",
    tips: [
      "Start from the shoulder seam point",
      "Measure to your preferred sleeve length",
      "Consider if you want short, 3/4, or long sleeves",
      "For long sleeves, measure to your wrist bone",
    ],
  },
};

// Fitting recommendations based on body type
const FITTING_RECOMMENDATIONS = {
  slim: {
    description: "Slim Fit - Tapered cut that follows your body shape",
    bestFor: "Athletic builds, slim frames, modern style",
    notes: "May feel restrictive if you prefer loose clothing",
  },
  regular: {
    description: "Regular Fit - Balanced cut with comfortable room",
    bestFor: "Most body types, everyday wear, professional settings",
    notes: "Versatile fit that works for most occasions",
  },
  relaxed: {
    description: "Relaxed Fit - Generous cut with extra room",
    bestFor: "Larger frames, comfort-focused wear, casual settings",
    notes: "Provides maximum comfort and ease of movement",
  },
  oversized: {
    description: "Oversized Fit - Very loose, trendy cut",
    bestFor: "Fashion-forward looks, layering, streetwear",
    notes: "May look too large on smaller frames",
  },
};

// Unit conversion helpers
const UNIT_CONVERSIONS = {
  inches: {
    toCm: (inches) => inches * 2.54,
    toInches: (inches) => inches,
    symbol: '"',
    name: "inches",
  },
  cm: {
    toCm: (cm) => cm,
    toInches: (cm) => cm / 2.54,
    symbol: "cm",
    name: "centimeters",
  },
};

// Size category mapping for visual styling
const SIZE_CATEGORIES = {
  XS: "extra-small",
  S: "small",
  M: "medium",
  L: "large",
  XL: "xlarge",
  XXL: "xxlarge",
  "3XL": "xxxlarge",
  "4XL": "xxxxlarge",
};

// Export for use in other modules
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    SIZE_CHART,
    MEASUREMENT_TIPS,
    FITTING_RECOMMENDATIONS,
    UNIT_CONVERSIONS,
    SIZE_CATEGORIES,
  };
}
