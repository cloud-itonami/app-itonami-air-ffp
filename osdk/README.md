<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-air-ffp — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-air-ffp-v1`
- **Display Name**: Air FFP Frequent Flyer Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `airFfpFrequentFlyerToRepositoryAnchor` -> `gov.RepositoryAnchor`, `airFfpFrequentFlyerToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `MemberEnrollment` (PK: `entityId`) — A registered frequent flyer program member record with tier and personal details.
- `MilesAccrual` (PK: `entityId`) — A record of miles earned by a member from a qualifying flight or partner activity.
- `TierStatus` (PK: `entityId`) — A snapshot of a member's tier qualification progress and benefits.
- `RewardRedemption` (PK: `entityId`) — A record of a member redeeming miles for a reward such as a free flight or upgrade.
- `MilesTransfer` (PK: `entityId`) — A record of miles transferred between member accounts or to a partner program.
- `PurchaseProcessing` (PK: `entityId`) — A record of a fare purchase that triggers miles accrual and tier qualification updates.
