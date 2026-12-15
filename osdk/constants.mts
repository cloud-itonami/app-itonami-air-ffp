export const REPO_FULL_NAME = "cloud-itonami/app-itonami-air-ffp" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-air-ffp-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.airffpfrequentflyer" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAirFfp" as const;
export const ONTOLOGY_DISPLAY_NAME = "Air FFP Frequent Flyer Program" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an airline frequent flyer program appview covering member enrollment, miles accrual, tier management, and reward redemption via XRPC relay to AgentGateway." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/air-ffp-frequent-flyer-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MemberEnrollment": "entityId",
  "MilesAccrual": "entityId",
  "TierStatus": "entityId",
  "RewardRedemption": "entityId",
  "MilesTransfer": "entityId",
  "PurchaseProcessing": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-new-member": {
    "objectType": "MemberEnrollment",
    "primaryKey": "entityId"
  },
  "accrue-miles-to-member": {
    "objectType": "MilesAccrual",
    "primaryKey": "entityId"
  },
  "update-tier-qualification": {
    "objectType": "TierStatus",
    "primaryKey": "entityId"
  },
  "process-reward-redemption": {
    "objectType": "RewardRedemption",
    "primaryKey": "entityId"
  },
  "execute-miles-transfer": {
    "objectType": "MilesTransfer",
    "primaryKey": "entityId"
  },
  "record-fare-purchase": {
    "objectType": "PurchaseProcessing",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
