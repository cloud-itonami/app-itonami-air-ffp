import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeMilesTransfer {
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
    isCompleted: {
      displayName: 'IsCompleted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    milesAmount: {
      displayName: 'MilesAmount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    sourceMemberNumber: {
      displayName: 'SourceMemberNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetMemberNumber: {
      displayName: 'TargetMemberNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    transferDate: {
      displayName: 'TransferDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    transferFee: {
      displayName: 'TransferFee';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Initiates or completes a miles transfer between members or to a partner program.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly milesAmount: ActionParam.PrimitiveType<'integer'>;

    readonly sourceMemberNumber: ActionParam.PrimitiveType<'string'>;

    readonly targetMemberNumber: ActionParam.PrimitiveType<'string'>;

    readonly transferDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly transferFee?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates or completes a miles transfer between members or to a partner program.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeMilesTransfer.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeMilesTransfer.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates or completes a miles transfer between members or to a partner program.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompleted]
 * @param {ActionParam.PrimitiveType<"integer">} milesAmount
 * @param {ActionParam.PrimitiveType<"string">} sourceMemberNumber
 * @param {ActionParam.PrimitiveType<"string">} targetMemberNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [transferDate]
 * @param {ActionParam.PrimitiveType<"double">} [transferFee]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeMilesTransfer extends ActionDefinition<executeMilesTransfer.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeMilesTransfer';
    description: 'Initiates or completes a miles transfer between members or to a partner program.';
    displayName: 'Execute Miles Transfer';
    modifiedEntities: {
      MilesTransfer: {
        created: true;
        modified: false;
      };
    };
    parameters: executeMilesTransfer.ParamsDefinition;
    rid: 'ri.action.execute-miles-transfer';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-miles-transfer';

    signatures: executeMilesTransfer.Signatures;
  };
  apiName: 'executeMilesTransfer';
  type: 'action';
  unsanitizedApiName: 'execute-miles-transfer';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeMilesTransfer: executeMilesTransfer = {
  apiName: 'executeMilesTransfer',
  type: 'action',
  unsanitizedApiName: 'execute-miles-transfer',
  osdkMetadata: $osdkMetadata,
};
