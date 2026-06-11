export type ParsedResume = {
  skills: string[];
  education: string[];
  experience: string[];
};

export type JobMatchResult = {
  score: number;
  reasoning: string;
  matchedClaims: string[];
};

type GlmMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

async function callGlm(messages: GlmMessage[]) {
  const apiKey = process.env.NEXT_PUBLIC_GLM_API_KEY;

  if (!apiKey) {
    return null;
  }

  const response = await fetch("https://open.bigmodel.cn/api/paas/v4/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: "glm-4-flash",
      messages,
      temperature: 0.35
    }),
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error(`GLM request failed with status ${response.status}`);
  }

  const data = (await response.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };

  return data.choices?.[0]?.message?.content ?? null;
}

export async function parseResume(rawText: string): Promise<ParsedResume> {
  const result = await callGlm([
    {
      role: "system",
      content: "Parse resumes into compact JSON with skills, education, and experience arrays."
    },
    { role: "user", content: rawText }
  ]);

  if (result) {
    try {
      return JSON.parse(result) as ParsedResume;
    } catch {
      return demoParsedResume;
    }
  }

  return demoParsedResume;
}

export async function matchJobs(
  profile: ParsedResume,
  jobDescription: string
): Promise<JobMatchResult> {
  const result = await callGlm([
    {
      role: "system",
      content:
        "Return JSON with score, reasoning, and matchedClaims for a privacy-preserving job match."
    },
    {
      role: "user",
      content: JSON.stringify({ profile, jobDescription })
    }
  ]);

  if (result) {
    try {
      return JSON.parse(result) as JobMatchResult;
    } catch {
      return demoJobMatch;
    }
  }

  return demoJobMatch;
}

export async function generateInterviewQuestions(
  verifiedSkills: string[],
  jobRole: string
): Promise<string[]> {
  const result = await callGlm([
    {
      role: "system",
      content: "Generate exactly 5 practical interview questions from verified skills."
    },
    {
      role: "user",
      content: JSON.stringify({ verifiedSkills, jobRole })
    }
  ]);

  if (result) {
    try {
      const parsed = JSON.parse(result) as string[];
      return parsed.slice(0, 5);
    } catch {
      return demoQuestions;
    }
  }

  return demoQuestions;
}

export async function generateCoverLetter(
  profile: ParsedResume,
  jobDescription: string
): Promise<string> {
  const result = await callGlm([
    {
      role: "system",
      content:
        "Write a concise cover letter that only relies on verified or candidate-authorized claims."
    },
    {
      role: "user",
      content: JSON.stringify({ profile, jobDescription })
    }
  ]);

  return result ?? demoCoverLetter;
}

const demoParsedResume: ParsedResume = {
  skills: ["React", "TypeScript", "Next.js", "Testing", "Privacy UX"],
  education: ["BSc Computer Science"],
  experience: ["4 years product engineering", "Design systems", "Fintech dashboards"]
};

const demoJobMatch: JobMatchResult = {
  score: 94,
  reasoning:
    "The verified frontend, privacy, and fintech dashboard claims strongly match the role requirements.",
  matchedClaims: ["React", "TypeScript", "Next.js", "BSc Computer Science"]
};

const demoQuestions = [
  "Describe a React architecture decision you made for a high-trust workflow.",
  "How would you prove a candidate is qualified without exposing private identity fields?",
  "What testing strategy would you use for an application submission flow?",
  "How do you handle sensitive API keys in a Next.js deployment?",
  "What tradeoffs would you make when designing real-time dashboard updates?"
];

const demoCoverLetter =
  "I am excited to apply for this role because my verified credentials show production experience with React, TypeScript, Next.js, and privacy-first product workflows. I have shipped fintech dashboards, improved design systems, and worked on secure user experiences where trust and speed both matter. AgentHire is sharing only the claims authorized for this application while keeping private identity fields protected.";
