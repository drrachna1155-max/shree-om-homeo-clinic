# Shree Om Homeo Clinic

Static website for **Shree Om Homeo Clinic** (led by **Dr. Rachana Tiwari, BHMS, MD (Homeo)**, CCH Reg. No. 6266) in Raghavendra Nagar, Nacharam, Hyderabad.

## Pages

- `index.html` — Main clinic landing page: hero, 10 featured chronic care specialties, clinic tour (`#clinic`), physician biography (`#biography`), 3 featured case summaries (`#cases`), and consultation booking (`#appointment`).
- `specialties.html` — Full directory of all 20 chronic care specialties with editorial illustrations.
- `specialty.html?id=1..20` — Dedicated detail page for each specialty (conditions, symptoms, consultation approach, important clinical notes, and medical disclaimer).
- `cases.html` — All 6 documented, de-identified case summaries with diagrams.
- `case.html?id=1..6` — Dedicated detail page for each case summary.
- `privacy.html` — Privacy policy.
- `terms.html` — Terms and conditions.

## Key Files

- `app.js` — Specialty and case data (`specialtiesData`, `casesData`), detail-page renderers (`specialty.html`, `case.html`), custom downward-opening **Area of concern** dropdown, and Google Apps Script calendar booking integration.
- `assets/system.css`, `assets/system.js` — Base design system, grid, typography, navigation, and form validation/submission.
- `assets/layout/` — Hero and section layout rules (`layout.css`, `layout.js`).
- `assets/motion/` — Scroll/entrance motion (`motion.css`, `motion.js`).
- `assets/moments/pinned-chapters/` — Sticky scroll chapters for `#clinic`.
- `assets/img/` — Clinic photos, 20 specialty illustrations (`assets/img/specialties/`), and 6 case diagrams (`assets/img/cases/`).

## Appointment Booking & Notifications

Submitting the `#appointment-form` on `index.html` triggers two background actions without leaving the page:
1. **Email notifications (FormSubmit)**: Sends the booking details to `drrachna1155@gmail.com` and an automatic confirmation email (`_autoresponse`) to the patient's email address.
2. **Google Calendar (Google Apps Script)**: Posts the selected date, 30-minute time slot, and patient details to the deployed Apps Script Web App to create a calendar event and send a Google Calendar invite.

## Local Preview

```bash
python -m http.server 8080
```

Then open `http://localhost:8080/index.html`.
