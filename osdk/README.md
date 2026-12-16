<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-redelivery — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-redelivery-v1`
- **Display Name**: Itonami Redelivery Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiRedeliveryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiRedeliveryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `RedeliveryApp` (PK: `entityId`) — Top-level governed application artifact representing a deployed Itonami redelivery service instance.
- `KotobaSpec` (PK: `entityId`) — Kotoba S-form ontology specification governing domain model definitions and invariants.
- `WasmBuildArtifact` (PK: `entityId`) — Compiled WebAssembly build artifact produced from the ClojureScript frontend pipeline.
- `MigrationPlan` (PK: `entityId`) — Governed migration plan for transitioning between ontology or deployment states.
- `OperatorRunbook` (PK: `entityId`) — Approved operational runbook governing manual intervention procedures for the redelivery pipeline.
- `KotodamaManifest` (PK: `entityId`) — JSON-LD manifest binding Kotoba concepts to ontology metadata for governed artifact registration.
