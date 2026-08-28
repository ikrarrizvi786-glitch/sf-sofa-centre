export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  icon: string;
  image: string;
}

export interface TransformationItem {
  id: string;
  number: string;
  title: string;
  beforeLabel: string;
  afterLabel: string;
  beforeDescription: string;
  afterDescription: string;
  serviceType: string;
  beforeImage: string;
  afterImage: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  location: string;
  serviceUsed: string;
  rating: number;
  comment: string;
  date: string;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}
