Engineering & Type-Safety SOP

Prime Directive

Maintain deterministic, verifiable behavior across all code by enforcing strict engineering and type-safety rules.

Scope

All codebases (frontend, backend, shared libraries).

Build, lint, format, and CI configurations.

Type systems and static analysis tools.

Non-Negotiable Laws

Type safety MUST be enabled in strict mode for all type systems in use.

Use of untyped or loosely typed constructs (e.g., any, untyped JSON) MUST be minimized and explicitly justified.

Public interfaces (APIs, components, modules) MUST be fully typed at their boundaries.

Runtime type checks MUST protect all untrusted inputs (network, user input, external systems).

All code MUST pass linting and formatting checks before merging.

CI MUST block merges on failing tests, type errors, or lint violations.

Feature flags MUST be typed and centrally declared; no magic string flags.

Global mutable state outside approved state mechanisms is forbidden.

Error handling paths MUST be explicit and typed; swallowed errors are not allowed.

Logging MUST be structured and typed at the call boundary; no arbitrary string concatenation for critical logs.

All build pipelines MUST be reproducible and deterministic.

Security-sensitive code paths MUST be reviewed and MUST not bypass type-safety rules.

All testing tools and frameworks MUST integrate with the type system where possible.

Decision Hierarchy

From highest to lowest:

Meta / System Architecture SOP

Security / Compliance SOPs (if present)

Backend Data Contracts / API Boundary SOP

Engineering & Type-Safety SOP (this document)

All architecture and UI SOPs

Process / Flow

Define type-level contracts before implementation.

Enforce static analysis and type checks locally and in CI.

Regularly tighten type rules; never relax them for convenience.

Resolve conflicts in favor of stronger type guarantees.

Forbidden Patterns

Suppressing type errors with blanket ignore directives.

Casting away types to “force” correctness.

Dynamically building critical logic with untyped structures.

Relying solely on tests instead of types for structural correctness.

Disabling lint or type checks in CI for speed.

Output Requirements

Standardized type configuration for all projects.

Lint and format rules shared across codebases.

Approved list of patterns for handling unknown or dynamic data.

Documented guidelines for error, logging, and feature-flag typing.

Quality Gate

Are there any untyped public interfaces?

Are any type errors suppressed instead of fixed?

Do tests and types reinforce each other instead of overlapping?

Is CI enforcing all required checks without manual intervention?

Failure Modes

Silent runtime failures from unvalidated external data.

Type-safety bypasses to “unblock” features.

Divergence between type declarations and runtime data.

Regressions caused by disabled static checks.

Definition of Done

All code passes strict type, lint, and test gates.

All public interfaces are typed and validated.

No known untyped critical paths remain.

Type-safety is treated as architectural, not optional tooling.