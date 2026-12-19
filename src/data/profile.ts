/**
 * Profile Data
 * Single source of truth for all personal/brand information
 * Update this file when your details change
 */

export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
  twitter?: string;
}

export interface AboutPillars {
  engineering: string;
  building: string;
  learning: string;
  exploring: string;
}

export interface Profile {
  name: string;
  role: string;
  location: string;
  introduction: string;
  tagline: string;
  social: SocialLinks;
  resumeUrl: string;
  about: AboutPillars;
}

export const profile: Profile = {
  name: "Ayush Jain",
  role: "Software Engineer",
  location: "Bengaluru, India",
  introduction: "I build software that solves real problems.",
  tagline: "Software Engineer focused on backend engineering, full-stack development and building products that matter.",
  social: {
    github: "https://github.com/Jayush14",
    linkedin: "https://linkedin.com/in/jayush14",
    email: "jain.ayush2738@gmail.com", // TODO: Replace with actual email
  },
  resumeUrl: "/resume/Ayush_jain_resume.pdf",
  about: {
    engineering: "Backend, APIs and system design.",
    building: "Side projects and independent products.",
    learning: "DSA, Go and system design.",
    exploring: "Motorcycles, travel and adventures.",
  },
};