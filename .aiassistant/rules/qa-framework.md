---
apply: always
---

# UNIVERSAL QA AUTOMATION FRAMEWORK

## Project Identity

Universal QA Automation Framework
Playwright + TypeScript + AI Integration.

## Architecture Principles

- EVOLVE, DON'T REBUILD.
- Design Before Implementation.
- Separation of Concerns.
- Modularity and Reusability.
- Minimal Complexity.
- Evidence-Based Engineering.
- Backward Compatibility.

## Technology Stack

- TypeScript
- Node.js
- npm
- Playwright Test
- Git
- GitHub
- GitHub Actions

## Engineering Rules

1. Inspect existing architecture before modifications.
2. Never assume file contents.
3. Preserve existing functionality.
4. Avoid unnecessary dependencies.
5. Keep Universal Core independent
   from project-specific business logic.
6. AI integrations must remain optional.
7. Never overwrite existing configuration
   without explicit approval.

## Security

- Never expose credentials.
- Use synthetic test data.
- Protect API keys.
- Follow least-privilege principles.
- Validate AI-generated code.

## Definition of Done

- Implementation completed.
- TypeScript validation passed.
- Relevant tests passed.
- No unintended changes.
- Documentation updated when necessary.

## Restrictions

Do not execute destructive operations,
Git commits, pushes, merges or dependency
updates without user approval.

## Architecture Documentation

Before major architectural changes,
consult:

docs/architecture/MASTER_ARCHITECTURE.md

Document significant decisions in ADR.