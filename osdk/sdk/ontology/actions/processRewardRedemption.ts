import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace processRewardRedemption {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confirmationCode: {
      displayName: 'ConfirmationCode';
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
    memberNumber: {
      displayName: 'MemberNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    milesSpent: {
      displayName: 'MilesSpent';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    redemptionDate: {
      displayName: 'RedemptionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    redemptionStatus: {
      displayName: 'RedemptionStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    rewardType: {
      displayName: 'RewardType';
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
  };

  /**
   * Deducts miles from a member's balance and processes a reward redemption request.
   */
  export interface Params {
    readonly confirmationCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly memberNumber: ActionParam.PrimitiveType<'string'>;

    readonly milesSpent: ActionParam.PrimitiveType<'integer'>;

    readonly redemptionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly redemptionStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly rewardType?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Deducts miles from a member's balance and processes a reward redemption request.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: processRewardRedemption.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<processRewardRedemption.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Deducts miles from a member's balance and processes a reward redemption request.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [confirmationCode]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} memberNumber
 * @param {ActionParam.PrimitiveType<"integer">} milesSpent
 * @param {ActionParam.PrimitiveType<"timestamp">} redemptionDate
 * @param {ActionParam.PrimitiveType<"string">} [redemptionStatus]
 * @param {ActionParam.PrimitiveType<"string">} [rewardType]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface processRewardRedemption extends ActionDefinition<processRewardRedemption.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'processRewardRedemption';
    description: "Deducts miles from a member's balance and processes a reward redemption request.";
    displayName: 'Process Reward Redemption';
    modifiedEntities: {
      RewardRedemption: {
        created: true;
        modified: false;
      };
    };
    parameters: processRewardRedemption.ParamsDefinition;
    rid: 'ri.action.process-reward-redemption';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'process-reward-redemption';

    signatures: processRewardRedemption.Signatures;
  };
  apiName: 'processRewardRedemption';
  type: 'action';
  unsanitizedApiName: 'process-reward-redemption';
  osdkMetadata: typeof $osdkMetadata;
}

export const processRewardRedemption: processRewardRedemption = {
  apiName: 'processRewardRedemption',
  type: 'action',
  unsanitizedApiName: 'process-reward-redemption',
  osdkMetadata: $osdkMetadata,
};
