export type DirectiveChoice = "withhold" | "proxy" | "prolong";

export type NutritionChoice = "withhold" | "provide" | "proxy";

export type ExecutionMethod = "witnesses" | "notary" | "both";

export type OrganDonationChoice = "none" | "any" | "specific" | "unspecified";

export type AssetCategory =
  | "Bank / Checking / Savings"
  | "Real Estate / Property"
  | "Retirement / 401(k) / IRA"
  | "Investment / Brokerage"
  | "Life Insurance"
  | "Vehicle / Title"
  | "Business Interest"
  | "Digital Assets / Other";

export interface AssetItem {
  id: string;
  category: AssetCategory;
  institutionOrDescription: string;
  accountIdentifier: string;
  estimatedValueOrNotes: string;
}

export interface FinancialAssetsInfo {
  includeSection: boolean;
  financialAgentName: string;
  financialAgentRelationship: string;
  financialAgentPhone: string;
  hasExistingFinancialPoaOrWill: "yes" | "no" | "in_progress";
  documentStorageLocation: string;
  assets: AssetItem[];
  financialNotes: string;
}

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

  // Step 4: Financial & Assets Addendum
  financialAssets: FinancialAssetsInfo;

  // Step 5: Execution Method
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

  financialAssets: {
    includeSection: true,
    financialAgentName: "",
    financialAgentRelationship: "",
    financialAgentPhone: "",
    hasExistingFinancialPoaOrWill: "no",
    documentStorageLocation: "",
    assets: [],
    financialNotes: "",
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

  financialAssets: {
    includeSection: true,
    financialAgentName: "David Alan Miller",
    financialAgentRelationship: "Spouse",
    financialAgentPhone: "(501) 555-0192",
    hasExistingFinancialPoaOrWill: "yes",
    documentStorageLocation: "Fireproof home safe (master bedroom closet) & copy with estate attorney",
    assets: [
      {
        id: "sample-1",
        category: "Bank / Checking / Savings",
        institutionOrDescription: "Arvest Bank — Joint Checking & Savings",
        accountIdentifier: "Ending in 4821",
        estimatedValueOrNotes: "Primary household bills on autopay; joint with right of survivorship",
      },
      {
        id: "sample-2",
        category: "Real Estate / Property",
        institutionOrDescription: "Primary Residence — 1420 Kavanaugh Blvd, Little Rock, AR",
        accountIdentifier: "Pulaski County Parcel",
        estimatedValueOrNotes: "Deed & mortgage info in home safe",
      },
      {
        id: "sample-3",
        category: "Retirement / 401(k) / IRA",
        institutionOrDescription: "Fidelity Investments — 401(k) & Roth IRA",
        accountIdentifier: "Ending in 9034",
        estimatedValueOrNotes: "Primary beneficiary: David Alan Miller",
      },
      {
        id: "sample-4",
        category: "Life Insurance",
        institutionOrDescription: "State Farm — 20-Year Term Life Policy",
        accountIdentifier: "Policy #SF-77412",
        estimatedValueOrNotes: "Agent: Mark Davis (501) 555-0115",
      },
    ],
    financialNotes:
      "CPA: Thomas & Associates, Little Rock (501) 555-0180. Please do not cancel homeowner's insurance or utility autopay until estate/POA transition is complete.",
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

