# Sitemap and navigation

> **Superseded in code by the Sacred Heritage design (D-22, proposed).** The site now uses `/en|vi/our-parish/`,
> `/mass-times/`, `/parish-life/…`, `/prayer-cards/` and `/contact/`. See [docs/04-design](../04-design/README.md). Keep
> this page for the card sort, then update it to match whatever the research confirms.

Checkpoint 3 · Draft v0.1, 2026-12-13 · Carried over from the master plan; **to be revised after the card sort**

Seven main sections, about the most an older visitor can scan in a phone menu. Mass times also sit on the
homepage, so the most common task never needs the menu. Vietnamese labels are drafts for the bilingual reviewer.

```mermaid
flowchart TD
    H["Home · Trang Chủ"]
    H --> A["About Us · Giới Thiệu"]
    H --> W["Worship · Thánh Lễ"]
    H --> S["Sacraments · Bí Tích"]
    H --> R["Religious Education · Giáo Lý"]
    H --> C["Community · Cộng Đoàn"]
    H --> N["News and Bulletins · Tin Tức"]
    H --> K["Contact Us · Liên Lạc"]

    A --> A1["Who we are"] & A2["Mission · Tôn Chỉ"] & A3["Parish history"] & A4["Pastor and leadership"]
    W --> W1["Mass schedule"] & W2["Holiday Masses"] & W3["Confession times"] & W4["Livestream (Facebook)"] & W5["Mass intentions<br/>R1: how to request · R2: form"]
    S --> S1["Baptism"] & S2["Marriage"] & S3["Reconciliation"]
    R --> R1["Program overview"] & R2["Class schedule"] & R3["How to register"] & R4["Printable form (PDF)"]
    C --> C1["Ministries and groups"] & C2["Events"] & C3["Photo gallery"]
    N --> N1["Announcements"] & N2["Latest Liên Kết"] & N3["Bulletin archive"] & N4["Subscribe (R2)"]
    K --> K1["Address and map link"] & K2["Phone and office hours"] & K3["Facebook page"] & K4["Diocese website"]

    D["Staff dashboard · /admin · English only<br/>not linked from public navigation"]:::admin
    D --> D1["Announcements"] & D2["Events"] & D3["Photo albums"] & D4["Livestream links"] & D5["Bulletins"] & D6["Staff and activity log"]

    classDef admin stroke-dasharray: 5 5
```

## Every public page

- Utility bar: **EN | VI** switcher (FR-02) and tappable phone number.
- Footer: address, phone, office hours, Facebook link, diocese link, privacy notice.

## Homepage content order (proposed, BR-20)

1. Parish name in Vietnamese and English, one welcoming photo.
2. **Next Mass** (day, time, language) and a link to the full schedule.
3. Schedule-change notices, if any.
4. Up to 3 pinned announcements.
5. Latest bulletin (one tap).
6. Next 3 upcoming events.
7. Livestream link.
8. Short "New here?" welcome with directions.

## URL scheme (proposed)

| Page | English | Vietnamese |
| --- | --- | --- |
| Home | `/en/` | `/vi/` |
| Worship | `/en/worship/` | `/vi/worship/` |
| Baptism | `/en/sacraments/baptism/` | `/vi/sacraments/baptism/` |
| Announcement | `/en/news/2027-01-picnic/` | `/vi/news/2027-01-picnic/` |

Same slug in both languages, only the prefix changes. It keeps the language switcher trivial (FR-02) and links
stable. The trade-off is that Vietnamese URLs are in English; revisit if research shows it matters.

## Questions for the card sort

- Do people look for **livestream** under Worship or as its own menu item?
- Do **events** belong under Community or News?
- Is "Worship / Thánh Lễ" the word people use, or "Mass Times / Giờ Lễ"?
- Where do people expect **Mass intentions**?
