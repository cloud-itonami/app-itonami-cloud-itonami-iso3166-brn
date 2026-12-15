export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-brn" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.brnmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Brn" as const;
export const ONTOLOGY_DISPLAY_NAME = "Brunei Darussalam Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governs the public-sector market-entry, ROCBN company registration, e-procurement, and national-culture catalog lifecycle for Brunei Darussalam (ISO3166 BRN)." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/brn-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MarketEntryApplication": "entityId",
  "RocbnRegistration": "registrationId",
  "ProcurementRecord": "procurementId",
  "CultureCatalogEntry": "catalogEntryId",
  "StatuteProvision": "provisionId",
  "ComplianceAuditLedger": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "submit-market-entry-application": {
    "objectType": "MarketEntryApplication",
    "primaryKey": "entityId"
  },
  "file-rocbn-registration": {
    "objectType": "RocbnRegistration",
    "primaryKey": "registrationId"
  },
  "award-procurement": {
    "objectType": "ProcurementRecord",
    "primaryKey": "procurementId"
  },
  "verify-culture-catalog-entry": {
    "objectType": "CultureCatalogEntry",
    "primaryKey": "catalogEntryId"
  },
  "append-audit-ledger-entry": {
    "objectType": "ComplianceAuditLedger",
    "primaryKey": "ledgerEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
