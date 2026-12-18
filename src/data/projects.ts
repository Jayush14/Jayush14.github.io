
/**
 * Projects Data
 * Featured products, platforms, and engineering projects
 */

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectLinks {
  caseStudy?: string;
  github?: string;
  live?: string;
}

export interface Project {
  id: string;
  name: string;
  category: string;
  description: string;
  longDescription: string;
  thumbnail: string;
  images: string[];
  techStack: string[];
  metrics: ProjectMetric;
  links: ProjectLinks;
  featured: boolean;
  year: string;
}

export const projects: Project[] = [

  // ============ FEATURED PROJECTS ============

  {
    id: "passo",
    name: "Passo",
    category: "AI / Full Stack Product",

    description:
      "An AI-powered career intelligence platform that helps professionals discover relevant opportunities, identify skill gaps, and build personalized roadmaps for their next career move.",

    longDescription: `Passo is a career intelligence platform designed to make job switching more structured, data-driven, and actionable.

The idea behind Passo is simple: instead of endlessly browsing job portals and applying randomly, professionals should understand where they currently stand, what their target roles demand, and what they need to improve to get there.

The platform compares a user's current professional profile with their target role, identifies skill gaps, analyzes job-market requirements, and helps generate personalized learning roadmaps.

One of the key components is a browser extension that extracts job descriptions and relevant metadata directly from platforms like LinkedIn and Naukri.

Extracted job data flows through a batch-processing pipeline that combines deterministic data extraction with LLM-powered processing. The system normalizes and organizes job information for further analysis.

The backend is built with Go, while the frontend uses React. SQL-based data storage and Docker support the application infrastructure. LLM integrations power intelligent job analysis and career recommendations.

Key engineering components:

- Browser extension for extracting job information from LinkedIn and Naukri.
- Batch-processing pipeline combining structured extraction and LLM calls.
- Job description normalization and structured data storage.
- Current-profile versus target-role comparison.
- Skill-gap identification and job-market analysis.
- Personalized learning roadmap generation based on target roles and available learning time.

Passo is an ongoing project focused on combining software engineering, automation, and AI to solve a real-world career development problem.`,

    thumbnail: "src/assets/images/projects/passo-1.png",

    images: [
      "src/assets/images/projects/passo-1.png",
      "src/assets/images/projects/passo-2.png",
      "src/assets/images/projects/passo-3.png"
    ],

    techStack: [
      "Go",
      "React",
      "JavaScript",
      "SQL",
      "Docker",
      "LLMs",
      "OpenAI API",
      "Gemini API",
      "Browser Extensions"
    ],

    metrics: {
      label: "Development Status",
      value: "In Progress"
    },

    links: {
      github: "https://github.com/Jayush14/Passo"
    },

    featured: true,
    year: "Ongoing"
  },

  {
    id: "little-ramp",
    name: "Little Ramp",
    category: "E-commerce / Entrepreneurship",

    description:
      "A Montessori-inspired toy e-commerce platform built to make thoughtfully curated, educational wooden toys accessible to parents of children aged 0–6 years.",

    longDescription: `Little Ramp is an e-commerce venture focused on thoughtfully curated Montessori-inspired educational toys for young children.

The goal is to make learning through play more accessible by bringing together wooden toys, educational activities, puzzles, and developmental products that encourage curiosity, creativity, and independent learning.

I built the platform from the ground up, working across frontend development, backend engineering, database design, payment integration, and product management.

The frontend is built using React with Redux Toolkit for state management and Tailwind CSS for styling.

The backend uses Node.js and Express.js, with MongoDB and Mongoose for data persistence. Cloudinary handles product image storage and management, while Razorpay provides payment processing.

The platform includes:

- Product catalog with detailed product information.
- Product categorization and age-based discovery.
- Shopping cart and checkout workflows.
- Razorpay payment integration.
- User authentication and protected account functionality.
- Admin functionality for managing products and orders.
- Product reviews and ratings.
- Coupon and discount management.
- Cloudinary-based product image management.

Beyond engineering, I have also worked on the business side of Little Ramp, including product curation, pricing, marketing, Instagram growth, customer feedback, and offline flea-market sales.

Little Ramp represents my experience building and operating an end-to-end e-commerce product while combining software engineering with entrepreneurship.`,

    thumbnail: "src/assets/images/projects/little-ramp-2.png",

    images: [
      "src/assets/images/projects/little-ramp-1.png",
      "src/assets/images/projects/little-ramp-2.png",
      "src/assets/images/projects/little-ramp-3.png",
      "src/assets/images/projects/little-ramp-4.png"
    ],

    techStack: [
      "React",
      "Redux Toolkit",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Tailwind CSS",
      "Cloudinary",
      "Razorpay",
      "REST APIs"
    ],

    metrics: {
      label: "Project Type",
      value: "Live E-commerce Platform"
    },

    links: {
      live: "https://littleramp.com"
    },

    featured: true,
    year: "Live"
  }
];
