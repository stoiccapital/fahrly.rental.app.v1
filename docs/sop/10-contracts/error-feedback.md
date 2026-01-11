Error & Feedback SOP
Prime Directive

Provide deterministic, consistent error handling and user feedback across all systems, ensuring clarity for users and debuggability for engineering.

Scope

All user-visible error messages and feedback (inline, toast, modal, global).

All technical error handling paths (logs, alerts, retries).

All surfaces where operations can fail or degrade.

Non-Negotiable Laws

Error & Feedback SOP MUST be followed by all UIs, APIs, and services for error handling.

Error taxonomy (types and severity levels) MUST be centrally defined and reused.

User-visible errors MUST be clear, concise, and action-oriented without exposing sensitive internals.

All errors MUST map to a structured error object with code, category, and message.

Critical errors MUST be logged with sufficient structured context for diagnosis.

Retriable errors MUST not be silently ignored; retry policies MUST be explicit.

Validation errors MUST be associated with specific fields or inputs where applicable.

Global error surfaces (e.g., shell, banners) MUST be reserved for session, connectivity, and system-level issues.

Transient feedback (toasts, snackbars) MUST follow a consistent hierarchy and MUST NOT overload the user.

Errors that affect data integrity MUST trigger clear recovery rules or rollback in UI and backend.

User actions MUST never fail silently.

Error handling MUST NOT introduce infinite loops, retry storms, or repeated prompts.

Monitoring and alerts MUST be configured for critical error categories.

Decision Hierarchy

From highest to lowest:

Meta / System Architecture SOP

Security / Compliance SOPs (if present)

Error & Feedback SOP (this document)

Backend Data Contracts / API Boundary SOP

UI Architecture and Interaction & Behavior SOPs

Component and State Management SOPs

Process / Flow

Classify errors according to central taxonomy before implementation.

Define expected user feedback per error category and surface type.

Define logging, metrics, and alerting for critical categories.

Ensure all flows specify error behavior as part of their UX definition.

Forbidden Patterns

Silent failures with no user or logging feedback.

Presenting raw technical error messages to end users.

Using the same feedback surface for all error types.

Catching and discarding errors without logging.

Duplicating error handling logic inconsistently across modules.

Blocking users with modal errors for non-critical issues.

Output Requirements

Error taxonomy with explicit categories and severity.

Mapping from error categories to UI feedback patterns.

Logging and alerting rules per category and severity.

Consistent error object schema shared across systems.

Quality Gate

Are all known failure points mapped to error categories?

Does every error path produce user feedback and/or logs?

Are critical errors observable and alertable?

Are validation and system errors displayed in distinct ways?

Failure Modes

Users stuck in unrecoverable error states without guidance.

Engineers unable to diagnose issues due to missing context.

Overuse of generic or catch-all error messages.

Conflicting feedback patterns causing confusion.

Definition of Done

All flows define explicit error and feedback behavior.

All systems use the shared error schema and taxonomy.

Monitoring and alerting exist for critical categories.

No known silent or ambiguous error behavior remains.