[العربية](./README.ar.md)

# Bilingual Multi-Step Registration Form (`Form`)

![HTML5](https://img.shields.io/badge/HTML5-Accessible%20Forms-E34F26?logo=html5&logoColor=fff)
![CSS3](https://img.shields.io/badge/CSS3-RTL%2FLTR%20%26%20Reduced%20Motion-1572B6?logo=css3&logoColor=fff)
![Vanilla JS](https://img.shields.io/badge/JavaScript-ES%20Modules-F7DF1E?logo=javascript&logoColor=000)
![Bilingual](https://img.shields.io/badge/i18n-Arabic%20%26%20English-1D4ED8)

**Live Demo:** [https://mohamedalnatsh.github.io/Form/](https://mohamedalnatsh.github.io/Form/)

What began as a 2 KB static login mockup with no JavaScript has been rebuilt into a working **three-step registration portal** in Arabic and English. Built with plain HTML5, CSS3, and vanilla JavaScript ES Modules, it demonstrates structured multi-step state, language-independent client-side validation, accessibility practices, draft recovery, and safe local data export without a backend.

---

## The Three Steps

1. **Step 1 — Account:** Collects Full Name, Email, Palestinian Mobile Number, Password (with show/hide toggle and a 4-segment strength meter), and Password Confirmation.
2. **Step 2 — Profile:** Collects Date of Birth, City selection, optional Notes (up to 300 characters with a live counter), and Terms acceptance.
3. **Step 3 — Review:** Displays a read-only summary built strictly with `textContent` (masking the password and offering quick Edit buttons back to Steps 1 or 2) prior to submission.

Below the main card, a saved-submissions section remains hidden until at least one entry exists, then renders a responsive table with row deletion, **Export CSV**, **Export JSON**, and **Clear History** controls.

---

## Bilingual Behaviour (`AR / EN`)

- Two header buttons (`العربية` / `English`, each exposing `aria-pressed`) switch the interface language at any point—even mid-step—and persist the preference in `localStorage`.
- `js/i18n.js` manages the Arabic and English string tables, a `t()` helper with placeholder substitution, and `applyI18n()`, which walks `data-i18n` attributes and flips `<html lang>` and `<html dir>` between `rtl` and `ltr`.
- Active validation errors, the password strength label, the review summary, and the submissions table re-translate immediately on language switch.

---

## Client-Side Validation

`js/validation.js` stays completely language-free: every validator returns `{ ok, code }`, and the UI layer translates those error codes through `js/i18n.js` instead of hardcoding error sentences inside validation rules:

- **Full Name:** Arabic or Latin letters, at least 3 letters (up to 80 characters).
- **Email:** Valid standard email format.
- **Palestinian Mobile:** `05X XXX XXXX` format, with `+970` / `00970` prefixes accepted.
- **Password & Confirmation:** Minimum 8 characters containing at least one letter and one number, paired with a 4-level strength score (`weak`, `fair`, `good`, `strong`) and exact confirmation match.
- **Date of Birth:** Valid calendar date, not in the future, enforcing a **13+** minimum age rule.
- **City, Notes & Terms:** Valid city from the supported list, optional notes capped at 300 characters, and explicit checkbox acceptance of the demo terms.

---

## Local Storage & Export (`js/storage.js`)

- **Submissions (`form_v1`):** Saved locally in `localStorage` with a generated ID and ISO timestamp, guarded against `QuotaExceededError`.
- **Password Protection:** Passwords and confirmation inputs are validated locally only—**they are never written to `localStorage` (neither in submissions nor in drafts) and are never included in CSV or JSON exports.**
- **Draft Autosave (`form_draft_v1`):** Non-password fields save automatically as you type and restore on page reload.
- **CSV & JSON Export:** Triggers client-side `Blob` downloads; CSV exports prepend a **UTF-8 BOM** (`\uFEFF`) so Arabic text opens cleanly in Microsoft Excel.

---

## Accessibility

- Every form field is paired with an explicit `<label>`.
- Invalid fields set `aria-invalid="true"` and link via `aria-describedby` to per-field error spans and hints.
- An `aria-live="polite"` region announces step changes to screen readers.
- Moving forward with invalid fields focuses the first invalid input; valid step transitions move focus to the next step heading (`tabindex="-1"`).
- Keyboard-only operable with `:focus-visible` outlines and `@media (prefers-reduced-motion: reduce)` support.

---

## Running It Locally

Because `js/app.js` loads as a native ES Module (`<script type="module">`), serve the directory over HTTP rather than opening `index.html` via `file://`:

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000/](http://localhost:8000/) in your browser.

---

## File Map

```text
.
├── index.html              # Three-step registration form, AR/EN switcher, and submissions table
├── css/
│   └── form.css            # Responsive card layout, stepper, 4-segment strength meter, and table styles
├── js/
│   ├── i18n.js             # Arabic/English dictionaries, getLang/setLang, t(), and applyI18n()
│   ├── validation.js       # Language-free validators returning error codes and password strength scores
│   ├── storage.js          # localStorage (form_v1 / form_draft_v1), quota guard, and UTF-8 BOM CSV/JSON export
│   └── app.js              # Step controller, focus management, draft restore, review rendering, and exports
├── favicon.svg             # Approved favicon / app icon files at the repository root
├── icon-*.png / apple-touch-icon.png
├── README.md               # Project documentation (English)
├── README.ar.md            # Project documentation (Arabic)
├── template.css            # Leftover from the original static mock (no longer referenced)
└── template_images/        # Leftover from the original static mock (no longer referenced)
```

> **Note on legacy files:** `template.css` and `template_images/` remain in the repository strictly as unreferenced leftovers from the original static login mockup and are not loaded by `index.html` or `css/form.css`.
