import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Ear,
  Eye,
  EyeOff,
  FileArchive,
  FileCheck2,
  Film,
  Info,
  Keyboard,
  Lock,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { DisclaimerPanel } from './DisclaimerSection';

interface LandingPageProps {
  onStartCourseStudio: () => void;
  onStartVideoStudio: () => void;
  onTrySampleCourse: () => void;
}

export function LandingPage({
  onStartCourseStudio,
  onStartVideoStudio,
  onTrySampleCourse,
}: LandingPageProps) {
  return (
    <div className="landing-shell">
      {/* Hero */}
      <section className="landing-hero" aria-labelledby="landing-hero-title">
        <div className="hero-badge">
          <img src="/favicon.ico" alt="" width={16} height={16} aria-hidden="true" style={{ objectFit: 'contain' }} />
          ADA &amp; WCAG 2.1 Level AA for Websites
        </div>
        <h2 id="landing-hero-title" className="landing-title">
          Make websites ADA &amp; WCAG 2.1 AA compliant—without rebuilding them
        </h2>
        <p className="landing-lead">
          <strong>AccessWeb</strong> is a client-side accessibility remediation studio for web
          developers, small businesses, nonprofits, and agencies. Upload static <code>.html</code>{' '}
          pages, a <code>.zip</code> site bundle, or paste page HTML to find WCAG 2.1 AA barriers,
          fix them in seconds, and export clean compliant markup.
        </p>

        <div className="landing-cta-row">
          <button
            type="button"
            className="btn btn-primary"
            style={{ padding: '11px 18px', fontSize: '0.95rem' }}
            onClick={onStartCourseStudio}
          >
            <FileArchive size={17} aria-hidden="true" />
            Check a Website (.html / .zip / Paste)
            <ArrowRight size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="btn btn-accent"
            style={{ padding: '11px 18px', fontSize: '0.95rem' }}
            onClick={onStartVideoStudio}
          >
            <Film size={17} aria-hidden="true" />
            Make a Web Video ADA Compliant
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            style={{ padding: '11px 18px', fontSize: '0.95rem' }}
            onClick={onTrySampleCourse}
          >
            <BookOpen size={17} aria-hidden="true" />
            Try Sample Website
          </button>
        </div>

        <div className="trust-strip" aria-label="Key guarantees">
          <span>
            <Lock size={14} aria-hidden="true" />
            Runs 100% locally in your browser (no site files uploaded to a server)
          </span>
          <span>
            <CheckCircle2 size={14} aria-hidden="true" />
            Deterministic WCAG 2.1 AA auto-fixes work offline
          </span>
          <span>
            <Sparkles size={14} aria-hidden="true" />
            Optional Gemini / OpenAI AI enhancement
          </span>
        </div>
      </section>

      {/* Scope & Limitations Callout */}
      <section className="landing-section" aria-labelledby="scope-title">
        <div
          className="panel"
          style={{
            padding: 18,
            borderColor: '#bae6fd',
            background: '#f0f9ff',
            color: '#0c4a6e',
            display: 'flex',
            gap: 12,
            alignItems: 'flex-start',
          }}
        >
          <Info size={20} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
          <div style={{ fontSize: '0.88rem', lineHeight: 1.55 }}>
            <strong id="scope-title">Website Check Scope &amp; Limitations:</strong> AccessWeb runs
            entirely in your browser and audits <strong>rendered/static HTML</strong> (uploaded{' '}
            <code>.html</code> / <code>.zip</code> files or pasted HTML), not live{' '}
            <code>https://</code> URLs.
            <ul style={{ margin: '6px 0 0', paddingLeft: 18 }}>
              <li>
                <strong>No <code>.ts</code> / <code>.mjs</code> / <code>.js</code> / framework source parsing:</strong>{' '}
                Plain <code>.ts</code>, <code>.mjs</code>, and <code>.js</code> files have no DOM,
                and component files (<code>.tsx</code>, <code>.jsx</code>, <code>.vue</code>,{' '}
                <code>.svelte</code>) use dynamic syntax that a static HTML parser cannot evaluate.
                For React/Vite/Next/Astro sites, upload your built <code>dist/*.html</code> or paste
                rendered HTML from <em>View Page Source</em> / DevTools.
              </li>
              <li>
                <strong>Inline styles &amp; HTML only:</strong> Contrast and font-size checks inspect
                HTML elements and inline <code>style=&quot;...&quot;</code> attributes—external{' '}
                <code>.css</code> stylesheets, Tailwind classes, and live JS widget behavior (e.g.
                dropdowns/modals) are not evaluated. For live-site CSS &amp; JS testing, pair
                AccessWeb with browser tools like <strong>axe DevTools</strong> or{' '}
                <strong>Lighthouse</strong>.
              </li>
              <li>
                <strong>Best suited for:</strong> Static HTML pages, CMS body snippets, small
                business/nonprofit landing pages, web PDFs, and lecture/marketing videos (captions
                &amp; transcripts).
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Who Does It Help? */}
      <section className="landing-section" aria-labelledby="who-it-helps-title">
        <div className="section-heading">
          <h2 id="who-it-helps-title">What is this for &amp; who does it help?</h2>
          <p>
            Public-facing websites under <strong>ADA Title II / Title III</strong> and{' '}
            <strong>WCAG 2.1 Level AA</strong> must be usable by everyone. AccessWeb removes the
            most common HTML barriers that lock visitors with disabilities out:
          </p>
        </div>

        <div className="audience-grid">
          <article className="audience-card">
            <div className="audience-icon" style={{ background: '#ecfdf5', color: '#0f766e' }} aria-hidden="true">
              <EyeOff size={20} />
            </div>
            <h3>Blind &amp; Screen-Reader Visitors</h3>
            <p>
              Repairs heading hierarchy, adds semantic data-table headers (<code>&lt;th scope&gt;</code>)
              and captions, labels forms/SVGs/buttons, inserts ARIA landmarks, and provides a
              built-in <strong>Screen-Reader Simulator with audio read-aloud</strong> plus{' '}
              <strong>Video Audio Descriptions</strong> (WCAG 1.2.5).
            </p>
          </article>

          <article className="audience-card">
            <div className="audience-icon" style={{ background: '#f0f9ff', color: '#0369a1' }} aria-hidden="true">
              <Ear size={20} />
            </div>
            <h3>Deaf &amp; Hard-of-Hearing Visitors</h3>
            <p>
              Create or import synchronized <strong>WebVTT closed captions</strong> (converts{' '}
              <code>.srt</code> automatically), auto-generate collapsible{' '}
              <strong>full text transcripts</strong> for audio and video, and disable disruptive
              autoplaying media (WCAG 1.2.1, 1.2.2, 1.4.2).
            </p>
          </article>

          <article className="audience-card">
            <div className="audience-icon" style={{ background: '#fff7ed', color: '#9a3412' }} aria-hidden="true">
              <Eye size={20} />
            </div>
            <h3>Low-Vision &amp; Color-Blind Visitors</h3>
            <p>
              Calculates exact WCAG 2.1 luminance ratios and automatically adjusts low-contrast
              inline text colors to meet <strong>4.5:1 contrast</strong> while preserving hue,
              enlarges tiny sub-12px fonts, and re-enables mobile pinch-to-zoom (WCAG 1.4.3, 1.4.4).
            </p>
          </article>

          <article className="audience-card">
            <div className="audience-icon" style={{ background: '#eff6ff', color: '#1d4ed8' }} aria-hidden="true">
              <Keyboard size={20} />
            </div>
            <h3>Keyboard &amp; Cognitive Access</h3>
            <p>
              Inserts &ldquo;Skip to main content&rdquo; links and visible focus rings, replaces
              vague &ldquo;click here&rdquo; links and distracting <code>&lt;marquee&gt;</code>{' '}
              tags, fixes broken <code>tabindex</code> order, and optionally creates{' '}
              <strong>Plain-Language Summaries</strong> (WCAG 3.1.5).
            </p>
          </article>
        </div>
      </section>

      {/* How It Works */}
      <section className="landing-section" aria-labelledby="how-it-works-title">
        <div className="section-heading">
          <h2 id="how-it-works-title">How AccessWeb works in 3 simple steps</h2>
          <p>
            Keep your existing design and content while upgrading the underlying HTML and media
            tracks to WCAG 2.1 Level AA.
          </p>
        </div>

        <ol className="steps-grid">
          <li className="step-card">
            <span className="step-number">1</span>
            <h3>Upload or Paste Your HTML</h3>
            <p>
              Drop in <code>.html</code> files, a <code>.zip</code> website bundle, paste HTML from
              View Page Source or your editor, or upload an <code>.mp4</code> / <code>.webm</code>{' '}
              video.
            </p>
          </li>
          <li className="step-card">
            <span className="step-number">2</span>
            <h3>Audit, Auto-Fix &amp; Preview</h3>
            <p>
              Click <strong>Auto-Fix Entire Site</strong> to resolve structural, contrast, table,
              heading, and link issues immediately. Inspect Before/After previews with highlighted
              improvements and test with the Screen-Reader Simulator.
            </p>
          </li>
          <li className="step-card">
            <span className="step-number">3</span>
            <h3>Export &amp; Document Compliance</h3>
            <p>
              Download your remediated <code>.html</code> or <code>.zip</code> package (with
              bundled <code>.vtt</code> captions), plus a formal{' '}
              <strong>ADA Compliance Report</strong> documenting every fix.
            </p>
          </li>
        </ol>
      </section>

      {/* Offline vs Optional AI Comparison */}
      <section className="landing-section" aria-labelledby="offline-vs-ai-title">
        <div className="comparison-grid">
          <div className="panel" style={{ padding: 22 }}>
            <h3 id="offline-vs-ai-title" style={{ marginTop: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Wand2 size={18} color="#0f766e" aria-hidden="true" />
              Included 100% Offline (No API Key Needed)
            </h3>
            <ul className="check-list">
              <li>20+ deterministic WCAG 2.1 AA audit checks across every HTML page</li>
              <li>Automatic inline color contrast correction (&ge; 4.5:1) preserving original hue</li>
              <li>Heading hierarchy repair &amp; fake bold-paragraph heading conversion</li>
              <li>Data table <code>&lt;thead&gt;</code>, <code>&lt;th scope&gt;</code>, and <code>&lt;caption&gt;</code> upgrades</li>
              <li>Descriptive link text starters &amp; screen-reader new-tab warnings</li>
              <li><strong>PDFs &rarr; Accessible HTML:</strong> offline <code>tesseract.js</code> OCR conversion for attached PDFs</li>
              <li><strong>Technical Content:</strong> raw LaTeX &rarr; navigable <strong>MathML</strong> (KaTeX), ASCII diagram <code>&lt;figure&gt;</code> wrapping, code blocks &amp; companion chart tables</li>
              <li>Side-by-Side Preview with <strong>Highlight ADA Improvements</strong> &amp; Screen-Reader Simulator</li>
              <li>Video Studio: manual cue capture, <code>.srt</code> &rarr; <code>.vtt</code> conversion &amp; ZIP export</li>
              <li>Portable <code>.accessed</code> workspace save/resume &amp; formal ADA Compliance Report</li>
            </ul>
          </div>

          <div className="panel" style={{ padding: 22 }}>
            <h3 style={{ marginTop: 0, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Sparkles size={18} color="#0369a1" aria-hidden="true" />
              Optional AI Enhancement (Bring Your Own Key)
            </h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: 0 }}>
              Connect your own <strong>Google Gemini</strong> or <strong>OpenAI-compatible</strong>{' '}
              API key in <em>AI Settings</em> (saved only in your browser), or use{' '}
              <strong>Chrome Built-In Local AI</strong> for text-only tasks, to unlock:
            </p>
            <ul className="check-list">
              <li>Contextual <strong>image alt-text generation</strong> from surrounding page text</li>
              <li><strong>Vision AI PDF extraction</strong> (multi-column reading order, lists &amp; tables)</li>
              <li><strong>Technical Vision conversions:</strong> code screenshots &rarr; <code>&lt;pre&gt;&lt;code&gt;</code>, equation images &rarr; MathML, and charts &rarr; data tables</li>
              <li>Smart <strong>vague link rewriting</strong> &amp; <strong>Plain-Language Summaries</strong> (WCAG 3.1.5)</li>
              <li><strong>One-click Video Auto-Captioning &amp; Audio Descriptions</strong> via Gemini</li>
            </ul>
            <div style={{ marginTop: 18, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={onStartCourseStudio}
              >
                <FileCheck2 size={15} aria-hidden="true" />
                Open Website Studio
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={onStartVideoStudio}
              >
                <Film size={15} aria-hidden="true" />
                Open Video Studio
              </button>
            </div>
          </div>
        </div>
        <DisclaimerPanel />
      </section>
    </div>
  );
}
