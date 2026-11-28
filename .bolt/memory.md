# Project memory

## Product intent & audience

- **Mana Voice Assistant**: mobile-first web app for small shop owners in India.
- Core features: Dashboard (today's sales, total pending credit, low-stock), Daily Sales entry, Customer Credit tracking, Stock management, Payment Reminders.
- No login, no backend, no paid APIs, no external services — fully client-side prototype ready to demo.
- Bilingual: English and Telugu language toggle throughout the app.

## Brand personality & voice

- Simple, clean, practical — built for non-technical shop owners.
- Production-worthy and polished, not a visual mockup.
- Tone is straightforward and action-oriented.

## Visual design & UX direction

- Mobile-first layout with large tap targets and easy bottom/simplified navigation.
- Five primary screens: Dashboard, Sales, Credit, Stock, Reminders.
- Dashboard includes summary cards, a 7-day sales chart, and quick-action buttons.
- Stock items show "Low" badge when running short; adjustable via +/− buttons.
- Reminders screen includes WhatsApp (pre-filled message) and call action buttons, plus one-tap settlement.
- Voice input buttons use browser SpeechRecognition (Telugu or English) where supported, with text-input fallback on all forms.
- Uses Vite + React (JSX), Tailwind CSS, Lucide React icons.
- Path alias `@/` maps to `src/`.

## Decisions, constraints & rationale

- Data persistence via browser `localStorage` — chosen because the user explicitly requested it; no database or server introduced.
- Sample customers, products, and a week of sales are pre-loaded so the prototype is demo-ready out of the box.
- Forms and buttons are fully interactive; deletes and adjustments persist across refreshes.
- No additional UI/icon packages installed beyond the provided stack.

## Open questions & assumptions

- SpeechRecognition support is browser-dependent; app degrades gracefully to text input.
- WhatsApp reminder relies on `wa.me`/`https://wa.me/?text=` URL scheme, assumed to open on mobile.
- No multi-shop or multi-user support currently; single-device, single-owner model assumed.
- Currency assumed to be INR; not explicitly confirmed.