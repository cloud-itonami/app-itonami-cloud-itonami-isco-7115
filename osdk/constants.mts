export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7115" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-711-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.carpentryisco7115" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7115" as const;
export const ONTOLOGY_DISPLAY_NAME = "Carpentry Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 7115 (Carpenters and Joiners) covering job intake, material stock, cutting operations, and governance approval workflows." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/carpentry-isco-7115-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CarpentryJob": "jobId",
  "MaterialStockItem": "materialId",
  "CuttingOperation": "operationId",
  "CarpentryAdvisor": "advisorId",
  "CarpentryGovernor": "governorId",
  "SafetyIncident": "incidentId"
} as const;
export const ACTION_BINDINGS = {
  "approve-powered-saw-operation": {
    "objectType": "CuttingOperation",
    "primaryKey": "operationId"
  },
  "approve-height-work": {
    "objectType": "CuttingOperation",
    "primaryKey": "operationId"
  },
  "reject-cutting-operation": {
    "objectType": "CuttingOperation",
    "primaryKey": "operationId"
  },
  "restock-material-item": {
    "objectType": "MaterialStockItem",
    "primaryKey": "materialId"
  },
  "resolve-safety-incident": {
    "objectType": "SafetyIncident",
    "primaryKey": "incidentId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
