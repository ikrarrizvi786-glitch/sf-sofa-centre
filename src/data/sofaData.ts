import { ServiceItem, TransformationItem, ReviewItem, WhyChooseItem } from '../types';

export const BUSINESS_INFO = {
  name: 'SF Sofa Centre',
  phone: '9313643395',
  displayPhone: '+91 93136 43395',
  email: 'sfsofacentre@gmail.com',
  serviceAreas: 'Delhi & Noida',
  headline: 'Give Your Old Sofa a Premium New Life',
  subheadline: 'Professional sofa fabric change, upholstery, frame repair and foam renewal services across Delhi & Noida.',
  whatsappUrl: 'https://wa.me/919313643395?text=Hello%20SF%20Sofa%20Centre,%20I%20would%20like%20to%20inquire%20about%20your%20sofa%20repair%20and%20upholstery%20services.',
  callUrl: 'tel:9313643395',
  emailUrl: 'mailto:sfsofacentre@gmail.com',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'fabric-change',
    number: '01',
    title: 'Fabric Change',
    tagline: 'Fresh Aesthetic & Premium Textures',
    description: 'Professional replacement of old, worn or damaged sofa fabric with a fresh and premium finish.',
    features: [
      'Premium velvet, chenille, linen & jacquard fabrics',
      'Stain-resistant & pet-friendly material options',
      'Precision pattern matching & neat edge piping',
    ],
    icon: 'Sparkles',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'upholstery',
    number: '02',
    title: 'Upholstery',
    tagline: 'Masterful Tailoring & Craftsmanship',
    description: 'Restore the appearance and comfort of sofas with professional upholstery work.',
    features: [
      'Bespoke hand-tufted & buttoned detailing',
      'Complete strip-down and meticulous re-padding',
      'Flawless structural alignment and tensioning',
    ],
    icon: 'Scissors',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'frame-repair',
    number: '03',
    title: 'Frame Repair',
    tagline: 'Structural Strength & Longevity',
    description: 'Repair damaged or weakened sofa frames and restore structural strength.',
    features: [
      'Reinforcement of hardwood timber & joints',
      'Spring tie-up and webbing replacement',
      'Elimination of creaks, wobbles and sagging bases',
    ],
    icon: 'Hammer',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'foam-renewal',
    number: '04',
    title: 'Foam Renewal',
    tagline: 'Ergonomic Support & Resilient Plumpness',
    description: 'Replace old, compressed or uncomfortable foam to improve sofa comfort and support.',
    features: [
      'High-density 40+ density comfort foam layers',
      'Contoured ergonomic lumbar & seat support',
      'Restoration of original loft and soft rebound',
    ],
    icon: 'Feather',
    image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=800&q=80',
  },
];

export const BEFORE_AFTER_TRANSFORMATIONS: TransformationItem[] = [
  {
    id: 'transformation-01',
    number: '01',
    title: 'Vintage Floral (Phata Armrest) to Slate Blue Tufted Chesterfield',
    beforeLabel: 'BEFORE: Shredded Armrest & Hanging Webbing',
    afterLabel: 'AFTER: Slate Blue Diamond-Tufted Chesterfield',
    beforeDescription: 'Purana floral sofa — right armrest completely phata hua with exposed white cotton batting & burlap, torn bottom fascia hanging down, and worn dirty fabric.',
    afterDescription: 'Exact frame rebuilt, custom diamond deep button tufting on backrest & rolled arms, smooth single-cushion bench seating, and dark turned wooden legs.',
    serviceType: 'Fabric Change & Chesterfield Tufting',
    beforeImage: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80',
    afterImage: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'transformation-02',
    number: '02',
    title: 'Ripped Black Rexine (Exposed Foam) to Camel Tan Leatherette',
    beforeLabel: 'BEFORE: Giant Cushion Tear & Exposed Sponge',
    afterLabel: 'AFTER: Brand New Camel Tan Contoured Leatherette',
    beforeDescription: 'Black leatherette sofa with seat completely ripped open — massive chunks of yellow polyurethane sponge foam & cotton stuffing bursting out, with cracked peeled armrests.',
    afterDescription: 'Complete foam core replacement with 40D rebound sponge, wrapped in durable camel tan leatherette with vertical channeled backrest and puffy armrests.',
    serviceType: 'Leatherette Upholstery & Sponge Revival',
    beforeImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80',
    afterImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'transformation-03',
    number: '03',
    title: 'Stained & Sunken Frame to Royal Emerald Velvet',
    beforeLabel: 'BEFORE: Broken Springs, Sagging & Dark Stains',
    afterLabel: 'AFTER: Royal Emerald Velvet & Ergonomic Rebound',
    beforeDescription: 'Sunken base with broken timber framing, loose springs, severe bottom sagging, and heavy dark tea, coffee and grease stains across the old worn cloth.',
    afterDescription: 'Heavy-duty hardwood frame reinforcement, new high-tension cross webbing, 40D ergonomic high-density foam, and lush stain-resistant royal emerald velvet.',
    serviceType: 'Frame Reinforcement & Luxury Velvet',
    beforeImage: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1200&q=80',
    afterImage: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1200&q=80',
  },
];

export const WHY_CHOOSE_US: WhyChooseItem[] = [
  {
    id: 'focused',
    title: 'Focused on Sofa Restoration',
    description: 'Specialized exclusively in sofa repair, fabric change, upholstery craftsmanship, and foam revival.',
    iconName: 'Award',
  },
  {
    id: 'service-areas',
    title: 'Serving Delhi & Noida',
    description: 'Dedicated on-site inspection and swift pick-up and delivery services across Delhi and Noida.',
    iconName: 'MapPin',
  },
  {
    id: 'upholstery-craft',
    title: 'Professional Upholstery Work',
    description: 'Meticulous pattern alignment, precision stitching, and premium hand-tailored finishes on every piece.',
    iconName: 'CheckCircle2',
  },
  {
    id: 'comfort-finish',
    title: 'Attention to Finish & Comfort',
    description: 'Carefully balancing aesthetic elegance with ergonomic seating support and high-density foam renewal.',
    iconName: 'ShieldCheck',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'review-1',
    author: 'Rahul',
    location: 'Delhi',
    serviceUsed: 'Fabric Change & Foam Renewal',
    rating: 5,
    comment: 'Got the fabric changed and new high-density foam added to our 5-seater sofa. The finish is neat and the seating is very comfortable now. Great workmanship.',
    date: 'Recent Customer',
  },
  {
    id: 'review-2',
    author: 'Neha',
    location: 'Noida',
    serviceUsed: 'Upholstery & Frame Repair',
    rating: 5,
    comment: 'SF Sofa Centre repaired our wooden sofa frame that was sagging and reupholstered it in beige velvet. The sofa looks brand new and feels very sturdy.',
    date: 'Recent Customer',
  },
  {
    id: 'review-3',
    author: 'Amit',
    location: 'Delhi',
    serviceUsed: 'Sofa Upholstery & Cushion Renewal',
    rating: 5,
    comment: 'Prompt response on WhatsApp and clean execution on our L-shape sofa. Fabric stitching and cushion firmness are top notch.',
    date: 'Recent Customer',
  },
];

export const SERVICE_LOCATIONS = [
  {
    city: 'Delhi',
    tagline: 'Capital Region Coverage',
    description: 'Serving all major sectors & neighborhoods across South, Central, East, West & North Delhi.',
    highlights: ['South Delhi', 'East Delhi', 'West Delhi', 'North Delhi', 'Central Delhi'],
  },
  {
    city: 'Noida',
    tagline: 'NCR Hub Coverage',
    description: 'Serving all residential and commercial sectors across Noida & Greater Noida expressway corridors.',
    highlights: ['Sector 18 to 137', 'Noida Expressway', 'Central Noida', 'Sector 50 / 62 / 76 / 78', 'Greater Noida Link'],
  },
];
