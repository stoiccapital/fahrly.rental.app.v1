Prime Directive

Enforce deterministic interaction and behavior across all UI.
Eliminate inconsistent experiences by governing hover, focus, motion, gestures, and feedback.

Scope

Governs:

Pointer, keyboard, and touch interactions

Motion and transitions

Feedback patterns (loading, success, error)

Interactive timing and thresholds

Applies to all UI components across all products.

Non-Negotiable Laws

Interaction Model
1.1. All interactive elements MUST declare their interaction type(s): click, hover, focus, drag, keyboard.
1.2. Interaction MUST be consistent across components of the same type.

Hover & Active
2.1. Hover and active states MUST use predefined interaction tokens (color, shadow, scale).
2.2. Interaction states MUST NOT change layout (no jumps, no relayout).

Focus
3.1. Focus indicators MUST follow a global focus token (color, outline, radius).
3.2. Focus styles MUST be visible in all themes and densities.

Motion
4.1. All animations MUST use motion tokens (duration, easing, distance).
4.2. Motion MUST have clear intent (state change, navigation, emphasis).
4.3. Continuous animations are forbidden except for explicit, defined loaders.

Gesture Behavior
5.1. Touch gestures (swipe, pull, long-press) MUST be explicitly defined and documented.
5.2. Gestures MUST not conflict with platform-native behavior.

Feedback
6.1. Every user action MUST have a defined feedback pattern (instant, delayed, or async).
6.2. Async actions MUST expose at least loading and completion states.
6.3. Errors MUST be communicated in a consistent hierarchy: inline → toast → modal.

Interaction Accessibility
7.1. All interactions MUST be achievable via keyboard, where applicable.
7.2. Motion MUST respect reduced-motion preferences.
7.3. Interactions MUST NOT reduce text or color contrast.

Deterministic Behavior
8.1. Given the same state and same input, behavior MUST be identical.
8.2. Randomized micro-interactions or variant behaviors are forbidden.

Decision Hierarchy

Meta SOP

Accessibility SOP

Interaction & Behavior SOP

Visual Language SOP

Component Contract SOP

Engineering SOP

Process / Flow

Define global interaction tokens (hover, active, focus, motion).

Assign interaction tokens to component types.

Define feedback patterns for async and critical operations.

Validate behavior against accessibility and motion constraints.

Forbidden Patterns

Unspecified or ad hoc animations.

Layout shifts on hover/active.

Behavior that changes per screen for the same component type.

Hidden or absent feedback for state-changing actions.

Output Requirements

GPT MUST output:

Interaction token set (hover/active/focus/motion)

Component-type → interaction mapping

Feedback patterns per action type

Gesture definitions, where used

No implementation details.

Quality Gate

Before behavior is accepted:

Every interactive component has defined states.

No conflicting interaction patterns exist.

Motion usage matches motion tokens and respects accessibility.

Feedback is consistent and deterministic.

If any item fails → Interaction MUST NOT be approved.

Failure Modes

Components respond differently in different contexts.

Motion violates accessibility or token constraints.

Some actions feel “inert” (no feedback) or “noisy” (too much motion).

Definition of Done

Interaction & Behavior is DONE when:

Every interactive element has a clear, token-backed behavior.

Behavior is consistent across contexts and surfaces.

No new component requires inventing ungoverned interaction patterns.