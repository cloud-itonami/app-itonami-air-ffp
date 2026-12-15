import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateTierQualification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentTier: {
      displayName: 'CurrentTier';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isUpgradeEligible: {
      displayName: 'IsUpgradeEligible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    memberNumber: {
      displayName: 'MemberNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nextTierUpgrade: {
      displayName: 'NextTierUpgrade';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    qualifyingMiles: {
      displayName: 'QualifyingMiles';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    tierExpirationDate: {
      displayName: 'TierExpirationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Recalculates a member's tier qualification metrics and updates upgrade eligibility.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentTier: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isUpgradeEligible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly memberNumber: ActionParam.PrimitiveType<'string'>;

    readonly nextTierUpgrade?: ActionParam.PrimitiveType<'string'> | null;

    readonly qualifyingMiles: ActionParam.PrimitiveType<'integer'>;

    readonly tierExpirationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recalculates a member's tier qualification metrics and updates upgrade eligibility.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateTierQualification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateTierQualification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recalculates a member's tier qualification metrics and updates upgrade eligibility.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currentTier
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isUpgradeEligible]
 * @param {ActionParam.PrimitiveType<"string">} memberNumber
 * @param {ActionParam.PrimitiveType<"string">} [nextTierUpgrade]
 * @param {ActionParam.PrimitiveType<"integer">} qualifyingMiles
 * @param {ActionParam.PrimitiveType<"timestamp">} [tierExpirationDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateTierQualification extends ActionDefinition<updateTierQualification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateTierQualification';
    description: "Recalculates a member's tier qualification metrics and updates upgrade eligibility.";
    displayName: 'Update Tier Qualification';
    modifiedEntities: {
      TierStatus: {
        created: true;
        modified: false;
      };
    };
    parameters: updateTierQualification.ParamsDefinition;
    rid: 'ri.action.update-tier-qualification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-tier-qualification';

    signatures: updateTierQualification.Signatures;
  };
  apiName: 'updateTierQualification';
  type: 'action';
  unsanitizedApiName: 'update-tier-qualification';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateTierQualification: updateTierQualification = {
  apiName: 'updateTierQualification',
  type: 'action',
  unsanitizedApiName: 'update-tier-qualification',
  osdkMetadata: $osdkMetadata,
};
