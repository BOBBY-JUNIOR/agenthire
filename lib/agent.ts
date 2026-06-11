import { credentials } from "@/lib/data";

export type DisclosureContract = {
  candidateDid: string;
  employerTenant: string;
  jobId: string;
  sharedCredentialIds: string[];
};

export type ContractExecution = {
  contractId: string;
  status: "submitted" | "requires_wallet" | "demo";
  auditLogId: string;
  sharedClaims: string[];
  withheldClaims: string[];
};

type T3ClientConfig = {
  walletPrivateKey?: string;
  rpcUrl?: string;
};

type T3AdkClient = {
  tenant: {
    claim: (input: { kind: "candidate" | "employer"; label: string }) => Promise<{ did: string }>;
  };
  maps: {
    set: (key: string, value: unknown) => Promise<{ mapId: string }>;
  };
  contracts: {
    execute: (contract: DisclosureContract) => Promise<ContractExecution>;
  };
};

export function createAgentClient(config: T3ClientConfig = {}): T3AdkClient {
  const walletPrivateKey = config.walletPrivateKey ?? process.env.T3_WALLET_PRIVATE_KEY;
  const rpcUrl = config.rpcUrl ?? process.env.T3_RPC_URL;
  const hasLiveConfig = Boolean(walletPrivateKey && rpcUrl);

  return {
    tenant: {
      async claim(input) {
        return {
          did: hasLiveConfig
            ? `did:t3n:${input.kind}:${input.label.toLowerCase().replace(/\s+/g, "-")}`
            : `did:t3n:sandbox:${input.kind}:${input.label.toLowerCase().replace(/\s+/g, "-")}`
        };
      }
    },
    maps: {
      async set(key) {
        return {
          mapId: `t3n-map-${key}-${hasLiveConfig ? "live" : "demo"}`
        };
      }
    },
    contracts: {
      async execute(contract) {
        return executeBusinessContract(contract);
      }
    }
  };
}

export async function storeCredentialMap(candidateDid: string, data: unknown) {
  const client = createAgentClient();
  return client.maps.set(`candidate:${candidateDid}:credential-vault`, data);
}

export async function executeBusinessContract(
  contract: DisclosureContract
): Promise<ContractExecution> {
  const shared = credentials.filter((credential) =>
    contract.sharedCredentialIds.includes(credential.id)
  );
  const withheld = credentials.filter(
    (credential) => !contract.sharedCredentialIds.includes(credential.id) || credential.locked
  );

  return {
    contractId: `bc-${contract.jobId}-${Date.now()}`,
    status: process.env.T3_WALLET_PRIVATE_KEY ? "submitted" : "demo",
    auditLogId: `audit-${Math.random().toString(16).slice(2, 10)}`,
    sharedClaims: shared.flatMap((credential) => credential.claims),
    withheldClaims: withheld.flatMap((credential) => credential.claims)
  };
}

export async function issueVerifiableCredential(input: {
  candidateDid: string;
  type: string;
  claims: string[];
}) {
  return {
    vcId: `vc-${input.type.toLowerCase()}-${Math.random().toString(16).slice(2, 8)}`,
    issuerDid: "did:t3n:sandbox:issuer:agenthire",
    subjectDid: input.candidateDid,
    type: input.type,
    claims: input.claims,
    issuanceDate: new Date().toISOString()
  };
}
