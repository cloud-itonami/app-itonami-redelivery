import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyWasmArtifact {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactName: {
      displayName: 'ArtifactName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    artifactSizeBytes: {
      displayName: 'ArtifactSizeBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    buildDigest: {
      displayName: 'BuildDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    buildDurationMs: {
      displayName: 'BuildDurationMs';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Runs verification checks on a WASM build artifact, setting isVerified to true and recording the verification timestamp upon successful validation.
   */
  export interface Params {
    readonly artifactName: ActionParam.PrimitiveType<'string'>;

    readonly artifactSizeBytes: ActionParam.PrimitiveType<'integer'>;

    readonly buildDigest: ActionParam.PrimitiveType<'string'>;

    readonly buildDurationMs?: ActionParam.PrimitiveType<'double'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs verification checks on a WASM build artifact, setting isVerified to true and recording the verification timestamp upon successful validation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyWasmArtifact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyWasmArtifact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs verification checks on a WASM build artifact, setting isVerified to true and recording the verification timestamp upon successful validation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactName
 * @param {ActionParam.PrimitiveType<"integer">} artifactSizeBytes
 * @param {ActionParam.PrimitiveType<"string">} buildDigest
 * @param {ActionParam.PrimitiveType<"double">} [buildDurationMs]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [verifiedAt]
 */
export interface verifyWasmArtifact extends ActionDefinition<verifyWasmArtifact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyWasmArtifact';
    description: 'Runs verification checks on a WASM build artifact, setting isVerified to true and recording the verification timestamp upon successful validation.';
    displayName: 'Verify WASM Artifact';
    modifiedEntities: {
      WasmBuildArtifact: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyWasmArtifact.ParamsDefinition;
    rid: 'ri.action.verify-wasm-artifact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-wasm-artifact';

    signatures: verifyWasmArtifact.Signatures;
  };
  apiName: 'verifyWasmArtifact';
  type: 'action';
  unsanitizedApiName: 'verify-wasm-artifact';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyWasmArtifact: verifyWasmArtifact = {
  apiName: 'verifyWasmArtifact',
  type: 'action',
  unsanitizedApiName: 'verify-wasm-artifact',
  osdkMetadata: $osdkMetadata,
};
