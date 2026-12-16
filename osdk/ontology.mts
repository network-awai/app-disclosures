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
  description: "Common governed interface for network-awai/app-disclosures under ADR-2608130100 and ADR-0093.",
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

export const objAppDisclosurePage = defineObject({
  apiName: "AppDisclosurePage",
  displayName: "App Disclosure Page",
  pluralDisplayName: "App Disclosure Pages",
  description: "A public HTML disclosure page hosted under disclosures.awai.network, linked from a consent dialog via foreign-info-url.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pagePath: str(),
    sectionCount: int(),
    isPublished: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAppIdentifier = defineObject({
  apiName: "AppIdentifier",
  displayName: "App Identifier",
  pluralDisplayName: "App Identifiers",
  description: "An Android package name used as the folder key, derived from the identifier field in tauri.conf.json.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    packageName: str(),
    tauriIdentifier: str(),
    releaseId: str(),
    isValidPackageName: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDataTransferRegime = defineObject({
  apiName: "DataTransferRegime",
  displayName: "Data Transfer Regime",
  pluralDisplayName: "Data Transfer Regimes",
  description: "A country-level data-protection regime referenced in disclosure sections, including recipient measures under 施行規則 17 条 2 項.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    countryCode: str(),
    regimeName: str(),
    requiresConsent: bool(),
    article17Paragraph2Measures: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConsentDialogLink = defineObject({
  apiName: "ConsentDialogLink",
  displayName: "Consent Dialog Link",
  pluralDisplayName: "Consent Dialog Links",
  description: "A reference from a kotoba-lang restricted-wasm-v1 operation's foreign-info-url to a disclosure page.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationId: str(),
    runtimeProfile: str(),
    resolvedUrl: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFolderValidationRule = defineObject({
  apiName: "FolderValidationRule",
  displayName: "Folder Validation Rule",
  pluralDisplayName: "Folder Validation Rules",
  description: "A rule enforced by scripts/check-folders.mjs to ensure top-level folder names are valid Android package names.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleName: str(),
    pattern: str(),
    isEnforcedInCi: bool(),
    violationCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAppIdentifierHasDisclosurePage = defineLink({
  apiName: "appIdentifierHasDisclosurePage",
  one: {
    object: objAppIdentifier,
    metadata: {
      apiName: "disclosurePages",
      displayName: "disclosurePages",
      pluralDisplayName: "disclosurePages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppDisclosurePage,
    metadata: {
      apiName: "appIdentifier",
      displayName: "appIdentifier",
      pluralDisplayName: "appIdentifier",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDataTransferRegimeAppearsInDisclosurePage = defineLink({
  apiName: "dataTransferRegimeAppearsInDisclosurePage",
  one: {
    object: objDataTransferRegime,
    metadata: {
      apiName: "disclosurePages",
      displayName: "disclosurePages",
      pluralDisplayName: "disclosurePages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppDisclosurePage,
    metadata: {
      apiName: "dataTransferRegime",
      displayName: "dataTransferRegime",
      pluralDisplayName: "dataTransferRegime",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConsentDialogLinkPointsToDisclosurePage = defineLink({
  apiName: "consentDialogLinkPointsToDisclosurePage",
  one: {
    object: objConsentDialogLink,
    metadata: {
      apiName: "disclosurePages",
      displayName: "disclosurePages",
      pluralDisplayName: "disclosurePages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppDisclosurePage,
    metadata: {
      apiName: "consentDialogLink",
      displayName: "consentDialogLink",
      pluralDisplayName: "consentDialogLink",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFolderValidationRuleAppliesToAppIdentifier = defineLink({
  apiName: "folderValidationRuleAppliesToAppIdentifier",
  one: {
    object: objFolderValidationRule,
    metadata: {
      apiName: "appIdentifiers",
      displayName: "appIdentifiers",
      pluralDisplayName: "appIdentifiers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppIdentifier,
    metadata: {
      apiName: "folderValidationRule",
      displayName: "folderValidationRule",
      pluralDisplayName: "folderValidationRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPublishDisclosurePage = defineCreateObjectAction({
  objectType: objAppDisclosurePage,
  apiName: "publish-disclosure-page",
  displayName: "Publish Disclosure Page",
  description: "Marks a disclosure page as published and updates the lastUpdated timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pagePath: reqStr(),
    sectionCount: reqInt(),
    isPublished: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateAppIdentifier = defineCreateObjectAction({
  objectType: objAppIdentifier,
  apiName: "validate-app-identifier",
  displayName: "Validate App Identifier",
  description: "Runs check-folders.mjs rules against an app identifier and sets isValidPackageName.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    packageName: reqStr(),
    tauriIdentifier: reqStr(),
    releaseId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterDataTransferRegime = defineCreateObjectAction({
  objectType: objDataTransferRegime,
  apiName: "register-data-transfer-regime",
  displayName: "Register Data Transfer Regime",
  description: "Creates or updates a country-level data-protection regime record with article 17 paragraph 2 measures.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    countryCode: reqStr(),
    regimeName: reqStr(),
    requiresConsent: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateConsentDialogLink = defineCreateObjectAction({
  objectType: objConsentDialogLink,
  apiName: "activate-consent-dialog-link",
  displayName: "Activate Consent Dialog Link",
  description: "Verifies that a foreign-info-url resolves and sets isActive to true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationId: reqStr(),
    runtimeProfile: reqStr(),
    resolvedUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunFolderValidationCi = defineCreateObjectAction({
  objectType: objFolderValidationRule,
  apiName: "run-folder-validation-ci",
  displayName: "Run Folder Validation CI",
  description: "Increments violationCount for any rule that fails during a CI run on check.yml.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleName: reqStr(),
    pattern: reqStr(),
    isEnforcedInCi: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
