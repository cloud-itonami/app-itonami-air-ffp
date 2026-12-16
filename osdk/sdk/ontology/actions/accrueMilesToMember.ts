import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace accrueMilesToMember {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    accrualDate: {
      displayName: 'AccrualDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    flightNumber: {
      displayName: 'FlightNumber';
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
    memberEntityId: {
      displayName: 'MemberEntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    milesEarned: {
      displayName: 'MilesEarned';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    routeDestination: {
      displayName: 'RouteDestination';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    routeOrigin: {
      displayName: 'RouteOrigin';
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
   * Records a miles accrual event linked to a member's flight activity.
   */
  export interface Params {
    readonly accrualDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flightNumber: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly memberEntityId: ActionParam.PrimitiveType<'string'>;

    readonly milesEarned?: ActionParam.PrimitiveType<'integer'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly routeDestination?: ActionParam.PrimitiveType<'string'> | null;

    readonly routeOrigin: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a miles accrual event linked to a member's flight activity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: accrueMilesToMember.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<accrueMilesToMember.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a miles accrual event linked to a member's flight activity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [accrualDate]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} flightNumber
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} memberEntityId
 * @param {ActionParam.PrimitiveType<"integer">} [milesEarned]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [routeDestination]
 * @param {ActionParam.PrimitiveType<"string">} routeOrigin
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface accrueMilesToMember extends ActionDefinition<accrueMilesToMember.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'accrueMilesToMember';
    description: "Records a miles accrual event linked to a member's flight activity.";
    displayName: 'Accrue Miles to Member';
    modifiedEntities: {
      MilesAccrual: {
        created: true;
        modified: false;
      };
    };
    parameters: accrueMilesToMember.ParamsDefinition;
    rid: 'ri.action.accrue-miles-to-member';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'accrue-miles-to-member';

    signatures: accrueMilesToMember.Signatures;
  };
  apiName: 'accrueMilesToMember';
  type: 'action';
  unsanitizedApiName: 'accrue-miles-to-member';
  osdkMetadata: typeof $osdkMetadata;
}

export const accrueMilesToMember: accrueMilesToMember = {
  apiName: 'accrueMilesToMember',
  type: 'action',
  unsanitizedApiName: 'accrue-miles-to-member',
  osdkMetadata: $osdkMetadata,
};
