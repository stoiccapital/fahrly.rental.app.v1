Prime Directive

Provide a deterministic, reusable, Stripe/Linear-style design for all Application UI (dashboards, internal tools, settings, CRUD views).
NO page-specific design decisions allowed.
ALL screens must feel like they came from the same system.

This SOP guarantees:

Zero visual drift

Zero spacing drift

Zero layout drift

Predictable usability

Reusability across 100+ screens

🎯 Scope

Governs design for all in-app screens:

Dashboards

Lists / tables

Detail pages

Forms

Settings pages

Analytics pages

Navigation surfaces

Modals & drawers

Empty states

Error states

Excluded:

Landing pages

Marketing pages
(These are governed by the LP Surface Design SOP.)

🧱 Non-Negotiable Laws
1. Canonical Screen Structure (Every View Follows This)

Every application screen MUST follow the same structural skeleton:

AppShell
 └─ Layout
     └─ View
         ├─ Page Header
         ├─ Filters / Actions (optional)
         ├─ Main Content Area
         │    ├─ List / Table / Form / Dashboard Components
         ├─ Side Panel (optional)
         └─ Footer / Pagination (optional)


No deviation allowed.

Page Header and Main Content Area are mandatory.

2. Alignment Rules (Deterministic)
Everything is left-aligned by default.

This includes:

Page titles

Subtitles

Filters

Table headers

Form labels

Buttons

Inline actions

Center-alignment only allowed for:

Loading indicators

Empty-state illustrations

Confirmation modals (optional)

Page content MUST NOT be centered.

3. Spacing Model (Strict Token Usage)

Inherited from Visual Language SOP, but applied to App UI explicitly:

Vertical spacing:

section.y.lg → Between major content blocks

block.y.md → Inside blocks (header → table, table → pagination)

block.y.sm → Field-level spacing

Horizontal spacing:

gutter.x.md → Between columns in any grid

container.px → Applies to all screen edges

Forbidden:

mt-*, mb-*, gap-*

Arbitrary tokens

Per-screen spacing hacks

4. Page Header Rules

Every screen has a Page Header containing:

Title (H1 token)

Subtitle (optional)

Primary actions (right side)

Secondary actions (optional, right side)

Rules:

Title on the left, actions on the right (never below on desktop).

Titles must use the global typography tokens.

No custom layouts.

Example patterns:

“Dashboard”

“Drivers” + “Add Driver”

“Fleet → Vehicle Details”

5. Dashboard Pages (Analytics)

Dashboard screens follow a grid pattern:

2 or 3 column grid using layout tokens

Cards must use the same elevation, spacing, radius

No custom card variations

Chart areas must follow aspect tokens

Card spacing = block.y.md inside, gutter.x.md between cards

Card types allowed:

KPI stat card

Line chart card

Bar chart card

Table preview card

Forbidden:

Irregular card sizes that break grid

Custom one-off visualizations

6. List / Table Rules

Application tables MUST follow deterministic patterns:

Table structure:

Table Title (optional, but consistent style)

Filters / Search

Table Component

Pagination

Table behaviors governed by Interaction SOP:

Click rows (optional but consistent)

Hover state token (no layout shift)

Focus state token

Active state token

Column rules:

Column alignment must follow semantic meaning (text left, numbers right)

No center-aligned table columns

Column widths must follow token-based rules or auto-fit

Empty states:

Center-aligned illustration or text

CTA button optional

Must follow empty-state component contract

7. Detail Pages (Record View)

Detail pages MUST follow the same layout:

Page Header
Summary Card (optional)
Tabbed Content OR Section Blocks


Rules:

Each block uses section tokens

Headings use H2

Subsections use H3

No freestyling layout or spacing

Detail page components allowed:

Summary card

Info grid

Timeline

Activity feed

Form sections

8. Form Design Rules

Forms MUST follow a global, deterministic structure:

Field structure:

Label

Input

Helper text

Error text

Spacing:

block.y.sm between fields

block.y.md between sections

Section titles use H3

Alignment:

Always vertical stacking unless form is multi-column; multi-column rules must be at layout level, not component-level hacks.

Required:

Inline error placement

Deterministic focus behavior

Token-driven input sizes and radii

Forbidden:

Floating labels

Custom one-off field components

Per-screen input spacing

9. Navigation Surfaces (Sidebar / Navbar)

AppShell navigation rules:

Sidebar on left, fixed

Active state must use token (bg + color)

Hover must use interaction token

Icons + labels must follow spacing tokens

Collapsible sidebar allowed only if defined globally

Top Nav (optional):

For notifications, profile menu

Must use AppShell component, not per-screen code

Never:

Add navigation inside screens

Move navigation without changing AppShell

10. Modals & Drawers

Modals governed by Component Contract + Interaction SOP, with these App Surface rules:

Modals must contain:

Title

Body

Primary & Secondary actions

Deterministic spacing tokens

Drawer rules:

Slideover from right

Title + close button in header

Content scrollable

Footer fixed with actions

Forbidden:

Custom or screen-specific modal designs

Modals without actions

Layout shifts inside modal content

11. Global Feedback: Empty, Loading, Error States
Empty states:

Centered

Illustration (optional)

One sentence description

CTA allowed

Loading states:

Skeletons for lists + detail pages

Spinner only for transient actions

Error states:

Inline errors inside forms

Block-level errors for page loads

Full-page error only for catastrophic failures

12. App Theme Rules (Light + Dark Mode)

App surfaces must follow global theme tokens.

Light mode:

Background = surface.default

Panels = surface.alt

Text = neutral tokens

Dark mode:

Background = surface.default.dark

Panels = surface.alt.dark

Text = neutral.dark tokens

Forbidden:

Hardcoded white/black

Per-screen theme overrides

Custom panel background colors

🧭 Decision Hierarchy (App UI)

When making ANY design decision:

Meta SOP

Visual Language (tokens)

Interaction + Behavior SOP

App Surface Design SOP (this)

Layout system

Components

View composition

If any conflict exists → Higher SOP wins.

🛡️ Quality Gate (QA MUST Enforce This)

A screen is FAIL if:

Page header pattern is broken

Tables deviate from table rules

Forms use non-token spacing

Inputs or buttons drift from component rules

Spacing tokens are violated

Custom layouts appear

Alignment is centered without justification

Appearance differs from other screens

Components have local CSS overrides

A screen is PASS only if:

The layout, spacing, alignment, tokens, components, and interactions match the blueprint exactly.

🏁 Definition of Done

The App Surface is DONE when:

Any new screen can be built in 10–20 minutes

All screens look and behave the same

No designer is needed

Adding 100+ screens never introduces drift

The entire UI feels Stripe/Linear-level coherent

Every decision is governed by tokens + components + layouts

