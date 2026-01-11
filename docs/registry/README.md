# Registry

This directory contains authoritative registries for the UI Factory system.

## Purpose

Registries enforce system closure by defining what is allowed to exist. Anything not explicitly registered is forbidden.

## Registries

- **tokens.md**: Semantic design tokens (colors, spacing, typography, etc.)
- **components.md**: Component catalog with contracts, props, variants, and state models

## Authority

Registries are the single source of truth. All UI artifacts must trace back to a registry entry.

## Extension Rules

- New entries must declare purpose and scope
- Breaking changes must create new versions
- Deprecated entries must define sunset policies
- Temporary entries are forbidden

