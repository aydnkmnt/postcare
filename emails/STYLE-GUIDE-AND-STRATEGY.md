# Postcare Email Campaign — Style Guide & Strategy

---

## Email Design System

### Colors

| Token           | Value       | Usage                                      |
|-----------------|-------------|---------------------------------------------|
| Primary Blue    | `#2563EB`   | Headlines, stat blocks, section labels, links |
| Accent Green    | `#10B981`   | CTA buttons, success indicators, logo accent  |
| Green Hover     | `#059669`   | Button hover state                            |
| Dark Text       | `#0f172a`   | Headlines, primary body text                  |
| Body Text       | `#475569`   | Secondary paragraphs                          |
| Muted Text      | `#94a3b8`   | Captions, footnotes, metadata                 |
| Light Muted     | `#cbd5e1`   | Footer fine print                             |
| Background      | `#f0f4f8`   | Email outer background                        |
| Card Background | `#ffffff`   | Main content card                             |
| Surface Light   | `#f8fafc`   | Nested cards, mockup backgrounds              |
| Border          | `#e2e8f0`   | Card borders, dividers                        |
| Error Red       | `#dc2626`   | Alert badges, negative indicators             |
| Success Green   | `#10B981`   | Checkmarks, positive indicators               |
| Warning Amber   | `#f59e0b`   | Pending status                                |

### Typography

| Element          | Size   | Weight | Color     |
|------------------|--------|--------|-----------|
| Main headline    | 26px   | 800    | `#0f172a` |
| Section label    | 13px   | 700    | `#2563EB` |
| Body text        | 16px   | 400    | `#475569` |
| Stat number      | 42px   | 800    | `#ffffff` |
| Stat label       | 14px   | 400    | `#bfdbfe` |
| Step title       | 14px   | 600    | `#0f172a` |
| Step description | 13px   | 400    | `#64748b` |
| CTA button       | 16px   | 700    | `#ffffff` |
| Caption          | 12px   | 400    | `#94a3b8` |
| Footer text      | 11-12px| 400    | `#94a3b8` |

**Font stack:** `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif`

### Spacing

| Element               | Value   |
|-----------------------|---------|
| Email max-width       | 580px   |
| Card border-radius    | 16px    |
| Inner card radius     | 12px    |
| Button border-radius  | 10px    |
| Badge border-radius   | 20px    |
| Content padding (desktop) | 36px |
| Content padding (mobile)  | 24px |
| Section gap           | 28-32px |
| Paragraph gap         | 12px    |

### Component Patterns

**CTA Button:**
- Background: `#10B981`
- Text: white, 16px, 700 weight
- Padding: 16px 40px
- Radius: 10px
- Sub-text below: 12px muted

**Stat Block:**
- Background: blue gradient (`#2563EB` → `#1d4ed8`)
- Number: 42px white bold
- Label: 14px light blue
- Padding: 24px 28px
- Radius: 12px

**Section Label:**
- Color: `#2563EB`
- Size: 13px
- Weight: 700
- Transform: uppercase
- Letter-spacing: 0.08em

**Testimonial:**
- Left border: 3px solid (blue or green)
- Italic text, 14px
- Attribution: 13px muted, bold

**Phone Mockup:**
- Frame: `#0f172a` (dark)
- Radius: 32px outer
- Shadow: `0 20px 60px rgba(0,0,0,0.15)`
- Screen radius: 20px

**Badge/Pill:**
- Padding: 6px 14px
- Radius: 20px
- Size: 12-13px
- Weight: 600-700

---

## Subject Lines (A/B Test Options)

### Email 1 — The 9pm Panic Text

| Option | Subject Line |
|--------|-------------|
| A      | Your patients are texting you at 9pm. Here's why. |
| B      | "Is this swelling normal?" — 9:47 PM |
| C      | The after-hours text every clinic owner dreads |

**Preview text:** It's not a patient problem. It's an instructions problem. Here's how 500+ clinics fixed it.

### Email 2 — The Review Problem

| Option | Subject Line |
|--------|-------------|
| A      | Same treatment. Different review. Here's why. |
| B      | ★★★★★ vs ★★☆☆☆ — same Botox, same day |
| C      | Your 2-star reviews aren't about your skill |

**Preview text:** Two patients. Same Botox. One left a 5-star review. One didn't. The difference isn't your technique.

### Email 3 — Free Lead Magnet

| Option | Subject Line |
|--------|-------------|
| A      | Free: The Aftercare Checklist 500+ Clinics Use |
| B      | [Free PDF] The aftercare framework top clinics won't share |
| C      | A gift for your clinic (no strings, just useful) |

**Preview text:** No strings. Just the aftercare communication framework top clinics actually use. Download inside.

---

## Sending Cadence & Sequence Strategy

### Recommended Sequence

```
Day 0:  Email 1 — The 9pm Panic Text (pain awareness)
Day 3:  Email 2 — The Review Problem (cost of inaction)
Day 7:  Email 3 — Free Lead Magnet (value-first offer)
```

### Why This Cadence

- **3-day gaps** feel respectful for cold outreach. Not pushy, not forgettable.
- **Pain → Cost → Gift** is a classic persuasion arc:
  1. First email: "You have this problem" (recognition)
  2. Second email: "Here's what it's costing you" (motivation)
  3. Third email: "Here's something free to help" (reciprocity + trust)
- **3 emails total** is stated in the footer. Setting expectations reduces unsubscribes.

### Send Times

- **Best days:** Tuesday, Wednesday, Thursday
- **Best times:** 7:00-8:00 AM local time (catches them before clinic opens)
- **Avoid:** Monday (inbox overload), Friday (wind-down mode), weekends
- **Alternative:** 8:00-9:00 PM local time (when they've just dealt with after-hours texts — Email 1 specifically benefits from evening delivery)

### Follow-Up Logic

```
If opened Email 1 but didn't click:
  → Send Email 2 on Day 3

If clicked Email 1:
  → Send Email 2 on Day 2 (accelerate — they're interested)

If opened Email 2 but didn't click:
  → Send Email 3 on Day 7

If clicked Email 2:
  → Send Email 3 on Day 5 (accelerate)

If didn't open Email 1:
  → Resend Email 1 with subject line B on Day 2
  → If still no open, send Email 3 (lead magnet) on Day 5 as final attempt

If didn't open any of the 3:
  → Drop from sequence. Do not email again.
```

### Segmentation Recommendations

| Segment | Customization |
|---------|--------------|
| Botox/filler-focused clinics | Use filler-specific examples in copy |
| Surgical clinics (rhinoplasty etc.) | Emphasize longer recovery timelines |
| Med spas | Emphasize volume/efficiency angle |
| UK/EU clinics | Use £ pricing, mention GDPR compliance |
| US clinics | Use $ pricing, mention HIPAA compliance |

### Metrics to Track

| Metric | Target | Notes |
|--------|--------|-------|
| Open rate | >25% | B2B cold email average is 15-25% |
| Click rate | >3% | Focus on single CTA per email |
| Reply rate | >1% | Personal tone should drive replies |
| Unsubscribe | <0.5% | 3-email cap helps here |
| Spam complaints | <0.1% | Include clear unsubscribe + "stop" reply option |

### Technical Sending Recommendations

1. **Warm up your sending domain** — Start with 20-30 emails/day, increase by 20% daily
2. **Use a subdomain** — Send from `mail.postcare.link` or `hello.postcare.link`, not the main domain
3. **SPF, DKIM, DMARC** — Must be configured before sending
4. **Personalize** — Use `{{clinic_name}}` and `{{first_name}}` merge tags where possible
5. **Plain text ratio** — Always include the plain text version (provided in .txt files)
6. **Image-to-text ratio** — These emails are HTML-rendered mockups, not images, so they pass spam filters
7. **Sending tools** — Recommended: Resend (already in your stack), Instantly, Lemlist, or Smartlead for cold outreach
8. **List hygiene** — Verify emails before sending (use NeverBounce or ZeroBounce)

---

## File Manifest

```
emails/
├── email-1-panic-text.html       ← HTML email: 9pm panic text
├── email-1-panic-text.txt        ← Plain text version
├── email-2-review-problem.html   ← HTML email: review problem
├── email-2-review-problem.txt    ← Plain text version
├── email-3-lead-magnet.html      ← HTML email: free checklist
├── email-3-lead-magnet.txt       ← Plain text version
└── STYLE-GUIDE-AND-STRATEGY.md   ← This file
```