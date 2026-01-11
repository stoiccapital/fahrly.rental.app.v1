Prime Directive

Enforce deterministic, type-safe component contracts across all UI.
Eliminate component sprawl and ambiguity by governing APIs, variants, states, and composition.

Scope

Governs:

All reusable UI components (buttons, inputs, cards, tables, modals, etc.)

Their props/inputs, outputs, events, and allowed states

Naming, versioning, and variant rules

Composition and slotting patterns

Non-Negotiable Laws

Component Definition
1.1. Every component MUST have a single, explicit purpose.
1.2. Component names MUST follow a global naming convention.
1.3. Components MUST NOT mix multiple unrelated concerns.

API Shape
2.1. All props MUST be explicitly typed and documented.
2.2. Optional vs required props MUST be deterministic.
2.3. “Escape hatch” props (e.g., arbitrary style overrides) are forbidden, except where explicitly allowed.

Variants
3.1. Variants MUST be modeled as discrete, typed options (e.g., variant = "primary" | "secondary").
3.2. No free-form string flags for visual intent.
3.3. Variants MUST not multiply unbounded (finite, closed set per component).

State
4.1. Components MUST be either controlled, uncontrolled, or purely presentational — never ambiguous.
4.2. Controlled components MUST document state ownership.
4.3. Internal state MUST be used only for transient UI concerns (e.g., open/close), never as a source of truth for business data.

Composition
5.1. Components MUST be composable via explicit slots (children, header, footer, actions, etc.).
5.2. Components MUST NOT assume global context unless defined by a separate Context Contract SOP.
5.3. Deep nesting >3 levels inside a single component is forbidden.

Events
6.1. Events MUST be explicitly typed (e.g., success, cancel, change).
6.2. Components MUST NOT emit raw, untyped event payloads.
6.3. Event names MUST be consistent across similar components.

Dependencies
7.1. Components MUST NOT depend directly on backend contracts.
7.2. Components MUST receive domain data via UI-specific DTOs or view models.

Versioning
8.1. Breaking changes to component APIs MUST be versioned and documented.
8.2. Deprecated props MUST have an explicit sunset policy.

Decision Hierarchy

Meta SOP

UI Architecture SOP

Component Contract SOP

Visual Language SOP

Interaction & Behavior SOP

Engineering SOP

Process / Flow

Define component catalog and purpose for each.

Define contracts (props, variants, events, states).

Map components to visual and interaction tokens.

Validate that no component duplicates another’s purpose.

Forbidden Patterns

“God components” handling layout, data, and presentation.

Arbitrary any or untyped props.

Variant explosion (unbounded configurations).

Context-dependent behavior without explicit contracts.

Output Requirements

GPT MUST output:

Component catalog with purpose statements

Contract definitions (props/variants/events/state model)

Composition rules (slots, nesting limits)

Dependency constraints (what layer may use which component)

No framework-specific code.

Quality Gate

Before components are approved:

Every reusable pattern is represented by exactly one component family.

All APIs are typed and documented.

No forbidden escape hatches or hidden state sources exist.

If any item fails → Component Contract MUST NOT be approved.

Failure Modes

Duplicate components for the same purpose.

Components leaking backend or domain logic.

Unclear ownership of state and events.

Definition of Done

Component Contract is DONE when:

All components are cataloged and governed.

No new UI need requires inventing ad hoc components.

Contracts can be enforced automatically in FE code.