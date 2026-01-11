Prime Directive

Enforce deterministic, reusable UI architecture across all frontend surfaces.
Eliminate structural drift by defining immutable laws for shells, layouts, views, components, and primitives.

Scope

Governs:

UI layer hierarchy (shell → layout → view → component → primitive)

Route and screen composition

Layout and container structure

Cross-cutting UI concerns (loading, error, empty states)

UI boundaries with backend and non-UI systems

Applies to all frontend experiences: app UI, dashboards, settings, landing pages, internal tools.

Non-Negotiable Laws

Layer Hierarchy
1.1. All UI MUST follow this hierarchy: App Shell → Layout → View → Component → Primitive.
1.2. Layers MUST NOT be skipped or merged arbitrarily.
1.3. App Shell owns global chrome (nav, sidebar, global alerts).
1.4. Views own screen-level structure, not global navigation.

Responsibilities
2.1. App Shell MUST NOT contain business logic.
2.2. Layouts MAY only control grid, spacing, and responsive breakpoints.
2.3. Views MUST compose components and orchestrate state, but not contain UI primitives.
2.4. Components MUST encapsulate reusable visual + behavioral patterns.
2.5. Primitives MUST map directly to base HTML or native UI widgets.

Backend Boundary
3.1. No UI layer below View may call backend APIs directly.
3.2. Data MUST cross from backend into UI via typed data contracts.
3.3. UI MUST treat backend as opaque; no UI rule may depend on internal backend structure.

Layout Model
4.1. All layouts MUST use a single global layout model (e.g., container + grid).
4.2. Screen-specific layout hacks are forbidden.
4.3. Layout decisions MUST be made at Layout or View level, never inside leaf components.

Responsiveness
5.1. Every View MUST define behavior for mobile, tablet, and desktop.
5.2. Responsive changes MUST occur at Layout/View level, not inside individual components.
5.3. No breakpoint-specific branching is allowed in primitives.

Cross-Cutting States
6.1. Loading, error, and empty states MUST be defined at View level.
6.2. Components MUST expose state slots (loading, error) instead of embedding fetch logic.
6.3. Global error or toast systems MUST be owned by the App Shell or a defined Global UI Layer.

Determinism
7.1. The same route + input state MUST always produce the same UI tree.
7.2. Randomized layouts, ordering, or conditional structure without explicit config are forbidden.

Extension
8.1. New views MUST reuse existing layouts when possible.
8.2. New layouts MUST be justified by a Layout Registry, not created ad hoc.

Decision Hierarchy

Meta SOP / System Architecture

UI Architecture SOP (this)

UI State Management SOP

Component Contract SOP

Visual Language SOP

Interaction & Behavior SOP

UX Flow & Navigation SOP

Lower layers MUST NOT violate higher architectural constraints.

Process / Flow

Define App Shell(s) for the product.

Define Layout types and their allowed usage.

Map routes to Views and required Layouts.

Map each View to its component tree (components → primitives).

Define loading/error/empty patterns per View.

Validate that no component/primitives violate layer responsibilities.

Forbidden Patterns

Components that act as full-page layouts.

Views that include raw primitives without components.

Backend calls from components or primitives.

Screen-specific layout hacks added directly to components.

Random or data-order-dependent structure without explicit rules.

Output Requirements

GPT MUST output:

App Shell definition(s)

Layout catalog and responsibilities

View-to-layout mapping

Component tree blueprints per View

Cross-cutting state model (loading/error/empty ownership)

No framework-specific code or implementation details.

Quality Gate

Before UI architecture is accepted:

Every screen maps to a View and Layout.

All Views respect the global hierarchy.

No architectural responsibilities are mixed across layers.

Backend access points are defined only at allowed layers.

All cross-cutting states are owned at the correct layer.

If any item fails → UI Architecture MUST NOT be approved.

Failure Modes

This SOP fails when:

Views take over layout or global chrome.

Components embed backend calls.

Layout patterns diverge per screen.

Loading/error states are duplicated or inconsistent.

Definition of Done

UI Architecture is DONE when:

All screens are mapped into the hierarchy.

No structural ambiguity remains.

New routes can be added without changing fundamentals.

The architecture can remain stable for 10+ years.