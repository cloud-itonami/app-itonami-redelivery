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
  description: "Common governed interface for cloud-itonami/app-itonami-redelivery under ADR-2608130100 and ADR-0093.",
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

export const objRedeliveryApp = defineObject({
  apiName: "RedeliveryApp",
  displayName: "Redelivery Application",
  pluralDisplayName: "Redelivery Applications",
  description: "Top-level representation of the Itonami redelivery frontend application and its deployment state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    appName: str(),
    waveNumber: int(),
    category: str(),
    language: str(),
    deploymentTimestamp: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaSpec = defineObject({
  apiName: "KotobaSpec",
  displayName: "Kotoba S-Form Specification",
  pluralDisplayName: "Kotoba S-Form Specifications",
  description: "A Kotoba S-form specification file governing the behavior and structure of the redelivery frontend.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    specPath: str(),
    specType: str(),
    lineCount: int(),
    lastModified: ts(),
    isCompiled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasmBuildArtifact = defineObject({
  apiName: "WasmBuildArtifact",
  displayName: "WASM Build Artifact",
  pluralDisplayName: "WASM Build Artifacts",
  description: "A compiled WebAssembly build artifact produced from the ClojureScript/Kotoba source.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactName: str(),
    buildVersion: str(),
    artifactSizeBytes: int(),
    buildTimestamp: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotodamaManifest = defineObject({
  apiName: "KotodamaManifest",
  displayName: "Kotodama Manifest",
  pluralDisplayName: "Kotodama Manifests",
  description: "JSON-LD manifest describing the Kotodama runtime configuration for the redelivery frontend.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    manifestPath: str(),
    runtimeVersion: str(),
    moduleCount: int(),
    generatedTimestamp: ts(),
    isValid: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationPlan = defineObject({
  apiName: "MigrationPlan",
  displayName: "Migration Plan",
  pluralDisplayName: "Migration Plans",
  description: "A migration plan (migration.edn) governing schema or data transitions between application versions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    migrationName: str(),
    fromVersion: str(),
    toVersion: str(),
    estimatedDurationMs: int(),
    isReversible: bool(),
    executedTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorRunbook = defineObject({
  apiName: "OperatorRunbook",
  displayName: "Operator Runbook",
  pluralDisplayName: "Operator Runbooks",
  description: "An operator quickstart document providing step-by-step operational procedures for the redelivery frontend.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runbookPath: str(),
    sectionCount: int(),
    lastReviewed: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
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

export const linkKotobaSpecProducesWasm = defineLink({
  apiName: "kotobaSpecProducesWasm",
  one: {
    object: objKotobaSpec,
    metadata: {
      apiName: "buildArtifacts",
      displayName: "buildArtifacts",
      pluralDisplayName: "buildArtifacts",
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

export const linkAppHasKotodamaManifest = defineLink({
  apiName: "appHasKotodamaManifest",
  one: {
    object: objRedeliveryApp,
    metadata: {
      apiName: "kotodamaManifests",
      displayName: "kotodamaManifests",
      pluralDisplayName: "kotodamaManifests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotodamaManifest,
    metadata: {
      apiName: "parentApp",
      displayName: "parentApp",
      pluralDisplayName: "parentApp",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAppHasMigrationPlan = defineLink({
  apiName: "appHasMigrationPlan",
  one: {
    object: objRedeliveryApp,
    metadata: {
      apiName: "migrationPlans",
      displayName: "migrationPlans",
      pluralDisplayName: "migrationPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMigrationPlan,
    metadata: {
      apiName: "parentApp",
      displayName: "parentApp",
      pluralDisplayName: "parentApp",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAppHasOperatorRunbook = defineLink({
  apiName: "appHasOperatorRunbook",
  one: {
    object: objRedeliveryApp,
    metadata: {
      apiName: "operatorRunbooks",
      displayName: "operatorRunbooks",
      pluralDisplayName: "operatorRunbooks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorRunbook,
    metadata: {
      apiName: "parentApp",
      displayName: "parentApp",
      pluralDisplayName: "parentApp",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionActivateRedeliveryApp = defineCreateObjectAction({
  objectType: objRedeliveryApp,
  apiName: "activate-redelivery-app",
  displayName: "Activate Redelivery App",
  description: "Sets the isActive flag to true and records the deployment timestamp, marking the application as live in production.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    appName: reqStr(),
    waveNumber: reqInt(),
    category: reqStr(),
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
  description: "Marks the Kotoba specification as compiled and triggers creation of a linked WasmBuildArtifact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    specPath: reqStr(),
    specType: reqStr(),
    lineCount: reqInt(),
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
  description: "Runs verification checks on the build artifact and updates the isVerified flag accordingly.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactName: reqStr(),
    buildVersion: reqStr(),
    artifactSizeBytes: reqInt(),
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
  description: "Executes the migration between versions and records the executedTimestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    migrationName: reqStr(),
    fromVersion: reqStr(),
    toVersion: reqStr(),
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
  description: "Marks the runbook as approved for operational use and updates the lastReviewed timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runbookPath: reqStr(),
    sectionCount: reqInt(),
    lastReviewed: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
