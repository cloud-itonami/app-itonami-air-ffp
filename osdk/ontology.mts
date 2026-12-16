import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMemberEnrollment = defineObject({
  apiName: "MemberEnrollment",
  displayName: "Member Enrollment",
  pluralDisplayName: "Member Enrollments",
  description: "A registered frequent flyer program member record with tier and personal details.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberNumber: str(),
    givenName: str(),
    familyName: str(),
    enrollmentDate: ts(),
    currentTier: str(),
    isEligibleForUpgrade: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMilesAccrual = defineObject({
  apiName: "MilesAccrual",
  displayName: "Miles Accrual",
  pluralDisplayName: "Miles Accruals",
  description: "A record of miles earned by a member from a qualifying flight or partner activity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberEntityId: str(),
    flightNumber: str(),
    routeOrigin: str(),
    routeDestination: str(),
    milesEarned: int(),
    accrualDate: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTierStatus = defineObject({
  apiName: "TierStatus",
  displayName: "Tier Status",
  pluralDisplayName: "Tier Statuses",
  description: "A snapshot of a member's tier qualification progress and benefits.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberEntityId: str(),
    qualifyingMiles: int(),
    qualifyingFlights: int(),
    tierYearStart: ts(),
    tierYearEnd: ts(),
    isDowngradePending: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRewardRedemption = defineObject({
  apiName: "RewardRedemption",
  displayName: "Reward Redemption",
  pluralDisplayName: "Reward Redemptions",
  description: "A record of a member redeeming miles for a reward such as a free flight or upgrade.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberEntityId: str(),
    rewardType: str(),
    milesSpent: int(),
    redemptionDate: ts(),
    isConfirmed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMilesTransfer = defineObject({
  apiName: "MilesTransfer",
  displayName: "Miles Transfer",
  pluralDisplayName: "Miles Transfers",
  description: "A record of miles transferred between member accounts or to a partner program.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceMemberEntityId: str(),
    targetMemberEntityId: str(),
    milesTransferred: int(),
    transferDate: ts(),
    isReversible: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
    memberEntityId: str(),
    fareAmount: dbl(),
    currencyCode: str(),
    purchaseDate: ts(),
    isRefundable: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMemberHasAccruals = defineLink({
  apiName: "memberHasAccruals",
  one: {
    object: objMemberEnrollment,
    metadata: {
      apiName: "accrualRecords",
      displayName: "accrualRecords",
      pluralDisplayName: "accrualRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMilesAccrual,
    metadata: {
      apiName: "memberRecord",
      displayName: "memberRecord",
      pluralDisplayName: "memberRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMemberHasTierStatus = defineLink({
  apiName: "memberHasTierStatus",
  one: {
    object: objMemberEnrollment,
    metadata: {
      apiName: "tierStatusRecords",
      displayName: "tierStatusRecords",
      pluralDisplayName: "tierStatusRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTierStatus,
    metadata: {
      apiName: "memberRecord",
      displayName: "memberRecord",
      pluralDisplayName: "memberRecord",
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
      apiName: "redemptionRecords",
      displayName: "redemptionRecords",
      pluralDisplayName: "redemptionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRewardRedemption,
    metadata: {
      apiName: "memberRecord",
      displayName: "memberRecord",
      pluralDisplayName: "memberRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMemberHasTransfers = defineLink({
  apiName: "memberHasTransfers",
  one: {
    object: objMemberEnrollment,
    metadata: {
      apiName: "transferRecords",
      displayName: "transferRecords",
      pluralDisplayName: "transferRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMilesTransfer,
    metadata: {
      apiName: "memberRecord",
      displayName: "memberRecord",
      pluralDisplayName: "memberRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMemberHasPurchases = defineLink({
  apiName: "memberHasPurchases",
  one: {
    object: objMemberEnrollment,
    metadata: {
      apiName: "purchaseRecords",
      displayName: "purchaseRecords",
      pluralDisplayName: "purchaseRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPurchaseProcessing,
    metadata: {
      apiName: "memberRecord",
      displayName: "memberRecord",
      pluralDisplayName: "memberRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "airFfpFrequentFlyerToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "airFfpFrequentFlyerGovernedRecords",
      displayName: "airFfpFrequentFlyerGovernedRecords",
      pluralDisplayName: "airFfpFrequentFlyerGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMemberEnrollment,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "airFfpFrequentFlyerToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "airFfpFrequentFlyerDomainItems",
      displayName: "airFfpFrequentFlyerDomainItems",
      pluralDisplayName: "airFfpFrequentFlyerDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMemberEnrollment,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterNewMember = defineCreateObjectAction({
  objectType: objMemberEnrollment,
  apiName: "register-new-member",
  displayName: "Register New Member",
  description: "Creates a new frequent flyer member enrollment record with initial tier set to Bronze.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberNumber: reqStr(),
    givenName: reqStr(),
    familyName: reqStr(),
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
  description: "Records a miles accrual event linked to a member's flight activity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberEntityId: reqStr(),
    flightNumber: reqStr(),
    routeOrigin: reqStr(),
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
  description: "Recalculates a member's tier qualification based on accumulated miles and flights.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberEntityId: reqStr(),
    qualifyingMiles: reqInt(),
    qualifyingFlights: reqInt(),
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
  description: "Deducts miles from a member's balance and confirms a reward redemption.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    memberEntityId: reqStr(),
    rewardType: reqStr(),
    milesSpent: reqInt(),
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
  description: "Transfers miles between two member accounts or to an external partner program.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceMemberEntityId: reqStr(),
    targetMemberEntityId: reqStr(),
    milesTransferred: reqInt(),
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
    memberEntityId: reqStr(),
    fareAmount: reqDbl(),
    currencyCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
