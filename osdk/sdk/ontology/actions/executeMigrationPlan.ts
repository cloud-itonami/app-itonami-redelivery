import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeMigrationPlan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    executedAt: {
      displayName: 'ExecutedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isExecuted: {
      displayName: 'IsExecuted';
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
    planName: {
      displayName: 'PlanName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceWave: {
      displayName: 'SourceWave';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    stepCount: {
      displayName: 'StepCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    targetWave: {
      displayName: 'TargetWave';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Executes a governed migration plan between waves, setting isExecuted to true and recording the execution timestamp. Validates executionMode before proceeding.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isExecuted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly planName: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceWave: ActionParam.PrimitiveType<'integer'>;

    readonly stepCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly targetWave: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes a governed migration plan between waves, setting isExecuted to true and recording the execution timestamp. Validates executionMode before proceeding.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeMigrationPlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeMigrationPlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes a governed migration plan between waves, setting isExecuted to true and recording the execution timestamp. Validates executionMode before proceeding.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [executedAt]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isExecuted]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} planName
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} sourceWave
 * @param {ActionParam.PrimitiveType<"integer">} [stepCount]
 * @param {ActionParam.PrimitiveType<"integer">} targetWave
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeMigrationPlan extends ActionDefinition<executeMigrationPlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeMigrationPlan';
    description: 'Executes a governed migration plan between waves, setting isExecuted to true and recording the execution timestamp. Validates executionMode before proceeding.';
    displayName: 'Execute Migration Plan';
    modifiedEntities: {
      MigrationPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: executeMigrationPlan.ParamsDefinition;
    rid: 'ri.action.execute-migration-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-migration-plan';

    signatures: executeMigrationPlan.Signatures;
  };
  apiName: 'executeMigrationPlan';
  type: 'action';
  unsanitizedApiName: 'execute-migration-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeMigrationPlan: executeMigrationPlan = {
  apiName: 'executeMigrationPlan',
  type: 'action',
  unsanitizedApiName: 'execute-migration-plan',
  osdkMetadata: $osdkMetadata,
};
