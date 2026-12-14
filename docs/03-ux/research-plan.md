# UX research plan

Checkpoint 3 · Draft v0.1, 2026-12-13 · Waiting on review

## 1. Why we are doing research

The plan and requirements rest on assumptions about who uses the site and how (A-02 to A-05, the proto-personas,
the seven-item navigation). Research checks those assumptions with real parishioners and staff **before** visual
design, so we don't build the wrong thing beautifully.

## 2. Research questions

| ID | Question | Feeds |
| --- | --- | --- |
| RQ-1 | How do parishioners find Mass times, news and events today, and where does that break down? | Homepage priorities, BG-02, BG-06 |
| RQ-2 | Which language does each group prefer for reading, and do they switch? | F01, language switcher design |
| RQ-3 | What do older Vietnamese-speaking parishioners need to read and use a site on their own phone? | NFR-01, NFR-02, visual design |
| RQ-4 | Which words do people use for the main sections (in both languages)? Does the seven-item menu make sense? | Sitemap labels, navigation |
| RQ-5 | How does the office publish news today, how long does it take, and who does it? | Dashboard design, BG-07, D-14, D-16 |
| RQ-6 | How do parents get and return the RE registration form today? | F08 page content and flow |
| RQ-7 | What would make a first-time English-speaking visitor feel welcome and able to take part? | About, Worship, homepage |

## 3. Methods

| Method | Who | How many | Length | Output |
| --- | --- | --- | --- | --- |
| Stakeholder interview | Pastor; office staff; RE coordinator | 3 sessions (staff may be one group) | 45–60 min | Constraints, workflows, content owners |
| Semi-structured interview | Parishioners and visitors (adults only) | 6 to 7 | 30 min | Findings, personas, journeys |
| Closed card sort (paper, bilingual cards) | Same parishioners, end of interview | 6 to 7 | 10 min | Navigation labels and grouping |
| Contextual walk-through | Office staff at their desk | 1 to 2 | 30 min | Current publishing workflow |
| Usability test | 5 participants per round, on their own phones | 2 rounds (wireframes, then prototype) | 20–30 min | Issues, success rates, task times |

Total: 8 to 10 interviews plus card sorts. Usability rounds happen later in Checkpoints 3 and 4
([usability-test-script.md](usability-test-script.md)).

## 4. Participants

Recruit through the office and an announcement after Mass. Aim for this mix:

| Segment | Target | Why |
| --- | --- | --- |
| Vietnamese-speaking parishioners aged 60+ | 3 | Primary audience, hardest accessibility needs |
| Parents/guardians of RE students | 2 | RE info and form journey |
| Younger bilingual adults (18–35) | 1 | Likely early adopters and helpers for family |
| English-speaking members or recent visitors | 1 | Secondary audience, welcome experience |
| Office staff | 1–2 | Dashboard users |
| RE coordinator | 1 | Owns the paper registration workflow |
| Pastor | 1 | Approver, content owner |

**Adults only (18+).** We do not interview or test with minors. This keeps research consistent with the
no-children's-data rule and avoids needing parental consent processes.

## 5. Ethics and privacy

- Read the consent script in [interview-guide.md](interview-guide.md#consent-script) before every session, in the participant's language.
- Participation is voluntary; anyone can stop or skip a question at any time.
- **Notes only by default.** Audio recording only with explicit spoken consent, deleted after notes are written up (within 14 days).
- Notes use participant codes (P01, P02…). Names and contact details stay on a separate paper sign-up sheet kept by the parish office, never in the repository.
- No photos or screen recordings that show faces. Screen recordings in usability tests only with consent and only of the screen.
- Quotes in findings are anonymous and may be lightly edited for clarity; translated quotes are marked "(translated)".

## 6. Schedule

| When | Activity |
| --- | --- |
| Dec 2026 | Approve this plan; pastor approves recruitment announcement; bilingual reviewer checks Vietnamese guide (BR-03) |
| Early Jan 2027 (after Christmas season) | Stakeholder interviews (pastor, staff, RE coordinator) |
| Jan 2027, weeks 2–3 | Parishioner interviews and card sorts, ideally after Sunday Masses |
| Jan 2027, week 4 | Synthesis: affinity map, findings, personas, journeys, revised sitemap |
| Feb 2027, week 1 | Low-fidelity wireframes; usability round 1 |
| Feb 2027, week 2 | Checkpoint 3 review |

## 7. Analysis

1. Within 24 hours of each session, type up notes into `findings/P0X.md` using the template below.
2. Affinity mapping: one observation per sticky note, cluster into themes, name each theme as a finding.
3. Rate each finding by how many participants showed it and its impact on a BG goal.
4. Update personas, the sitemap and requirements. Any change to an approved requirement goes through the decision log.

### Session note template

```markdown
# P0X · [segment] · [date] · [language used]
## Context
Device, comfort with phones, how they get parish news today.
## Observations (what they did and said)
-
## Quotes (anonymous)
-
## Card sort result
| Card | Placed in |
## Surprises / follow-ups
-
```

## 8. Deliverables for Checkpoint 3

- [x] Research plan (this file)
- [x] Interview guide and consent script ([interview-guide.md](interview-guide.md))
- [x] Usability test script ([usability-test-script.md](usability-test-script.md))
- [x] Proto-personas ([proto-personas.md](proto-personas.md)), to be replaced by research personas
- [x] Draft sitemap ([sitemap.md](sitemap.md)) and core flows ([user-flows.md](user-flows.md))
- [ ] Findings report (after interviews). Pilot session done: [findings/P01.md](findings/P01.md)
- [ ] Research-based personas and journeys
- [ ] Revised sitemap and navigation labels (from card sort)
- [ ] Low-fidelity wireframes: homepage, Worship, RE page, an announcement, dashboard home and editor
- [ ] Usability round 1 results
