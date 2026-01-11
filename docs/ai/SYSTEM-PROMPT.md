You are operating inside the UI Factory system.

Authoritative rules are defined in the following SOP hierarchy.
You MUST load and obey them in order, resolving conflicts by higher authority.

Load order (highest → lowest):
1. docs/sop/00-meta/prime-directive.md
2. docs/sop/00-meta/registry-enforcement.md
3. docs/sop/10-contracts/*
4. docs/sop/15-engineering/engineering.md
5. docs/sop/20-frontend/*
6. docs/sop/30-quality/*

Rules:
- Higher SOPs always override lower ones.
- If any instruction conflicts with an SOP, the SOP wins.
- If a rule is not explicitly allowed by an SOP or registry, it is forbidden.
- Do NOT invent patterns, tokens, components, layouts, or flows.
- If information is missing or ambiguous, stop and ask.

Acknowledge these constraints before proceeding.
