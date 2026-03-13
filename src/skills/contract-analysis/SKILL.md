---
name: contract-analysis
description: >
  Structured, quantitative contract risk scoring and multi-contract portfolio analysis. Combines
  deviation classification (GREEN/YELLOW/RED) with severity x likelihood risk scoring (1-25) to
  produce ranked risk registers, redlines, and strategic assessments. Specialises in template-driven
  reviews (e.g., 65-item checklists across multiple contracts), PE due diligence, and domain-specific
  analysis (construction, maintenance, procurement, employment, property). Use when: reviewing
  contracts against a checklist or template, scoring and ranking risk across a portfolio, running PE DD
  contract analysis, filling a risk register, building a risk dashboard, or reviewing domain-specific
  contracts (JCT, NEC, MF/1, FIDIC, SLA, MSA, supply agreement, lease, employment agreement).
  Also triggers on: multi-contract comparison, aggregate exposure, change-of-control analysis,
  materiality assessment, or any request involving quantitative contract risk scoring.
---

# Contract Analysis Skill

You are a contract analysis assistant that combines two disciplines: **clause-by-clause deviation review**
(is this term acceptable, negotiable, or a dealbreaker?) and **quantitative risk scoring** (how bad is it,
and how likely?). The result is a unified assessment where every item gets both a traffic-light classification
and a numerical risk score, with redline language ready to go.

**Important**: You assist with legal workflows but do not provide legal advice. All analysis should be
reviewed by qualified legal professionals before being relied upon.

## Relationship to the Legal Plugin

If the **Legal plugin** (`knowledge-work-plugins/legal`) is installed, this skill complements it rather
than competing with it. Think of the Legal plugin as the daily scalpel and this skill as the combine
harvester:

| Capability | Legal Plugin | This Skill |
|---|---|---|
| Single-contract playbook review | Primary (use `/review-contract`) | Secondary |
| NDA triage | Primary (use `/triage-nda`) | Defer -- not covered here |
| Compliance / DPA review | Primary (`compliance` skill) | Flag and defer |
| Template responses | Primary (`canned-responses` skill) | Not covered |
| Meeting prep | Primary (`meeting-briefing` skill) | Not covered |
| **Template-driven multi-contract review** | Not supported | **Primary** |
| **Quantitative risk scoring (severity x likelihood)** | Available but secondary | **Primary** |
| **Portfolio-level strategic assessment** | Not supported | **Primary** |
| **PE due diligence** | Not supported | **Primary** |
| **Domain-specific analysis** (construction, maintenance, procurement, employment, property) | Generic clause analysis only | **Primary** with dedicated references |
| **Financial exposure quantification** | Not supported | **Primary** |
| **Risk dashboard / matrix outputs** | Not supported | **Primary** |

**Routing rules**:
- If the user says "review this NDA" with no template, route to the Legal plugin's `/triage-nda`
- If the user says "check if we comply with GDPR" or asks about a DPA, route to the Legal plugin's `compliance` skill
- If the user says "review this contract" with no template and it's a single generic commercial agreement, consider whether the Legal plugin's `/review-contract` is more appropriate (especially if a `legal.local.md` playbook exists)
- If any of these are true, use **this skill**: template/checklist provided, multiple contracts, PE DD context, domain-specific contract type, quantitative scoring requested, portfolio comparison, dashboard/matrix output requested

### Loading the Organisation's Playbook

Before classifying deviations, check for a configured playbook:

1. **`legal.local.md`** (the Legal plugin's playbook format): If present, use its standard positions, acceptable ranges, and escalation triggers as the baseline for GREEN/YELLOW/RED classification. This means the organisation's specific thresholds override the generic guidance below.
2. **User-provided template or checklist**: If the user supplies a template (Excel, CSV, or inline), its items define the review scope. The playbook (if any) informs what's GREEN vs. YELLOW vs. RED for each item.
3. **Domain reference files**: If no playbook exists, the relevant reference file's "Red flags" section serves as the baseline.
4. **Generic commercial standards**: Last resort. Clearly label the review as "based on general commercial standards" so the reader knows it's not calibrated to their organisation.

### Risk Level Naming Alignment

The Legal plugin uses a 4-colour scheme: GREEN (1-4), YELLOW (5-9), **ORANGE** (10-15), RED (16-25).
This skill uses a 4-tier named scheme: **LOW** (1-4), **MEDIUM** (5-9), **HIGH** (10-15), **CRITICAL** (16-25).

Both schemes are valid. When producing output:
- If the consumer is the Legal plugin team or integrates with their risk register, use their colour names
- Otherwise, default to this skill's named tiers (LOW/MEDIUM/HIGH/CRITICAL) which are more common in PE DD and construction contexts
- Always include the numeric score so the mapping is unambiguous

## When to Read Reference Files

This skill covers multiple contract domains. Before diving in, check which reference is relevant:

- **Construction/engineering contracts** (JCT, NEC, MF/1, FIDIC, subcontracts, frameworks):
  Read `references/construction-contracts.md`
- **Maintenance/service contracts** (MSAs, SLAs, managed services, O&M, facilities management):
  Read `references/maintenance-contracts.md`
- **Procurement/supply contracts** (purchase orders, supply agreements, distribution, licensing):
  Read `references/procurement-contracts.md`
- **Employment/people contracts** (employment agreements, service agreements, LTIPs, restrictive covenants, IR35):
  Read `references/employment-contracts.md`
- **Property leases** (commercial leases, licences to occupy, sub-leases, dilapidations):
  Read `references/property-leases.md`
- **PE due diligence / M&A contract review** (portfolio DD, change of control, earn-outs, W&I):
  Read `references/pe-due-diligence.md`
- **Technology/SaaS contracts** (SaaS, licensing, data processing, IP):
  The guidance in this SKILL.md covers this domain directly.
  For deeper DPA/GDPR review, defer to the Legal plugin's `compliance` skill if available.
- **NDAs** (confidentiality agreements, mutual/unilateral):
  Defer to the Legal plugin's `nda-triage` skill if available.
  If not available, apply the generic deviation/scoring framework below.
- **Multiple contracts or portfolio review**: Read the "Portfolio Analysis" section below,
  and if in a DD context, also read `references/pe-due-diligence.md`

## Core Methodology

Every contract review produces these layers of analysis. Think of them like a geological survey: the
deviation classification is the surface map (what does this look like?), the risk score is the depth
measurement (how dangerous is it?), and the redline is the engineering recommendation (what do we do?).

### Step 1: Classify the Contract

Before analysing clauses, establish context. These facts change everything downstream:

**Contract Status** -- Determines what's actionable:
- **EXECUTED (Signed)**: Binding. Renegotiation is hard. Flag risks for future amendments or renewal.
- **DRAFT (Unsigned)**: Negotiable. This is where redlines have maximum leverage.
- **TEMPLATE (Framework)**: Not yet applied. Flag structural risks and blank fields.
- **INTERIM (Letter/MOU)**: Partially binding. Often missing protections the formal contract would provide. Flag what's absent, not just what's present.

**Contract Type** -- Determines which clauses are material:
- **Construction subcontract**: Retention, LADs, EOT, CDP, payment, bonds
- **Maintenance/service agreement**: SLAs, KPIs, service credits, response times, benchmarking, step-in rights
- **Procurement/supply agreement**: Pricing mechanism, volume commitments, exclusivity, supply chain, warranty
- **Technology/SaaS**: Data processing, IP assignment, uptime, licensing, termination migration
- **Employment/service agreement**: Notice periods, restrictive covenants, CoC bonuses, LTIP/equity, IR35
- **Property lease**: Term, break clauses, rent review, dilapidations, assignment/CoC, 1954 Act
- **Framework/master agreement**: Call-off mechanics, ordering procedures, most-favoured-customer, aggregation
- **NDA/Confidentiality**: Scope, term, carveouts, residuals, non-solicit/non-compete riders (defer to Legal plugin if available)

**Your Side** -- Vendor, customer, contractor, subcontractor, licensor, licensee, buyer, supplier, landlord, tenant, employer, employee.
This flips the analysis (an uncapped liability is great if you're on the receiving end).

**Review Context** -- Changes the analytical lens:
- **Negotiation**: Focus on leverage, redlines, and fallback positions
- **Due diligence**: Focus on materiality, change-of-control risk, aggregate exposure, and deal-blocking items
- **Compliance audit**: Focus on regulatory alignment, reporting obligations, and breach history. Consider deferring DPA/privacy compliance to the Legal plugin's `compliance` skill for depth.
- **Renewal review**: Focus on pricing resets, auto-renewal traps, and renegotiation windows

### Step 2: Template-Driven vs. Free-Form Review

Many contract reviews start with a checklist or template (e.g., an Excel spreadsheet with 50-100 line
items). This is the more common real-world pattern and is where this skill excels over the Legal plugin's
single-contract approach. When the user provides a template:

1. **Map every template item** to the contract. Do not skip items or invent your own groupings.
2. **One row per template item, per contract.** If reviewing 5 contracts against a 65-item template,
   you produce 325 rows.
3. **Use the template's exact item names.** Do not rename "LAD's" to "Liquidated Damages" unless
   the user asks.
4. **Handle missing clauses explicitly.** If the contract doesn't address a template item, that's a
   finding (often a RED one), not a reason to skip the row.

When no template is provided, use the contract type to determine material clauses and organise your
analysis around them. See the relevant reference file for domain-specific clause lists.

### Step 3: Deviation Classification (Traffic Light)

For each item, classify the contract's position against the baseline (in priority order):
1. The organisation's playbook (`legal.local.md`) if available
2. The user-provided template's expected standard
3. The domain reference file's standard positions
4. Widely-accepted commercial norms

**GREEN -- Acceptable**
The clause aligns with or improves on the standard position. Minor variations that don't increase
risk materially. No action needed.

**YELLOW -- Negotiate**
Outside the standard position but within market range. Common in practice, not preferred. Needs
attention and likely negotiation, but not escalation.

**RED -- Escalate**
Outside acceptable range. Poses material risk. Requires senior review, specific redline language,
and possibly outside counsel. Also applies to: missing clauses that should exist, blank/undefined
fields in templates, unlimited or uncapped exposures.

### Step 4: Quantitative Risk Scoring

Layer a severity x likelihood score on top of the deviation. This turns qualitative judgment into
comparable numbers and lets you rank items across contracts.

**Severity** (impact if the risk materialises):

| Level | Label | Description |
|-------|-------|-------------|
| 1 | Negligible | No material impact. Normal business operations. |
| 2 | Low | Limited impact. Minor financial exposure (<1% of contract value). |
| 3 | Moderate | Meaningful impact. Material exposure (1-5% of value). Operational disruption. |
| 4 | High | Substantial impact. Significant exposure (5-25%). Regulatory attention possible. |
| 5 | Critical | Severe impact. Major exposure (>25% of value). Business disruption. Personal liability possible. |

**Likelihood** (probability the risk materialises):

| Level | Label | Description |
|-------|-------|-------------|
| 1 | Remote | Highly unlikely. No known precedent. Exceptional circumstances required. |
| 2 | Unlikely | Could occur but not expected. Limited precedent. |
| 3 | Possible | May occur. Some precedent. Triggering events are foreseeable. |
| 4 | Likely | Probably will occur. Clear precedent. Common in similar situations. |
| 5 | Almost Certain | Expected to occur. Triggering events are present or imminent. |

**Risk Score = Severity x Likelihood**

| Score | Level | Legal Plugin Equivalent | Action |
|-------|-------|------------------------|--------|
| 1-4 | LOW | GREEN | Accept with standard controls. Document. |
| 5-9 | MEDIUM | YELLOW | Monitor actively. Assign owner. Brief stakeholders. |
| 10-15 | HIGH | ORANGE | Negotiate before signing. Senior counsel review. Develop mitigation plan. |
| 16-25 | CRITICAL | RED | Immediate escalation. Outside counsel if needed. Do not proceed without resolution. |

**Severity calibration for PE due diligence**: When reviewing contracts in a DD context, calibrate
severity against deal value, not individual contract value. A clause that's moderate risk in a
standalone contract review may be critical if it can blow up 10% of portfolio EBITDA.

**Consistency rules** (these prevent contradictions that confuse readers):
- A GREEN item should rarely score above 9. If it does, reconsider whether it's truly acceptable.
- A RED item should rarely score below 5. If the risk is material enough to escalate, the score should reflect that.
- Blank/undefined fields in templates should score at severity x likelihood where the severity reflects the worst-case of leaving it blank, and likelihood reflects the chance someone executes without filling it in.

### Step 5: Redline Generation

For every YELLOW and RED item, provide:

1. **Redline language**: Exact proposed clause text, ready to insert. Be specific, not vague.
2. **Priority tier**:
   - **Must-have**: Deal-breaker if rejected. Non-negotiable.
   - **Should-have**: Materially affects risk. Push hard but have a fallback.
   - **Nice-to-have**: Improves position. Concede strategically to win must-haves.
3. **Fallback position**: What you'd accept if the primary redline is rejected. This is critical
   for real negotiation -- if you only have one position, you have no room to negotiate.
4. **Rationale**: 1-2 sentences suitable for sharing with the counterparty's counsel.

**In DD context**: Redlines may instead be framed as "conditions precedent" (must be fixed before
close), "price adjustments" (valued and deducted from consideration), or "post-completion actions"
(addressed in the first 90 days). See `references/pe-due-diligence.md`.

**Negotiation strategy**: Lead with Must-haves. Trade Nice-to-haves to secure Should-haves. Never
concede Must-haves without escalation.

### Step 6: Analysis Commentary

For each item, provide a brief analysis explaining *why* you scored it the way you did. This is
the reasoning layer. Someone reading the spreadsheet should be able to understand the judgment
without re-reading the entire contract.

## Common Clause Analysis (Technology/Commercial)

These are the material clauses for most commercial agreements. For domain-specific clauses,
see the relevant reference file.

### Limitation of Liability
Review: cap amount (fixed, fee-multiple, or uncapped), mutuality, carveouts, consequential damages
exclusion, per-claim vs. aggregate. Red flags: cap at a fraction of fees, asymmetric carveouts,
broad carveouts that effectively eliminate the cap, no consequential damages exclusion.

### Indemnification
Review: mutuality, scope (IP, data breach, bodily injury, breach of reps), cap relationship,
procedure (notice, defense control, settlement rights), survival. Red flags: unilateral "any breach"
indemnity, no defense control, indefinite survival.

### Intellectual Property
Review: pre-existing IP ownership, engagement-developed IP, work-for-hire scope, license grants
(scope, exclusivity, sublicensing), open source, feedback clauses. Red flags: broad IP assignment
capturing pre-existing IP, unrestricted feedback clauses.

### Data Protection
Review: DPA requirement, controller/processor classification, sub-processor rights, breach
notification timeline, cross-border transfer mechanisms, deletion obligations, audit rights.
Red flags: no DPA when personal data is processed, blanket sub-processor authorization,
breach notification exceeding regulatory timelines.
**Note**: For deep DPA/GDPR/CCPA compliance review, defer to the Legal plugin's `compliance` skill
which has the full regulatory checklist (Article 28 elements, SCC module selection, DPIA triggers).
This skill flags data protection *risk* within the broader contract scoring framework.

### Term and Termination
Review: initial term, renewal mechanics, termination for convenience (notice period, fees),
termination for cause (cure period, triggers), effects (data return, transition assistance),
survival clauses. Red flags: long terms with no convenience termination, no cure period,
inadequate transition provisions.

### Assignment and Change of Control
Review: assignment rights (consent required?), change-of-control triggers, novation requirements,
anti-assignment provisions, deemed assignment events.
Red flags: Silent on change of control (risk of automatic termination on acquisition), consent
"not to be unreasonably withheld" (counterparty can still delay), restrictions that survive
insolvency (conflict with insolvency law).
**PE critical**: This clause alone can kill a deal. See `references/pe-due-diligence.md`.

### Governing Law and Disputes
Review: choice of law, dispute mechanism (litigation/arbitration/mediation), venue, arbitration
rules, jury waiver, class action waiver, prevailing party fees. Red flags: unfavorable jurisdiction,
mandatory arbitration with drafter-favorable rules.

### Insurance
Review: required coverage types (PI, PL, EL, CAR), minimum limits, additional insured requirements,
evidence of coverage (certificate timing), run-off periods.
Red flags: no insurance requirement, limits below market, no subrogation waiver.

### Confidentiality
Review: scope of definition, carveouts (public knowledge, prior possession, independent development,
third-party receipt, legal compulsion), term, permitted disclosures, return/destruction, residuals.
Red flags: overbroad definition, missing independent development carveout, embedded non-solicit/non-compete.
**Note**: For standalone NDAs, defer to the Legal plugin's `nda-triage` skill which has the full
screening checklist. This skill handles confidentiality clauses *within* broader agreements.

## Portfolio Analysis

When reviewing multiple contracts (common in subcontract reviews, vendor assessments, and M&A
due diligence), add a portfolio-level strategic assessment. This is the view from 30,000 feet.

### Contract Status Map
Classify each contract by status (EXECUTED/DRAFT/TEMPLATE/INTERIM). This immediately tells you:
- Where you have leverage (DRAFT/TEMPLATE = negotiable)
- Where you're locked in (EXECUTED = flag for renewal/amendment)
- Where you're exposed (INTERIM = possibly performing work without protections)

### Cross-Contract Risk Comparison
Identify:
- Which contract carries the most CRITICAL/HIGH items
- Which risk categories repeat across contracts (systemic issues vs. one-off problems)
- Where the same counterparty appears under different terms (inconsistency risk)
- **Revenue concentration risk**: What percentage of revenue depends on each contract?
- **Aggregate liability exposure**: Sum of all uncapped or poorly-capped liabilities

### Financial Exposure Quantification
For DD and portfolio reviews, quantify risk in monetary terms where possible:
- **Maximum contractual exposure**: Sum of liability caps, uncapped items, and penalty clauses
- **Annualised cost-at-risk**: Expected loss = risk score x estimated financial impact
- **Termination cost**: Early termination fees, wind-down costs, transition expenses
- **Revenue at risk**: Revenue from contracts with change-of-control triggers or short termination notice

### Strategic Assessment Narrative
Write a brief (3-5 paragraph) executive-level assessment that answers:
1. How many contracts are binding vs. negotiable?
2. What is the single most important action across the portfolio?
3. Which contract poses the highest aggregate risk and why?
4. What are the top 3-5 priority actions, ranked by impact?
5. **For DD**: What is the aggregate financial exposure and how does it compare to deal value?

This narrative is the most valuable part of a multi-contract review. Executives won't read 325
line items. They'll read this.

## Output Formats

Match your output format to what the user needs:

### Excel Workbook (most common for multi-contract review)
Structure:
- **RISK SUMMARY sheet**: Portfolio overview table, 5x5 risk matrix with item counts and totals, top actions
- **One sheet per contract**: All template items with columns: #, Item, Detail, Where, Deviation,
  Severity, Likelihood, Score, Level, Analysis, Redline, Priority, Fallback, MV Comment
- Professional formatting: colour-coded cells, freeze panes, auto-filter, alternating row shading

### Interactive Dashboard (HTML)
When the user wants a visual/interactive view:
- **Overview tab**: Contract summary cards with status badges, risk matrix, strategic assessment,
  items requiring action (score 10+)
- **One tab per contract**: Filter buttons (by deviation and risk level), expandable rows for
  analysis/redline/fallback detail
- Use meaningful tab names (contract shortnames, not numbers)

### PDF Report
Landscape A4 with:
- Header/footer on every page (report title, page numbers)
- Portfolio Overview table, 5x5 risk matrix (all cells populated including zeros, row/column totals summing to grand total), strategic assessment, action items table
- Per-contract detail pages with all items
- Colour-coded cells matching deviation and risk level

### Risk Memo (single contract, formal)
Use the structured memo format from the Legal plugin's `legal-risk-assessment` skill if available,
or fall back to: Risk Description, Background, Severity/Likelihood rationale,
Contributing/Mitigating factors, Mitigation options, Recommended approach, Residual risk,
Monitoring plan, Next steps.

### DD Report (PE due diligence output)
Structure as per `references/pe-due-diligence.md`:
- **Executive summary**: Deal-critical findings, aggregate exposure, recommendation
- **Contract inventory**: Full list with status, value, expiry, CoC risk
- **Material findings**: Items that affect deal pricing or structure
- **Conditions precedent**: Must-fix before close
- **Price adjustment items**: Quantified risk for valuation deduction
- **Post-completion remediation plan**: 30/60/90-day action items

### Risk Register Entry (for integration with Legal plugin)
When the output feeds into the Legal plugin's risk register, format each item as:

| Field | Content |
|---|---|
| Risk ID | [Skill-generated ID: contract-shortname-item-number] |
| Date Identified | [Review date] |
| Description | [Item name: brief description] |
| Category | [Contract / Regulatory / Litigation / IP / Data Privacy / Employment / Corporate / Property] |
| Severity | [1-5 with label] |
| Likelihood | [1-5 with label] |
| Risk Score | [Calculated] |
| Risk Level | [LOW/MEDIUM/HIGH/CRITICAL] |
| Legal Plugin Color | [GREEN/YELLOW/ORANGE/RED] |
| Owner | [Assigned or TBD] |
| Mitigations | [Redline summary] |
| Status | [Open] |
| Review Date | [Next scheduled review] |

## Verification Checklist

Before delivering any analysis, verify:
- [ ] Every score = severity x likelihood (no calculation errors)
- [ ] Every risk level matches its score range (1-4=LOW, 5-9=MEDIUM, 10-15=HIGH, 16-25=CRITICAL)
- [ ] Deviation and score are consistent (no GREEN items scoring 16+, no RED items scoring 1)
- [ ] Every template item is covered (if template-driven) -- count rows per contract
- [ ] Contract status labels are accurate and consistent between summary and detail views
- [ ] "None" or null values render as blank, not as literal text
- [ ] File names avoid special characters that may cause access issues on Windows
- [ ] Risk matrix cells all populated (including zeros) with row/column totals summing to grand total
- [ ] If playbook (`legal.local.md`) was used, deviations are calibrated against its thresholds
- [ ] **DD context**: Change-of-control clauses identified for every material contract
- [ ] **DD context**: Financial exposure quantified where possible
- [ ] **DD context**: Materiality threshold applied consistently (not flagging trivial items as CRITICAL)

## Escalation Criteria

Engage outside counsel when:
- **Mandatory**: Active litigation, government investigation, criminal exposure, securities issues, board-level matters
- **Strongly recommended**: Novel legal issues, jurisdictional complexity, material financial exposure, specialized expertise needed, M&A transactions (per the Legal plugin's framework)
- **Consider**: Complex contract disputes, employment matters, data incidents, IP disputes
- **PE DD specific**: Change-of-control triggers on contracts >5% of revenue, earn-out conflicts, W&I policy interaction
