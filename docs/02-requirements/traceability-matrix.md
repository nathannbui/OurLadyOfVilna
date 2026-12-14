# Traceability matrix

Checkpoint 2 · v1.0 · Approved by Nathan, 2026-12-13

Each row traces a business goal to the features, requirements, user stories and rules that serve it. The
**Tests** column is filled in during development (Checkpoint 6 onward) with unit and end-to-end test names.
Every Must requirement must have at least one test before Checkpoint 7.

## Goals → features → requirements → stories

| Goal | Feature | Requirements | User stories | Business rules | Tests |
| --- | --- | --- | --- | --- | --- |
| BG-01 Bilingual | F01 | FR-01 to FR-06, NFR-14 | US-01, US-02 | BR-03, BR-12 | — |
| BG-02 Reliable source | F02, F03, F14 | FR-10 to FR-13, FR-91 | US-03, US-04, US-20 | BR-01, BR-04 | — |
| BG-03 Communication | F05, F06, F13a/b, F14b | FR-30 to FR-34, FR-60 to FR-63, FR-200 to FR-202, FR-220 | US-07 to US-09, US-13, US-14, US-30, US-31 | BR-10 to BR-13, BR-21, BR-33, BR-50 to BR-52 | — |
| BG-04 Less paperwork | F05, F08, F09, F15 | FR-60 to FR-63, FR-80 to FR-82, FR-210, FR-211 | US-13, US-17, US-18, US-32 | BR-02, BR-53, BR-54 | — |
| BG-05 Events and ministries | F07, F10, F12 | FR-40 to FR-43, FR-70 to FR-73, FR-90 | US-10, US-11, US-15, US-16, US-21 | BR-14, BR-15, BR-20, BR-30, BR-34 | — |
| BG-06 Easy to find and use | F02, F04, F11, F14 | FR-11, FR-20, FR-21, FR-50, FR-51, FR-91, FR-92, NFR-01 to NFR-05 | US-03, US-06, US-12, US-20 | BR-16, BR-20 | — |
| BG-07 Staff self-publish | F06, F07, F11, staff auth | FR-30, FR-40, FR-50, FR-100 to FR-106 | US-05, US-07, US-10, US-12, US-22 to US-25 | BR-40 to BR-42 | — |
| BG-08 Affordable | All | NFR-09 to NFR-13 | — | — | Quarterly cost review |
| BG-09 Heritage | F01, F10, F12 | FR-90 | US-19 | BR-03 | Pastor sign-off |

## Requirement → story coverage

| Requirement | Stories | Requirement | Stories |
| --- | --- | --- | --- |
| FR-01–FR-04 | US-01 | FR-60–FR-63 | US-13, US-14 |
| FR-05 | US-02 | FR-70–FR-72 | US-15 |
| FR-06 | US-01 | FR-73 | US-16 |
| FR-10, FR-12, FR-13 | US-04 | FR-80, FR-81 | US-17 |
| FR-11 | US-03 | FR-82 | US-17, US-18 |
| FR-14 | US-05 | FR-90 | US-19, US-21 |
| FR-20, FR-21 | US-06 | FR-91, FR-92 | US-20 |
| FR-30, FR-34 | US-07 | FR-100, FR-101 | US-22 |
| FR-31 | US-08 | FR-102 | US-23 |
| FR-32 | US-09 | FR-103, FR-104 | US-25 |
| FR-33 | US-07 | FR-105 | US-24 |
| FR-40–FR-42 | US-10, US-11 | FR-106 | US-13, US-23 |
| FR-43 | US-11 | FR-200, FR-201 | US-30 |
| FR-50, FR-51 | US-12 | FR-202 | US-31 |
|  |  | FR-210, FR-211 | US-32 |
|  |  | FR-220 | *(story at R2 planning)* |

## Gaps to close

- FR-220 (contact form, Could · R2) has no story yet; write one once the church names who answers it.
- NFRs are verified by audits (axe, Lighthouse, restore test, cost review) rather than stories; the test plan at Checkpoint 6 lists each.
