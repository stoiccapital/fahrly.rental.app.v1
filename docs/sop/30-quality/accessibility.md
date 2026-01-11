Accessibility SOP
Prime Directive

Guarantee that all user interactions and content are perceivable, operable, and understandable by users with diverse abilities, within deterministic, enforceable rules.

Scope

All UI surfaces (web, mobile, desktop, embedded).

All interactive elements, content, and navigation structures.

All visual, auditory, and motion-based communication.

Non-Negotiable Laws

Accessibility SOP MUST take precedence over Interaction, Visual, and Component SOPs where conflicts exist.

Every interactive element MUST be operable via keyboard-only input where the platform allows.

Focus order MUST follow logical reading and interaction order.

Visible focus indicators MUST exist for all focusable elements.

Color MUST NOT be the only carrier of critical information.

Text and interactive elements MUST meet minimum contrast thresholds defined by this SOP (fixed ratios).

Motion, animation, or auto-updating content MUST respect system “reduced motion” preferences where available.

Content that updates dynamically MUST be announced to assistive technologies when relevant.

All interactive controls MUST expose proper roles, names, and states to assistive technology.

Modals and overlays MUST trap focus and restore it to the triggering element when closed.

Time-based interactions or sessions MUST provide clear, accessible warning and recovery behavior.

Error and validation messages MUST be programmatically associated with their respective inputs.

Non-text media (images, video, audio) MUST have text alternatives or captions unless explicitly exempted.

Accessibility requirements MUST NOT be disabled via configuration flags for convenience.

Components used in multiple locations MUST retain the same semantic roles and accessibility contracts.

Decision Hierarchy

From highest to lowest:

Meta / System Architecture SOP

Accessibility SOP (this document)

Visual Language SOP

Interaction & Behavior SOP

Component Contract Architecture SOP

UI State Management and UX Flow SOPs

Process / Flow

Define semantic structure and roles before visual or interactive details.

Define focus and navigation order before transitions and animations.

Resolve visual and interaction conflicts in favor of accessibility constraints.

Validate components and flows against accessibility invariants before release.

Forbidden Patterns

Click-only or pointer-only critical actions without keyboard equivalents.

Interactive elements without focus or with focus disabled.

Custom components that mimic native controls without equivalent semantics.

Animations that cannot be disabled or reduced when motion settings demand it.

Using ARIA roles to misrepresent element behavior.

Hidden content that is still focusable or announced without intent.

Output Requirements

Defined accessibility invariants per component type.

Accessibility acceptance criteria for all flows and surfaces.

WCAG-level target documented and mapped to concrete rules.

Checklist used consistently across designs and implementations.

Quality Gate

Does every component have defined semantics and focus behavior?

Are contrast and text size requirements measurable and enforced?

Are dynamic updates and errors accessible to assistive technologies?

Are motion and animation behaviors compliant with reduced motion preferences?

Failure Modes

Visual designs that ignore semantic structure.

Components with inconsistent or missing accessibility contracts.

Accessibility handled as a one-time audit instead of a structural rule.

Features shipped with accessibility flags disabled “temporarily”.

Definition of Done

All components have accessibility contracts defined and enforced.

All flows meet documented accessibility invariants.

Accessibility is integrated into design, implementation, and testing SOPs.

No known accessibility-blocking defects are tolerated as “acceptable debt”.