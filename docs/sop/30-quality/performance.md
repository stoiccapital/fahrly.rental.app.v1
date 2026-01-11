Performance SOP
Prime Directive

Maintain predictable, acceptable performance for users and systems by enforcing clear budgets and constraints on resource usage.

Scope

All frontend and backend performance characteristics.

Network usage, rendering, computation, and storage.

Per-interaction and per-view performance budgets.

Non-Negotiable Laws

Performance budgets MUST be defined per surface and interaction type (e.g., load, navigation, action).

UIs MUST remain responsive; long-running operations MUST be asynchronous or offloaded.

Large data sets MUST use pagination, windowing, or streaming; full unbounded loads are forbidden.

Repeated network calls for identical data MUST be prevented with caching or deduplication strategies.

Heavy computations MUST be isolated and optimized; unnecessary recomputations are forbidden.

Rendering layers MUST minimize unnecessary re-renders by following state and component architecture SOPs.

Blocking operations on the main UI thread beyond defined thresholds are forbidden.

Assets (scripts, images, fonts) MUST comply with size and loading strategy constraints.

Lazy-loading and code-splitting MUST be used for non-critical paths where applicable.

Performance degradations MUST be observable via metrics and profiling.

Feature additions MUST respect existing performance budgets; “temporary” breaches are not allowed.

Background tasks MUST not starve interactive tasks.

Decision Hierarchy

From highest to lowest:

Meta / System Architecture SOP

Security / Compliance SOPs (if present)

Performance SOP (this document)

UI Architecture and Backend Architecture SOPs

State Management, Component, and UX Flow SOPs

Process / Flow

Define performance budgets for new products, surfaces, and flows.

Choose data and rendering strategies that satisfy the budgets.

Measure and profile critical paths regularly.

Resolve conflicts between new features and performance budgets by adjusting scope, not budgets.

Forbidden Patterns

Fetching more data than required for the immediate UI.

Rendering hidden or off-screen elements without virtualization.

Recomputing expensive values without memoization or caching.

Loading all scripts and assets eagerly on first paint without justification.

Ignoring performance regressions detected in monitoring data.

Using performance optimizations that break correctness or determinism.

Output Requirements

Documented performance budgets per major surface and flow.

Agreed metrics and thresholds for performance monitoring.

Guidelines for data loading, caching, and rendering strategies.

Profiling baselines for critical interactions.

Quality Gate

Do all surfaces meet the defined performance budgets?

Are performance regressions detectable and tracked?

Are expensive operations localized and optimized?

Are users protected from long-blocking operations?

Failure Modes

Gradual degradation due to uncontrolled feature growth.

Repeated data loads and redundant computations.

Ignored performance metrics leading to poor user experience.

Premature micro-optimizations that complicate architecture.

Definition of Done

Performance budgets exist and are enforced.

Monitoring confirms budgets are respected under expected load.

No known critical flows regularly exceed agreed thresholds.

New features are evaluated against performance constraints before acceptance.