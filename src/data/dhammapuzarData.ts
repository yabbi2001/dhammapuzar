import rawData from './dhammapuzarData.json';

export interface VerseItem {
  heading?: string;
  subheading?: string;
  pali?: string;
  pronunciation?: string;
  myanmar?: string;
  explanation?: string;
  items?: string[];
}

export interface PrayerItem {
  id: string;
  slug: string;
  titleMm: string;
  titleEn: string;
  icon: string;
  phoneImage?: string;
  badge: string;
  summary: string;
  intro: string;
  verses: VerseItem[];
  benefits?: string[];
  schedule?: { day: string; sutta: string }[];
  tags: string[];
}

export interface FeatureItem {
  title: string;
  desc: string;
}

export interface RelatedProduct {
  name: string;
  url: string;
  category: string;
}

export interface SiteInfo {
  title: string;
  appNameEn?: string;
  subtitle: string;
  tagline: string;
  description: string;
  aboutIntro: string;
  aboutFeatures: FeatureItem[];
  downloadAppText: string;
  apkUrl: string;
  playStoreUrl: string;
  facebookUrl: string;
  companyName: string;
  companyDesc: string;
  address: string;
  phone: string;
  email: string;
  relatedProducts: RelatedProduct[];
}

export const SITE_INFO: SiteInfo = rawData.siteInfo as SiteInfo;
export const DHAMMA_TOPICS: PrayerItem[] = rawData.topics as PrayerItem[];
