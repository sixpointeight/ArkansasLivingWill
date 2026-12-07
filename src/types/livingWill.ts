export type DirectiveChoice = "withhold" | "proxy" | "prolong";

export type NutritionChoice = "withhold" | "provide" | "proxy";

export type ExecutionMethod = "witnesses" | "notary" | "both";

export type OrganDonationChoice = "none" | "any" | "specific" | "unspecified";

export interface ProxyInfo {
  name: string;
  relationship: string;
  phone: string;
  address: string;
}

export interface LivingWillData {
  // Step 1: Declarant Info
  fullName: string;
  dateOfBirth: string;
  streetAddress: string;
  city: string;
  county: string;
  zipCode: string;
  phone: string;
  confirmAgeAndSoundMind: boolean;

  // Step 2: Medical Directives
  terminalConditionDirective: DirectiveChoice;
  permanentlyUnconsciousDirective: DirectiveChoice;
  nutritionTerminal: NutritionChoice;
  nutritionUnconscious: NutritionChoice;
  authorizePainRelief: boolean;
  organDonation: OrganDonationChoice;
  organDonationDetails: string;
  specialInstructions: string;

  // Step 3: Health Care Proxy
  appointProxy: boolean;
  primaryProxy: ProxyInfo;
  alternateProxy: ProxyInfo;

  // Step 4: Execution Method
  executionMethod: ExecutionMethod;
  executionCity: string;
  executionCounty: string;
  witness1Name: string;
  witness2Name: string;
}

export const DEFAULT_LIVING_WILL: LivingWillData = {
  fullName: "",
  dateOfBirth: "",
  streetAddress: "",
  city: "",
  county: "Pulaski",
  zipCode: "",
  phone: "",
  confirmAgeAndSoundMind: false,

  terminalConditionDirective: "withhold",
  permanentlyUnconsciousDirective: "withhold",
  nutritionTerminal: "withhold",
  nutritionUnconscious: "withhold",
  authorizePainRelief: true,
  organDonation: "unspecified",
  organDonationDetails: "",
  specialInstructions: "",

  appointProxy: true,
  primaryProxy: {
    name: "",
    relationship: "",
    phone: "",
    address: "",
  },
  alternateProxy: {
    name: "",
    relationship: "",
    phone: "",
    address: "",
  },

  executionMethod: "both",
  executionCity: "",
  executionCounty: "Pulaski",
  witness1Name: "",
  witness2Name: "",
};

export const SAMPLE_LIVING_WILL: LivingWillData = {
  fullName: "Sarah Elizabeth Miller",
  dateOfBirth: "1978-05-14",
  streetAddress: "1420 Kavanaugh Blvd",
  city: "Little Rock",
  county: "Pulaski",
  zipCode: "72207",
  phone: "(501) 555-0148",
  confirmAgeAndSoundMind: true,

  terminalConditionDirective: "withhold",
  permanentlyUnconsciousDirective: "withhold",
  nutritionTerminal: "withhold",
  nutritionUnconscious: "withhold",
  authorizePainRelief: true,
  organDonation: "any",
  organDonationDetails: "",
  specialInstructions:
    "I wish to receive hospice or palliative care in a peaceful environment surrounded by family whenever medically feasible.",

  appointProxy: true,
  primaryProxy: {
    name: "David Alan Miller",
    relationship: "Spouse",
    phone: "(501) 555-0192",
    address: "1420 Kavanaugh Blvd, Little Rock, AR 72207",
  },
  alternateProxy: {
    name: "Rachel Ann Carter",
    relationship: "Sister",
    phone: "(479) 555-0163",
    address: "815 W. Dickson St, Fayetteville, AR 72701",
  },

  executionMethod: "both",
  executionCity: "Little Rock",
  executionCounty: "Pulaski",
  witness1Name: "",
  witness2Name: "",
};

export const ARKANSAS_COUNTIES = [
  "Arkansas", "Ashley", "Baxter", "Benton", "Boone", "Bradley", "Calhoun",
  "Carroll", "Chicot", "Clark", "Clay", "Cleburne", "Cleveland", "Columbia",
  "Conway", "Craighead", "Crawford", "Crittenden", "Cross", "Dallas", "Desha",
  "Drew", "Faulkner", "Franklin", "Fulton", "Garland", "Grant", "Greene",
  "Hempstead", "Hot Spring", "Howard", "Independence", "Izard", "Jackson",
  "Jefferson", "Johnson", "Lafayette", "Lawrence", "Lee", "Lincoln",
  "Little River", "Logan", "Lonoke", "Madison", "Marion", "Miller",
  "Mississippi", "Monroe", "Montgomery", "Nevada", "Newton", "Ouachita",
  "Perry", "Phillips", "Pike", "Poinsett", "Polk", "Pope", "Prairie",
  "Pulaski", "Randolph", "St. Francis", "Saline", "Scott", "Searcy",
  "Sebastian", "Sevier", "Sharp", "Stone", "Union", "Van Buren",
  "Washington", "White", "Woodruff", "Yell",
];

