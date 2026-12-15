export const REPO_FULL_NAME = "cloud-itonami/app-itonami-redelivery" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-redelivery-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.redeliveryfrontend" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiRedelivery" as const;
export const ONTOLOGY_DISPLAY_NAME = "Redelivery Frontend Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing the Itonami redelivery frontend application, its Kotoba S-form specifications, WASM build artifacts, and deployment lifecycle." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/redelivery-frontend-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RedeliveryApp": "entityId",
  "KotobaSpec": "entityId",
  "WasmBuildArtifact": "entityId",
  "KotodamaManifest": "entityId",
  "MigrationPlan": "entityId",
  "OperatorRunbook": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "activate-redelivery-app": {
    "objectType": "RedeliveryApp",
    "primaryKey": "entityId"
  },
  "compile-kotoba-spec": {
    "objectType": "KotobaSpec",
    "primaryKey": "entityId"
  },
  "verify-wasm-artifact": {
    "objectType": "WasmBuildArtifact",
    "primaryKey": "entityId"
  },
  "execute-migration-plan": {
    "objectType": "MigrationPlan",
    "primaryKey": "entityId"
  },
  "approve-operator-runbook": {
    "objectType": "OperatorRunbook",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
