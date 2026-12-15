import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-air-ffp under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMemberEnrollment = defineObject({
  apiName: "MemberEnrollment",
  displayName: "Member Enrollment",
  pluralDisplayName: "Member Enrollments",
  description: "A record of a new frequent flyer program member registration, including personal details and initial tier assignment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberNumber: str(),
    enrollmentDate: ts(),
    initialTier: str(),
    enrollmentSource: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMilesAccrual = defineObject({
  apiName: "MilesAccrual",
  displayName: "Miles Accrual",
  pluralDisplayName: "Miles Accruals",
  description: "A record of miles earned by a member through flights, partner activity, or promotional events.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberNumber: str(),
    milesAmount: int(),
    accrualDate: ts(),
    accrualType: str(),
    flightNumber: str(),
    routeCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTierStatus = defineObject({
  apiName: "TierStatus",
  displayName: "Tier Status",
  pluralDisplayName: "Tier Statuses",
  description: "Current loyalty tier status for a member, including qualification metrics and expiration tracking.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberNumber: str(),
    currentTier: str(),
    qualifyingMiles: int(),
    tierExpirationDate: ts(),
    nextTierUpgrade: str(),
    isUpgradeEligible: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRewardRedemption = defineObject({
  apiName: "RewardRedemption",
  displayName: "Reward Redemption",
  pluralDisplayName: "Reward Redemptions",
  description: "A record of a member redeeming miles for a reward such as a free flight, upgrade, or partner benefit.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberNumber: str(),
    milesSpent: int(),
    redemptionDate: ts(),
    rewardType: str(),
    redemptionStatus: str(),
    confirmationCode: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMilesTransfer = defineObject({
  apiName: "MilesTransfer",
  displayName: "Miles Transfer",
  pluralDisplayName: "Miles Transfers",
  description: "A record of miles transferred between members or to partner programs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceMemberNumber: str(),
    targetMemberNumber: str(),
    milesAmount: int(),
    transferDate: ts(),
    transferFee: dbl(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPurchaseProcessing = defineObject({
  apiName: "PurchaseProcessing",
  displayName: "Purchase Processing",
  pluralDisplayName: "Purchase Processings",
  description: "A record of a fare purchase that triggers miles accrual and tier qualification updates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberNumber: str(),
    fareAmount: dbl(),
    purchaseDate: ts(),
    bookingReference: str(),
    isRefundable: bool(),
    paymentMethod: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMemberHasTierStatus = defineLink({
  apiName: "memberHasTierStatus",
  one: {
    object: objMemberEnrollment,
    metadata: {
      apiName: "tierStatuses",
      displayName: "tierStatuses",
      pluralDisplayName: "tierStatuses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTierStatus,
    metadata: {
      apiName: "enrollmentRecord",
      displayName: "enrollmentRecord",
      pluralDisplayName: "enrollmentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMemberHasMilesAccruals = defineLink({
  apiName: "memberHasMilesAccruals",
  one: {
    object: objMemberEnrollment,
    metadata: {
      apiName: "milesAccruals",
      displayName: "milesAccruals",
      pluralDisplayName: "milesAccruals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMilesAccrual,
    metadata: {
      apiName: "enrollmentRecord",
      displayName: "enrollmentRecord",
      pluralDisplayName: "enrollmentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMemberHasRedemptions = defineLink({
  apiName: "memberHasRedemptions",
  one: {
    object: objMemberEnrollment,
    metadata: {
      apiName: "rewardRedemptions",
      displayName: "rewardRedemptions",
      pluralDisplayName: "rewardRedemptions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRewardRedemption,
    metadata: {
      apiName: "enrollmentRecord",
      displayName: "enrollmentRecord",
      pluralDisplayName: "enrollmentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMemberInitiatesTransfer = defineLink({
  apiName: "memberInitiatesTransfer",
  one: {
    object: objMemberEnrollment,
    metadata: {
      apiName: "milesTransfers",
      displayName: "milesTransfers",
      pluralDisplayName: "milesTransfers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMilesTransfer,
    metadata: {
      apiName: "enrollmentRecord",
      displayName: "enrollmentRecord",
      pluralDisplayName: "enrollmentRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPurchaseTriggersAccrual = defineLink({
  apiName: "purchaseTriggersAccrual",
  one: {
    object: objPurchaseProcessing,
    metadata: {
      apiName: "milesAccruals",
      displayName: "milesAccruals",
      pluralDisplayName: "milesAccruals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMilesAccrual,
    metadata: {
      apiName: "purchaseRecord",
      displayName: "purchaseRecord",
      pluralDisplayName: "purchaseRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterNewMember = defineCreateObjectAction({
  objectType: objMemberEnrollment,
  apiName: "register-new-member",
  displayName: "Register New Member",
  description: "Creates a new frequent flyer program member enrollment record and assigns an initial tier.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberNumber: reqStr(),
    enrollmentDate: reqTs(),
    initialTier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAccrueMilesToMember = defineCreateObjectAction({
  objectType: objMilesAccrual,
  apiName: "accrue-miles-to-member",
  displayName: "Accrue Miles to Member",
  description: "Records a miles accrual transaction for a member based on flight or partner activity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberNumber: reqStr(),
    milesAmount: reqInt(),
    accrualDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateTierQualification = defineCreateObjectAction({
  objectType: objTierStatus,
  apiName: "update-tier-qualification",
  displayName: "Update Tier Qualification",
  description: "Recalculates a member's tier qualification metrics and updates upgrade eligibility.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberNumber: reqStr(),
    currentTier: reqStr(),
    qualifyingMiles: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProcessRewardRedemption = defineCreateObjectAction({
  objectType: objRewardRedemption,
  apiName: "process-reward-redemption",
  displayName: "Process Reward Redemption",
  description: "Deducts miles from a member's balance and processes a reward redemption request.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberNumber: reqStr(),
    milesSpent: reqInt(),
    redemptionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteMilesTransfer = defineCreateObjectAction({
  objectType: objMilesTransfer,
  apiName: "execute-miles-transfer",
  displayName: "Execute Miles Transfer",
  description: "Initiates or completes a miles transfer between members or to a partner program.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceMemberNumber: reqStr(),
    targetMemberNumber: reqStr(),
    milesAmount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordFarePurchase = defineCreateObjectAction({
  objectType: objPurchaseProcessing,
  apiName: "record-fare-purchase",
  displayName: "Record Fare Purchase",
  description: "Logs a fare purchase event that triggers downstream miles accrual and tier updates.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberNumber: reqStr(),
    fareAmount: reqDbl(),
    purchaseDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
