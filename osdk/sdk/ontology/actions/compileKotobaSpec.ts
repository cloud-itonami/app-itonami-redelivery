import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace compileKotobaSpec {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isCompiled: {
      displayName: 'IsCompiled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastModified: {
      displayName: 'LastModified';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    lineCount: {
      displayName: 'LineCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    specPath: {
      displayName: 'SpecPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    specType: {
      displayName: 'SpecType';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Marks the Kotoba specification as compiled and triggers creation of a linked WasmBuildArtifact.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompiled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastModified?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly lineCount: ActionParam.PrimitiveType<'integer'>;

    readonly specPath: ActionParam.PrimitiveType<'string'>;

    readonly specType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks the Kotoba specification as compiled and triggers creation of a linked WasmBuildArtifact.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: compileKotobaSpec.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<compileKotobaSpec.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks the Kotoba specification as compiled and triggers creation of a linked WasmBuildArtifact.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompiled]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModified]
 * @param {ActionParam.PrimitiveType<"integer">} lineCount
 * @param {ActionParam.PrimitiveType<"string">} specPath
 * @param {ActionParam.PrimitiveType<"string">} specType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface compileKotobaSpec extends ActionDefinition<compileKotobaSpec.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'compileKotobaSpec';
    description: 'Marks the Kotoba specification as compiled and triggers creation of a linked WasmBuildArtifact.';
    displayName: 'Compile Kotoba Spec';
    modifiedEntities: {
      KotobaSpec: {
        created: true;
        modified: false;
      };
    };
    parameters: compileKotobaSpec.ParamsDefinition;
    rid: 'ri.action.compile-kotoba-spec';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compile-kotoba-spec';

    signatures: compileKotobaSpec.Signatures;
  };
  apiName: 'compileKotobaSpec';
  type: 'action';
  unsanitizedApiName: 'compile-kotoba-spec';
  osdkMetadata: typeof $osdkMetadata;
}

export const compileKotobaSpec: compileKotobaSpec = {
  apiName: 'compileKotobaSpec',
  type: 'action',
  unsanitizedApiName: 'compile-kotoba-spec',
  osdkMetadata: $osdkMetadata,
};
