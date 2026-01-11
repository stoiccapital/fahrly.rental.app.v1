Registry & Enforcement SOP

(aka System Closure / Governance SOP)

Prime Directive

Turn all architectural, UI, and system rules into closed, enumerable, and mechanically enforceable registries, so that drift is impossible and quality compounds over time.

This SOP is the binding authority that converts all other SOPs from guidelines into a locked system.

Scope

This SOP governs:

All registries that define what is allowed to exist

How new entries are introduced, versioned, deprecated, or removed

How SOP violations are detected and enforced

CI / QA gates that mechanically prevent drift

System closure (finite sets, not open-ended rules)

Applies to:

UI (app, dashboards, tools)

Design system

Contracts & APIs

Navigation & flows

Errors & feedback

Performance, accessibility, testing

Decision Hierarchy

Highest authority below Meta SOP

Order of precedence:

Meta / System Architecture SOP

Registry & Enforcement SOP (this document)

Security / Compliance SOPs

Backend Contracts / API SOP

UI Architecture SOP

All remaining UI / UX / Design / Testing SOPs

If something is not registered, it does not exist, regardless of lower SOPs.

Non-Negotiable Laws
1. Closed World Rule

The system is closed by default.

Anything not explicitly registered in an approved registry is forbidden.

No ad-hoc:

tokens

layouts

components

routes

error codes

contracts

states

interaction patterns

2. Mandatory Registries (Single Source of Truth)

The following registries MUST exist and are the only legal source of truth:

2.1 Token Registry

Color tokens

Typography tokens

Spacing tokens

Radius tokens

Elevation tokens

Motion tokens

No raw values allowed anywhere.

2.2 Layout Registry

Allowed layout types

Grid systems

Responsive rules

Breakpoint behavior

Views may only use layouts from this registry.

2.3 Component Catalog Registry

For every reusable component:

Purpose (single responsibility)

Props (typed)

Variants (finite)

State model

Events

Version

Deprecation status

No component may exist outside the catalog.

2.4 Route & Screen Registry

Canonical route → view mapping

Entry points

Valid exits

Navigation depth

No screen without a registered route identity.

2.5 Error Code Registry

Error taxonomy

Error codes

Severity

User-facing surface (inline / toast / modal / global)

Logging & alerting rules

No string-based or ad-hoc errors allowed.

2.6 Contract Registry

API contracts

Event schemas

Versions

Deprecation lifecycle

Supported consumers

UI may only consume registered contract versions.

3. Registry Extension Rules

Adding anything new requires a registry extension, not a local change.

Rules:

New entries MUST declare purpose and scope

Breaking changes MUST create a new version

Deprecated entries MUST define a sunset policy

Temporary entries are forbidden

No silent expansion of the system.

4. Enforcement Gates (Hard Failures)

Violations of registries or SOP invariants MUST fail CI.

Minimum enforcement includes:

❌ Raw colors, spacing, typography → FAIL

❌ Unregistered components or layouts → FAIL

❌ Backend access below View layer → FAIL

❌ UI importing backend/domain models → FAIL

❌ Unregistered error codes → FAIL

❌ Navigation without canonical route → FAIL

❌ SOP-required tests missing → FAIL

❌ Accessibility or performance budgets exceeded → FAIL

Manual review is not sufficient.

5. Default Budgets (Until Explicitly Overridden)

These defaults apply unless a higher SOP explicitly overrides them:

Accessibility: WCAG AA minimum

Performance:

Initial load budget defined

Interaction latency budget defined

Navigation:

Maximum depth defined

Testing:

Minimum test obligations per module type

Defaults prevent “we’ll define it later.”

6. Drift Prevention Rule

Drift is treated as a system failure, not a style issue.

Examples of drift:

Slight spacing differences

Variant proliferation

Duplicate components with same purpose

Screen-specific layout hacks

Inconsistent error messaging

Drift must be:

detected

blocked

removed

7. No Runtime Bypasses

Runtime configuration, feature flags, or environment variables:

MUST NOT bypass registries

MUST NOT introduce new structure

MUST NOT alter architecture invariants

Architecture is fixed at build-time.

Output Requirements

This SOP requires the existence of:

Registry documents (or machine-readable equivalents)

Change logs for registry modifications

CI enforcement rules mapped to SOP violations

Version history for breaking changes

No registry → system is incomplete.

Quality Gate

This SOP is PASS only if:

All registries exist and are authoritative

All UI and backend artifacts trace back to a registry

CI blocks unregistered or ad-hoc additions

No open-ended sets remain in the system

Failure Modes

This SOP is violated when:

“Just one exception” is allowed

Review replaces enforcement

Temporary hacks become permanent

Teams invent patterns instead of extending registries

Definition of Done

The system is DONE when:

Nothing new can be added without governance

UI quality does not degrade over time

New screens take minutes, not decisions

Stripe-level consistency is structural, not aspirational

The system remains stable for 10+ years