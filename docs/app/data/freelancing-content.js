'use strict';

const freelancingModule = {
  id: 'freelancing',
  title: 'Freelancing as a Developer',
  description: 'Freelancing lets you work independently, choose your clients, and build a business around your skills. This module covers the full picture: finding clients, pricing work, managing projects, building your brand, handling the business side, and protecting yourself legally and financially.',
  objectives: [
    'Understand the difference between freelancer, contractor, consultant, and employee',
    'Find your first client using warm outreach and build a referral pipeline',
    'Price work using hourly, project-based, and value-based pricing models',
    'Write a Statement of Work and a basic freelance contract',
    'Manage client projects with clear scope, milestones, and change-request processes',
    'Build a portfolio and personal brand that attracts inbound work',
    'Understand self-employment taxes, invoicing, and essential business structures',
    'Set up systems for tracking income, expenses, and retirement savings',
  ],
  goals: [
    'Calculate your minimum viable hourly freelance rate based on your income target',
    'Write a cold outreach message to a potential client that gets a response',
    'Create a one-page Statement of Work for a simple website project',
    'Handle a client scope-creep request professionally without damaging the relationship',
    'Write a portfolio case study that shows the problem, your approach, and the outcome',
    'Set up a business bank account separate from your personal account',
    'Send a professional invoice with correct payment terms',
    'Explain the difference between a sole proprietor and an LLC to a friend',
  ],
  lessons: [
    {
      id: 'freelancing-1',
      title: 'Lesson 1: What Is Freelancing?',
      content: `Freelancing is a form of self-employment where you provide services to clients on a project or contract basis rather than as a permanent employee. You are your own boss, choose your clients, set your rates, and bear the full responsibility of running a small business.

TYPES OF INDEPENDENT WORK

  Freelancer      — project-based work for multiple clients simultaneously. Common for designers, writers, and developers taking smaller contracts.

  Contractor      — typically one client at a time, often long-term (months), working independently rather than as a permanent hire. Similar to employment but without the benefits.

  Consultant      — advisory work. You bring expertise and strategic thinking. Higher rates, less hands-on execution.

  Productised service — a fixed-scope, fixed-price service you sell repeatedly (e.g., "I will build you a landing page for $1,500"). Removes scope negotiation and scales better.

PROS OF FREELANCING

  Flexibility       — work when and where you want, within client deadlines
  Variety           — different projects, technologies, and industries
  Income potential  — no salary ceiling; you can charge market rates and work with multiple clients
  Autonomy          — no manager, choose the work that excites you
  Remote work       — most developer freelancing is fully remote

CONS OF FREELANCING

  Irregular income  — feast or famine cycles, especially starting out
  No benefits       — no employer health insurance, pension contributions, paid leave
  Self-marketing    — finding clients never stops; this is a core job function
  Isolation         — no colleagues, no office culture (unless you manage it)
  Admin overhead    — invoicing, taxes, contracts, chasing payments takes real time

PLATFORMS FOR FINDING WORK

  Upwork, Contra   — general freelance marketplaces, global talent pool, competitive rates
  Toptal           — selective vetting, higher-paying clients, harder to get in
  Gun.io           — developer-focused, US clients
  LinkedIn         — most professional work comes through relationships and LinkedIn
  Direct referrals — over time, your best clients come from past clients who recommend you

WHEN YOU ARE READY TO FREELANCE

You are ready when:
  — You can deliver a complete, working product to a client unsupervised
  — You have at least 3 months of living expenses saved as a runway
  — You have one or two potential clients in mind (a former employer, a contact, a referral)
  — You understand that you will need to learn business skills, not just technical ones`,
      quiz: [
        {
          question: 'What is the main difference between a freelancer and a contractor?',
          options: [
            'Freelancers earn more money',
            'Contractors typically work for one client at a time on longer engagements; freelancers often work on multiple shorter projects simultaneously',
            'Contractors are always employees; freelancers are always self-employed',
            'Freelancers use platforms like Upwork; contractors never do',
          ],
          answer: 1,
        },
        {
          question: 'Which of these is a significant disadvantage of freelancing compared to employment?',
          options: [
            'Freelancers must work in an office',
            'Freelancers cannot work in technology roles',
            'Freelancers receive no employer-provided benefits and have irregular income',
            'Freelancers are not allowed to specialise in a technology',
          ],
          answer: 2,
        },
        {
          question: 'A productised service is best described as:',
          options: [
            'Working for a product company rather than an agency',
            'A fixed-scope, fixed-price service you sell repeatedly to avoid scope negotiations',
            'Selling software products rather than services',
            'A service that uses product management techniques',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a JavaScript object called freelanceProfile that describes a hypothetical developer who is about to start freelancing. Include: name (string), speciality (string — their technical focus), targetMarket (string — who their ideal client is), hourlyRateTarget (number — their goal hourly rate in USD), monthsRunway (number — savings in months), and firstClientIdea (string — where their first client might come from).',
        starterCode: `const freelanceProfile = {
  name: '',
  speciality: '',
  targetMarket: '',
  hourlyRateTarget: 0,
  monthsRunway: 0,
  firstClientIdea: '',
};`,
        solution: `const freelanceProfile = {
  name: 'Jordan Lee',
  speciality: 'Accessible React front-end development',
  targetMarket: 'Startups and non-profits that need WCAG-compliant web applications',
  hourlyRateTarget: 95,
  monthsRunway: 4,
  firstClientIdea: 'Former employer — they still need part-time React work and offered a contract before Jordan left',
};`,
      },
    },
    {
      id: 'freelancing-2',
      title: 'Lesson 2: Finding Clients and Projects',
      content: `The number one fear of new freelancers is not getting work. The good news: your first clients almost never come from cold outreach. They come from people who already know you.

WARM OUTREACH — YOUR FIRST CLIENTS

Warm outreach means reaching out to people who already know you or know of you.
  Former employers          — they know your work. Many would happily pay you as a contractor rather than hiring a full-timer.
  Former colleagues         — they may have moved to companies that need your skills.
  Friends and family        — tell everyone you are freelancing. Someone will know someone.
  University/bootcamp peers — they know your ability level and move into companies that need help.
  Past clients or contacts  — even a brief interaction can become a referral.

The message is simple: "I'm now taking on freelance work. If you hear of anyone who needs [your skill], I'd appreciate the referral."

COLD OUTREACH

Cold outreach is contacting people who do not know you. It is harder, but it works at scale.

  Research the target — look at their site, their job postings, their product. Find a specific problem you could solve.
  Lead with value — do not start with "I am a developer looking for work." Start with: "I noticed your checkout page has three accessibility issues that likely affect 15% of users — I specialise in this."
  One specific ask — "Would you be open to a 20-minute call?" Not: "Here is my portfolio, please review it."
  Follow up once — if no response after a week, follow up once. After that, move on.

JOB BOARDS

  LinkedIn         — remote/contract filters, your network amplifies applications
  We Work Remotely — popular for remote developer roles
  Remote.co        — curated remote positions
  Contra           — freelance-specific, transparent pay

THE PROPOSAL

A proposal answers the client's key question: "Why should I trust you with this?"

Structure:
  1. Problem — show you understand their situation (not just the brief)
  2. Solution — what you will build and why your approach will work
  3. Proof    — 2-3 past projects or outcomes that demonstrate you can do this
  4. Price    — a clear number or range, not "depends"
  5. Next step — one clear action: "I'd suggest a 30-minute call this week"

Keep it short. A four-page proposal is not four times more convincing than a one-page proposal.

BUILDING A REFERRAL NETWORK

The best freelancers rarely need to market because referrals come to them.
  — Deliver excellent work (the foundation of everything)
  — Stay in touch with past clients — a check-in email every 6 months
  — Refer work you cannot take on to other freelancers; they will reciprocate
  — Build relationships with designers, PMs, copywriters — they refer dev work
  — Contribute publicly: blog, open source, talks, conference appearances

NICHE POSITIONING

A specialist beats a generalist in winning premium work.
  "I build web applications" gets lost in a crowd.
  "I build accessible React front-ends for fintech startups" wins the client immediately.
  Your niche can be a technology, an industry, an audience, or a type of problem.`,
      quiz: [
        {
          question: 'Most first freelance clients come from warm outreach rather than cold outreach. What is warm outreach?',
          options: [
            'Sending personalised emails to strangers',
            'Reaching out to people who already know you or know of you',
            'Posting job applications on freelance platforms',
            'Attending networking events in person only',
          ],
          answer: 1,
        },
        {
          question: 'Which part of a freelance proposal is most often done poorly by beginners?',
          options: [
            'The price — beginners forget to include it',
            'The proof — beginners list their skills but do not show relevant past outcomes',
            'The next step — beginners always include too many options',
            'The length — beginners always write too little',
          ],
          answer: 1,
        },
        {
          question: 'You specialise in "accessible React front-ends for healthcare companies." Why is this better positioning than "I build web apps"?',
          options: [
            'It limits you to only one technology',
            'It makes you immediately recognisable to a specific client type who will pay a premium for the speciality',
            'It is easier to put on a business card',
            'Generalist developers cannot work in healthcare',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a JavaScript object called coldOutreachMessage. It should represent a short, targeted cold outreach message to a hypothetical company. Include: recipientRole (string), openingHook (string — a specific observation about their product or pain), valueProposition (string — what you can fix or improve), proof (string — one sentence about past work), and callToAction (string — one specific next step).',
        starterCode: `const coldOutreachMessage = {
  recipientRole: '',
  openingHook: '',
  valueProposition: '',
  proof: '',
  callToAction: '',
};`,
        solution: `const coldOutreachMessage = {
  recipientRole: 'CTO at a healthcare SaaS startup',
  openingHook: 'I noticed your patient portal fails WCAG 2.1 AA on keyboard navigation — users who rely on screen readers cannot complete the appointment booking flow.',
  valueProposition: 'I specialise in accessible React development and can audit your portal, fix the critical issues, and set up automated accessibility checks in your CI pipeline so this does not reoccur.',
  proof: 'I recently did the same for a telehealth startup, reducing their axe-core violation count from 47 to 2 and passing their VPAT audit.',
  callToAction: 'Would a 20-minute call this week work to see if this is a fit?',
};`,
      },
    },
    {
      id: 'freelancing-3',
      title: 'Lesson 3: Pricing Your Work',
      content: `Pricing is where most new freelancers fail — not because they cannot do the work, but because they charge too little and burn out, or charge inconsistently and confuse clients.

PRICING MODELS

  Hourly rate
    You charge for time spent. Client pays per hour.
    Pro: simple, no risk of scope creep costing you money
    Con: penalises efficiency (faster work = less pay), creates anxiety about tracking hours
    Good for: open-ended engagements, retainers, maintenance work

  Project-based (fixed price)
    You quote a flat fee for a defined scope.
    Pro: predictable income, rewards efficiency, easier for clients to budget
    Con: requires very clear scope upfront; scope creep erodes your profit
    Good for: defined deliverables (a landing page, an API, a migration)

  Retainer
    Client pays a fixed monthly fee for a certain amount of availability or a set of deliverables.
    Pro: predictable recurring income
    Con: requires ongoing relationship management
    Good for: ongoing maintenance, fractional CTO, long-term partnerships

  Value-based pricing
    Price is set based on the value you create, not time or cost.
    Example: fixing an accessibility bug that exposes the company to legal action is worth far more than 2 hours at $100/hr.
    Good for: high-impact, specialised work for clients who understand the value

CALCULATING YOUR FREELANCE RATE

Target annual income = $80,000
Billable weeks per year = 46 (minus 2 weeks holiday, 2 weeks sick, some unpaid time)
Billable hours per week = 25 (not 40 — 40% goes to admin, marketing, meetings, unbillable work)
Total billable hours per year = 46 x 25 = 1,150

Base hourly rate = $80,000 / 1,150 = ~$70/hr

But you also pay for health insurance, software tools, equipment, and self-employment tax (US: ~15% SE tax on top of income tax). Add an overhead multiplier:
  $70/hr x 1.3 overhead = ~$91/hr minimum rate

Do not round down. This is your floor, not your target.

COMMON BEGINNER MISTAKE: CHARGING TOO LITTLE

Charging too little signals inexperience. Clients expect to pay more for quality.
  — A $25/hr developer seems like a risk compared to a $90/hr developer with a portfolio
  — Underpricing attracts price-sensitive clients who cause the most problems
  — You cannot raise rates dramatically with an existing client; easier to start higher

HANDLING "CAN YOU DO IT CHEAPER?"

You will hear this. How you respond defines the relationship.
  Option 1: reduce scope — "I can do it for that budget if we cut X feature"
  Option 2: hold the price — "My rates reflect my experience and the quality of work you will receive. I cannot reduce them."
  Option 3: a payment plan — "I can split it into two payments if that helps with cash flow."
  Option 4: walk away — a client who starts by haggling rarely improves

RAISING RATES

  — Raise rates with new clients first; this is easiest
  — Give existing clients 90 days notice: "From our contract renewal in April, my rate will be $X"
  — Frame it as a reflection of growing demand and experience
  — Expect some clients to leave; this is a feature, not a bug`,
      quiz: [
        {
          question: 'You are building a website with a fixed scope. Which pricing model protects you if you finish faster than expected?',
          options: ['Hourly rate', 'Project-based (fixed price)', 'Retainer', 'Value-based pricing'],
          answer: 1,
        },
        {
          question: 'A new freelancer wants to charge $20/hr because they feel they lack experience. What is the main problem with this strategy?',
          options: [
            'Most clients require a minimum of $100/hr',
            'Low rates signal inexperience and attract difficult, price-sensitive clients while failing to cover real costs',
            'Hourly pricing is illegal in many countries',
            'Clients cannot pay less than $50/hr on platforms like Upwork',
          ],
          answer: 1,
        },
        {
          question: 'What is value-based pricing?',
          options: [
            'Charging the same rate as the average market rate',
            'Setting the price based on the value or business impact you create for the client, not time spent',
            'Giving clients a discount for the value they bring to your portfolio',
            'Pricing based on the total cost of your tools and overhead',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a JavaScript function called calculateMinimumRate that takes three arguments: targetAnnualIncome (number, in dollars), billableHoursPerYear (number), and overheadMultiplier (number, e.g. 1.3 for 30% overhead). It should return the minimum hourly rate rounded up to the nearest whole dollar. Use Math.ceil.',
        starterCode: `function calculateMinimumRate(targetAnnualIncome, billableHoursPerYear, overheadMultiplier) {
  // Divide target income by billable hours to get base rate
  // Multiply by overheadMultiplier to cover costs
  // Round up to nearest whole dollar
}`,
        solution: `function calculateMinimumRate(targetAnnualIncome, billableHoursPerYear, overheadMultiplier) {
  const baseRate = targetAnnualIncome / billableHoursPerYear;
  return Math.ceil(baseRate * overheadMultiplier);
}`,
      },
    },
    {
      id: 'freelancing-4',
      title: 'Lesson 4: Project Management with Clients',
      content: `The difference between a stressful freelance career and a smooth one often comes down to how you manage projects: clear agreements, regular communication, and professional handling of the unexpected.

THE DISCOVERY CALL

Before you agree to any project, have a 30–60 minute conversation. You are qualifying the client as much as they are qualifying you.
  Questions to ask:
    — What is the problem you are trying to solve?
    — Have you tried to solve this before? What happened?
    — What does success look like in 3 months?
    — What is your timeline and budget?
    — Who else is involved in decisions?
    — What happens if the project is not done on time?
  Red flags: unrealistic timeline, no clear budget, vague scope, previous freelancer "just disappeared"

STATEMENT OF WORK (SOW)

A Statement of Work defines what you will deliver and what you will not. It is the foundation of a healthy project.

  Essential sections:
    Project description   — what this project is about in plain language
    Deliverables          — a specific, numbered list of what you will hand over
    Out of scope          — what is explicitly NOT included (prevents assumptions)
    Timeline              — start date, milestones, deadline
    Payment schedule      — amount, milestones tied to payment, payment method
    Revisions             — how many rounds of feedback are included
    Intellectual property — who owns the work after payment (usually the client, after full payment)

MILESTONE-BASED PAYMENTS

Never start work on a large project without a deposit. Never deliver the final work without being paid.

  Typical structure for a $3,000 project:
    50% upfront ($1,500) before work begins
    25% on delivery of first milestone ($750)
    25% on final delivery ($750)

  This protects you from non-payment and gives the client an incentive to stay engaged.

SCOPE CREEP

Scope creep is when the project grows beyond what was agreed — a "quick" extra feature, one more revision, "while you are in there, can you also..."

  How to handle it professionally:
    "That sounds like a great addition. It is not in our current SOW, so I will send you a quick change order — it will be X hours at my rate. Want me to add it?"

  Never: silently do extra work and then resent the client for not paying for it.
  Never: refuse flatly without offering a path forward.

COMMUNICATION CADENCE

  Weekly status update — a short email or message: what was done this week, what is next, any blockers
  Milestone review     — a call or async review when a milestone is complete; get sign-off in writing
  Availability         — tell clients your working hours and expected response time (e.g. "I respond to messages within one business day")

ENDING A CLIENT RELATIONSHIP

Sometimes a project does not work out. How you handle endings determines your reputation.
  Difficult client: fulfil your contractual obligations, then do not renew. You do not owe a reason.
  Mutual wind-down: give 30 days notice, hand over all code and assets, write a summary of what was done.
  Emergency exit: if the relationship becomes hostile or unethical, your contract should include an exit clause. Refund any unearned deposits, deliver what you have, and document everything.`,
      quiz: [
        {
          question: 'What is the main purpose of a Statement of Work?',
          options: [
            'To legally employ the client',
            'To clearly define what you will deliver, what is out of scope, and payment terms before work begins',
            'To replace a formal contract entirely',
            'To list your hourly rate and billing address',
          ],
          answer: 1,
        },
        {
          question: 'A client asks you to add a new feature that was not in the original agreement. What is the professional response?',
          options: [
            'Do it for free to keep the client happy',
            'Refuse and say the project is finished',
            'Acknowledge the request, explain it is out of scope, and offer a change order at your standard rate',
            'Finish the project and add it to the invoice without telling them',
          ],
          answer: 2,
        },
        {
          question: 'Why is a 50% upfront deposit important for a freelance project?',
          options: [
            'It is required by law in most countries',
            'It commits both parties to the project and protects you from starting work that is never paid for',
            'It allows you to buy software licenses for the project',
            'It is only required for projects over $10,000',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a JavaScript template literal string called sowTemplate that represents a Statement of Work structure. Use plain text section headers and placeholder comments for each of the five required sections: Project Description, Deliverables, Out of Scope, Timeline, and Payment Schedule.',
        starterCode: `const sowTemplate = \`
STATEMENT OF WORK

Client: [Client Name]
Freelancer: [Your Name]
Date: [Date]

1. PROJECT DESCRIPTION
// 2-3 sentences describing the project

2. DELIVERABLES
// numbered list of specific, measurable things you will hand over

3. OUT OF SCOPE
// things explicitly not included

4. TIMELINE
// start date, milestones, final delivery date

5. PAYMENT SCHEDULE
// amounts, triggers, and method
\`;`,
        solution: `const sowTemplate = \`
STATEMENT OF WORK

Client: Acme Healthcare Ltd
Freelancer: Jordan Lee
Date: 2026-12-23

1. PROJECT DESCRIPTION
Accessibility remediation of the patient portal web application to achieve WCAG 2.1 Level AA conformance. Work covers the appointment booking, login, and dashboard flows identified in the accessibility audit report dated 2026-12-01.

2. DELIVERABLES
1. Remediated source code (React, committed to the client's GitHub repository) for 23 issues identified in the audit.
2. Automated accessibility test suite integrated into the CI pipeline (axe-core via Playwright).
3. VPAT 2.4 conformance report for the three remediated flows.
4. 60-minute handover call with the development team.

3. OUT OF SCOPE
- Remediation of pages not covered in the audit report (admin panel, reporting dashboard).
- Design system changes or visual redesign.
- Mobile app accessibility (iOS or Android).
- Ongoing maintenance after project delivery.

4. TIMELINE
Start date: 2026-12-30
Milestone 1 — Code remediation complete: 2027-01-20
Milestone 2 — Test suite integrated: 2027-01-27
Final delivery — VPAT report and handover call: 2027-02-03

5. PAYMENT SCHEDULE
50% deposit ($2,250) due before work begins.
25% ($1,125) due on approval of Milestone 1.
25% ($1,125) due on final delivery.
Payment by bank transfer within 7 days of invoice.
Total project fee: $4,500.
\`;`,
      },
    },
    {
      id: 'freelancing-5',
      title: 'Lesson 5: Portfolio and Personal Brand',
      content: `Your portfolio and personal brand are your best marketing. A strong portfolio gets inbound enquiries; without one, you are always chasing work.

WHAT TO INCLUDE IN YOUR PORTFOLIO

  Live projects with case studies
    Show real projects with URLs, screenshots, and a brief explanation of what you built and why.
    If you cannot show client work (NDA), build your own projects that demonstrate your speciality.

  GitHub profile
    Clean commit history, well-documented repositories, pinned projects.
    Contributions to open source signal collaboration and code quality.

  Blog posts or articles
    Writing demonstrates expertise. Even two or three deep articles on your speciality are powerful.
    Platforms: dev.to, Hashnode, your own site, LinkedIn articles.

  Testimonials
    Ask every satisfied client for a short testimonial. Even two lines help.
    "Jordan fixed our accessibility issues and helped our team understand why they mattered." — CTO, HealthCo

  Talks and conference appearances
    Presenting at a meetup or conference (even a small one) demonstrates credibility.

THE CASE STUDY FORMAT

Each portfolio project should tell a story, not just list technologies.
  Problem   — what was the client's challenge? Be specific about the impact.
  Approach  — what did you do? What decisions did you make and why?
  Outcome   — what was the result? Numbers are powerful: "Reduced axe violations from 47 to 2."
  Your role — clarify what you personally built if it was a team project.

WRITING FOR ACCESSIBILITY-SPECIALIST DEVELOPERS

If you specialise in accessibility (as many CodeMaster users will), emphasise:
  — The business case for accessibility (legal risk, expanded audience, brand)
  — Your screen reader testing experience (JAWS, NVDA, VoiceOver, TalkBack)
  — WCAG and VPAT knowledge
  — Specific fixes you have delivered with measurable outcomes
  Clients who care about accessibility are actively looking for this speciality — your niche is your competitive advantage.

PLATFORMS FOR YOUR BRAND

  Personal website   — the foundation. Full control, professional impression, your domain.
  GitHub             — essential for developers. Keep your profile clean and active.
  LinkedIn           — where B2B clients look. Keep it updated, post occasionally.
  Twitter/X or Bluesky — optional, but good for building a following in a niche community

CONTENT MARKETING

Publishing useful content builds authority and attracts inbound leads.
  Blog: write one article per month on a problem in your niche.
  LinkedIn posts: share what you are learning, tools you have found, problems you have solved.
  Talks: apply to speak at a local meetup or online conference. One talk can generate months of enquiries.
  Newsletter: a small email list of people who want to hear from you is more valuable than thousands of random followers.`,
      quiz: [
        {
          question: 'What is the most important thing to include in a portfolio case study?',
          options: [
            'A list of every technology you used',
            'The problem, your approach, and a measurable outcome',
            'Your hourly rate for the project',
            'A download link to the source code',
          ],
          answer: 1,
        },
        {
          question: 'You cannot show a client project due to an NDA. What should you do?',
          options: [
            'Skip that project — if you cannot show it, it did not happen',
            'Show it anyway — NDAs are rarely enforced',
            'Build your own projects that demonstrate the same skills',
            'Only mention the project by name without any details',
          ],
          answer: 2,
        },
        {
          question: 'Why is niche specialisation especially valuable for an accessibility-focused developer?',
          options: [
            'There are fewer accessibility projects available, so rates are lower',
            'Clients specifically searching for accessibility expertise will recognise your positioning and prefer you over a generalist',
            'Generalist developers cannot charge for accessibility work',
            'Accessibility specialists are required to pass a certification exam',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a JavaScript object called portfolioCaseStudy for a hypothetical project. Include: projectName (string), clientIndustry (string), problem (string — 1-2 sentences describing the specific challenge), approach (string — 2-3 sentences on what you did), outcome (string — include at least one number or measurable result), technologiesUsed (array of strings), and testimonial (string — a short fictional quote from the client).',
        starterCode: `const portfolioCaseStudy = {
  projectName: '',
  clientIndustry: '',
  problem: '',
  approach: '',
  outcome: '',
  technologiesUsed: [],
  testimonial: '',
};`,
        solution: `const portfolioCaseStudy = {
  projectName: 'Patient Portal Accessibility Remediation',
  clientIndustry: 'Healthcare SaaS',
  problem: 'The client\'s patient portal had 47 WCAG 2.1 AA violations that prevented screen reader users from booking appointments, with the company facing potential regulatory action under Section 508.',
  approach: 'Conducted a full manual audit using NVDA and JAWS alongside automated axe-core scans. Prioritised the booking, login, and dashboard flows. Rewrote keyboard navigation, added proper ARIA roles, fixed colour contrast across 12 components, and integrated axe-core into the Playwright CI suite.',
  outcome: 'Reduced axe violations from 47 to 2 within four weeks. The company passed their VPAT 2.4 audit and avoided regulatory review. Automated checks now catch new violations before they reach production.',
  technologiesUsed: ['React', 'TypeScript', 'Playwright', 'axe-core', 'NVDA', 'JAWS'],
  testimonial: '"Jordan not only fixed our accessibility issues but helped the whole team understand why they matter. We now catch problems in CI before they ever reach users." — CTO, HealthCo',
};`,
      },
    },
    {
      id: 'freelancing-6',
      title: 'Lesson 6: Taxes, Invoicing, and Business Basics',
      content: `Running a freelance business means being your own finance department. The basics are not complicated, but ignoring them is expensive.

BUSINESS STRUCTURE

  Sole proprietor
    The simplest setup: you and your business are legally the same entity.
    No registration needed in most countries (just start working and reporting income).
    Drawback: personal liability — if a client sues your business, they can go after your personal assets.

  LLC (Limited Liability Company, US)
    Separates your personal assets from your business.
    Costs $50–$500 to form depending on the state; annual fee of $0–$800.
    Single-member LLC is taxed like a sole proprietor by default (simpler).
    Recommended once you are earning $40,000+ per year or taking on legal risk.

SELF-EMPLOYMENT TAX (US)

  Employees pay half of Social Security and Medicare taxes; their employer pays the other half.
  Freelancers (self-employed) pay both halves: 15.3% on the first $160,000 of net earnings (2024 figure).
  Plus federal and state income tax on top of that.

  Estimated quarterly taxes
    You owe taxes throughout the year, not just in April. Pay quarterly (Jan 15, Apr 15, Jun 15, Sep 15).
    Penalty for underpayment if you owe more than $1,000 at year end.
    Use IRS Form 1040-ES to calculate; aim for 25–30% of net income set aside.

TRACKING INCOME AND EXPENSES

  Separate business bank account — the single most important step. Never mix personal and business money.
  Separate business credit card — makes expense tracking automatic.
  Accounting software — Wave (free), FreshBooks, QuickBooks, or a spreadsheet.

  Deductible business expenses (US): computer equipment, software subscriptions, home office (dedicated space only), internet, training courses, professional memberships, health insurance premiums.

WRITING INVOICES

An invoice must include:
  — Your name and address (or business name)
  — Client name and address
  — Invoice number (sequential: INV-001, INV-002)
  — Invoice date and payment due date
  — Project name and description of work
  — Amount due (line items if multiple)
  — Payment method and details (bank transfer, PayPal, etc.)
  — Late payment clause (optional but useful: "2% per month on overdue amounts")

Payment terms: Net-15 (due within 15 days) or Net-30 (within 30 days).

CONTRACTS AND PROTECTION

  Kill fee: if a client cancels a project mid-way, you keep a percentage of the remaining work (typically 20–50%).
  Intellectual property: code belongs to the client only after full payment.
  Limitation of liability: cap your liability to the amount the client paid you.
  Use a lawyer for your first real contract, or use a template from a service like Bonsai or AND CO.

RETIREMENT SAVINGS (US)

  SEP-IRA: contribute up to 25% of net self-employment income (max ~$66,000/year for 2024). Fully tax-deductible.
  Solo 401(k): higher contribution limits, Roth option available. Requires more paperwork.
  Open at Vanguard, Fidelity, or Schwab.
  Rule of thumb: set aside 15–20% of every payment into retirement.`,
      quiz: [
        {
          question: 'What is the main advantage of forming an LLC as a freelancer?',
          options: [
            'You pay less tax as an LLC',
            'Your personal assets are protected from business lawsuits',
            'You can hire employees more easily',
            'Clients trust LLCs more than sole proprietors',
          ],
          answer: 1,
        },
        {
          question: 'Why do freelancers in the US pay estimated quarterly taxes?',
          options: [
            'The IRS requires freelancers to file taxes four times per year',
            'Tax is owed as income is earned; paying quarterly avoids an underpayment penalty at year end',
            'Quarterly payments reduce the total tax owed',
            'Only freelancers earning over $200,000 must pay quarterly',
          ],
          answer: 1,
        },
        {
          question: 'What is a kill fee in a freelance contract?',
          options: [
            'A fee for killing a bug in production',
            'A percentage of remaining fees the client pays if they cancel the project mid-way',
            'A penalty for delivering work late',
            'An upfront non-refundable deposit',
          ],
          answer: 1,
        },
      ],
      exercise: {
        prompt: 'Write a JavaScript function called generateInvoice that takes a client object { name, address }, a project object { name, amount }, paymentTermsDays (number), and invoiceNumber (string). It should return an invoice object with: invoiceNumber, issueDate (today as "YYYY-MM-DD"), dueDate (issueDate + paymentTermsDays), billTo (from client), project (project.name), amountDue (project.amount), and paymentTerms (a string like "Net 15"). Use new Date() for dates.',
        starterCode: `function generateInvoice(client, project, paymentTermsDays, invoiceNumber) {
  // Calculate issue date as today (YYYY-MM-DD)
  // Calculate due date as today + paymentTermsDays
  // Return an invoice object
}`,
        solution: `function generateInvoice(client, project, paymentTermsDays, invoiceNumber) {
  const today = new Date();
  const dueDate = new Date(today);
  dueDate.setDate(today.getDate() + paymentTermsDays);

  const fmt = (d) => d.toISOString().slice(0, 10);

  return {
    invoiceNumber,
    issueDate: fmt(today),
    dueDate: fmt(dueDate),
    billTo: { name: client.name, address: client.address },
    project: project.name,
    amountDue: project.amount,
    paymentTerms: \`Net \${paymentTermsDays}\`,
  };
}`,
      },
    },
  ],
};

if (typeof module !== 'undefined') module.exports = freelancingModule;
if (typeof window !== 'undefined') window.freelancingModule = freelancingModule;
