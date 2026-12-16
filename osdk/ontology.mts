import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objAppDisclosurePage = defineObject({
  apiName: "AppDisclosurePage",
  displayName: "App Disclosure Page",
  pluralDisplayName: "App Disclosure Pages",
  description: "A public HTML disclosure page served at disclosures.awai.network, linked from a consent dialog for a specific app.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pageUrl: str(),
    folderName: str(),
    publishedAt: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAppIdentifier = defineObject({
  apiName: "AppIdentifier",
  displayName: "App Identifier",
  pluralDisplayName: "App Identifiers",
  description: "An Android package name identifier taken from tauri.conf.json, used as the folder name and app key.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    packageName: str(),
    appName: str(),
    releaseId: str(),
    isValidPackage: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConsentDialogLink = defineObject({
  apiName: "ConsentDialogLink",
  displayName: "Consent Dialog Link",
  pluralDisplayName: "Consent Dialog Links",
  description: "A link from a consent dialog (foreign-info-url) to a disclosure page, used in actor-runtime operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    linkUrl: str(),
    dialogType: str(),
    activatedAt: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDataTransferRegime = defineObject({
  apiName: "DataTransferRegime",
  displayName: "Data Transfer Regime",
  pluralDisplayName: "Data Transfer Regimes",
  description: "A country-level data protection regime referenced by disclosure pages, per 施行規則 17 条 2 項.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    countryCode: str(),
    regimeName: str(),
    regulatoryBody: str(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFolderValidationRule = defineObject({
  apiName: "FolderValidationRule",
  displayName: "Folder Validation Rule",
  pluralDisplayName: "Folder Validation Rules",
  description: "A rule enforced by scripts/check-folders.mts to validate top-level folder names as Android package names.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleName: str(),
    rulePattern: str(),
    isEnforced: bool(),
    lastCiRunAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objValidationDigest = defineObject({
  apiName: "ValidationDigest",
  displayName: "Validation Digest",
  pluralDisplayName: "Validation Digests",
  description: "A SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE execution mode.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    digestValue: str(),
    generatedAt: ts(),
    statusLabel: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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

export const linkConsentDialogLinkPointsToDisclosurePage = defineLink({
  apiName: "consentDialogLinkPointsToDisclosurePage",
  one: {
    object: objConsentDialogLink,
    metadata: {
      apiName: "targetPages",
      displayName: "targetPages",
      pluralDisplayName: "targetPages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppDisclosurePage,
    metadata: {
      apiName: "sourceLink",
      displayName: "sourceLink",
      pluralDisplayName: "sourceLink",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAppDisclosurePageReferencesRegime = defineLink({
  apiName: "appDisclosurePageReferencesRegime",
  one: {
    object: objAppDisclosurePage,
    metadata: {
      apiName: "referencedRegimes",
      displayName: "referencedRegimes",
      pluralDisplayName: "referencedRegimes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDataTransferRegime,
    metadata: {
      apiName: "referencingPage",
      displayName: "referencingPage",
      pluralDisplayName: "referencingPage",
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
      apiName: "validatedIdentifiers",
      displayName: "validatedIdentifiers",
      pluralDisplayName: "validatedIdentifiers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppIdentifier,
    metadata: {
      apiName: "applyingRule",
      displayName: "applyingRule",
      pluralDisplayName: "applyingRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkValidationDigestBindsExecutionMode = defineLink({
  apiName: "validationDigestBindsExecutionMode",
  one: {
    object: objValidationDigest,
    metadata: {
      apiName: "boundPages",
      displayName: "boundPages",
      pluralDisplayName: "boundPages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppDisclosurePage,
    metadata: {
      apiName: "bindingDigest",
      displayName: "bindingDigest",
      pluralDisplayName: "bindingDigest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "appDisclosuresToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "appDisclosuresGovernedRecords",
      displayName: "appDisclosuresGovernedRecords",
      pluralDisplayName: "appDisclosuresGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppDisclosurePage,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "appDisclosuresToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "appDisclosuresDomainItems",
      displayName: "appDisclosuresDomainItems",
      pluralDisplayName: "appDisclosuresDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppDisclosurePage,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionPublishDisclosurePage = defineCreateObjectAction({
  objectType: objAppDisclosurePage,
  apiName: "publish-disclosure-page",
  displayName: "Publish Disclosure Page",
  description: "Publishes a disclosure page, setting isActive to true and recording the publishedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pageUrl: reqStr(),
    folderName: reqStr(),
    publishedAt: reqTs(),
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
  description: "Activates a consent dialog link by setting isActive to true and recording the activatedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    linkUrl: reqStr(),
    dialogType: reqStr(),
    activatedAt: reqTs(),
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
  description: "Registers a new country-level data transfer regime with its regulatory body and country code.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    countryCode: reqStr(),
    regimeName: reqStr(),
    regulatoryBody: reqStr(),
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
  description: "Runs Android package name validation against the identifier and updates isValidPackage accordingly.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    packageName: reqStr(),
    appName: reqStr(),
    releaseId: reqStr(),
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
  description: "Triggers the check-folders.mts CI script and updates lastCiRunAt for all enforced rules.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleName: reqStr(),
    rulePattern: reqStr(),
    isEnforced: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateValidationDigest = defineCreateObjectAction({
  objectType: objValidationDigest,
  apiName: "generate-validation-digest",
  displayName: "Generate Validation Digest",
  description: "Computes a SHA-256 digest binding the current VALIDATE_ONLY admission state to VALIDATE_AND_EXECUTE.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    digestValue: reqStr(),
    generatedAt: reqTs(),
    statusLabel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
