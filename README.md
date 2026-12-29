# Uzamoth — Frontend Engineering & QA Automation Portfolio

Responsive, high-contrast personal portfolio showcasing Frontend Web Development (HTML5, CSS3, JavaScript) and Quality Assurance Engineering (Playwright E2E automation, Jira/Zephyr traceability, Postman API testing, and GitHub Actions CI/CD).

## Live Links
- **Live Portfolio:**[ https://aabdquadri01.github.io/uzamo-dev-portfolio/](https://github.com/AAbdquadri01/uzamo-dev-portfolio)
- **E-Commerce Playwright QA Suite:** https://github.com/AAbdquadri01/ecommerce-qa-playwright
- **DummyJSON API Testing Suite:** https://github.com/AAbdquadri01/qa-dummyjson-api-tests

## Key Features
- **Full-UI Multi-Language Localization (`i18n.js`):** Dynamic JSON-based translation engine supporting English (`en`), French (`fr`), Arabic (`ar` with automatic RTL layout switching), and Yorùbá (`yo`). Every heading, paragraph, proof card, support widget, modal, and footer updates instantly via the language selector with `localStorage` persistence.
- **Verified QA Proof of Work:** Interactive case-study cards backed by Jira/Zephyr test suites, Requirements Traceability Matrix, zoomable screenshot lightboxes, and linked Playwright CI/CD runs.
- **Interactive & Responsive UI:** Mobile-friendly navigation drawer, modular case-study demo inserter, engagement/support tabs, and Formspree-integrated contact form.

## Tech Stack
- **Frontend:** HTML5, CSS3, JavaScript (ES6+), Responsive Glassmorphism UI
- **QA & Automation:** Playwright, Jira, Zephyr, Postman/Newman, GitHub Actions
- **Localization:** Custom JSON loader (`./locales/*.json`) with `i18n:changed` custom events and RTL support

## Running Locally
Because language dictionaries load asynchronously via `fetch('./locales/*.json')`, run the project through a local HTTP server instead of opening `index.html` directly over `file://`:

```bash
# Using Node.js
npx serve

# Or using Python
python -m http.server 5500
