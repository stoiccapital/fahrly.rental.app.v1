UX Flow & Navigation SOP
Prime Directive

Enforce deterministic UX flows and navigation across all UI surfaces.
Eliminate flow drift by defining invariant navigation patterns, transitions, and back/forward behavior.

Scope

Governs:

Application navigation model (routes, stacks, tabs)

Flow patterns (wizards, multi-step, modal flows)

Forward/back behavior

Cross-surface navigation consistency

This SOP complements, but does not duplicate, any surface-specific navigation SOPs (e.g., LP Navigation).

Non-Negotiable Laws

Navigation Model
1.1. The product MUST use a defined navigation model: routes, stacks, and/or tabs.
1.2. Each screen MUST have exactly one canonical route identity.

Entry & Exit
2.1. Each primary flow MUST define an entry point and valid exit points.
2.2. Flows MUST NOT trap users without an explicit exit.

Back/Forward
3.1. Back behavior MUST be deterministic for each flow.
3.2. Browser or platform back MUST NOT be overridden except where explicitly defined.

Hierarchies
4.1. Navigation hierarchies MUST be shallow and explicit (e.g., App → Area → Screen).
4.2. Deep nesting beyond a defined depth is forbidden without justification.

Modals & Overlays
5.1. Modals MUST NOT be used as primary navigation surfaces.
5.2. Modal flows MUST define cancel, confirm, and dismiss behavior.
5.3. Overlay stacking depth MUST be limited and governed.

Multi-Step Flows
6.1. Multi-step flows MUST define step order and allowed transitions.
6.2. Users MUST have a consistent mental model of progress (e.g., progress indicator).

Cross-Surface Links
7.1. Links from LP → App → Docs (and similar) MUST follow a defined hierarchy.
7.2. Cross-surface spoofing or context loss is forbidden (user MUST understand where they are).

State & Navigation
8.1. Navigation state MUST NOT be stored in uncontrolled global state.
8.2. URL or route identity MUST be the source of truth for screen identity, where applicable.

Decision Hierarchy

Meta SOP

Product Architecture / Information Architecture SOP

UX Flow & Navigation SOP

Surface-specific Navigation SOPs (e.g., LP Header Navigation)

Component Contract SOP

Engineering SOP

Process / Flow

Define navigation models (routes, stacks, tabs).

Map screens and flows into navigation structures.

Define entry/exit points and back/forward rules.

Validate modals, wizards, and overlays against patterns.

Forbidden Patterns

Using modals as replacement for real screens.

Overriding back behavior inconsistently.

Deep, unstructured navigation chains.

Hidden flows reachable only via obscure links.

Output Requirements

GPT MUST output:

Navigation model definition

Screen map (route → screen → flow)

Flow blueprints (steps, entry/exit, back behavior)

Modal and overlay usage rules

No routing library specifics.

Quality Gate

Before UX flow is approved:

Every primary task has a clear start and end.

Navigation is consistent across platforms.

Back/forward behavior is predictable.

If any item fails → UX Flow & Navigation MUST NOT be approved.

Failure Modes

Users get lost or stuck in flows.

Different parts of the app behave differently for the same patterns.

Navigation changes silently break expectations.

Definition of Done

UX Flow & Navigation is DONE when:

All flows and screens are mapped and invariant.

Navigation can be reasoned about from a single blueprint.

Adding new flows does not require breaking existing navigation rules.