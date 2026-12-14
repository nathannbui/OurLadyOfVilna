# Core user flows

Checkpoint 3 · Draft v0.1, 2026-12-13

The three journeys the MVP must make effortless, each in five steps or fewer. Detailed screens come with the
wireframes; edge and error states are listed under each flow.

## Flow 1 · Parishioner or visitor finds Mass (US-01, US-03, US-12, US-20)

```mermaid
flowchart LR
    A[Opens site<br/>on phone] --> B{Language<br/>remembered?}
    B -- yes --> D
    B -- no --> C[Picks EN or VI] --> D[Sees next Mass<br/>on homepage]
    D --> E{Needs more?}
    E -- full schedule --> F[Opens Worship]
    E -- can't attend --> G[Livestream link<br/>to Facebook]
    E -- first visit --> H[Directions in<br/>map app]
```

**Edge states**
- A schedule change is active: the notice shows above the next-Mass card, and cancelled Masses are skipped (BR-16).
- No more Masses today: show the first Mass tomorrow, labelled with the day.
- Facebook embed blocked: the direct link is always visible (FR-51).
- Schedule not yet verified: the schedule is hidden, and the page says "Call the office" with a tappable number (BR-01).

## Flow 2 · Parent finds Sunday school registration (US-17, US-18)

```mermaid
flowchart LR
    A[Opens Religious<br/>Education page] --> B[Reads program,<br/>dates, fee, privacy note]
    B --> C[Downloads the<br/>printable form]
    C --> D[Fills it in<br/>at home]
    D --> E[Returns it to<br/>the parish office]
    style D stroke-dasharray: 5 5
    style E stroke-dasharray: 5 5
```

Dashed steps happen **offline**. The site never receives the form or any child's information (BR-02).

**Edge states**
- No printer: the page lists where to pick up a paper copy (office hours, after Mass).
- Registration closed: the page shows the next registration period instead of the form.
- Fee question (D-10): the page states the fee and that payment is made in person.

## Flow 3 · Staff publishes an announcement (US-07, US-08, US-22, US-25)

```mermaid
flowchart LR
    A[Signs in with<br/>an email code] --> B[Dashboard:<br/>New announcement]
    B --> C[Enters EN and VI<br/>title and text]
    C --> D[Previews both<br/>languages]
    D --> E[Publishes;<br/>live on the site]
    C -. no title .-> X[Error: add a title<br/>in EN or VI]
    X -.-> C
```

**Edge states**
- Not on the staff allowlist: access refused, no data shown (FR-100).
- Only one language filled: allowed; the public site shows the "not yet translated" label (BR-12).
- Expiry before publish date: refused with a clear message (BR-13).
- Mistake after publishing: Unpublish is one click; delete asks for confirmation (FR-106).
