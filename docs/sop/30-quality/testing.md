Testing SOP
Prime Directive

Guarantee that system behavior, contracts, and UI flows remain correct and stable over time through deterministic testing rules.

Scope

All automated tests for frontend, backend, and shared code.

Test environments, fixtures, and data.

Test coverage requirements and structure.

Non-Negotiable Laws

Testing SOP MUST define the minimum test obligations per module type (component, service, flow, contract).

Critical business logic and contracts MUST have automated tests.

Tests MUST be deterministic and independent; no order dependencies are allowed.

Tests MUST reflect architectural and SOP invariants, not implementation details.

UI components MUST have tests for their public contracts and state transitions.

API and contract tests MUST verify success, error, and edge-case behavior.

End-to-end tests MUST cover critical user journeys and core flows.

Flaky tests are forbidden; they MUST be fixed or removed, not ignored.

Tests MUST run in CI on every merge path; bypassing is forbidden.

Test data MUST be controlled and reproducible; external dependencies MUST be mocked or isolated unless specifically tested.

Security, accessibility, and performance invariants MUST have defined testing strategies.

Test coverage targets MUST be specified and met per module type, but MUST NOT encourage meaningless tests.

Decision Hierarchy

From highest to lowest:

Meta / System Architecture SOP

Security / Compliance SOPs (if present)

Backend Data Contracts / API Boundary SOP

Engineering & Type-Safety SOP

Testing SOP (this document)

UI and domain-specific SOPs

Process / Flow

Derive required test types and coverage from architecture and SOP invariants.

Define test suites per layer (unit, integration, e2e, contract).

Enforce test execution in CI with clear pass/fail criteria.

Review tests when modifying architecture or contracts to maintain alignment.

Forbidden Patterns

Tests that depend on real external systems without isolation or contracts.

Asserting implementation details instead of observable behavior.

Conditional or skipped tests that remain in code indefinitely.

Relying on manual QA in place of required automated tests.

Large, brittle e2e tests with overlapping responsibilities and no clear scope.

Unbounded fixture data that makes tests slow and hard to reason about.

Output Requirements

Test taxonomy (unit, integration, e2e, contract) with scopes defined.

Coverage expectations per module type and domain.

CI policy specifying when and how tests run.

Mapping from architecture invariants to specific test obligations.

Quality Gate

Are all critical flows and contracts test-covered?

Are there any known flaky tests or ignored failures?

Are tests fast enough to run on each merge path?

Do tests validate SOP invariants across architecture, state, and UI?

Failure Modes

Regressions in critical flows due to missing or outdated tests.

Contracts changed without corresponding test updates.

Large suites of brittle or meaningless tests that hinder change.

CI bypassed or weakened under delivery pressure.

Definition of Done

All defined test types are implemented and enforced.

Critical paths and contracts are covered and stable.

CI fails on meaningful test, type, or lint violations.

Tests are aligned with SOPs and architecture, not in conflict.