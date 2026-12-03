---
name: unit-economics
description: Builds auditable unit economics for Napse discovery, implementation and managed-service contracts. Calculates fully loaded delivery costs, price floors, gross and contribution margins, CAC payback and sensitivity. Use before proposal, discount, renewal or scope changes.
---

# Unit Economics

## Use When
- Pricing a new capability or paid diagnostic.
- Evaluating whether a client or contract is profitable.
- Repricing, changing scope, offering a discount or adding a performance fee.
- Comparing project economics with recurring managed-service economics.

## Don't Use When
- Defining buyer/segment and competitor landscape → use market-intelligence.
- Designing workflow and service boundaries → use capability-productization.
- Building pipeline or prospecting cadence → use gtm-distribution.

## Workflow
1. Identify whether the revenue is discovery, implementation, recurring service, usage or variable performance.
2. Gather actual loaded labor cost by role, planned and actual hours, cloud/LLM/API cost, third-party licenses, support, incident and delivery-management effort.
3. Mark unknown inputs explicitly; never silently substitute zero.
4. Calculate implementation cost and monthly direct cost separately.
5. Calculate gross margin, contribution margin, CAC and payback without mixing them with EBITDA or net profit.
6. Calculate the minimum price using cost divided by one minus the target gross margin.
7. Run base, conservative and optimistic scenarios.
8. Stress-test exception rate, scope growth, client delay, token/usage consumption and support burden.
9. Compare price with the conservative economic value of the capability; do not use unverifiable ROI.
10. Recommend go, reprice, rescope or no-go and list the missing measurements.

## Rules
- Treat founder labor as a real cost.
- Allocate account management, QA, support, onboarding and meetings.
- Separate pass-through media/licensing/usage costs from service revenue.
- Use the Napse internal gates as provisional management policy, not as market benchmarks.
- Do not mix gross margin, contribution margin, operating margin, EBITDA and net profit.
- Do not promise performance-linked pricing without baseline, attribution rules, control boundaries, measurement window and contract cap.
- If price is not viable, reduce scope or change ICP before discounting.

## Examples
- “Calculate a price floor for a capability using 14 engineering hours and 4 operations hours per month.”
- “Evaluate whether a 20% discount still clears the recurring gross-margin gate.”
- “Compare project-only versus setup-plus-managed-retainer economics.”

## Edge Cases
- If no loaded labor rates exist, produce a variable model and request finance inputs.
- If cost is highly usage-dependent, define included volume and overage pricing.
- If delivery hours rise with every account, treat the offer as not yet productized.

## References
- strategy/unit-economics.md
- strategy/managed-business-capabilities-bootstrap.md
