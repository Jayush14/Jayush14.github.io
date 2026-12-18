
/**
 * Experience Data
 * Professional work history with expandable detail cards
 */

export interface Experience {
  id: string;
  company: string;
  role: string;
  duration: string;
  current: boolean;
  location: string;
  achievements: string[];
  techStack: string[];
  description: string;
}

export const experience: Experience[] = [
  {
    id: "hcl",
    company: "HCL Software",
    role: "Software Engineer II",
    duration: "Aug 2024 – Present",
    current: true,
    location: "Bengaluru, India",

    achievements: [
      "Designed, developed, and maintained 10+ software modules for HCL BigFix, contributing to enterprise-grade product functionality using Go and React.js.",
      
      "Improved PostgreSQL query performance through indexing and query optimization, reducing database query latency by approximately 60%.",
      
      "Developed and enhanced RESTful APIs in Go, implementing request validation, database operations, and efficient backend processing.",
      
      "Built an internal CLI-based frontend code review tool to streamline code review workflows and improve code quality, adopted by 50+ engineers.",
      
      "Worked on asynchronous processing, concurrency, and backend optimization to improve application performance and reliability.",
      
      "Collaborated with cross-functional engineering teams through code reviews, Git-based workflows, debugging, and feature development."
    ],

    techStack: [
      "Go",
      "React.js",
      "JavaScript",
      "PostgreSQL",
      "REST APIs",
      "Git",
      "Concurrency",
      "SQL",
      "CLI Tools"
    ],

    description: `As a Software Engineer II at HCL Software, I work on HCL BigFix, an enterprise endpoint management and automation platform.

My work spans backend development, frontend engineering, database optimization, and developer productivity. I have contributed to the development and maintenance of 10+ software modules, building backend functionality using Go and developing frontend features using React.js.

On the backend, I develop RESTful APIs, implement request validation, handle database operations, and work with concurrency and asynchronous processing to build efficient and reliable services.

One of my key contributions was optimizing PostgreSQL queries through indexing and query improvements, resulting in approximately 60% reduction in query latency.

I also developed an internal CLI-based frontend code review tool that streamlined the code review process and was adopted by 50+ engineers.

Beyond feature development, I actively participate in code reviews, debugging, and collaborative engineering practices to maintain code quality and improve development workflows.`
  },

  {
    id: "maq",
    company: "MAQ Software",
    role: "Software Engineering Intern",
    duration: "Jan 2024 – Jul 2024",
    current: false,
    location: "Mumbai, India",

    achievements: [
      "Worked on data analytics and business intelligence solutions using Power BI and SQL.",
      
      "Developed and optimized SQL queries to extract, transform, and analyze structured datasets.",
      
      "Worked with Microsoft Azure services as part of data and analytics workflows.",
      
      "Built interactive Power BI dashboards and reports to transform raw data into actionable business insights.",
      
      "Collaborated with team members to understand business requirements, analyze datasets, and deliver reporting solutions."
    ],

    techStack: [
      "SQL",
      "Power BI",
      "Microsoft Azure",
      "Data Analytics",
      "Data Visualization"
    ],

    description: `During my six-month internship at MAQ Software in Mumbai, I worked on data analytics and business intelligence solutions.

My primary responsibilities involved working with SQL for data extraction, transformation, and analysis, along with building interactive dashboards and reports using Power BI.

I also gained hands-on exposure to Microsoft Azure and cloud-based data workflows.

This experience strengthened my understanding of data processing, analytical problem-solving, and translating business requirements into meaningful technical solutions.`
  }
];
