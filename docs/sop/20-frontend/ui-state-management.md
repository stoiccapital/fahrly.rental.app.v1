Prime Directive

Enforce deterministic, predictable UI state across all frontend surfaces.
Eliminate state chaos by defining where state lives, how it flows, and which patterns are forbidden.

Scope

Governs:

Local component state

View-level state

Global UI state

Server vs client state boundaries

Derived vs source-of-truth rules

Non-Negotiable Laws

State Categories
1.1. All state MUST be categorized as: server data, client UI state, client domain state, or derived state.
1.2. Categories MUST NOT be mixed in a single store or hook.

Ownership
2.1. Each piece of state MUST have a single owner (component, view, or global store).
2.2. Child components MUST NOT maintain their own copy of parent-owned state.

Source of Truth
3.1. Server remains the source of truth for persisted data.
3.2. UI MAY cache or mirror server data but MUST not become authoritative.
3.3. Derived state MUST be computed from source state, not stored separately.

Global State
4.1. Global state MUST be reserved for cross-view concerns only.
4.2. Per-view data MUST NOT be stored globally.
4.3. Global UI state (theme, auth, feature flags) MUST use dedicated, governed mechanisms.

Local State
5.1. Components MAY own local UI-only state (hover, open/close, temporary input).
5.2. Business-critical data MUST NOT live solely in local state.

Async State
6.1. Every async operation MUST expose loading, success, and error states.
6.2. Retry logic, if present, MUST be explicit and deterministic.

State Mutation
7.1. State mutations MUST be explicit and traceable.
7.2. Implicit mutations via side effects are forbidden.

Persistence
8.1. Client-side persistence (localStorage, etc.) MUST be explicit and minimal.
8.2. Persistent UI state (e.g., theme) MUST be modeled separately from transient UI state.

Decision Hierarchy

Meta SOP

System / Backend Data Contracts

UI State Management SOP

UI Architecture SOP

Component Contract SOP

Engineering SOP

Process / Flow

Classify all state into categories.

Assign ownership (global/view/component) per state item.

Define data flow paths (server → UI → server, or UI-only).

Validate derived state rules and forbidden patterns.

Forbidden Patterns

Duplicate copies of the same state in multiple places.

View-specific data in global stores.

Uncontrolled two-way bindings without ownership rules.

Hidden global state used implicitly by components.

Output Requirements

GPT MUST output:

State category definitions

Ownership map per state type

Allowed patterns (global, view, local)

Async state lifecycle rules

No library-specific implementation.

Quality Gate

Before state model is approved:

Every significant data item has a single owner.

No circular state dependencies exist.

Derived vs source-of-truth is clearly defined.

If any item fails → State Management MUST NOT be approved.

Failure Modes

Debugging becomes impossible due to scattered state.

UI shows inconsistent data across components.

Performance or correctness issues from redundant stores.

Definition of Done

UI State Management is DONE when:

All state can be traced from source to use.

UI behavior is predictable across reloads and flows.

Adding new screens does not require ad hoc state hacks.