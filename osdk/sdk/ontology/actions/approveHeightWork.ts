import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveHeightWork {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    advisorId: {
      displayName: 'AdvisorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    approvalStatus: {
      displayName: 'ApprovalStatus';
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
    governorId: {
      displayName: 'GovernorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    jobId: {
      displayName: 'JobId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposedMaterialId: {
      displayName: 'ProposedMaterialId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposedQuantity: {
      displayName: 'ProposedQuantity';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    requiresHeightWork: {
      displayName: 'RequiresHeightWork';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    toolType: {
      displayName: 'ToolType';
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
   * Approve a cutting operation requiring work at height; always escalates to human sign-off.
   */
  export interface Params {
    readonly advisorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly approvalStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly jobId?: ActionParam.PrimitiveType<'string'> | null;

    readonly operationId: ActionParam.PrimitiveType<'string'>;

    readonly proposedMaterialId: ActionParam.PrimitiveType<'string'>;

    readonly proposedQuantity: ActionParam.PrimitiveType<'double'>;

    readonly requiresHeightWork?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly toolType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approve a cutting operation requiring work at height; always escalates to human sign-off.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveHeightWork.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveHeightWork.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approve a cutting operation requiring work at height; always escalates to human sign-off.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [advisorId]
 * @param {ActionParam.PrimitiveType<"string">} [approvalStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorId]
 * @param {ActionParam.PrimitiveType<"string">} [jobId]
 * @param {ActionParam.PrimitiveType<"string">} operationId
 * @param {ActionParam.PrimitiveType<"string">} proposedMaterialId
 * @param {ActionParam.PrimitiveType<"double">} proposedQuantity
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresHeightWork]
 * @param {ActionParam.PrimitiveType<"string">} toolType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveHeightWork extends ActionDefinition<approveHeightWork.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveHeightWork';
    description: 'Approve a cutting operation requiring work at height; always escalates to human sign-off.';
    displayName: 'Approve Height Work';
    modifiedEntities: {
      CuttingOperation: {
        created: true;
        modified: false;
      };
    };
    parameters: approveHeightWork.ParamsDefinition;
    rid: 'ri.action.approve-height-work';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-height-work';

    signatures: approveHeightWork.Signatures;
  };
  apiName: 'approveHeightWork';
  type: 'action';
  unsanitizedApiName: 'approve-height-work';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveHeightWork: approveHeightWork = {
  apiName: 'approveHeightWork',
  type: 'action',
  unsanitizedApiName: 'approve-height-work',
  osdkMetadata: $osdkMetadata,
};
