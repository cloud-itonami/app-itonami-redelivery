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

export const objRedeliveryApp = defineObject({
  apiName: "RedeliveryApp",
  displayName: "Redelivery Application",
  pluralDisplayName: "Redelivery Applications",
  description: "Top-level governed application artifact representing a deployed Itonami redelivery service instance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    appName: str(),
    wave: int(),
    category: str(),
    language: str(),
    isActive: bool(),
    activatedAt: ts(),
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

export const objKotobaSpec = defineObject({
  apiName: "KotobaSpec",
  displayName: "Kotoba S-Form Specification",
  pluralDisplayName: "Kotoba S-Form Specifications",
  description: "Kotoba S-form ontology specification governing domain model definitions and invariants.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    specName: str(),
    specVersion: str(),
    conceptCount: int(),
    isCompiled: bool(),
    compiledAt: ts(),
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

export const objWasmBuildArtifact = defineObject({
  apiName: "WasmBuildArtifact",
  displayName: "WASM Build Artifact",
  pluralDisplayName: "WASM Build Artifacts",
  description: "Compiled WebAssembly build artifact produced from the ClojureScript frontend pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactName: str(),
    buildDigest: str(),
    artifactSizeBytes: int(),
    isVerified: bool(),
    verifiedAt: ts(),
    buildDurationMs: dbl(),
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

export const objMigrationPlan = defineObject({
  apiName: "MigrationPlan",
  displayName: "Migration Plan",
  pluralDisplayName: "Migration Plans",
  description: "Governed migration plan for transitioning between ontology or deployment states.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planName: str(),
    sourceWave: int(),
    targetWave: int(),
    isExecuted: bool(),
    executedAt: ts(),
    stepCount: int(),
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

export const objOperatorRunbook = defineObject({
  apiName: "OperatorRunbook",
  displayName: "Operator Runbook",
  pluralDisplayName: "Operator Runbooks",
  description: "Approved operational runbook governing manual intervention procedures for the redelivery pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runbookName: str(),
    runbookVersion: str(),
    isApproved: bool(),
    approvedAt: ts(),
    procedureCount: int(),
    lastReviewedAt: ts(),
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

export const objKotodamaManifest = defineObject({
  apiName: "KotodamaManifest",
  displayName: "Kotodama Manifest",
  pluralDisplayName: "Kotodama Manifests",
  description: "JSON-LD manifest binding Kotoba concepts to ontology metadata for governed artifact registration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    manifestName: str(),
    manifestVersion: str(),
    conceptBindings: int(),
    isValid: bool(),
    validatedAt: ts(),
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

export const linkAppContainsKotobaSpec = defineLink({
  apiName: "appContainsKotobaSpec",
  one: {
    object: objRedeliveryApp,
    metadata: {
      apiName: "kotobaSpecs",
      displayName: "kotobaSpecs",
      pluralDisplayName: "kotobaSpecs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaSpec,
    metadata: {
      apiName: "parentApp",
      displayName: "parentApp",
      pluralDisplayName: "parentApp",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKotobaSpecProducesWasmArtifact = defineLink({
  apiName: "kotobaSpecProducesWasmArtifact",
  one: {
    object: objKotobaSpec,
    metadata: {
      apiName: "wasmArtifacts",
      displayName: "wasmArtifacts",
      pluralDisplayName: "wasmArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasmBuildArtifact,
    metadata: {
      apiName: "sourceSpec",
      displayName: "sourceSpec",
      pluralDisplayName: "sourceSpec",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMigrationPlanTargetsApp = defineLink({
  apiName: "migrationPlanTargetsApp",
  one: {
    object: objMigrationPlan,
    metadata: {
      apiName: "targetedApps",
      displayName: "targetedApps",
      pluralDisplayName: "targetedApps",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRedeliveryApp,
    metadata: {
      apiName: "governingPlan",
      displayName: "governingPlan",
      pluralDisplayName: "governingPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorRunbookCoversApp = defineLink({
  apiName: "operatorRunbookCoversApp",
  one: {
    object: objOperatorRunbook,
    metadata: {
      apiName: "coveredApps",
      displayName: "coveredApps",
      pluralDisplayName: "coveredApps",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRedeliveryApp,
    metadata: {
      apiName: "governingRunbook",
      displayName: "governingRunbook",
      pluralDisplayName: "governingRunbook",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkKotodamaManifestBindsKotobaSpec = defineLink({
  apiName: "kotodamaManifestBindsKotobaSpec",
  one: {
    object: objKotodamaManifest,
    metadata: {
      apiName: "boundSpecs",
      displayName: "boundSpecs",
      pluralDisplayName: "boundSpecs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaSpec,
    metadata: {
      apiName: "bindingManifest",
      displayName: "bindingManifest",
      pluralDisplayName: "bindingManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiRedeliveryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiRedeliveryGovernedRecords",
      displayName: "itonamiRedeliveryGovernedRecords",
      pluralDisplayName: "itonamiRedeliveryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRedeliveryApp,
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
  apiName: "itonamiRedeliveryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiRedeliveryDomainItems",
      displayName: "itonamiRedeliveryDomainItems",
      pluralDisplayName: "itonamiRedeliveryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRedeliveryApp,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionActivateRedeliveryApp = defineCreateObjectAction({
  objectType: objRedeliveryApp,
  apiName: "activate-redelivery-app",
  displayName: "Activate Redelivery App",
  description: "Activates a redelivery application, setting isActive to true and recording the activation timestamp. Requires egressPermitted to be true per Green-Cross ADR-2608130100.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    appName: reqStr(),
    wave: reqInt(),
    category: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveOperatorRunbook = defineCreateObjectAction({
  objectType: objOperatorRunbook,
  apiName: "approve-operator-runbook",
  displayName: "Approve Operator Runbook",
  description: "Approves an operator runbook for operational use, setting isApproved to true and recording the approval timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runbookName: reqStr(),
    runbookVersion: reqStr(),
    isApproved: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompileKotobaSpec = defineCreateObjectAction({
  objectType: objKotobaSpec,
  apiName: "compile-kotoba-spec",
  displayName: "Compile Kotoba Spec",
  description: "Compiles a Kotoba S-form specification, setting isCompiled to true, recording the compilation timestamp, and computing the validation digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    specName: reqStr(),
    specVersion: reqStr(),
    conceptCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteMigrationPlan = defineCreateObjectAction({
  objectType: objMigrationPlan,
  apiName: "execute-migration-plan",
  displayName: "Execute Migration Plan",
  description: "Executes a governed migration plan between waves, setting isExecuted to true and recording the execution timestamp. Validates executionMode before proceeding.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planName: reqStr(),
    sourceWave: reqInt(),
    targetWave: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyWasmArtifact = defineCreateObjectAction({
  objectType: objWasmBuildArtifact,
  apiName: "verify-wasm-artifact",
  displayName: "Verify WASM Artifact",
  description: "Runs verification checks on a WASM build artifact, setting isVerified to true and recording the verification timestamp upon successful validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactName: reqStr(),
    buildDigest: reqStr(),
    artifactSizeBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
