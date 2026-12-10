import { siteContent } from "./site-content";

export const links = {
  github: siteContent.links.github,
  linkedin: siteContent.links.linkedin,
  email: `mailto:${siteContent.links.email}`,
  beacons: "https://beacons.ai/UltraRaptor",
};

export const resume = {
  sourceFile: "SohHongYu_Resume_title.pdf",
  downloadName: "Soh-Hong-Yu-Resume.pdf",
  downloadUrl: "/resume/download",
  documentUrl: "/resume/document",
  updated: "November 2026",
} as const;

export const experience = [
  {
    company: "AI Singapore",
    team: null,
    role: "Program and Partnership Associate",
    dates: "Oct 2026 → Oct 2026",
    summary: "Program and Partnership Associate at AI Singapore.",
    points: [],
    tech: [],
  },
  {
    company: "Government Technology Agency",
    team: "Cybersecurity Group",
    role: "Software Engineer",
    dates: "Apr 2023 → Jun 2024",
    summary: "Built cloud-security dashboards and reverse-IaC tooling.",
    points: [
      "Aggregated AWS and Azure security findings in React and Elasticsearch dashboards for cloud compliance analysis across government environments.",
      "Integrated Terraformer into an automated pipeline that turns deployed cloud resources into Terraform for security-policy scanning.",
    ],
    tech: [
      "React",
      "Elasticsearch",
      "AWS",
      "Azure",
      "Terraformer",
      "Terraform",
    ],
  },
  {
    company: "Ministry of Education",
    team: null,
    role: "Relief Corporate Support Officer",
    dates: "Sep 2021 → Nov 2022",
    summary: "Made recurring admin work take a lot less time.",
    points: [
      "Automated HR workflows with RPA and VBA, cutting processing time by 67%+ from about three hours to under one.",
      "Built PDF-processing and web tools for teacher evaluations and accessibility improvements for educators.",
    ],
    tech: ["RPA", "VBA", "PDF processing", "Web tools"],
  },
] as const;

export const education = [
  {
    school: "National University of Singapore",
    qualification: "Bachelor of Computing, Computer Science",
    dates: "Aug 2026 → May 2030 (expected)",
    details: [],
  },
  {
    school: "Singapore Polytechnic",
    qualification: "Diploma in Applied Artificial Intelligence and Analytics",
    dates: "Apr 2021 → Apr 2024",
    details: [
      "CGPA 3.97/4.00 · 15 Distinctions · 7 As",
      "Singapore Digital Scholarship · Director's Honour Roll",
    ],
  },
] as const;

export type Project = {
  id: string;
  name: string;
  number: string;
  label: string;
  displayLabel: string;
  year: number;
  archiveCategory: "AI & automation" | "Games & events" | "Data & ML" | "Tools";
  description: string;
  detail: string;
  tech: string[];
  status: string;
  github: string | null;
  website: string | null;
};

export const projects: Project[] = siteContent.featured_projects.map(
  (project, index) => {
    const isCurrent = "status" in project && project.status === "current";
    return {
      id: project.id,
      name: project.name,
      number: String(index + 1).padStart(2, "0"),
      label:
        project.highlight ??
        (isCurrent ? "CURRENTLY ON THE WORKBENCH" : "PROJECT"),
      displayLabel: project.highlight ?? project.category,
      year: project.year,
      archiveCategory: project.archive_category as Project["archiveCategory"],
      description: project.one_liner,
      detail: project.description ?? project.one_liner,
      tech: project.tech ?? project.tags ?? [],
      status: isCurrent ? "In progress" : (project.highlight ?? "Project"),
      github: project.github ?? null,
      website: project.website ?? null,
    };
  },
);

export const awards = [
  {
    award: "Generative AI champion",
    event: "PolyFinTech API 100",
    year: "2023",
    symbol: "trophy",
    detail:
      "Singen. Everyone built a chatbot. We built an AI video pipeline. The project that started it.",
    href: "https://github.com/UltraRaptorYT/Singen",
  },
  {
    award: "1st Runner-Up",
    event: "Singapore FinTech Festival",
    year: "2023",
    symbol: "medal",
    detail:
      "Singen. First runner-up at Singapore FinTech Festival 2023, following its Generative AI category win at PolyFinTech API 100.",
    href: "/#singen",
  },
  {
    award: "Best Pre-University Hack",
    event: "Hack&Roll",
    year: "2024",
    symbol: "bolt",
    detail:
      "A Brilliant Cobra Duel. Best Pre-University Hack at NUS Hack&Roll 2024.",
    href: "/#cobra-duel",
  },
  {
    award: "Best Pre-University Hack",
    event: "Hack&Roll",
    year: "2025",
    symbol: "bolt",
    detail:
      "Art-ificial Failure. Best Pre-University Hack at NUS Hack&Roll 2025.",
    href: "/#artificial-failure",
  },
  {
    award: "Most Entertaining Hack",
    event: "Hack&Roll",
    year: "2026",
    symbol: "spark",
    detail:
      "Shape Up! Most Entertaining Hack at NUS Hack&Roll 2026. Sometimes the goal is to make the room have a good time.",
    href: "/#shape-up",
  },
  {
    award: "Challenge winner",
    event: "LifeHack · Rezolve AI Consumerism",
    year: "2026",
    symbol: "trophy",
    detail:
      "PickMe won the Rezolve AI Consumerism Challenge at LifeHack 2026. Stress-testing product content for a world where AI agents do the shopping.",
    href: "#pickme",
  },
  {
    award: "2nd Place",
    event: "SMU LegalTech",
    year: "2026",
    symbol: "medal",
    detail:
      "L.A.R.P. Tracing regulatory changes through an organisation. A judge-endorsed result.",
    href: "#larp",
  },
] as const;
