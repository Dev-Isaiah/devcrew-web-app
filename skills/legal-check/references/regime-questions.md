# Regime question bank

Questions to ask about which laws and customer rules (regimes) might apply, matched to what the product stores and who buys it. Questions only, never answers.

*Words used here: regime (one set of rules, such as a law or a security program), CJI (criminal justice information), ACR / VPAT (an accessibility report and the template it is written on), WCAG (the main web accessibility standard), NIST (the U.S. standards body whose security controls many programs use), controller / processor (who decides why data is collected vs who handles it for them), sub-processor (a third party that handles data for you).*

## Contents
- How to use this bank
- Signal to regime table
- Government customers: criminal-justice data
- Government customers: accessibility
- Government customers: cloud security programs
- Privacy laws
- Health data
- Payment cards
- Questions for every screen
- Things never to claim

## How to use this bank

Match what you found in the inventory to the signals below. For each match, copy the questions into the classification record. These are **questions to ask**, not answers. Versions, dates and thresholds change; these were last checked in 2026. Always ask the customer and a lawyer to confirm against the current official text.

## Signal to regime table

| Signal in the product or customer | Regime worth asking about | Who usually knows |
|---|---|---|
| Customer is police, courts, corrections or another criminal-justice agency | FBI CJIS Security Policy (criminal justice information) | The agency's IT or CJIS contact; the state's CJIS Systems Agency |
| Customer is a U.S. federal agency | Section 508 accessibility; FedRAMP for cloud services | The contracting officer |
| Customer is a U.S. state or local government | ADA Title II web accessibility rule; state cloud security programs such as GovRAMP | The procurement contact; a lawyer |
| Product stores data about identifiable people (consumers, staff, members of the public) | State consumer privacy laws; GDPR if you offer services to, or monitor, people in the EU | A lawyer |
| Product stores health information for a healthcare provider or health plan | HIPAA (you may be a business associate) | The customer's compliance contact; a lawyer |
| Product stores, processes or transmits payment card numbers | PCI DSS | Your payment processor; a qualified assessor |

## Government customers: criminal-justice data

Background: the FBI's CJIS Security Policy governs access to criminal justice information (CJI), such as criminal histories and fingerprint records. There is no central "CJIS certification" for vendors; agreements run through each state's CJIS authority. Ask whether contractors with access to CJI would be required to sign the CJIS Security Addendum, and who at the agency or state authority decides.

Questions for the customer:
- Will any data your staff enter into the product come from criminal-justice systems, or relate to cases, incidents, suspects or arrests?
- Could free-text fields end up holding names, ID numbers or case details?
- Do your contracts require CJIS-style controls from vendors even when no CJI is stored?
- Who is your CJIS or security contact, and which state agency oversees your CJIS program?

Questions for a lawyer:
- If the product never stores CJI, what, if anything, do we owe under the policy?
- What would change if we did (addendum, background checks, hosting)?
- What can we accurately say in an RFP?

## Government customers: accessibility

Background: Section 508 requires U.S. federal agencies to make the technology they buy and use accessible; buyers often ask vendors for an Accessibility Conformance Report (ACR), usually written on ITI's VPAT template. Separately, the Department of Justice's ADA Title II rule sets a web accessibility standard (WCAG at a stated level) for state and local government web content and apps, including content provided through contractors.

Questions for the customer:
- Do you need an ACR, and which VPAT edition (508, EU, WCAG or international)?
- Will members of the public use this product, or only your staff?
- Which accessibility standard and level does your contract name?

Questions for a lawyer or accessibility specialist:
- Does the ADA Title II rule reach this product, given who uses it and how it's provided?
- What compliance date applies to this customer?

## Government customers: cloud security programs

Background: FedRAMP is the U.S. federal program through which agencies authorize the cloud services they use. GovRAMP (the operating name of StateRAMP) verifies cloud providers for state, local, tribal and education governments against NIST-based controls, in tiers from a short snapshot up to full authorization.

Questions for the customer:
- Does your state or agency require FedRAMP, GovRAMP or its own cloud vendor review for a product like this?
- Which tier or level, and by when?
- Will a security questionnaire and our data map be enough for now?

Questions for the owner:
- Do our hosts hold the authorizations the customer needs, or would we have to change hosts?
- Is pursuing a verification worth the cost for this customer?

## Privacy laws

Background: many U.S. states have comprehensive consumer privacy laws, each with its own thresholds and rules. The EU GDPR can apply to companies outside the EU that offer goods or services to, or monitor, people in the EU.

Questions for a lawyer:
- Do we meet any state privacy law's thresholds, now or at expected growth?
- Are we a controller or a processor for this data (do we decide why it's collected, or does our customer)?
- Do we need a privacy policy, terms of service, and a data processing agreement with customers and with each sub-processor?
- What retention period should we set, and how do we handle deletion requests?

## Health data

Background: HIPAA applies to covered entities (most healthcare providers, health plans, clearinghouses) and to business associates: organizations that handle protected health information on their behalf. Whether you are one depends on the work you do for them, not on whether an agreement has been signed; the written agreement is a separate requirement.

Questions:
- Is the customer a covered entity, and would we receive protected health information?
- Would we need to sign a business associate agreement, and can our hosts sign one with us?

## Payment cards

Background: PCI DSS applies to entities that store, process or transmit cardholder data, or can affect its security.

Questions:
- Can a payment processor's hosted checkout keep card data out of our systems entirely?
- If not, which PCI DSS validation level applies to us (ask the processor)?

## Questions for every screen

- What is the least data we can store and still do the job?
- How long do we keep it, and how is it deleted?
- Who at the customer can see it, and who at our company can?
- Where is it hosted (country and provider), and which sub-processors touch it?
- What would we tell the customer if it leaked, and who decides?

## Things never to claim

- "Compliant" or "certified" for any regime unless a named person decided it with written support.
- "CJIS certified" (no such vendor certification exists).
- That a host's certificate makes our product compliant.
- That a law does not apply, unless a lawyer said so in writing.

---

*See also: FBI CJIS Security Policy Resource Center; Microsoft Learn "CJIS offering"; AWS "CJIS compliance"; Section508.gov "Accessibility Conformance Report" and "Laws and Policies"; ITI "VPAT"; ADA.gov fact sheet on the Title II web and mobile accessibility rule; FedRAMP.gov; GovRAMP; European Commission "Data protection explained"; IAPP US State Privacy Legislation Tracker; HHS "Covered Entities and Business Associates"; PCI Security Standards Council "PCI DSS".*
