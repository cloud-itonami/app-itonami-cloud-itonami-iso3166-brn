import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-brn under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMarketEntryApplication = defineObject({
  apiName: "MarketEntryApplication",
  displayName: "Market-Entry Application",
  pluralDisplayName: "Market-Entry Applications",
  description: "A single application record for a business entity seeking to register or procure under Brunei Darussalam public-sector rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    applicantName: str(),
    submissionTimestamp: ts(),
    currentPhase: str(),
    isEligible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRocbnRegistration = defineObject({
  apiName: "RocbnRegistration",
  displayName: "ROCBN Company Registration",
  pluralDisplayName: "ROCBN Company Registrations",
  description: "A registration record filed with the Registrar of Companies Brunei Darussalam (ROCBN).",
  primaryKeyPropertyApiName: "registrationId",
  titlePropertyApiName: "registrationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registrationId: str(),
    companyName: str(),
    registrationDate: ts(),
    paidCapital: dbl(),
    isActive: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementRecord = defineObject({
  apiName: "ProcurementRecord",
  displayName: "E-Procurement Record",
  pluralDisplayName: "E-Procurement Records",
  description: "An e-perolehan (e-procurement) record managed by the Ministry of Finance and Economy.",
  primaryKeyPropertyApiName: "procurementId",
  titlePropertyApiName: "procurementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    procurementId: str(),
    tenderTitle: str(),
    estimatedValue: dbl(),
    awardDate: ts(),
    isAwarded: bool(),
    registrationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultureCatalogEntry = defineObject({
  apiName: "CultureCatalogEntry",
  displayName: "National Culture Catalog Entry",
  pluralDisplayName: "National Culture Catalog Entrys",
  description: "A single catalog entry for a national dish, protected product, beverage, craft, festival, or heritage site of Brunei Darussalam.",
  primaryKeyPropertyApiName: "catalogEntryId",
  titlePropertyApiName: "catalogEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    catalogEntryId: str(),
    category: str(),
    itemName: str(),
    sourceUrl: str(),
    retrievedAt: ts(),
    provisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatuteProvision = defineObject({
  apiName: "StatuteProvision",
  displayName: "Statute Provision",
  pluralDisplayName: "Statute Provisions",
  description: "A legal provision from Brunei Darussalam statute relevant to market-entry or procurement compliance.",
  primaryKeyPropertyApiName: "provisionId",
  titlePropertyApiName: "provisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    provisionId: str(),
    chapterTitle: str(),
    sectionNumber: str(),
    effectiveDate: ts(),
    isAmended: bool(),
    procurementId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceAuditLedger = defineObject({
  apiName: "ComplianceAuditLedger",
  displayName: "Compliance Audit Ledger",
  pluralDisplayName: "Compliance Audit Ledgers",
  description: "An immutable audit-ledger entry recording a compliance decision or state transition.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    actorId: str(),
    actionTimestamp: ts(),
    decisionOutcome: str(),
    isVerified: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkApplicationHasRegistration = defineLink({
  apiName: "applicationHasRegistration",
  one: {
    object: objMarketEntryApplication,
    metadata: {
      apiName: "registration",
      displayName: "registration",
      pluralDisplayName: "registration",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRocbnRegistration,
    metadata: {
      apiName: "applications",
      displayName: "applications",
      pluralDisplayName: "applications",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistrationParticipatesInProcurement = defineLink({
  apiName: "registrationParticipatesInProcurement",
  one: {
    object: objRocbnRegistration,
    metadata: {
      apiName: "procurements",
      displayName: "procurements",
      pluralDisplayName: "procurements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementRecord,
    metadata: {
      apiName: "registration",
      displayName: "registration",
      pluralDisplayName: "registration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "registrationId",
});

export const linkProcurementGovernedByStatute = defineLink({
  apiName: "procurementGovernedByStatute",
  one: {
    object: objProcurementRecord,
    metadata: {
      apiName: "statuteProvisions",
      displayName: "statuteProvisions",
      pluralDisplayName: "statuteProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStatuteProvision,
    metadata: {
      apiName: "procurement",
      displayName: "procurement",
      pluralDisplayName: "procurement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "procurementId",
});

export const linkStatuteProvisionInformsCatalogEntry = defineLink({
  apiName: "statuteProvisionInformsCatalogEntry",
  one: {
    object: objStatuteProvision,
    metadata: {
      apiName: "catalogEntries",
      displayName: "catalogEntries",
      pluralDisplayName: "catalogEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCultureCatalogEntry,
    metadata: {
      apiName: "statuteProvision",
      displayName: "statuteProvision",
      pluralDisplayName: "statuteProvision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "provisionId",
});

export const linkApplicationRecordedInAuditLedger = defineLink({
  apiName: "applicationRecordedInAuditLedger",
  one: {
    object: objMarketEntryApplication,
    metadata: {
      apiName: "auditLedgerEntries",
      displayName: "auditLedgerEntries",
      pluralDisplayName: "auditLedgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceAuditLedger,
    metadata: {
      apiName: "application",
      displayName: "application",
      pluralDisplayName: "application",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSubmitMarketEntryApplication = defineCreateObjectAction({
  objectType: objMarketEntryApplication,
  apiName: "submit-market-entry-application",
  displayName: "Submit Market-Entry Application",
  description: "Creates or updates a market-entry application record and transitions it to the intake phase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    applicantName: reqStr(),
    submissionTimestamp: reqTs(),
    currentPhase: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileRocbnRegistration = defineCreateObjectAction({
  objectType: objRocbnRegistration,
  apiName: "file-rocbn-registration",
  displayName: "File ROCBN Registration",
  description: "Files a new company registration with the Registrar of Companies Brunei Darussalam.",
  status: "active",
  parameterConfiguration: {
    registrationId: reqStr(),
    companyName: reqStr(),
    registrationDate: reqTs(),
    paidCapital: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAwardProcurement = defineCreateObjectAction({
  objectType: objProcurementRecord,
  apiName: "award-procurement",
  displayName: "Award Procurement",
  description: "Records the contract award decision for an e-procurement exercise.",
  status: "active",
  parameterConfiguration: {
    procurementId: reqStr(),
    tenderTitle: reqStr(),
    estimatedValue: reqDbl(),
    awardDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyCultureCatalogEntry = defineCreateObjectAction({
  objectType: objCultureCatalogEntry,
  apiName: "verify-culture-catalog-entry",
  displayName: "Verify Culture Catalog Entry",
  description: "Confirms that a catalog entry's source URL was fetched and the summary matches the cited source.",
  status: "active",
  parameterConfiguration: {
    catalogEntryId: reqStr(),
    category: reqStr(),
    itemName: reqStr(),
    sourceUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objComplianceAuditLedger,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends an immutable, cryptographically verifiable entry to the compliance audit ledger.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    actorId: reqStr(),
    actionTimestamp: reqTs(),
    decisionOutcome: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
