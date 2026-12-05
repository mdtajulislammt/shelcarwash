import ceramicPorscheMacan from '@/assets/images/work/ceramic-porsche-macan.webp';
import ceramicTesla from '@/assets/images/work/ceramic-tesla.webp';
import ceramicVwAlltrack from '@/assets/images/work/ceramic-vw-alltrack.webp';
import engineAfter from '@/assets/images/work/engine-after.webp';
import engineBayClean from '@/assets/images/work/engine-bay-clean.webp';
import engineBayDetail from '@/assets/images/work/engine-bay-detail.webp';
import engineBefore from '@/assets/images/work/engine-before.webp';
import exteriorAudiQ7 from '@/assets/images/work/exterior-audi-q7.webp';
import exteriorCybertruckWash from '@/assets/images/work/exterior-cybertruck-wash.webp';
import exteriorEscalade from '@/assets/images/work/exterior-escalade.webp';
import exteriorHondaCivic from '@/assets/images/work/exterior-honda-civic.webp';
import exteriorPickup from '@/assets/images/work/exterior-pickup.webp';
import exteriorSuvWash from '@/assets/images/work/exterior-suv-wash.webp';
import heroWaxMercedes from '@/assets/images/work/hero-wax-mercedes.webp';
import interiorExtractor from '@/assets/images/work/interior-extractor.webp';
import interiorRearAfter from '@/assets/images/work/interior-rear-after.webp';
import interiorSeatAfter from '@/assets/images/work/interior-seat-after.webp';
import interiorSeatBefore from '@/assets/images/work/interior-seat-before.webp';
import waxMercedesSclass from '@/assets/images/work/wax-mercedes-sclass.webp';
import waxPorsche911 from '@/assets/images/work/wax-porsche-911.webp';

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  category: string;
  beforeUrl: string;
  afterUrl: string;
}

export interface WorkPhoto {
  id: string;
  src: string;
  alt: string;
  category: string;
  caption: string;
}

export const BEFORE_AFTER_GALLERY: GalleryItem[] = [
  {
    id: 'interior',
    title: 'Interior Deep Clean — Fabric Seat Extraction',
    description:
      'Stained cloth seats extracted and restored, with the cabin, consoles, and touch points cleaned back to a fresh finish.',
    category: 'Interior Deep Clean',
    beforeUrl: interiorSeatBefore,
    afterUrl: interiorSeatAfter,
  },
  {
    id: 'engine',
    title: 'Toyota Hybrid — Engine Bay Steam & Dressing',
    description:
      'Road film and grime steamed out of the engine bay, leaving covers, plastics, and metal cleaned and dressed.',
    category: 'Engine Bay Detail',
    beforeUrl: engineBefore,
    afterUrl: engineAfter,
  },
];

export const WORK_GALLERY: WorkPhoto[] = [
  {
    id: 'wax-mercedes-polish',
    src: heroWaxMercedes,
    alt: 'Constant Clean detailer machine-polishing the trunk of a black Mercedes-Benz',
    category: 'Wax & Polish',
    caption: 'Machine polish on a black Mercedes-Benz',
  },
  {
    id: 'wax-porsche-911',
    src: waxPorsche911,
    alt: 'Silver Porsche 911 after wax and polish, parked in a driveway',
    category: 'Wax & Polish',
    caption: 'Silver Porsche 911 after wax and polish',
  },
  {
    id: 'wax-mercedes-sclass',
    src: waxMercedesSclass,
    alt: 'Black Mercedes-Benz S-Class being hand-wiped after a wax and polish in a driveway',
    category: 'Wax & Polish',
    caption: 'Mercedes-Benz S-Class wipe-down after polish',
  },
  {
    id: 'ceramic-tesla',
    src: ceramicTesla,
    alt: 'White Tesla in a driveway after ceramic coating',
    category: 'Ceramic Coating',
    caption: 'White Tesla after ceramic coating',
  },
  {
    id: 'ceramic-vw-alltrack',
    src: ceramicVwAlltrack,
    alt: 'Grey Volkswagen Alltrack parked on a driveway after ceramic coating',
    category: 'Ceramic Coating',
    caption: 'Volkswagen Alltrack after ceramic coating',
  },
  {
    id: 'ceramic-porsche-macan',
    src: ceramicPorscheMacan,
    alt: 'Red Porsche Macan after ceramic coating, parked at the curb',
    category: 'Ceramic Coating',
    caption: 'Porsche Macan after ceramic coating',
  },
  {
    id: 'exterior-escalade',
    src: exteriorEscalade,
    alt: 'Glossy black Cadillac Escalade after an exterior detail',
    category: 'Exterior Detailing',
    caption: 'Cadillac Escalade after exterior detailing',
  },
  {
    id: 'exterior-audi-q7',
    src: exteriorAudiQ7,
    alt: 'White Audi Q7 after an exterior detail, parked in a driveway',
    category: 'Exterior Detailing',
    caption: 'Audi Q7 after exterior detailing',
  },
  {
    id: 'exterior-honda-civic',
    src: exteriorHondaCivic,
    alt: 'Blue Honda Civic after an exterior detail, parked on a tree-lined street',
    category: 'Exterior Detailing',
    caption: 'Honda Civic after exterior detailing',
  },
  {
    id: 'exterior-pickup',
    src: exteriorPickup,
    alt: 'White pickup truck after an exterior detail, parked in a lot',
    category: 'Exterior Detailing',
    caption: 'Pickup truck after exterior detailing',
  },
  {
    id: 'exterior-cybertruck-wash',
    src: exteriorCybertruckWash,
    alt: 'Tesla Cybertruck covered in wash foam during a mobile exterior wash',
    category: 'Exterior Detailing',
    caption: 'Cybertruck foam wash in progress',
  },
  {
    id: 'exterior-suv-wash',
    src: exteriorSuvWash,
    alt: 'Constant Clean detailer pressure-washing a black Audi SUV in a driveway',
    category: 'Exterior Detailing',
    caption: 'Mobile wash on a black Audi SUV',
  },
  {
    id: 'interior-extractor',
    src: interiorExtractor,
    alt: 'Extractor on a rear cloth seat during an interior deep clean',
    category: 'Interior Deep Clean',
    caption: 'Seat extraction during an interior detail',
  },
  {
    id: 'interior-rear-after',
    src: interiorRearAfter,
    alt: 'Cleaned rear cloth seat and door panel after an interior deep clean',
    category: 'Interior Deep Clean',
    caption: 'Rear seat and door after interior cleaning',
  },
  {
    id: 'engine-bay-detail',
    src: engineBayDetail,
    alt: 'Cleaned Toyota hybrid engine bay after steam cleaning and dressing',
    category: 'Engine Bay Detail',
    caption: 'Toyota hybrid engine bay after detailing',
  },
  {
    id: 'engine-bay-clean',
    src: engineBayClean,
    alt: 'Close-up of a cleaned Toyota hybrid engine cover and components',
    category: 'Engine Bay Detail',
    caption: 'Engine cover and bay after steam cleaning',
  },
];
