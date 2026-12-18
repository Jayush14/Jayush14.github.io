
/**
 * Beyond Code Data
 * Personal interests, hobbies, and life outside engineering
 * Images should be placed in /public/images/gallery/
 */

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: 'motorcycle' | 'travel' | 'building' | 'other';
}

export const beyondCode: GalleryItem[] = [
  // ============ MOTORCYCLES ============

  {
    id: "ride-1",
    src: "/images/gallery/ride-1.webp",
    alt: "Motorcycle on an open road surrounded by scenic landscapes",
    caption: "Finding freedom on two wheels",
    category: "motorcycle",
  },
  {
    id: "ride-2",
    src: "/images/gallery/ride-2.webp",
    alt: "Motorcyclists riding together on a scenic highway",
    caption: "Weekend rides and endless roads",
    category: "motorcycle",
  },
  {
    id: "ride-3",
    src: "/images/gallery/ride-3.webp",
    alt: "Group of motorcycle riders gathered during a road trip",
    caption: "Jainzees — more than just a riding community",
    category: "motorcycle",
  },

  // ============ EXPLORING & TRAVEL ============

  {
    id: "travel-1",
    src: "/images/gallery/travel-1.webp",
    alt: "Winding mountain road surrounded by green hills",
    caption: "Taking the longer, more scenic route",
    category: "travel",
  },
  {
    id: "travel-2",
    src: "/images/gallery/travel-2.webp",
    alt: "Scenic landscape captured during a road trip",
    caption: "Collecting places, not just miles",
    category: "travel",
  },
  {
    id: "travel-3",
    src: "/images/gallery/travel-3.webp",
    alt: "Beautiful destination discovered while exploring",
    caption: "There's always somewhere new to explore",
    category: "travel",
  },

  // ============ BUILDING & CREATING ============

  {
    id: "building-1",
    src: "/images/gallery/building-1.webp",
    alt: "Developer workspace with code open on a monitor",
    caption: "Turning ideas into things people can use",
    category: "building",
  },
  {
    id: "building-2",
    src: "/images/gallery/building-2.webp",
    alt: "Laptop displaying a software product dashboard",
    caption: "Building Passo, one feature at a time",
    category: "building",
  },
  {
    id: "building-3",
    src: "/images/gallery/building-3.webp",
    alt: "E-commerce product workspace with wooden educational toys",
    caption: "A little entrepreneurship with Little Ramp",
    category: "building",
  },

  // ============ LEARNING & GROWING ============

  {
    id: "other-1",
    src: "/images/gallery/other-1.webp",
    alt: "Notebook with programming notes and problem-solving sketches",
    caption: "Always learning, always getting better",
    category: "other",
  },
];
