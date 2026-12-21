import { useRef, useState } from 'react';
import {
  BookOpen,
  Code2,
  FileArchive,
  Film,
  Info,
  Upload,
} from 'lucide-react';
import type { CoursePackage } from '../types';
import {
  createCoursePage,
  parseCourseArchive,
  parseHtmlFiles,
} from '../engine/imscc';
import { importWorkspaceFile } from '../engine/storage';
import { buildSampleCourse } from '../data/sampleCourse';

interface ImportViewProps {
  onCourseLoaded: (pkg: CoursePackage) => void;
  onOpenVideoStudio: () => void;
}

export function ImportView({ onCourseLoaded, onOpenVideoStudio }: ImportViewProps) {
  const [mode, setMode] = useState<'upload' | 'paste'>('upload');
  const [dragging, setDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pastedTitle, setPastedTitle] = useState('Home Page');
  const [pastedHtml, setPastedHtml] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  async function handleFiles(fileList: FileList | null) {
    if (!fileList || fileList.length === 0) return;
    setError(null);
    setLoading(true);

    try {
      const files = Array.from(fileList);
      const first = files[0];
      if (/\.(accessed|json)$/i.test(first.name)) {
        const pkg = await importWorkspaceFile(first);
        onCourseLoaded(pkg);
      } else if (/\.zip$/i.test(first.name)) {
        const pkg = await parseCourseArchive(first);
        if (pkg.pages.length === 0) {
          setError('No HTML pages were found inside this .zip archive.');
          return;
        }
        onCourseLoaded(pkg);
      } else {
        const htmlFiles = files.filter((f) => /\.(html?|xhtml)$/i.test(f.name));
        if (htmlFiles.length === 0) {
          setError('Please upload .html / .htm files, a .zip website archive, or a saved .accessed workspace.');
          return;
        }
        const pkg = await parseHtmlFiles(htmlFiles);
        onCourseLoaded(pkg);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? `Could not read file: ${err.message}`
          : 'Could not read file.'
      );
    } finally {
      setLoading(false);
    }
  }

  function handlePasteSubmit() {
    const trimmed = pastedHtml.trim();
    if (!trimmed) {
      setError('Paste some HTML from your website or View Page Source first.');
      return;
    }
    setError(null);
    const title = pastedTitle.trim() || 'Pasted Web Page';
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'web-page';
    onCourseLoaded({
      name: title,
      sourceType: 'paste',
      originalFileName: `${slug}.html`,
      pages: [createCoursePage(`${slug}.html`, trimmed, title)],
    });
  }

  return (
    <div className="import-shell">
      <section className="hero-card" aria-labelledby="hero-heading">
        <div className="hero-badge">
          <img src="/favicon.ico" alt="" width={16} height={16} aria-hidden="true" style={{ objectFit: 'contain' }} />
          ADA &amp; WCAG 2.1 Level AA
        </div>
        <h2 id="hero-heading" className="hero-title">
          Check &amp; remediate static HTML websites in minutes
        </h2>
        <p className="hero-desc">
          Upload individual <code>.html</code> pages, a <code>.zip</code> website bundle, or paste
          HTML directly from your editor or browser View Page Source. AccessWeb audits WCAG 2.1 AA
          barriers, applies deterministic fixes offline, and exports clean remediated HTML.
        </p>

        <div className="import-tabs" role="tablist" aria-label="Import method">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'upload'}
            className="tab-btn"
            onClick={() => {
              setMode('upload');
              setError(null);
            }}
          >
            <FileArchive size={16} aria-hidden="true" />
            Upload HTML / .zip
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'paste'}
            className="tab-btn"
            onClick={() => {
              setMode('paste');
              setError(null);
            }}
          >
            <Code2 size={16} aria-hidden="true" />
            Paste Website HTML
          </button>
        </div>

        {mode === 'upload' ? (
          <div
            className={`dropzone ${dragging ? 'dragging' : ''}`}
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              void handleFiles(e.dataTransfer.files);
            }}
          >
            <div className="dropzone-icon" aria-hidden="true">
              <Upload size={24} />
            </div>
            <h3>Drop your website HTML pages or .zip here</h3>
            <p>
              Supports <strong>.html / .htm</strong> files, <strong>.zip</strong> static site
              archives, or saved <strong>.accessed</strong> workspaces.
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept=".zip,.html,.htm,.xhtml,.accessed,.json"
              multiple
              className="sr-only"
              aria-label="Choose website files to upload"
              onChange={(e) => void handleFiles(e.target.files)}
            />
            <div className="dropzone-actions">
              <button
                type="button"
                className="btn btn-primary"
                disabled={loading}
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={16} aria-hidden="true" />
                {loading ? 'Reading files...' : 'Choose Website Files'}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                disabled={loading}
                onClick={() => onCourseLoaded(buildSampleCourse())}
              >
                <BookOpen size={16} aria-hidden="true" />
                Load Sample Website
              </button>
              <button
                type="button"
                className="btn btn-accent"
                disabled={loading}
                onClick={onOpenVideoStudio}
              >
                <Film size={16} aria-hidden="true" />
                Upload Video (ADA Video Studio)
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="field-group" style={{ marginBottom: 12 }}>
              <label htmlFor="paste-title">Page Title</label>
              <input
                id="paste-title"
                type="text"
                className="text-input"
                value={pastedTitle}
                onChange={(e) => setPastedTitle(e.target.value)}
                placeholder="e.g., About Us / Pricing Page"
              />
            </div>
            <div className="field-group">
              <label htmlFor="paste-html">Website HTML Source</label>
              <textarea
                id="paste-html"
                className="paste-area"
                value={pastedHtml}
                onChange={(e) => setPastedHtml(e.target.value)}
                placeholder="Paste HTML from your website, static site generator output, or View Page Source..."
              />
            </div>
            <div className="paste-footer">
              <span className="field-hint">
                Works with full HTML documents or body markup snippets.
              </span>
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => onCourseLoaded(buildSampleCourse())}
                >
                  <BookOpen size={16} aria-hidden="true" />
                  Try Sample Website
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handlePasteSubmit}
                >
                  Audit Pasted HTML
                </button>
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="alert-error" role="alert">
            {error}
          </div>
        )}

        <aside className="info-callout" aria-label="Website check limitations">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Info size={16} aria-hidden="true" />
            Static HTML Check Limitations
          </h3>
          <ul>
            <li>
              <strong>No live URL crawling:</strong> Browser security (CORS) prevents fetching
              arbitrary <code>https://</code> websites directly—save the page as HTML or paste from{' '}
              <em>View Page Source</em>.
            </li>
            <li>
              <strong>No <code>.ts</code> / <code>.mjs</code> / <code>.js</code> / framework files:</strong>{' '}
              <code>.ts</code>, <code>.mjs</code>, <code>.js</code>, <code>.tsx</code>,{' '}
              <code>.jsx</code>, <code>.vue</code>, and <code>.svelte</code> files are not parsed
              directly. For modern framework sites, upload built <code>dist/*.html</code> files or
              paste rendered HTML from <em>View Page Source</em> / DevTools.
            </li>
            <li>
              <strong>Inline styles &amp; HTML only:</strong> Contrast and font-size checks inspect
              HTML elements and inline <code>style=&quot;...&quot;</code> attributes; external{' '}
              <code>.css</code> stylesheets, Tailwind classes, and interactive JS widgets are not
              parsed.
            </li>
          </ul>
        </aside>

        <div className="privacy-banner">
          <img src="/favicon.ico" alt="" width={20} height={20} aria-hidden="true" style={{ objectFit: 'contain', flexShrink: 0 }} />
          <div>
            <strong>Zero-Upload Privacy:</strong> All WCAG 2.1 AA auditing and remediation runs
            100% locally in your browser. Your HTML files never leave your computer unless you
            optionally enable AI enhancement with your own API key.
          </div>
        </div>
      </section>
    </div>
  );
}
