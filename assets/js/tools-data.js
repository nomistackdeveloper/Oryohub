/* ==========================================================================
   OryoHub Main Stylesheet (assets/css/main.css)
   Shared styles across index.html, /pages/*, and /tools/*
   ========================================================================== */

:root {
  --brand-primary: #4f46e5;
  --brand-primary-hover: #4338ca;
  --brand-soft: #eef2ff;
  --brand-border: #c7d2fe;
  --surface-bg: #f8fafc;
  --surface-card: #ffffff;
  --surface-muted: #f1f5f9;
  --text-main: #0f172a;
  --text-body: #334155;
  --text-muted: #64748b;
  --border-subtle: #e2e8f0;
  --radius-card: 1rem;
  --radius-btn: 0.75rem;
}

/* Base Reset & Typography */
*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  background-color: var(--surface-bg);
  color: var(--text-main);
  margin: 0;
  padding: 0;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Hide Scrollbar Utility (for horizontal category pills on mobile) */
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.no-scrollbar::-webkit-scrollbar {
  display: none;
}

/* Tool Card Hover & Elevation */
.tool-card {
  background-color: var(--surface-card);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-card);
  transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1),
              box-shadow 0.2s cubic-bezier(0.4, 0, 0.2, 1),
              border-color 0.2s ease;
}

.tool-card:hover {
  transform: translateY(-4px);
  border-color: #a5b4fc;
  box-shadow: 0 12px 24px -8px rgba(79, 70, 229, 0.14);
}

.tool-card:active {
  transform: translateY(-1px);
}

/* Shared Tool Workspace Container (for /tools/<tool-name>/index.html) */
.tool-workspace {
  background-color: var(--surface-card);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-card);
  box-shadow: 0 4px 16px -4px rgba(15, 23, 42, 0.05);
}

/* Form Controls & Focus States */
input[type="text"],
input[type="number"],
input[type="email"],
input[type="url"],
input[type="date"],
input[type="password"],
input[type="file"],
select,
textarea {
  transition: border-color 0.15s ease, box-shadow 0.15s ease, background-color 0.15s ease;
}

input:focus,
select:focus,
textarea:focus {
  outline: none;
  border-color: var(--brand-primary);
  box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.15);
}

/* Primary & Secondary Action Buttons */
.btn-primary {
  background-color: var(--brand-primary);
  color: #ffffff;
  border-radius: var(--radius-btn);
  font-weight: 600;
  transition: background-color 0.15s ease, transform 0.1s ease;
}

.btn-primary:hover {
  background-color: var(--brand-primary-hover);
}

.btn-primary:active {
  transform: scale(0.99);
}

.btn-secondary {
  background-color: var(--surface-muted);
  color: var(--text-body);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-btn);
  font-weight: 500;
  transition: background-color 0.15s ease;
}

.btn-secondary:hover {
  background-color: #e2e8f0;
}

/* Result / Output Boxes */
.result-box {
  background-color: var(--brand-soft);
  border: 1px solid var(--brand-border);
  border-radius: var(--radius-btn);
}

/* AdSense / Sponsorship Slot Spacing */
.ad-slot {
  min-height: 90px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 1.5rem auto;
  border-radius: var(--radius-btn);
}

/* Subtle Entrance Animation */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fade-in-up {
  animation: fadeInUp 0.25s ease-out both;
}

/* Print Rules (useful for Invoice Generator & Calculator summaries) */
@media print {
  header,
  footer,
  .no-print,
  .ad-slot {
    display: none !important;
  }

  body {
    background-color: #ffffff;
  }

  .tool-workspace {
    border: none;
    box-shadow: none;
  }
}
