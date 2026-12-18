/**
 * Education & Recognition Data
 * Academic background and professional recognitions
 */

export interface Education {
  degree: string;
  institution: string;
  location: string;
  year: string;
  honors: string;
  relevantCoursework?: string[];
}

export interface Recognition {
  title: string;
  issuer: string;
  year: string;
  description?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  credentialId?: string;
  url?: string;
}

export const education: Education = {
  degree: "B.Tech Computer Science & Engineering",
  institution: "National Institute of Technology (NIT) Bhopal",
  location: "Bhopal, India",
  year: "2024",
  honors: "CGPA: 8.0/10",
  relevantCoursework: [
    "Data Structures & Algorithms",
    "Operating Systems",
    "Computer Networks",
    "Database Management Systems",
    "Software Engineering",
    "System Design",
    "Machine Learning Basics",
  ],
};

export const recognitions: Recognition[] = [
  {
    title: "Excellence Award",
    issuer: "HCL Software",
    year: "2025",
    description: "Recognized for outstanding contribution to backend performance optimization, achieving 60% latency reduction across core APIs.",
  },
  {
    title: "Innovation Challenge Winner",
    issuer: "HCL Software",
    year: "2025",
    description: "First place in internal innovation challenge for proposing and prototyping a developer productivity analytics platform (precursor to Passo).",
  },
  {
    title: "Hackathon Winner",
    issuer: "NIT Bhopal",
    year: "2022",
    description: "Won 24-hour hackathon with a team of 4, building a real-time collaboration tool for remote pair programming.",
  },
];

export const certifications: Certification[] = [
  // {
  //   name: "AWS Certified Cloud Practitioner",
  //   issuer: "Amazon Web Services",
  //   year: "2024",
  //   credentialId: "ABC123XYZ",
  //   url: "https://aws.amazon.com/certification/certified-cloud-practitioner/",
  // },
  // {
  //   name: "Go Professional Certification",
  //   issuer: "Go Training",
  //   year: "2023",
  //   credentialId: "GO-PRO-456",
  //   url: "https://gotraining.example.com/cert/GO-PRO-456",
  // },
  // {
  //   name: "React Advanced Patterns",
  //   issuer: "Frontend Masters",
  //   year: "2023",
  //   url: "https://frontendmasters.com/courses/advanced-react-patterns/",
  // },
];