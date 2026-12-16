export const REPO_FULL_NAME = "network-awai/app-disclosures" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-disclosures-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.appdisclosures" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppDisclosures" as const;
export const ONTOLOGY_DISPLAY_NAME = "App Disclosure Ontology" as const;
export const ONTOLOGY_SUMMARY = "Models public disclosure pages, app identifiers, and cross-border data-transfer regimes for Awai and Itonami applications served at disclosures.awai.network." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/app-disclosures-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AppDisclosurePage": "entityId",
  "AppIdentifier": "entityId",
  "DataTransferRegime": "entityId",
  "ConsentDialogLink": "entityId",
  "FolderValidationRule": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-disclosure-page": {
    "objectType": "AppDisclosurePage",
    "primaryKey": "entityId"
  },
  "validate-app-identifier": {
    "objectType": "AppIdentifier",
    "primaryKey": "entityId"
  },
  "register-data-transfer-regime": {
    "objectType": "DataTransferRegime",
    "primaryKey": "entityId"
  },
  "activate-consent-dialog-link": {
    "objectType": "ConsentDialogLink",
    "primaryKey": "entityId"
  },
  "run-folder-validation-ci": {
    "objectType": "FolderValidationRule",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
