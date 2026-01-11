Prime Directive

Enforce deterministic visual language across all UI.
Eliminate stylistic drift by governing tokens, typography, color, spacing, elevation, and media at a global level.

Scope

Governs:

Design tokens (color, typography, spacing, radius, elevation)

Global visual rules for all UI surfaces

Relationship between design tokens and components

This SOP sits above any surface-specific design SOPs (e.g., LP Design).

Non-Negotiable Laws

Token System
1.1. All visual decisions MUST use the global token system.
1.2. New tokens MUST be added via a Token Extension SOP only.
1.3. Raw values (hex, px, rem, etc.) are forbidden outside the token registry.

Color
2.1. Colors MUST come from a defined palette: neutrals, brand, status, background.
2.2. Brand colors MUST be reserved for key interactive elements (e.g., primary CTA).
2.3. Status colors (success, warning, danger, info) MUST be globally consistent.
2.4. Background and foreground pairs MUST be predefined as color tokens.

Typography
3.1. All font sizes, line-heights, and weights MUST use typography tokens.
3.2. Heading and body type scales MUST NOT be mixed.
3.3. Truncation, wrapping, and max-line rules MUST be defined by token or component, not ad hoc.

Spacing
4.1. All spacing MUST use global spacing tokens.
4.2. Section, block, and component spacing tiers MUST be defined and reused.
4.3. Components MUST only use internal padding tokens; outer spacing is layout concern.

Elevation & Borders
5.1. Shadow and elevation levels MUST use a discrete token scale.
5.2. Border radii MUST use tokenized values; no arbitrary radius allowed.
5.3. Elevation rules MUST define where each level is allowed (e.g., drawers, modals, tooltips).

Media Treatment
6.1. Media (images, videos, illustrations) MUST adhere to aspect-ratio tokens.
6.2. Media framing (rounded, squared) MUST be consistent per component type.
6.3. Media MUST not introduce new visual styles outside token rules.

Dark/Light Modes
7.1. The visual language MUST define explicit light and dark mode tokens.
7.2. Color tokens MUST be mode-aware; no hard-coded theme-specific colors.
7.3. Contrast rules MUST be preserved across all modes.

Brand Consistency
8.1. All surfaces (app, LP, dashboard) MUST share the same base visual language.
8.2. Surface-specific design SOPs MUST inherit from this, not diverge.

Decision Hierarchy

Meta SOP

Visual Language SOP (global)

Surface Design SOPs (e.g., Marketing, App)

Component Contract SOP

Engineering Implementation SOPs

Process / Flow

Define global token categories and scales.

Map tokens to semantic roles (e.g., “primary text”, “surface background”).

Assign tokens to components via semantic roles, not raw values.

Define light/dark (and other theme) variants from the same token map.

Validate that all visual decisions route through tokens.

Forbidden Patterns

Raw color or spacing values in design or implementation.

Component-specific ad hoc styles.

Per-screen unique typographic scales.

Using brand color outside defined semantic roles.

Output Requirements

GPT MUST output:

Token catalog (categories and scales)

Semantic role map (which tokens serve which purpose)

Component-to-token mapping rules

Theme (light/dark) mapping rules

No screen-specific design or code.

Quality Gate

Before visual language is accepted:

All visual decisions map to tokens.

No raw values are required at UI usage sites.

Tokens cover all necessary roles (no “misc” hacks).

The same visual language can be applied to all surfaces.

If any item fails → Visual Language MUST NOT be approved.

Failure Modes

Surfaces diverge visually without explicit tokens.

Components introduce their own ungoverned styles.

Adding a new screen requires new arbitrary values.

Definition of Done

Visual Language is DONE when:

Every visual decision is expressible via tokens.

Tokens are stable and composable.

All current and future components can be styled without new ad hoc values.