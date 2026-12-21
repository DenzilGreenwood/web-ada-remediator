# AccessWeb — ADA & WCAG 2.1 AA Website Remediation Studio

AccessWeb is a **100% client-side** (zero backend server) web application that audits static HTML websites for **ADA / WCAG 2.1 Level AA** barriers, applies deterministic accessibility fixes offline, and exports clean remediated HTML or `.zip` packages.

> **Looking for the Education / LMS version?** See `AccessEd` (`accessed-ada-course-remediator`) for Canvas/Blackboard `.imscc` packages, PowerPoint/Word in-place patching, and course-specific workflows.

---

## Scope & Limitations (Static HTML)
- **No live URL crawling:** Browser CORS prevents fetching arbitrary `https://` websites directly. Upload `.html` / `.htm` files, a `.zip` site bundle, or paste rendered HTML from your editor or *View Page Source*.
- **No `.ts` / `.mjs` / `.js` / framework source parsing:** Plain `.ts`, `.mjs`, and `.js` files have no DOM to audit, and component files (`.tsx`, `.jsx`, `.vue`, `.svelte`) use dynamic framework syntax (`className={...}`, loops, props) that `DOMParser` cannot evaluate on its own. For React/Vite/Next/Astro sites, upload built `dist/*.html` output or paste rendered HTML from DevTools.
- **Inline styles & HTML only:** Color contrast and font-size checks inspect HTML elements and inline `style="..."` attributes. External `.css` stylesheets, utility classes (e.g. Tailwind), and interactive JS widget states (modals, dropdowns) are not evaluated—pair AccessWeb with browser tools like **axe DevTools** or **Lighthouse** for live-site CSS/JS auditing.
- **Best fit:** Static HTML sites, CMS body snippets, small business/nonprofit landing pages, web PDFs, and web videos (`.mp4`/`.webm` captions & transcripts).

---

## Key Capabilities
- **Deterministic HTML WCAG 2.1 AA Engine (100% Offline):**
  - Document structure (`<html lang>`, `<title>`, `<main>`, skip-to-content link, pinch-to-zoom)
  - Heading hierarchy repair & fake bold-paragraph heading conversion
  - Inline color contrast correction (`>= 4.5:1`) preserving original hue
  - Data table `<thead>`, `<th scope="col">`, and `<caption>` upgrades
  - Descriptive link labels & screen-reader new-tab warnings (`rel="noopener noreferrer"`)
  - Image `alt` text editing/decorative marking, `<iframe>` titles, form labels, and focus-order fixes
- **Technical & Document Remediation:**
  - **PDFs → Accessible HTML:** `pdfjs-dist` + Vision AI or offline `tesseract.js` OCR
  - **Code Screenshots & ASCII Diagrams:** `<figure role="img">` and `<figure><pre><code>`
  - **Equations & Raw LaTeX → Semantic MathML:** `katex` MathML with spoken `aria-label`
  - **Complex Charts → Companion Data Tables:** collapsible `<details class="accessed-data-table">`
- **Sandboxed Preview, Screen-Reader Simulator & Video ADA Studio:**
  - Side-by-side Before/After `<iframe>` preview with **Highlight ADA Improvements**
  - Linearized Screen-Reader Simulator with Web Speech API read-aloud
  - WebVTT closed-caption & audio-description authoring
- **Exports:** Remediated `.html` / `.zip`, clean HTML snippet copy, portable `.accessed` workspaces, and Markdown ADA Compliance Reports.

---

## AI Enhancement, Data Privacy & API Key Disclaimer

Core WCAG 2.1 AA auditing, KaTeX MathML conversion, and `tesseract.js` OCR run **100% locally in your browser** with no backend server.

Optional AI features (Google Gemini, OpenAI / OpenAI-compatible endpoints, or Chrome Built-In Local AI) can be enabled in **AI Settings**:
- **Local Key Storage:** External API keys are stored only in your browser’s `localStorage` and are **not** included in exported `.zip` or `.accessed` files.
- **Data Retention & Model Training Warning:** When using an external AI API key, any text, images, PDF pages, or media snippets you choose to enhance are sent directly from your browser to that provider. **Depending on your API plan (especially free-tier keys), the provider may log, retain, or use submitted data to train or improve its models.** Do not submit confidential or regulated data unless your API agreement guarantees zero data retention.
- **Chrome Built-In Local AI (`chrome-nano`):** Runs on-device with no cloud inference or API key, and is **text-only** (no image/vision tasks).

---

## Getting Started

```bash
npm install
npm run dev
```

Run tests and production build:

```bash
npm test
npm run build
```
