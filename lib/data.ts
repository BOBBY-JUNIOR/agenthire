import {
  BadgeCheck,
  Briefcase,
  GraduationCap,
  KeyRound,
  Lock,
  ShieldCheck,
  Sparkles,
  UserRound
} from "lucide-react";

export type Credential = {
  id: string;
  title: string;
  issuer: string;
  type: "Education" | "Work" | "Skills" | "Identity";
  verified: boolean;
  locked?: boolean;
  shared: boolean;
  claims: string[];
};

export type Activity = {
  id: string;
  time: string;
  title: string;
  detail: string;
  status: "Pending" | "Submitted" | "Interview";
};

export type Application = {
  id: string;
  alias: string;
  role: string;
  company: string;
  match: number;
  received: string;
  verifiedClaims: string[];
  withheld: string[];
  questions: string[];
};

export const candidateProfile = {
  name: "Ari Bello",
  alias: "Candidate AX-19",
  did: "did:t3n:sandbox:8f71...42ac",
  role: "Senior Frontend Engineer",
  photo: "AB",
  location: "Remote"
};

export const credentials: Credential[] = [
  {
    id: "edu-bsc-cs",
    title: "BSc Computer Science",
    issuer: "University of Lagos",
    type: "Education",
    verified: true,
    shared: true,
    claims: ["Degree", "Institution", "Graduation year"]
  },
  {
    id: "work-frontend",
    title: "4 years product engineering",
    issuer: "Hashstack Labs",
    type: "Work",
    verified: true,
    shared: true,
    claims: ["Role", "Duration", "Impact"]
  },
  {
    id: "skills-react",
    title: "React, TypeScript, Next.js",
    issuer: "T3N Skills Oracle",
    type: "Skills",
    verified: true,
    shared: true,
    claims: ["React", "TypeScript", "Next.js", "Testing"]
  },
  {
    id: "id-doc",
    title: "Government ID Document",
    issuer: "Identity issuer",
    type: "Identity",
    verified: true,
    locked: true,
    shared: false,
    claims: ["Legal name", "Document number", "Date of birth"]
  }
];

export const activityFeed: Activity[] = [
  {
    id: "a1",
    time: "09:41",
    title: "Found 3 matching jobs",
    detail: "Agent matched verified skills against senior frontend roles.",
    status: "Pending"
  },
  {
    id: "a2",
    time: "09:43",
    title: "Preparing Flutterwave application",
    detail: "Cover letter drafted from verified product engineering claims.",
    status: "Pending"
  },
  {
    id: "a3",
    time: "09:44",
    title: "Submitting Education VC",
    detail: "Shared degree claim through selective disclosure contract.",
    status: "Submitted"
  },
  {
    id: "a4",
    time: "09:44",
    title: "Withheld private fields",
    detail: "Passport, home address, ID number, and date of birth stayed locked.",
    status: "Submitted"
  },
  {
    id: "a5",
    time: "10:06",
    title: "Interview window proposed",
    detail: "Employer received verified claims and requested a screening slot.",
    status: "Interview"
  }
];

export const applications: Application[] = [
  {
    id: "app-101",
    alias: "Candidate AX-19",
    role: "Senior Frontend Engineer",
    company: "Flutterwave",
    match: 94,
    received: "14 minutes ago",
    verifiedClaims: [
      "BSc Computer Science",
      "4 years product engineering",
      "React and TypeScript verified",
      "Security training complete"
    ],
    withheld: ["Full name", "Address", "ID number", "Passport"],
    questions: [
      "Describe a time you improved a complex React performance bottleneck.",
      "How would you design a privacy-preserving application review flow?",
      "What tradeoffs would you make between SSR and client rendering for a dashboard?"
    ]
  },
  {
    id: "app-102",
    alias: "Candidate KP-04",
    role: "AI Product Engineer",
    company: "Paystack",
    match: 88,
    received: "32 minutes ago",
    verifiedClaims: [
      "3 years AI tooling",
      "Next.js production experience",
      "Prompt evaluation workflow",
      "Bachelor degree verified"
    ],
    withheld: ["Home address", "Date of birth", "Government ID"],
    questions: [
      "How would you evaluate generated cover letters for factual accuracy?",
      "Explain how you would secure API keys in a Vercel-hosted app.",
      "What product metric would you track for an AI job application agent?"
    ]
  }
];

export const jobMatches = [
  {
    company: "Flutterwave",
    role: "Senior Frontend Engineer",
    score: 94,
    stack: "Next.js, React, design systems",
    disclosure: ["Education VC", "Work History VC", "Skills VC"]
  },
  {
    company: "Moniepoint",
    role: "Product Engineer",
    score: 89,
    stack: "TypeScript, Node, privacy tooling",
    disclosure: ["Work History VC", "Skills VC"]
  },
  {
    company: "Andela",
    role: "AI Platform Engineer",
    score: 86,
    stack: "LLM apps, evaluations, frontend infra",
    disclosure: ["Education VC", "Skills VC"]
  }
];

export const statCards = [
  { label: "Private fields blocked", value: "12", icon: Lock },
  { label: "Verified claims shared", value: "37", icon: BadgeCheck },
  { label: "T3N audits written", value: "118", icon: ShieldCheck },
  { label: "Agent actions today", value: "24", icon: Sparkles }
];

export const credentialIcons = {
  Education: GraduationCap,
  Work: Briefcase,
  Skills: Sparkles,
  Identity: KeyRound
};

export const statusStyles = {
  Pending: "border-amberline/30 bg-amberline/10 text-amber-200",
  Submitted: "border-electric/[0.35] bg-electric/10 text-blue-200",
  Interview: "border-verified/[0.35] bg-verified/10 text-emerald-200"
};

export const verificationRecord = {
  issuerDid: "did:t3n:sandbox:issuer:72bc...190a",
  credentialType: "Skills VC",
  issuanceDate: "2026-06-10",
  status: "Verified",
  subject: "Candidate alias AX-19",
  visibleClaims: ["React", "TypeScript", "Next.js", "Secure data handling"],
  hiddenClaims: ["Legal name", "Address", "Government ID", "Date of birth"],
  icon: UserRound
};
