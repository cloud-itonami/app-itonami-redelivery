import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveOperatorRunbook {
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastReviewed: {
      displayName: 'LastReviewed';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    runbookPath: {
      displayName: 'RunbookPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sectionCount: {
      displayName: 'SectionCount';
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
   * Marks the runbook as approved for operational use and updates the lastReviewed timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastReviewed: ActionParam.PrimitiveType<'timestamp'>;

    readonly runbookPath: ActionParam.PrimitiveType<'string'>;

    readonly sectionCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks the runbook as approved for operational use and updates the lastReviewed timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveOperatorRunbook.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveOperatorRunbook.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks the runbook as approved for operational use and updates the lastReviewed timestamp.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastReviewed
 * @param {ActionParam.PrimitiveType<"string">} runbookPath
 * @param {ActionParam.PrimitiveType<"integer">} sectionCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveOperatorRunbook extends ActionDefinition<approveOperatorRunbook.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveOperatorRunbook';
    description: 'Marks the runbook as approved for operational use and updates the lastReviewed timestamp.';
    displayName: 'Approve Operator Runbook';
    modifiedEntities: {
      OperatorRunbook: {
        created: true;
        modified: false;
      };
    };
    parameters: approveOperatorRunbook.ParamsDefinition;
    rid: 'ri.action.approve-operator-runbook';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-operator-runbook';

    signatures: approveOperatorRunbook.Signatures;
  };
  apiName: 'approveOperatorRunbook';
  type: 'action';
  unsanitizedApiName: 'approve-operator-runbook';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveOperatorRunbook: approveOperatorRunbook = {
  apiName: 'approveOperatorRunbook',
  type: 'action',
  unsanitizedApiName: 'approve-operator-runbook',
  osdkMetadata: $osdkMetadata,
};
