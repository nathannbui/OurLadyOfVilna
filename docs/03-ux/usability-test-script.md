# Usability test script

Checkpoint 3 · Draft v0.1, 2026-12-13

Two rounds of 5 participants each, adults only, on **their own phones**: round 1 with clickable low-fidelity
wireframes (end of Checkpoint 3), round 2 with the high-fidelity prototype (Checkpoint 4). A third round on the
real site runs in Checkpoint 8. Use the consent script from [interview-guide.md](interview-guide.md#consent-script).

## Setup

- Prototype link sent by text or QR code; participant uses their usual text size.
- Facilitator reads tasks aloud in the participant's language and hands over a printed task card.
- Note-taker records: success (✓ unaided / ~ with hint / ✗ failed), time, path taken, quotes.
- Do not help. If stuck for 2 minutes, give one hint, then move on.

## Tasks

| # | Task (EN) | Nhiệm vụ (VI, nháp) | Success when | Target | Checks |
| --- | --- | --- | --- | --- | --- |
| T1 | You want to go to Mass this Sunday. What time is it? | Ông/bà/anh/chị muốn đi lễ Chúa Nhật này. Lễ mấy giờ? | Says a correct Sunday Mass time | ≤ 30 s, 4/5 unaided | US-03, BG-06 |
| T2 | Change the website to [the other language], then back. | Đổi trang web sang [ngôn ngữ kia], rồi đổi lại. | Switches both ways, stays on same page | 5/5 unaided | US-01 |
| T3 | You can't come to church this week. Find where to watch Mass online. | Tuần này ông/bà/anh/chị không đến nhà thờ được. Tìm chỗ xem Thánh Lễ trực tuyến. | Reaches the Facebook link | 4/5 | US-12 |
| T4 | Find this week's bulletin. | Tìm báo Liên Kết tuần này. | Opens latest bulletin | 4/5 | US-14 |
| T5 | *(Parents)* Your child wants to start Sunday school. Find out how to sign up. | *(Phụ huynh)* Con của ông/bà/anh/chị muốn học Giáo Lý. Tìm cách ghi danh. | Finds the printable form and how to return it | 4/5 | US-17 |
| T6 | Find out what's happening at the parish this month. | Tìm xem tháng này giáo xứ có sinh hoạt gì. | Reaches upcoming events | 4/5 | US-11 |
| T7 | You want to call the parish office. Find the number and call it. | Ông/bà/anh/chị muốn gọi văn phòng giáo xứ. Tìm số và bấm gọi. | Taps the phone link | 5/5 | US-20 |
| T8 | A friend's baby will be baptized here. Find what they need to do. | Em bé nhà bạn sẽ được rửa tội ở đây. Tìm xem họ cần làm gì. | Reaches Baptism page | 4/5 | US-06 |

### Staff tasks (dashboard prototype)

| # | Task | Success when | Target | Checks |
| --- | --- | --- | --- | --- |
| S1 | Post an announcement about the parish picnic in English and Vietnamese. | Published and visible on public preview | Unaided after a 5-min demo | US-07, BG-07 |
| S2 | Make that announcement disappear after next Sunday. | Expiry date set correctly | Unaided | US-08 |
| S3 | Upload this week's bulletin PDF. | Becomes latest bulletin | Unaided | US-13 |
| S4 | Add an event for the Tết celebration with time and place. | Event in upcoming list | Unaided | US-10 |

## After the tasks

1. On a scale of 1 to 5, how easy was this website to use? *(Trang web này dễ dùng như thế nào, từ 1 đến 5?)*
2. Was the text easy to read? *(Chữ có dễ đọc không?)*
3. What would you change first? *(Ông/bà/anh/chị muốn sửa điều gì trước tiên?)*

## Reporting

For each task: success rate, median time, main problems ranked by severity
(**critical** blocks the task, **serious** causes delay or error, **minor** cosmetic). Fix every critical and
serious issue before the next round. Results go in `usability/round-N.md`.
