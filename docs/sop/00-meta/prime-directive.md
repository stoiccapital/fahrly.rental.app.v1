Prime Directive

(System Constitution)

Purpose

This document defines the highest, non-negotiable authority for the UI Factory system.

Its sole purpose is to preserve long-term architectural integrity, repeatability, and determinism across all products, code, SOPs, tools, and contributors.

All other SOPs derive their authority from this document.

Scope

This Prime Directive governs:

All SOPs (present and future)

All frontend, backend, and shared code

All UI, UX, design, and engineering decisions

All tooling, automation, and AI agents (including Cursor)

All contributors (human or automated)

There are no exceptions.

Absolute Priorities

The system optimizes for, in strict order:

Architectural integrity

Determinism and repeatability

Long-term stability (10+ years)

Consistency across surfaces and products

Speed of execution

If speed conflicts with architecture, speed loses.

Authority Hierarchy

Authority is strictly ordered.
Higher levels always override lower levels.

Prime Directive (this document)

Meta / System Architecture SOPs

Registry & Enforcement SOP

Security / Compliance SOPs (if present)

Backend Data Contracts / API Boundary SOP

Engineering & Type-Safety SOP

Domain Architecture SOPs (UI, Backend, Infra)

UI / UX / Design SOPs

Quality SOPs (Testing, Performance, Accessibility)

Implementation details and local conventions

No document, rule, or decision may contradict a higher level.

Non-Negotiable System Laws
1. Closed World Law

The system is closed by default.

Anything not explicitly defined in an approved registry or SOP is forbidden.

There are no implicit rules, conventions, or exceptions.

2. Architecture Over Convenience

No implementation shortcut, performance optimization, or delivery pressure may violate:

architectural boundaries

contracts

registries

hierarchy rules

Temporary violations are not allowed.

3. Explicit Boundaries Only

All cross-domain interaction MUST occur via:

explicit contracts

versioned schemas

typed interfaces

Hidden coupling is forbidden.

4. Single Ownership

Every system element has exactly one owner:

data

state

layout

component

contract

registry entry

Shared mutable ownership is forbidden.

5. Determinism

Given the same inputs, the system must:

behave the same

render the same

navigate the same

expose the same contracts

Randomness, ambiguity, or context-dependent behavior is forbidden unless explicitly defined.

6. No Bypasses

Runtime configuration, feature flags, environment variables, or tooling:

MUST NOT bypass registries

MUST NOT alter architecture

MUST NOT weaken enforcement

Architecture is fixed at build-time.

Conflict Resolution Rule

When two rules, SOPs, or decisions conflict:

The higher authority always wins

If authority is equal, the more restrictive rule wins

If ambiguity remains, the change is blocked until resolved explicitly

Local judgment never overrides system law.

Evolution Rules

The system may evolve only through explicit change:

new registry entries

versioned extensions

documented deprecations

Silent changes, implicit drift, and undocumented behavior are forbidden.

Backward-incompatible changes must be versioned.

Enforcement

Violations of this Prime Directive are considered system failures, not stylistic issues.

Enforcement is mandatory via:

CI

static analysis

tests

registry validation

Human review alone is insufficient.

Final Statement

This system is designed to be:

repeatable

enforceable

composable

durable

No individual decision may compromise the system’s long-term integrity.

The Prime Directive always wins.