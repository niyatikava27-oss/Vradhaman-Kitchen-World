/* ==========================================================================
   VARDHAMAN KITCHEN WORLD — Official Stylesheet
   Brand: VARDHAMAN KITCHEN WORLD (Established 2005, Amberpet, Hyderabad)
   Design System: Heritage Brushed Steel & Warm Copper-Brass
   ========================================================================== */

:root {
  /* Color Tokens */
  --color-steel-900: #16222f;
  --color-steel-800: #1f3042;
  --color-steel-700: #2e445c;
  --color-steel-100: #eef2f6;
  --color-steel-50: #f7f9fb;

  --color-brass-600: #9a5b13;
  --color-brass-500: #b86f1c;
  --color-brass-100: #fbf3e8;

  --color-ink: #1b2430;
  --color-muted: #526071;
  --color-border: #d8e0e8;
  --color-white: #ffffff;
  --color-success: #166534;
  --color-success-bg: #dcfce7;
  --color-error: #b91c1c;

  /* Typography */
  --font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --font-serif: Georgia, "Times New Roman", serif;

  /* Layout & Spacing */
  --container-max: 1160px;
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --transition: 180ms ease;
}

/* Reset & Base */
*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  font-size: 16px;
}

body {
  margin: 0;
  font-family: var(--font-sans);
  color: var(--color-ink);
  background-color: var(--color-white);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}

img {
  max-width: 100%;
  display: block;
}

a {
  color: inherit;
  text-decoration: none;
}

ul,
ol {
  margin: 0;
  padding: 0;
  list-style: none;
}

h1,
h2,
h3,
h4,
p {
  margin: 0;
}

.container {
  width: 100%;
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 0 20px;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  border: 0;
}

.hidden {
  display: none !important;
}

/* Top Announcement Bar */
.top-bar {
  background-color: var(--color-steel-900);
  color: var(--color-steel-100);
  font-size: 0.8125rem;
  padding: 8px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.top-bar-inner {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}

.top-bar-divider {
  opacity: 0.4;
}

/* Header & Navigation */
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: var(--color-white);
  border-bottom: 1px solid var(--color-border);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 74px;
  gap: 16px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  background-color: var(--color-steel-900);
  color: var(--color-white);
  font-weight: 700;
  font-size: 0.875rem;
  letter-spacing: 0.06em;
  border-radius: var(--radius-sm);
  border-bottom: 3px solid var(--color-brass-500);
  flex-shrink: 0;
}

.brand-text {
  display: flex;
  flex-direction: column;
}

.brand-name {
  font-weight: 800;
  font-size: 1.05rem;
  letter-spacing: 0.03em;
  color: var(--color-steel-900);
  line-height: 1.2;
}

.brand-tagline {
  font-size: 0.75rem;
  color: var(--color-muted);
  margin-top: 2px;
}

.nav-list {
  display: flex;
  align-items: center;
  gap: 22px;
}

.nav-link {
  font-size: 0.9375rem;
  font-weight: 600;
  color: var(--color-steel-800);
  padding: 6px 2px;
  border-bottom: 2px solid transparent;
  transition: color var(--transition), border-color var(--transition);
}

.nav-link:hover,
.nav-link:focus-visible {
  color: var(--color-brass-600);
  border-bottom-color: var(--color-brass-500);
}

.nav-toggle {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  width: 40px;
  height: 40px;
  background: transparent;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  cursor: pointer;
  padding: 8px;
}

.hamburger-line {
  width: 100%;
  height: 2px;
  background-color: var(--color-steel-900);
  display: block;
}

/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-family: inherit;
  font-weight: 600;
  font-size: 0.9375rem;
  padding: 12px 22px;
  border-radius: var(--radius-sm);
  border: 1px solid transparent;
  cursor: pointer;
  transition: background-color var(--transition), color var(--transition), border-color var(--transition);
}

.btn-sm {
  padding: 8px 14px;
  font-size: 0.875rem;
}

.btn-full {
  width: 100%;
}

.btn-primary {
  background-color: var(--color-steel-900);
  color: var(--color-white);
  border-color: var(--color-steel-900);
}

.btn-primary:hover,
.btn-primary:focus-visible {
  background-color: var(--color-brass-600);
  border-color: var(--color-brass-600);
}

.btn-secondary {
  background-color: var(--color-white);
  color: var(--color-steel-900);
  border-color: var(--color-steel-900);
}

.btn-secondary:hover,
.btn-secondary:focus-visible {
  background-color: var(--color-steel-100);
}

.btn-outline {
  background-color: transparent;
  color: var(--color-brass-600);
  border-color: var(--color-brass-500);
}

.btn-outline:hover,
.btn-outline:focus-visible {
  background-color: var(--color-brass-100);
}

.badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 20px;
  height: 20px;
  padding: 0 6px;
  border-radius: 999px;
  background-color: var(--color-brass-500);
  color: var(--color-white);
  font-size: 0.75rem;
  font-weight: 700;
}

/* Hero Section */
.hero {
  background: linear-gradient(180deg, var(--color-steel-50) 0%, var(--color-white) 100%);
  padding: 56px 0 64px;
  border-bottom: 1px solid var(--color-border);
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.35fr 0.95fr;
  gap: 40px;
  align-items: start;
}

.eyebrow {
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-brass-600);
  margin-bottom: 10px;
}

.hero h1 {
  font-family: var(--font-serif);
  font-size: clamp(1.9rem, 3.2vw, 2.65rem);
  line-height: 1.2;
  color: var(--color-steel-900);
  margin-bottom: 18px;
}

.hero-lead {
  font-size: 1.0625rem;
  color: var(--color-muted);
  margin-bottom: 26px;
  max-width: 60ch;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 34px;
}

.hero-highlights {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  padding-top: 22px;
  border-top: 1px solid var(--color-border);
  margin: 0;
}

.highlight-item dt {
  font-weight: 800;
  font-size: 1.125rem;
  color: var(--color-steel-900);
}

.highlight-item dd {
  margin: 2px 0 0;
  font-size: 0.85rem;
  color: var(--color-muted);
}

/* Hero Storefront Card */
.hero-card {
  background-color: var(--color-white);
  border: 1px solid var(--color-border);
  border-top: 4px solid var(--color-brass-500);
  border-radius: var(--radius-md);
  padding: 26px;
}

.hero-card-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.status-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: var(--color-brass-500);
  flex-shrink: 0;
}

.hero-card h2 {
  font-size: 1.2rem;
  color: var(--color-steel-900);
}

.hero-card-desc {
  font-size: 0.925rem;
  color: var(--color-muted);
  margin-bottom: 18px;
}

.store-facts {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 20px;
  padding-top: 14px;
  border-top: 1px solid var(--color-border);
}

.store-facts li {
  display: flex;
  flex-direction: column;
  font-size: 0.9rem;
}

.store-facts strong {
  color: var(--color-steel-900);
  font-size: 0.8125rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin-bottom: 2px;
}

.store-facts span {
  color: var(--color-muted);
}

/* Sections */
.section {
  padding: 64px 0;
}

.section-alt {
  background-color: var(--color-steel-50);
  border-top: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
}

.section-header {
  max-width: 720px;
  margin-bottom: 36px;
}

.section-header h2 {
  font-family: var(--font-serif);
  font-size: clamp(1.55rem, 2.5vw, 2.05rem);
  color: var(--color-steel-900);
  line-height: 1.25;
  margin-bottom: 10px;
}

.section-subtitle {
  color: var(--color-muted);
  font-size: 1rem;
}

/* About / Heritage Grid */
.about-grid {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 36px;
  align-items: start;
}

.about-prose {
  display: flex;
  flex-direction: column;
  gap: 16px;
  font-size: 1.02rem;
  color: var(--color-ink);
}

.pillars-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.pillar-card {
  background-color: var(--color-white);
  border: 1px solid var(--color-border);
  border-left: 4px solid var(--color-steel-800);
  border-radius: var(--radius-sm);
  padding: 18px 20px;
}

.pillar-card h3 {
  font-size: 1.025rem;
  color: var(--color-steel-900);
  margin-bottom: 6px;
}

.pillar-card p {
  font-size: 0.925rem;
  color: var(--color-muted);
}

/* Catalogue Controls & Product Cards */
.catalog-controls {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin-bottom: 28px;
}

.filter-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.filter-btn {
  background-color: var(--color-steel-50);
  color: var(--color-steel-800);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: 8px 14px;
  font-family: inherit;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all var(--transition);
}

.filter-btn:hover {
  border-color: var(--color-steel-700);
}

.filter-btn.active {
  background-color: var(--color-steel-900);
  color: var(--color-white);
  border-color: var(--color-steel-900);
}

.search-box {
  flex: 1 1 260px;
  max-width: 340px;
}

.search-box input {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  font-family: inherit;
  font-size: 0.9375rem;
}

.search-box input:focus {
  outline: 2px solid var(--color-brass-500);
  border-color: transparent;
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.product-card {
  background-color: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 22px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 16px;
  transition: border-color var(--transition);
}

.product-card:hover {
  border-color: var(--color-steel-700);
}

.product-dept {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-brass-600);
  background-color: var(--color-brass-100);
  padding: 3px 8px;
  border-radius: var(--radius-sm);
  margin-bottom: 10px;
}

.product-card h3 {
  font-size: 1.1rem;
  color: var(--color-steel-900);
  margin-bottom: 8px;
}

.product-card p {
  font-size: 0.92rem;
  color: var(--color-muted);
  margin-bottom: 12px;
}

.product-specs {
  font-size: 0.825rem;
  color: var(--color-steel-700);
  border-top: 1px dashed var(--color-border);
  padding-top: 10px;
}

.empty-state {
  text-align: center;
  padding: 32px;
  background-color: var(--color-steel-50);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  color: var(--color-muted);
}

/* Features Grid */
.features-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 22px;
}

.feature-item {
  background-color: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 22px;
}

.feature-num {
  display: inline-block;
  font-weight: 800;
  font-size: 0.875rem;
  color: var(--color-brass-600);
  margin-bottom: 10px;
}

.feature-item h3 {
  font-size: 1.05rem;
  color: var(--color-steel-900);
  margin-bottom: 8px;
}

.feature-item p {
  font-size: 0.92rem;
  color: var(--color-muted);
}

/* Enquiry Layout */
.enquiry-layout {
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  gap: 40px;
  align-items: start;
}

.enquiry-info h2 {
  font-family: var(--font-serif);
  font-size: 1.85rem;
  color: var(--color-steel-900);
  margin-bottom: 14px;
  line-height: 1.25;
}

.enquiry-info p {
  color: var(--color-muted);
  margin-bottom: 24px;
}

.checklist-card {
  background-color: var(--color-steel-50);
  border: 1px solid var(--color-border);
  border-left: 4px solid var(--color-brass-500);
  padding: 20px;
  border-radius: var(--radius-sm);
}

.checklist-card h3 {
  font-size: 1rem;
  color: var(--color-steel-900);
  margin-bottom: 10px;
}

.checklist-card ul {
  list-style: disc;
  padding-left: 20px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 0.925rem;
  color: var(--color-ink);
}

.enquiry-form {
  background-color: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 28px;
}

.enquiry-form h3 {
  font-size: 1.25rem;
  color: var(--color-steel-900);
  margin-bottom: 18px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.form-group {
  display: flex;
  flex-direction: column;
  margin-bottom: 16px;
}

.form-group label {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-steel-900);
  margin-bottom: 6px;
}

.req {
  color: var(--color-error);
}

.form-group input,
.form-group select,
.form-group textarea {
  font-family: inherit;
  font-size: 0.95rem;
  padding: 10px 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  color: var(--color-ink);
  background-color: var(--color-white);
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: 2px solid var(--color-brass-500);
  border-color: transparent;
}

.error-msg {
  color: var(--color-error);
  font-size: 0.8rem;
  min-height: 18px;
  margin-top: 4px;
}

.form-feedback {
  margin-top: 16px;
  padding: 14px;
  border-radius: var(--radius-sm);
  background-color: var(--color-success-bg);
  color: var(--color-success);
  font-size: 0.9rem;
  border: 1px solid #86efac;
}

/* Visit Grid */
.visit-grid {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 32px;
  align-items: stretch;
}

.visit-details {
  background-color: var(--color-white);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 28px;
}

.visit-details h3 {
  font-size: 1.15rem;
  color: var(--color-steel-900);
  margin-bottom: 12px;
}

.store-address {
  font-style: normal;
  font-size: 1rem;
  color: var(--color-ink);
  background-color: var(--color-steel-50);
  padding: 16px;
  border-left: 4px solid var(--color-steel-900);
  margin-bottom: 20px;
}

.visit-meta {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 0.9375rem;
  color: var(--color-muted);
  margin-bottom: 22px;
}

.visit-meta strong {
  color: var(--color-steel-900);
}

.location-card {
  background-color: var(--color-steel-900);
  color: var(--color-white);
  border-radius: var(--radius-md);
  padding: 32px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  border-bottom: 5px solid var(--color-brass-500);
}

.location-tag {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #f3c68f;
  margin-bottom: 10px;
}

.location-card h3 {
  font-family: var(--font-serif);
  font-size: 1.5rem;
  margin-bottom: 12px;
}

.location-card p {
  color: var(--color-steel-100);
  font-size: 0.95rem;
  margin-bottom: 20px;
}

.landmark-list {
  border-top: 1px solid rgba(255, 255, 255, 0.16);
  padding-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 0.9rem;
  color: var(--color-steel-100);
}

/* Footer */
.site-footer {
  background-color: var(--color-steel-900);
  color: var(--color-steel-100);
  padding-top: 48px;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1.3fr 0.9fr 1.1fr;
  gap: 32px;
  padding-bottom: 36px;
}

.footer-brand h3 {
  color: var(--color-white);
  font-size: 1.125rem;
  letter-spacing: 0.03em;
  margin-bottom: 10px;
}

.footer-brand p,
.footer-contact p {
  font-size: 0.9rem;
  color: #cbd5e1;
}

.footer-links h4,
.footer-contact h4 {
  color: var(--color-white);
  font-size: 0.95rem;
  margin-bottom: 12px;
}

.footer-links ul {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 0.9rem;
}

.footer-links a:hover {
  color: #f3c68f;
  text-decoration: underline;
}

.academic-note {
  margin-top: 12px;
  font-size: 0.8125rem !important;
  color: #94a3b8 !important;
}

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  padding: 16px 0;
  font-size: 0.8125rem;
  color: #94a3b8;
}

.footer-bottom-inner {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 10px;
}

/* Slide-Over Enquiry Drawer */
.drawer {
  position: fixed;
  inset: 0;
  z-index: 200;
  display: none;
}

.drawer.open {
  display: block;
}

.drawer-backdrop {
  position: absolute;
  inset: 0;
  background-color: rgba(15, 23, 42, 0.55);
}

.drawer-panel {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  max-width: 400px;
  background-color: var(--color-white);
  display: flex;
  flex-direction: column;
  border-left: 1px solid var(--color-border);
}

.drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 20px;
  border-bottom: 1px solid var(--color-border);
}

.drawer-header h2 {
  font-size: 1.15rem;
  color: var(--color-steel-900);
}

.drawer-close {
  background: none;
  border: none;
  font-size: 1.6rem;
  line-height: 1;
  cursor: pointer;
  color: var(--color-muted);
}

.drawer-body {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
}

.drawer-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.drawer-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
}

.drawer-item-title {
  font-weight: 600;
  font-size: 0.925rem;
  color: var(--color-steel-900);
}

.drawer-item-cat {
  font-size: 0.78rem;
  color: var(--color-muted);
}

.remove-item-btn {
  background: none;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  padding: 4px 8px;
  font-size: 0.8rem;
  cursor: pointer;
  color: var(--color-error);
}

.drawer-footer {
  padding: 16px 20px;
  border-top: 1px solid var(--color-border);
  display: flex;
  justify-content: space-between;
  gap: 10px;
}

/* Responsive Breakpoints */
@media (max-width: 960px) {
  .hero-grid,
  .about-grid,
  .enquiry-layout,
  .visit-grid {
    grid-template-columns: 1fr;
  }

  .product-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .features-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .footer-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 768px) {
  .nav-toggle {
    display: flex;
  }

  .primary-nav {
    display: none;
    position: absolute;
    top: 74px;
    left: 0;
    right: 0;
    background-color: var(--color-white);
    border-bottom: 1px solid var(--color-border);
    padding: 16px 20px;
  }

  .primary-nav.open {
    display: block;
  }

  .nav-list {
    flex-direction: column;
    align-items: flex-start;
    gap: 14px;
  }

  .hero-highlights {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .product-grid,
  .features-grid,
  .form-row,
  .footer-grid {
    grid-template-columns: 1fr;
  }
}