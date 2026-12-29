export const CA_PROVINCES = [
  "Alberta",
  "British Columbia",
  "Manitoba",
  "New Brunswick",
  "Newfoundland and Labrador",
  "Northwest Territories",
  "Nova Scotia",
  "Nunavut",
  "Ontario",
  "Prince Edward Island",
  "Quebec",
  "Saskatchewan",
  "Yukon",
] as const;

export type CanadianProvince = (typeof CA_PROVINCES)[number];

export interface GrantLocationFields {
  location: string;
  tags: string[];
  org: string;
}

const PROVINCE_ALIASES: Record<string, CanadianProvince> = {
  alberta: "Alberta",
  "british columbia": "British Columbia",
  bc: "British Columbia",
  "b.c.": "British Columbia",
  manitoba: "Manitoba",
  "new brunswick": "New Brunswick",
  "newfoundland and labrador": "Newfoundland and Labrador",
  newfoundland: "Newfoundland and Labrador",
  labrador: "Newfoundland and Labrador",
  "northwest territories": "Northwest Territories",
  "nova scotia": "Nova Scotia",
  nunavut: "Nunavut",
  ontario: "Ontario",
  "prince edward island": "Prince Edward Island",
  pei: "Prince Edward Island",
  quebec: "Quebec",
  québec: "Quebec",
  saskatchewan: "Saskatchewan",
  yukon: "Yukon",
};

const CITY_TO_PROVINCE: Record<string, CanadianProvince> = {
  toronto: "Ontario",
  mississauga: "Ontario",
  ottawa: "Ontario",
  hamilton: "Ontario",
  edmonton: "Alberta",
  calgary: "Alberta",
  vancouver: "British Columbia",
  victoria: "British Columbia",
  montreal: "Quebec",
  montréal: "Quebec",
  winnipeg: "Manitoba",
  halifax: "Nova Scotia",
  saskatoon: "Saskatchewan",
  regina: "Saskatchewan",
  fredericton: "New Brunswick",
  "st. john's": "Newfoundland and Labrador",
  "st john's": "Newfoundland and Labrador",
  whitehorse: "Yukon",
  yellowknife: "Northwest Territories",
  iqaluit: "Nunavut",
  charlottetown: "Prince Edward Island",
};

const ORG_PROVINCE_HINTS: Array<[RegExp, CanadianProvince]> = [
  [/\bsk arts\b|\bsaskatchewan\b/i, "Saskatchewan"],
  [/\bcreative bc\b|\bbc arts council\b|\bbritish columbia\b/i, "British Columbia"],
  [/\bontario creates\b|\bontario arts council\b|\btoronto arts council\b|\bmississauga arts\b/i, "Ontario"],
  [/\bsodec\b|\bquébec\b|\bquebec\b/i, "Quebec"],
  [/\balberta\b/i, "Alberta"],
  [/\bmanitoba\b/i, "Manitoba"],
  [/\barts nb\b|\bnew brunswick\b/i, "New Brunswick"],
  [/\bartsnl\b|\bnewfoundland\b/i, "Newfoundland and Labrador"],
  [/\bnova scotia\b/i, "Nova Scotia"],
  [/\bprince edward island\b|\bpei\b/i, "Prince Edward Island"],
  [/\bnunavut\b/i, "Nunavut"],
  [/\bnorthwest territories\b/i, "Northwest Territories"],
  [/\byukon\b/i, "Yukon"],
];

const FEDERAL_ORG = /\bcanada media fund\b|\bcmf\b|\btelefilm\b|\bcanada council\b|\bnational film board\b|\bnfb\b/i;

function normalize(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

export function isInternationalGrant(grant: Pick<GrantLocationFields, "location">): boolean {
  return normalize(grant.location) === "international";
}

function provinceFromPhrase(value: string): CanadianProvince | null {
  const key = normalize(value);
  if (!key) return null;
  if (PROVINCE_ALIASES[key]) return PROVINCE_ALIASES[key];
  if (CITY_TO_PROVINCE[key]) return CITY_TO_PROVINCE[key];

  const commaParts = key.split(",").map((part) => part.trim()).filter(Boolean);
  if (commaParts.length > 1) {
    for (const part of [...commaParts].reverse()) {
      const matched = PROVINCE_ALIASES[part] || CITY_TO_PROVINCE[part];
      if (matched) return matched;
    }
  }

  return null;
}

function provinceFromTags(tags: string[]): CanadianProvince | null {
  for (const tag of tags) {
    const direct = provinceFromPhrase(tag);
    if (direct) return direct;

    const key = normalize(tag);
    for (const [city, province] of Object.entries(CITY_TO_PROVINCE)) {
      if (key === city || key.includes(city)) return province;
    }
    for (const [alias, province] of Object.entries(PROVINCE_ALIASES)) {
      if (alias.length > 3 && (key === alias || key.includes(alias))) return province;
    }
  }
  return null;
}

function provinceFromOrg(org: string): CanadianProvince | null {
  if (!org || FEDERAL_ORG.test(org)) return null;
  for (const [pattern, province] of ORG_PROVINCE_HINTS) {
    if (pattern.test(org)) return province;
  }
  return null;
}

export function grantProvince(grant: GrantLocationFields): CanadianProvince | null {
  if (isInternationalGrant(grant)) return null;

  const fromLocation = provinceFromPhrase(grant.location);
  if (fromLocation) return fromLocation;

  const locationKey = normalize(grant.location);
  if (locationKey && locationKey !== "canada") return null;

  return provinceFromTags(grant.tags) || provinceFromOrg(grant.org);
}

export function isFederalGrant(grant: GrantLocationFields): boolean {
  return !isInternationalGrant(grant) && grantProvince(grant) === null;
}

export function matchesLocationFilter(
  grant: GrantLocationFields,
  location: string,
  province: string,
): boolean {
  if (!location) return true;
  if (location === "International") return isInternationalGrant(grant);
  if (location !== "Canada") return false;
  if (isInternationalGrant(grant)) return false;
  if (!province) return true;

  const grantProv = grantProvince(grant);
  return grantProv === null || grantProv === province;
}
