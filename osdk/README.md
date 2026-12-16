<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-disclosures — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-disclosures-v1`
- **Display Name**: App Disclosure Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `appDisclosuresToRepositoryAnchor` -> `gov.RepositoryAnchor`, `appDisclosuresToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `AppDisclosurePage` (PK: `entityId`) — A public HTML disclosure page served at disclosures.awai.network, linked from a consent dialog for a specific app.
- `AppIdentifier` (PK: `entityId`) — An Android package name identifier taken from tauri.conf.json, used as the folder name and app key.
- `ConsentDialogLink` (PK: `entityId`) — A link from a consent dialog (foreign-info-url) to a disclosure page, used in actor-runtime operations.
- `DataTransferRegime` (PK: `entityId`) — A country-level data protection regime referenced by disclosure pages, per 施行規則 17 条 2 項.
- `FolderValidationRule` (PK: `entityId`) — A rule enforced by scripts/check-folders.mts to validate top-level folder names as Android package names.
- `ValidationDigest` (PK: `entityId`) — A SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE execution mode.
