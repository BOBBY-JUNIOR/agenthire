# AgentHire

AgentHire is a full-stack AI recruitment agent demo built with Next.js 14, TypeScript, and Tailwind CSS. Candidates store credentials once, authorize selective disclosure, and let an AI agent apply to roles while employers receive only verified claims.

## What is included

- Landing page with the privacy moment visual.
- Candidate vault dashboard with credential sharing toggles.
- Agent activity feed with live animation.
- Job application flow with cover letter review and disclosure selection.
- Employer dashboard showing verified claims and withheld data.
- Public VC verification page at `/verify/[vcId]`.
- `lib/glm.ts` for GLM-5 compatible calls using `glm-4-flash`.
- `lib/agent.ts` with a typed T3 ADK boundary and demo implementation.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment

Create `.env.local`:

```bash
NEXT_PUBLIC_GLM_API_KEY=
T3_WALLET_PRIVATE_KEY=
T3_RPC_URL=
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

The app runs without keys by using demo responses. Add keys when you want live API behavior.

## GLM setup

`lib/glm.ts` calls:

```text
https://open.bigmodel.cn/api/paas/v4/chat/completions
model: glm-4-flash
```

Functions included:

- `parseResume(rawText)`
- `matchJobs(profile, jobDescription)`
- `generateInterviewQuestions(verifiedSkills, jobRole)`
- `generateCoverLetter(profile, jobDescription)`

## T3 ADK setup notes

The requested npm package `@terminal3/adk` was not available from the public npm registry during this build. To keep the hackathon demo buildable, `lib/agent.ts` defines the integration boundary and ships a sandbox/demo adapter for:

- `client.tenant.claim()`
- `client.maps.set()`
- `client.contracts.execute()`
- VC issuance and selective disclosure simulation
- audit log IDs for every application submission

When the hackathon provides the live SDK package, replace the internals of `createAgentClient()` in `lib/agent.ts` with the real T3 ADK client while keeping the exported functions stable.

## Claim sandbox tokens

1. Open the Terminal 3 Network hackathon sandbox portal.
2. Create or import a wallet for the demo tenant.
3. Claim sandbox tokens for a candidate tenant and an employer tenant.
4. Put the provided RPC URL in `T3_RPC_URL`.
5. Put the demo wallet private key in `T3_WALLET_PRIVATE_KEY`.
6. Run `npm run dev` and test the candidate apply flow.

## Deploy to Vercel

1. Push this folder to a Git repository.
2. Import the repo in Vercel.
3. Set the environment variables above in Project Settings.
4. Deploy with the default Next.js settings.

The project targets Vercel free tier and avoids external server requirements.
