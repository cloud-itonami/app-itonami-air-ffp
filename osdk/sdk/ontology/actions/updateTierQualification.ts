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
    isDowngradePending: {
      displayName: 'IsDowngradePending';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    memberEntityId: {
      displayName: 'MemberEntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    qualifyingFlights: {
      displayName: 'QualifyingFlights';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    qualifyingMiles: {
      displayName: 'QualifyingMiles';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tierYearEnd: {
      displayName: 'TierYearEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    tierYearStart: {
      displayName: 'TierYearStart';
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
   * Recalculates a member's tier qualification based on accumulated miles and flights.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDowngradePending?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly memberEntityId: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly qualifyingFlights: ActionParam.PrimitiveType<'integer'>;

    readonly qualifyingMiles: ActionParam.PrimitiveType<'integer'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly tierYearEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly tierYearStart?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recalculates a member's tier qualification based on accumulated miles and flights.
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
 * Recalculates a member's tier qualification based on accumulated miles and flights.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDowngradePending]
 * @param {ActionParam.PrimitiveType<"string">} memberEntityId
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"integer">} qualifyingFlights
 * @param {ActionParam.PrimitiveType<"integer">} qualifyingMiles
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [tierYearEnd]
 * @param {ActionParam.PrimitiveType<"timestamp">} [tierYearStart]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateTierQualification extends ActionDefinition<updateTierQualification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateTierQualification';
    description: "Recalculates a member's tier qualification based on accumulated miles and flights.";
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
