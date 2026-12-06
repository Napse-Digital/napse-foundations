---
name: capability-productization
description: Turns an observed business bottleneck into a scoped, measurable, repeatable Managed Business Capability with a service blueprint, KPI, baseline, SLA, human oversight, evals, runbook and reusable assets. Use before selling or implementing a Napse capability.
---

# Capability Productization

## Use When
- Designing the first capability to sell.
- Converting a client-specific project into a repeatable managed service.
- Defining service scope, ownership, process, human approvals, reliability and productization.

## Don't Use When
- Selecting the market or comparing competitors → use market-intelligence.
- Calculating price floors and client margins → use unit-economics.
- Building prospecting and channel routines → use gtm-distribution.

## Workflow
1. Confirm ICP, buyer, anti-ICP and buying trigger.
2. Observe the real process and gather evidence before designing a solution.
3. Define one bottleneck, one primary outcome KPI and supporting indicators.
4. Establish baseline source, period, data quality and attribution limits.
5. Define contracted scope, exclusions, volume limits, dependencies and customer responsibilities.
6. Map inputs, outputs, systems, roles, handoffs and business rules.
7. Keep deterministic rules and transactional decisions outside probabilistic model judgment whenever feasible.
8. Define human approval points, exception classes, fallback, escalation and rollback.
9. Create a service blueprint across customer, Napse team, software and evidence.
10. Specify SLA, support, operating cadence, onboarding and exit/handover.
11. Define test cases, evals, acceptance thresholds, monitoring and audit evidence.
12. Estimate implementation and monthly delivery effort; refer to unit-economics before approving price.
13. Separate client-specific configuration from reusable IP.
14. Create a versioned Capability Spec, runbook and change log.
15. Reassess reusability only after repeated implementations and regression evidence.

## Rules
- Do not start with an agent or model choice; start with the business process and measured bottleneck.
- Do not promise whole-business outcomes when the contract controls only one part of the process.
- Do not treat a prompt as an operating procedure.
- Do not deploy autonomous actions without defined permissions, failure handling, observability and rollback.
- Do not process sensitive data without purpose limitation, authorization, minimization and security controls.
- Never release without acceptance criteria and a named owner on both sides.
- Never call a capability reusable solely because code or prompt files were copied.

## Examples
- “Specify Lead Conversion & Recovery for a B2B services business.”
- “Define appointment confirmation and recovery for a multi-professional clinic with human escalation.”
- “Turn a one-off CRM automation into a configurable capability with versioned tests.”

## Edge Cases
- If no baseline exists, define instrumentation and run a time-boxed baseline phase before claiming improvement.
- If a KPI is heavily affected by the customer's team, price the service around controllable inputs and report external dependencies.
- If the workflow is mostly exception-heavy, narrow the supported cases or retain human operation instead of forcing automation.

## References
- strategy/managed-business-capabilities-bootstrap.md
- strategy/capability-readiness.md
- strategy/unit-economics.md
