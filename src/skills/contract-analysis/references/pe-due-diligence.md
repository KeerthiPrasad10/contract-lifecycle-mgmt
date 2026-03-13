# Private Equity Due Diligence -- Contract Review Reference

This reference covers the PE-specific lens for contract portfolio review during acquisition due
diligence. Read this when the user is a PE firm, fund, or their advisors reviewing a target
company's contract book as part of a transaction.

## Table of Contents
1. DD Context: How PE Contract Review Differs
2. Materiality Framework
3. Change-of-Control Analysis (The Deal-Killer Clause)
4. Contract Inventory and Classification
5. Financial Exposure Quantification
6. DD Output Structure
7. Common DD Findings by Contract Type
8. Warranty & Indemnity Insurance Interaction
9. Post-Completion Remediation Framework

## 1. DD Context: How PE Contract Review Differs

Standalone contract review asks: "Is this a good contract for us?"
PE DD contract review asks: "What happens to this contract when we buy the company?"

The three questions that matter most in DD:

1. **Survivability**: Does this contract survive the acquisition? (Change of control)
2. **Value protection**: Does this contract support the EBITDA we're paying for? (Revenue/cost contracts)
3. **Hidden liabilities**: What contractual obligations could surprise us post-close? (Uncapped exposure, earn-outs, guarantees)

### The PE Mindset
Think of it as buying a house: the building survey (standalone review) tells you the roof leaks.
The DD review tells you the roof leaks, the insurance doesn't transfer, the builder has a lien,
and the neighbour has a right of way through the kitchen.

A PE firm typically cares about contracts in this priority order:
1. **Revenue contracts** -- Anything generating income (customer contracts, service agreements, licenses)
2. **Cost contracts** -- Major supply, maintenance, and outsourcing agreements
3. **People contracts** -- Key person employment, restrictive covenants, bonus/LTIP schemes
4. **Property contracts** -- Leases, licences to occupy, co-location agreements
5. **Finance contracts** -- Debt facilities, guarantees, security documents
6. **Regulatory contracts** -- Licences, permits, consents

## 2. Materiality Framework

Not every contract needs the same depth of review. Apply materiality thresholds:

### Tier 1: Full Review (every clause)
- Contracts >5% of target revenue or EBITDA
- Contracts with change-of-control triggers
- Contracts with the target's top 10 customers
- Contracts with sole-source or critical suppliers
- Management/employment contracts for key personnel
- Any contract specifically flagged in the data room index

### Tier 2: Focused Review (key clauses only)
- Contracts 1-5% of revenue/EBITDA
- Standard customer/supplier contracts on market terms
- Property leases (focus on break clauses, rent review, assignment)
- Review: term, termination, CoC, liability cap, pricing, assignment

### Tier 3: Summary Review (red flag scan)
- Contracts <1% of revenue/EBITDA
- Contracts on the target's standard T&Cs
- POs and low-value agreements
- Review: CoC trigger, unusual terms, expiry date

### Tier Classification Decision Tree
```
Is revenue/EBITDA impact >5%? --> Yes --> Tier 1
Does it have a CoC trigger?   --> Yes --> Tier 1
Is it top-10 customer/sole source? --> Yes --> Tier 1
Is revenue/EBITDA impact 1-5%? --> Yes --> Tier 2
Is it a key property lease?    --> Yes --> Tier 2
Everything else                --> Tier 3
```

## 3. Change-of-Control Analysis (The Deal-Killer Clause)

This is the single most important clause in PE DD. A change-of-control (CoC) provision can
give the counterparty the right to terminate, renegotiate, or demand consent upon acquisition.

### What to Look For
- **Explicit CoC clauses**: "In the event of a change of control of [Party]..."
- **Assignment restrictions**: Often a broader net than CoC -- "shall not assign without consent"
  may capture share sales depending on drafting
- **Deemed assignment**: Some contracts deem a share sale as an assignment. This catches PE
  acquisitions even when the target entity itself doesn't change.
- **Material adverse change (MAC)**: Some contracts allow termination on MAC, and a leveraged
  acquisition can arguably trigger MAC provisions.
- **Key person provisions**: If the contract depends on named individuals who may leave post-acquisition.

### CoC Risk Classification

| Category | Definition | Action |
|----------|-----------|--------|
| **BLOCKER** | CoC triggers automatic termination or gives counterparty unilateral exit right on a contract representing >5% revenue | Deal structure consideration (asset deal vs. share deal), pre-close consent |
| **CONSENT REQUIRED** | CoC requires counterparty consent (not to be unreasonably withheld) | Pre-signing outreach, consent letter, timeline risk |
| **CONSENT REQUIRED (discretionary)** | CoC requires consent with no "reasonableness" qualifier | Higher risk -- counterparty can refuse for any reason |
| **NOTIFICATION ONLY** | Must notify counterparty of CoC, no consent needed | Administrative. Diarise and action post-close. |
| **SILENT** | No CoC provision | Lower risk but check assignment clause and governing law defaults |

### Pre-Close Consent Strategy
For BLOCKER and CONSENT REQUIRED contracts:
1. Identify early in DD (week 1-2, not week 8)
2. Assess counterparty leverage (do they benefit from the deal?)
3. Plan outreach timing (after signing but before close, unless the contract requires pre-signing notice)
4. Prepare consent letter with minimal disclosure
5. Have a Plan B: Can the deal structure avoid triggering CoC? (e.g., acquiring <50% initially)

## 4. Contract Inventory and Classification

Build a complete contract inventory as the foundation of DD. This is the "what do we actually have?"
step before analysing what's in them.

### Required Fields Per Contract
- Contract name/reference
- Counterparty
- Contract type (revenue/cost/people/property/finance/regulatory)
- Effective date
- Expiry/renewal date
- Annual value (revenue or cost)
- % of total revenue or EBITDA
- Status (EXECUTED/DRAFT/INTERIM)
- Governing law
- CoC provision (BLOCKER/CONSENT/NOTIFICATION/SILENT)
- Assignment restriction (YES/NO/WITH CONSENT)
- Materiality tier (1/2/3)
- Key risk summary (1 line)

### Portfolio Statistics to Calculate
- Total contracts by type and tier
- Aggregate annual contract value
- Revenue concentration (top 5, top 10 customers as % of revenue)
- Cost concentration (top 5 suppliers as % of COGS)
- Average remaining term (by type)
- CoC exposure: count and value of contracts with CoC triggers
- Renewal cliff risk: contracts expiring within 12 months of close

## 5. Financial Exposure Quantification

DD findings must be translated into numbers for the investment committee. Abstract risk doesn't
move PE partners; money at risk does.

### Quantification Framework

**Revenue at Risk**: Sum of annual revenue from contracts with:
- CoC triggers (BLOCKER or CONSENT REQUIRED)
- Expiry within 12 months of close with no renewal mechanism
- Termination for convenience with <6 months notice
- Key person dependencies where the individual may leave

**Cost Exposure**: Potential additional costs from:
- Contracts with uncapped liability (worst-case claims)
- Take-or-pay obligations above expected usage
- Early termination fees if rationalisation is planned
- Price escalation on cost contracts with weak caps
- Earn-out conflicts (target may have made commitments to protect earn-out metrics)

**Hidden Liabilities**: Off-balance-sheet obligations:
- Parent company guarantees that may need replacing
- Performance bonds that may be called
- Pending or threatened claims
- Deferred obligations (warranties, defects liability)
- Data breach exposure (uncapped indemnity + regulatory fine risk)

### Presenting Financial Exposure

| Category | Contracts | Annual Value | Probability | Risk-Adjusted Value |
|----------|-----------|-------------|-------------|-------------------|
| CoC revenue at risk | 3 | 2.1M | 30% | 630K |
| T4C revenue at risk | 5 | 1.5M | 20% | 300K |
| Take-or-pay downside | 2 | 800K | 50% | 400K |
| Uncapped liability | 4 | N/A | 10% | 500K (est.) |
| **Total risk-adjusted exposure** | | | | **1.83M** |

This number feeds directly into pricing and helps the investment committee decide whether to
adjust the offer, require W&I insurance, or walk away.

## 6. DD Output Structure

### Executive Summary (1-2 pages)
- Deal-critical findings (items that affect pricing or structure)
- Aggregate financial exposure (risk-adjusted)
- Go/No-Go/Conditional recommendation
- Top 5 priority actions

### Contract Inventory (spreadsheet)
- Complete list with all classification fields
- Sort by materiality tier, then by risk

### Material Findings (detailed analysis)
For each Tier 1 contract:
- Full deviation + risk scoring (per SKILL.md methodology)
- CoC analysis
- Financial impact quantification
- Recommended action (condition precedent, price adjustment, post-completion)

### Conditions Precedent Schedule
Items that MUST be resolved before close:
- Required consents (with timeline and contact)
- Required amendments (with redline language)
- Required waivers
- Estimated cost to obtain

### Price Adjustment Schedule
Items that should be deducted from consideration:
- Quantified risks that cannot be mitigated pre-close
- Known liabilities not reflected in working capital
- Transition costs to fix contractual deficiencies
- W&I insurance premium allocation

### Post-Completion Remediation Plan (30/60/90 day)
**Day 1-30**: Notifications, consents, critical amendments
**Day 31-60**: Renegotiation of adverse terms, supplier diversification
**Day 61-90**: Contract standardisation, template rollout, ongoing monitoring

## 7. Common DD Findings by Contract Type

### Revenue Contracts (Customer Agreements)
- Concentration risk: Top customer = large % of revenue
- CoC triggers enabling customer exit
- Below-market pricing locked in for long terms
- Volume commitments from the customer that are non-binding ("forecasts")
- Auto-renewal with easy customer exit (looks like recurring revenue, isn't)

### Maintenance/Service Contracts
- SLAs with penalties that exceed profit margin
- Scope creep risk: vague definitions of included services
- No price escalation on long-term fixed-price deals (margin erosion)
- Step-in rights that let the customer effectively take over
- Key personnel dependencies

### Supply/Procurement Contracts
- Sole-source dependencies with no alternatives qualified
- Take-or-pay above realistic demand
- Price escalation mechanisms favouring the supplier
- No last-time-buy rights on termination
- Tooling owned by supplier despite customer funding

### Employment Contracts
- Change-of-control bonus triggers (cash outflow on close)
- Non-compete/non-solicit that may not survive acquisition
- Long notice periods for key personnel (hard to restructure)
- Earn-out conflicts with operational changes planned post-close

### Property Contracts (Leases)
- No assignment or subletting right (can't restructure premises)
- Break clause conditions that are hard to satisfy
- Rent review to market (upside risk in hot markets)
- Dilapidations exposure (end-of-lease repair costs)
- CoC provisions requiring landlord consent

## 8. Warranty & Indemnity Insurance Interaction

W&I insurance is standard in PE transactions. Contract DD findings interact with W&I in specific ways:

### What W&I Covers
- Breach of warranty by the seller regarding the target's contracts
- E.g., seller warrants "no contract is terminable on change of control" -- if wrong, W&I pays

### What W&I Does NOT Cover
- Known issues disclosed in DD (excluded from policy)
- Forward-looking risks (contract may become unfavourable, but isn't yet breached)
- Conditions precedent (things you need to fix, not insure)

### DD-to-W&I Handoff
1. DD identifies a contract risk
2. If risk is a breach of seller warranty --> W&I claim (ensure warranty language is drafted to cover)
3. If risk is known/disclosed --> Price adjustment or condition precedent (W&I won't cover)
4. If risk is forward-looking --> Post-completion remediation plan

**Critical**: The DD report must distinguish between known issues (disclosed) and warranty breaches
(unknown). This classification directly affects what the buyer can recover and from whom.

## 9. Post-Completion Remediation Framework

PE firms don't just identify problems -- they plan the fix. For every material finding:

| Finding | Category | Timeline | Owner | Budget | Success Metric |
|---------|----------|----------|-------|--------|---------------|
| CoC consent from Customer A | Condition Precedent | Pre-close | Legal | 5K (legal fees) | Consent letter signed |
| Renegotiate Supplier B pricing | Post-completion | Day 31-60 | Procurement | Internal | 15% cost reduction |
| Dual-source Component X | Post-completion | Day 61-90 | Supply Chain | 50K (qualification) | Second supplier approved |
| Standardise customer T&Cs | Post-completion | Day 61-90 | Legal | 20K | Template deployed |

This table is the bridge between DD findings and value creation -- which is ultimately what PE
cares about. Every risk is either a price chip, a condition precedent, or a value creation opportunity.
