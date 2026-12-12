const fs = require('fs');
const path = require('path');

const baseDir = path.join(__dirname, '..');

// ============================================================
// 1. APPLE LIQUID GLASS UI FOR public/index.html
// ============================================================
const indexPath = path.join(baseDir, 'public', 'index.html');
let indexHtml = fs.readFileSync(indexPath, 'utf8');

// Restore clean Google Fonts (Plus Jakarta Sans + Inter + JetBrains Mono)
indexHtml = indexHtml.replace(
  /<link href="https:\/\/fonts\.googleapis\.com\/css2\?[^"]+" rel="stylesheet">/,
  `<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet">`
);

const appleIndexCss = `  <style>
    :root {
      --bg: #f5f5f7;
      --surface: rgba(255, 255, 255, 0.72);
      --surface-solid: #ffffff;
      --surface-subtle: rgba(255, 255, 255, 0.55);
      --border: rgba(0, 0, 0, 0.08);
      --border-glass: rgba(255, 255, 255, 0.82);
      --border-dark: rgba(0, 0, 0, 0.16);
      --primary: #ff3b30;
      --primary-hover: #e02e24;
      --accent: #ff2d55;
      --apple-blue: #007aff;
      --text: #1d1d1f;
      --text-muted: #6e6e73;
      --text-dim: #86868b;
      --success: #34c759;
      --success-light: rgba(52, 199, 89, 0.14);
      --warning: #ff9500;
      --warning-light: rgba(255, 149, 0, 0.14);
      --info: #007aff;
      --info-light: rgba(0, 122, 255, 0.12);
      --radius-sm: 12px;
      --radius-md: 18px;
      --radius-lg: 24px;
      --radius-full: 9999px;
      --glass-blur: blur(24px) saturate(180%);
      --glass-shadow: 0 8px 32px rgba(0, 0, 0, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.9);
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      background-color: var(--bg);
      color: var(--text);
      font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", "Plus Jakarta Sans", sans-serif;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      /* Soft Apple Ambient Mesh Wallpaper */
      background-image:
        radial-gradient(at 12% 8%, rgba(255, 59, 48, 0.11) 0px, transparent 48%),
        radial-gradient(at 88% 12%, rgba(0, 122, 255, 0.10) 0px, transparent 45%),
        radial-gradient(at 50% 85%, rgba(175, 82, 222, 0.07) 0px, transparent 55%),
        radial-gradient(at 85% 75%, rgba(52, 199, 89, 0.06) 0px, transparent 45%);
      background-attachment: fixed;
    }

    .mono { font-family: "SF Mono", "JetBrains Mono", ui-monospace, monospace; }
    .display { font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Plus Jakarta Sans", sans-serif; letter-spacing: -0.025em; }

    /* Telemetry Top Bar (Apple Status Strip) */
    .telemetry-bar {
      background: rgba(28, 28, 30, 0.86);
      backdrop-filter: blur(20px) saturate(180%);
      -webkit-backdrop-filter: blur(20px) saturate(180%);
      color: #f5f5f7;
      padding: 7px 24px;
      font-size: 0.72rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 12px;
      z-index: 100;
    }

    .telemetry-left {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .status-pulse-dot {
      display: inline-block;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #34c759;
      box-shadow: 0 0 10px rgba(52, 199, 89, 0.75);
      animation: pulseDot 2.2s infinite ease-in-out;
    }
    @keyframes pulseDot {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.45; transform: scale(0.85); }
    }

    .telemetry-right {
      display: flex;
      align-items: center;
      gap: 16px;
      color: #a1a1a6;
    }

    .telemetry-tag {
      background: rgba(255, 255, 255, 0.14);
      padding: 2px 9px;
      border-radius: 9999px;
      color: #ffffff;
      font-weight: 600;
    }

    /* Main Frosted Glass Navigation */
    .navbar {
      background: rgba(255, 255, 255, 0.72);
      backdrop-filter: blur(28px) saturate(190%);
      -webkit-backdrop-filter: blur(28px) saturate(190%);
      border-bottom: 1px solid rgba(0, 0, 0, 0.06);
      position: sticky;
      top: 0;
      z-index: 90;
    }

    .nav-container {
      max-width: 1300px;
      margin: 0 auto;
      padding: 12px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
    }

    .logo-area {
      display: flex;
      align-items: center;
      gap: 10px;
      cursor: pointer;
      text-decoration: none;
      color: var(--text);
    }

    .logo-symbol {
      width: 36px;
      height: 36px;
      background: linear-gradient(135deg, #ff3b30, #ff2d55);
      color: white;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 800;
      font-size: 0.95rem;
      box-shadow: 0 4px 12px rgba(255, 59, 48, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.35);
    }

    .logo-text {
      font-size: 1.25rem;
      font-weight: 800;
      letter-spacing: -0.03em;
    }

    .logo-text span {
      color: var(--primary);
    }

    /* Apple Segmented Pill Nav */
    .nav-menu {
      display: flex;
      align-items: center;
      gap: 4px;
      list-style: none;
      background: rgba(118, 118, 128, 0.10);
      padding: 4px;
      border-radius: 9999px;
      border: 1px solid rgba(255, 255, 255, 0.5);
      flex-wrap: wrap;
    }

    .nav-link {
      padding: 7px 14px;
      font-size: 0.83rem;
      font-weight: 600;
      color: var(--text-muted);
      border-radius: 9999px;
      cursor: pointer;
      transition: all 0.22s cubic-bezier(0.25, 1, 0.5, 1);
      display: flex;
      align-items: center;
      gap: 6px;
      text-decoration: none;
      border: 1px solid transparent;
    }

    .nav-link:hover {
      color: var(--text);
    }

    .nav-link.active {
      color: var(--text);
      background: rgba(255, 255, 255, 0.95);
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
    }

    .nav-counter {
      background: var(--primary);
      color: white;
      font-size: 0.7rem;
      padding: 1px 7px;
      border-radius: 9999px;
      font-weight: 700;
    }

    /* Apple Pill Buttons */
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      font-family: inherit;
      font-weight: 600;
      font-size: 0.85rem;
      padding: 9px 18px;
      border-radius: 9999px;
      border: 1px solid transparent;
      cursor: pointer;
      transition: all 0.22s cubic-bezier(0.25, 1, 0.5, 1);
      text-decoration: none;
      white-space: nowrap;
    }
    .btn:active {
      transform: scale(0.97);
    }

    .btn-primary {
      background: #1d1d1f;
      color: white;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.14);
    }
    .btn-primary:hover {
      background: #333336;
      transform: translateY(-1px);
    }

    .btn-crimson {
      background: linear-gradient(180deg, #ff453a 0%, #ff2d55 100%);
      color: white;
      box-shadow: 0 4px 16px rgba(255, 59, 48, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.3);
    }
    .btn-crimson:hover {
      filter: brightness(1.05);
      box-shadow: 0 8px 22px rgba(255, 59, 48, 0.38);
      transform: translateY(-1px);
    }

    .btn-outline {
      background: rgba(255, 255, 255, 0.65);
      backdrop-filter: blur(12px);
      color: var(--text);
      border-color: rgba(0, 0, 0, 0.12);
    }
    .btn-outline:hover {
      background: rgba(255, 255, 255, 0.95);
    }

    .btn-secondary {
      background: rgba(118, 118, 128, 0.12);
      color: var(--text);
      border-color: rgba(255, 255, 255, 0.5);
    }
    .btn-secondary:hover {
      background: rgba(118, 118, 128, 0.20);
    }

    .btn-google {
      background: rgba(255, 255, 255, 0.92);
      color: #1d1d1f;
      border: 1px solid rgba(0, 0, 0, 0.1);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
      font-weight: 600;
      padding: 8px 16px;
      border-radius: 9999px;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 0.83rem;
    }
    .btn-google:hover {
      background: #ffffff;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
    }

    .btn-sm {
      padding: 6px 12px;
      font-size: 0.78rem;
    }
    .btn-lg {
      padding: 13px 26px;
      font-size: 0.95rem;
    }

    /* Container & Page Sections */
    .main-wrapper {
      max-width: 1300px;
      margin: 0 auto;
      padding: 28px 24px 64px;
      width: 100%;
      flex: 1;
    }

    .page-section {
      display: none;
      animation: fadeIn 0.3s cubic-bezier(0.25, 1, 0.5, 1);
    }
    .page-section.active {
      display: block;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(8px); }
      to { opacity: 1; transform: translateY(0); }
    }

    /* Editorial Apple Header */
    .section-eyebrow {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 16px;
      margin-bottom: 24px;
      padding-bottom: 16px;
      border-bottom: 1px solid rgba(0, 0, 0, 0.07);
    }

    .section-title-wrap {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }

    .section-index {
      font-size: 0.72rem;
      font-weight: 700;
      color: var(--primary);
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }

    .section-title {
      font-size: 2rem;
      font-weight: 800;
      letter-spacing: -0.035em;
      line-height: 1.15;
      color: var(--text);
    }

    .section-desc {
      font-size: 0.92rem;
      color: var(--text-muted);
    }

    /* Frosted Glass Card */
    .cyber-card {
      background: var(--surface);
      backdrop-filter: var(--glass-blur);
      -webkit-backdrop-filter: var(--glass-blur);
      border: 1px solid var(--border-glass);
      border-radius: var(--radius-lg);
      padding: 26px;
      position: relative;
      margin-bottom: 24px;
      box-shadow: var(--glass-shadow);
    }

    .cyber-card::before, .cyber-card::after {
      content: none;
    }

    /* Dark Smoked Glass Hero Override */
    .cyber-card[style*="background: #09090b"] {
      background: linear-gradient(135deg, rgba(28, 28, 30, 0.92), rgba(44, 44, 46, 0.88)) !important;
      backdrop-filter: blur(30px) saturate(180%) !important;
      -webkit-backdrop-filter: blur(30px) saturate(180%) !important;
      border: 1px solid rgba(255, 255, 255, 0.18) !important;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.22) !important;
      color: #ffffff !important;
    }

    /* Map Layout */
    .map-grid-container {
      display: grid;
      grid-template-columns: 1.2fr 0.8fr;
      gap: 20px;
      align-items: start;
    }

    @media (max-width: 960px) {
      .map-grid-container {
        grid-template-columns: 1fr;
      }
    }

    #map-viewport {
      height: 480px;
      width: 100%;
      border-radius: var(--radius-lg);
      border: 1px solid rgba(255, 255, 255, 0.85);
      box-shadow: 0 12px 36px rgba(0, 0, 0, 0.08);
      z-index: 10;
    }

    .map-controls-panel {
      background: var(--surface);
      backdrop-filter: var(--glass-blur);
      -webkit-backdrop-filter: var(--glass-blur);
      border: 1px solid var(--border-glass);
      border-radius: var(--radius-lg);
      box-shadow: var(--glass-shadow);
      padding: 22px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    /* Donoro 90-Day Tracker Hub (Dark Smoked Titanium Glass) */
    .donoro-hero-card {
      background: linear-gradient(135deg, rgba(28, 28, 30, 0.94), rgba(40, 40, 45, 0.90));
      backdrop-filter: blur(30px) saturate(180%);
      -webkit-backdrop-filter: blur(30px) saturate(180%);
      color: white;
      border-radius: var(--radius-lg);
      padding: 32px;
      position: relative;
      overflow: hidden;
      margin-bottom: 24px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.18);
    }

    .donoro-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: rgba(255, 59, 48, 0.18);
      color: #ff6961;
      border: 1px solid rgba(255, 59, 48, 0.35);
      padding: 5px 12px;
      border-radius: var(--radius-full);
      font-size: 0.75rem;
      font-weight: 700;
      margin-bottom: 16px;
    }

    .donoro-grid-2col {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 24px;
      align-items: center;
    }

    @media (max-width: 768px) {
      .donoro-grid-2col {
        grid-template-columns: 1fr;
      }
    }

    .cooldown-gauge-circle {
      width: 168px;
      height: 168px;
      border-radius: 50%;
      border: 9px solid rgba(255, 255, 255, 0.1);
      border-top-color: var(--accent);
      background: rgba(0, 0, 0, 0.25);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      margin: 0 auto;
      text-align: center;
      transition: all 0.5s ease;
    }

    .cooldown-days-large {
      font-size: 2.8rem;
      font-weight: 800;
      line-height: 1;
      letter-spacing: -0.04em;
    }

    .recovery-phase-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 11px 14px;
      background: rgba(255, 255, 255, 0.06);
      border-radius: 14px;
      margin-bottom: 8px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      font-size: 0.85rem;
    }

    /* Focused Search Matrix */
    .search-matrix-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 14px;
      margin-bottom: 16px;
    }

    .field-label {
      font-size: 0.73rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--text-muted);
      margin-bottom: 6px;
      display: block;
    }

    .input-box, .select-box {
      width: 100%;
      padding: 10px 14px;
      border: 1px solid rgba(0, 0, 0, 0.10);
      border-radius: var(--radius-sm);
      font-family: inherit;
      font-size: 0.9rem;
      background: rgba(255, 255, 255, 0.82);
      color: var(--text);
      outline: none;
      transition: all 0.2s ease;
    }
    .input-box:focus, .select-box:focus {
      background: #ffffff;
      border-color: var(--apple-blue);
      box-shadow: 0 0 0 4px rgba(0, 122, 255, 0.16);
    }

    /* Dispatch Notification Banner */
    .dispatch-banner {
      background: rgba(255, 59, 48, 0.08);
      backdrop-filter: blur(18px);
      border: 1px solid rgba(255, 59, 48, 0.22);
      border-left: 5px solid var(--primary);
      padding: 18px 22px;
      border-radius: var(--radius-md);
      margin-bottom: 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
    }

    .dispatch-tag {
      font-size: 0.72rem;
      font-weight: 800;
      color: var(--primary);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      display: inline-block;
      margin-bottom: 4px;
    }

    /* Donor Card (Frosted Glass Tile) */
    .donor-card {
      background: var(--surface);
      backdrop-filter: var(--glass-blur);
      -webkit-backdrop-filter: var(--glass-blur);
      border: 1px solid var(--border-glass);
      border-radius: var(--radius-md);
      box-shadow: var(--glass-shadow);
      padding: 18px 20px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      transition: transform 0.22s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.22s ease;
      position: relative;
    }
    .donor-card:hover {
      transform: translateY(-3px);
      box-shadow: 0 14px 36px rgba(0, 0, 0, 0.09), inset 0 1px 0 rgba(255, 255, 255, 0.95);
    }

    .donor-card-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 12px;
    }

    .blood-badge-square {
      width: 46px;
      height: 46px;
      background: rgba(255, 59, 48, 0.12);
      color: var(--primary);
      border: 1px solid rgba(255, 59, 48, 0.25);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 800;
      font-size: 1.2rem;
      border-radius: 14px;
      flex-shrink: 0;
    }

    .distance-pill {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      background: rgba(0, 122, 255, 0.12);
      color: #007aff;
      border: 1px solid rgba(0, 122, 255, 0.2);
      padding: 3px 9px;
      border-radius: var(--radius-full);
      font-size: 0.72rem;
      font-weight: 700;
    }

    .badge {
      display: inline-block;
      padding: 3px 9px;
      border-radius: 9999px;
      font-size: 0.72rem;
    }

    /* Apple Dynamic Notification Toast */
    .toast-container {
      position: fixed;
      bottom: 24px;
      right: 24px;
      z-index: 300;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .toast {
      background: rgba(28, 28, 30, 0.88);
      backdrop-filter: blur(24px) saturate(180%);
      -webkit-backdrop-filter: blur(24px) saturate(180%);
      color: #ffffff;
      padding: 13px 20px;
      border-radius: 16px;
      font-size: 0.84rem;
      box-shadow: 0 16px 40px rgba(0, 0, 0, 0.25);
      border: 1px solid rgba(255, 255, 255, 0.16);
      border-left: 4px solid var(--primary);
    }

    /* Frosted Glass Modals */
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.35);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      z-index: 200;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.22s ease;
    }
    .modal-backdrop.open {
      opacity: 1;
      pointer-events: auto;
    }

    .modal-box {
      background: rgba(255, 255, 255, 0.86);
      backdrop-filter: blur(32px) saturate(200%);
      -webkit-backdrop-filter: blur(32px) saturate(200%);
      border: 1px solid rgba(255, 255, 255, 0.9);
      border-radius: 24px;
      width: 100%;
      max-width: 530px;
      max-height: 90vh;
      overflow-y: auto;
      padding: 28px;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.18), inset 0 1px 0 rgba(255, 255, 255, 1);
    }

    img.avatar-sm, #profile-avatar, #complete-google-avatar {
      border-radius: 50% !important;
      border: 2px solid rgba(255, 255, 255, 0.9);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    /* Footer */
    .site-footer {
      background: rgba(28, 28, 30, 0.92);
      backdrop-filter: blur(24px);
      color: #a1a1a6;
      padding: 28px 24px;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      font-size: 0.82rem;
    }

    .footer-inner {
      max-width: 1300px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 16px;
    }

    .admin-link-pill {
      color: #ffffff;
      background: rgba(255, 255, 255, 0.1);
      text-decoration: none;
      border: 1px solid rgba(255, 255, 255, 0.18);
      padding: 7px 14px;
      border-radius: 9999px;
      transition: all 0.2s ease;
    }
    .admin-link-pill:hover {
      background: rgba(255, 255, 255, 0.2);
      border-color: var(--primary);
    }

    /* Medical Screening Questionnaire */
    .screening-card {
      background: rgba(255, 255, 255, 0.72);
      border: 1px solid rgba(0, 0, 0, 0.07);
      border-radius: 14px;
      padding: 13px 16px;
      margin-bottom: 10px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
    }
    .screening-q {
      font-size: 0.86rem;
      font-weight: 600;
      color: var(--text);
    }
    .screening-sub {
      font-size: 0.72rem;
      color: var(--text-muted);
      margin-top: 2px;
    }
    .screening-options {
      display: flex;
      gap: 6px;
    }
    .screening-pill-label {
      cursor: pointer;
      font-size: 0.76rem;
      font-weight: 700;
      padding: 6px 13px;
      border-radius: 9999px;
      border: 1px solid rgba(0, 0, 0, 0.1);
      background: rgba(255, 255, 255, 0.9);
      transition: all 0.15s ease;
      user-select: none;
    }
    .screening-pill-input {
      display: none;
    }
    .screening-pill-input:checked + .screening-pill-label.pill-yes {
      background: #34c759;
      border-color: #28a745;
      color: white;
    }
    .screening-pill-input:checked + .screening-pill-label.pill-no {
      background: #ff3b30;
      border-color: #e02e24;
      color: white;
    }

    /* Blood Bank Inventory Map & Monitor */
    .bloodbank-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
      gap: 16px;
      margin-top: 14px;
    }
    .bloodbank-card {
      background: var(--surface);
      backdrop-filter: var(--glass-blur);
      -webkit-backdrop-filter: var(--glass-blur);
      border: 1px solid var(--border-glass);
      border-radius: var(--radius-md);
      box-shadow: var(--glass-shadow);
      padding: 18px;
      position: relative;
      overflow: hidden;
    }
    .bloodbank-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: linear-gradient(90deg, #007aff, #34c759);
    }
    .bloodbank-stock-table {
      width: 100%;
      border-collapse: collapse;
      margin: 10px 0;
      font-size: 0.76rem;
    }
    .bloodbank-stock-table td {
      padding: 5px 6px;
      border-bottom: 1px solid rgba(0, 0, 0, 0.06);
    }
    .stock-badge-low {
      background: rgba(255, 59, 48, 0.14);
      color: #ff3b30;
      font-weight: 700;
      padding: 2px 7px;
      border-radius: 9999px;
    }
    .stock-badge-good {
      background: rgba(52, 199, 89, 0.14);
      color: #248a3d;
      font-weight: 700;
      padding: 2px 7px;
      border-radius: 9999px;
    }

    /* Lifesaver Certificate Modal & Print Styling */
    .certificate-wrap {
      background: #ffffff;
      border: 8px double #b91c1c;
      border-radius: 14px;
      padding: 28px 24px;
      position: relative;
      color: #1d1d1f;
      font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Plus Jakarta Sans", sans-serif;
      text-align: center;
      box-shadow: inset 0 0 20px rgba(185, 28, 28, 0.06);
    }
    .cert-seal {
      width: 72px;
      height: 72px;
      border-radius: 50%;
      border: 2px dashed #b91c1c;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: #fef2f2;
      color: #b91c1c;
      font-weight: 800;
      font-size: 0.68rem;
      text-transform: uppercase;
      margin: 12px auto;
      line-height: 1.1;
    }
    .cert-signatures {
      display: flex;
      justify-content: space-around;
      margin-top: 24px;
      padding-top: 14px;
      border-top: 1px dashed #d4d4d8;
    }
    .cert-sig-line {
      width: 130px;
      border-top: 1px solid #71717a;
      margin-bottom: 4px;
    }

    @media print {
      body * {
        visibility: hidden !important;
      }
      #modal-lifesaver-certificate, #modal-lifesaver-certificate * {
        visibility: visible !important;
      }
      #modal-lifesaver-certificate {
        position: fixed !important;
        left: 0 !important;
        top: 0 !important;
        width: 100vw !important;
        height: 100vh !important;
        background: white !important;
        display: block !important;
        padding: 0 !important;
        margin: 0 !important;
        z-index: 999999 !important;
      }
      #modal-lifesaver-certificate .modal-box {
        max-width: 100% !important;
        width: 100% !important;
        box-shadow: none !important;
        border: none !important;
        padding: 0 !important;
      }
      .no-print {
        display: none !important;
      }
      .certificate-wrap {
        border: 8px double #b91c1c !important;
        box-shadow: none !important;
      }
    }
  </style>`;

const styleStart = indexHtml.indexOf('  <style>');
const styleEnd = indexHtml.indexOf('  </style>') + '  </style>'.length;
indexHtml = indexHtml.slice(0, styleStart) + appleIndexCss + indexHtml.slice(styleEnd);

// Restore clean dark text on the Blood Bank heading (since light glass background is back!)
indexHtml = indexHtml.replace(
  '<h3 class="display" style="font-size: 1.25rem; color: #ffffff; text-shadow: 2px 2px 0 #000;">Hospital Blood Bank Inventory Radar</h3>\n            <p style="font-size: 0.82rem; color: #d4d4d8; margin-top: 2px;">Real-time stock units monitored across certified regional hospital blood transfusion centers.</p>',
  '<h3 class="display" style="font-size: 1.25rem;">Hospital Blood Bank Inventory Radar</h3>\n            <p style="font-size: 0.82rem; color: var(--text-muted); margin-top: 2px;">Real-time stock units monitored across certified regional hospital blood transfusion centers.</p>'
);

fs.writeFileSync(indexPath, indexHtml, 'utf8');
console.log('Updated public/index.html with Apple Liquid Glass UI');

// ============================================================
// 2. MACOS DARK FROSTED GLASS UI FOR public/admin.html
// ============================================================
const adminPath = path.join(baseDir, 'public', 'admin.html');
let adminHtml = fs.readFileSync(adminPath, 'utf8');

adminHtml = adminHtml.replace(
  /<link href="https:\/\/fonts\.googleapis\.com\/css2\?[^"]+" rel="stylesheet">/,
  `<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet">`
);

const appleAdminCss = `  <style>
    :root {
      --bg: #0b0b0f;
      --surface: rgba(28, 28, 34, 0.68);
      --surface-elevated: rgba(44, 44, 52, 0.72);
      --border: rgba(255, 255, 255, 0.11);
      --border-highlight: rgba(255, 255, 255, 0.22);
      --primary: #ff3b30;
      --primary-hover: #ff5147;
      --text: #f5f5f7;
      --text-muted: #a1a1a6;
      --text-dim: #6e6e73;
      --success: #34c759;
      --warning: #ff9f0a;
      --info: #0a84ff;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      background-color: var(--bg);
      color: var(--text);
      font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", "Plus Jakarta Sans", sans-serif;
      -webkit-font-smoothing: antialiased;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      overflow-x: hidden;
      background-image:
        radial-gradient(at 15% 10%, rgba(255, 59, 48, 0.14) 0px, transparent 48%),
        radial-gradient(at 85% 15%, rgba(10, 132, 255, 0.14) 0px, transparent 48%),
        radial-gradient(at 50% 85%, rgba(191, 90, 242, 0.10) 0px, transparent 55%);
      background-attachment: fixed;
    }

    .mono { font-family: "SF Mono", "JetBrains Mono", ui-monospace, monospace; }
    .display { font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Plus Jakarta Sans", sans-serif; letter-spacing: -0.025em; }

    /* Top Telemetry Header */
    .telemetry-bar {
      background: rgba(15, 15, 18, 0.85);
      backdrop-filter: blur(20px);
      border-bottom: 1px solid var(--border);
      padding: 8px 24px;
      font-size: 0.72rem;
      color: var(--text-muted);
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 10px;
    }

    .status-pulse-dot {
      display: inline-block;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--success);
      box-shadow: 0 0 10px rgba(52, 199, 89, 0.8);
      margin-right: 6px;
      animation: pulse 2.2s infinite ease-in-out;
    }

    @keyframes pulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.45; transform: scale(0.85); }
    }

    /* Admin Navbar (macOS Frosted Toolbar) */
    .admin-navbar {
      background: rgba(24, 24, 29, 0.72);
      backdrop-filter: blur(28px) saturate(180%);
      -webkit-backdrop-filter: blur(28px) saturate(180%);
      border-bottom: 1px solid var(--border);
      padding: 14px 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 12px;
      position: sticky;
      top: 0;
      z-index: 90;
    }

    .brand-group {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .brand-badge {
      background: linear-gradient(135deg, #ff3b30, #ff2d55);
      color: white;
      font-size: 0.7rem;
      font-weight: 700;
      padding: 4px 10px;
      border-radius: 9999px;
    }

    .brand-title {
      font-size: 1.2rem;
      font-weight: 800;
      letter-spacing: -0.03em;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      font-size: 0.83rem;
      font-weight: 600;
      padding: 8px 16px;
      border-radius: 9999px;
      cursor: pointer;
      transition: all 0.2s cubic-bezier(0.25, 1, 0.5, 1);
      text-decoration: none;
      border: 1px solid transparent;
      font-family: inherit;
    }
    .btn:active {
      transform: scale(0.97);
    }

    .btn-primary {
      background: linear-gradient(180deg, #ff453a 0%, #ff2d55 100%);
      color: white;
      box-shadow: 0 4px 16px rgba(255, 59, 48, 0.3);
    }
    .btn-primary:hover {
      filter: brightness(1.06);
      box-shadow: 0 6px 22px rgba(255, 59, 48, 0.42);
    }

    .btn-secondary {
      background: rgba(255, 255, 255, 0.10);
      color: var(--text);
      border-color: rgba(255, 255, 255, 0.14);
    }
    .btn-secondary:hover {
      background: rgba(255, 255, 255, 0.18);
    }

    .btn-danger {
      background: rgba(255, 59, 48, 0.16);
      color: #ff6961;
      border-color: rgba(255, 59, 48, 0.3);
    }
    .btn-danger:hover {
      background: #ff3b30;
      color: white;
    }

    .btn-sm {
      padding: 6px 12px;
      font-size: 0.76rem;
    }

    /* Layout */
    .container {
      max-width: 1300px;
      margin: 0 auto;
      padding: 26px 24px 64px;
      width: 100%;
      flex: 1;
    }

    /* Auth Gate Screen */
    .auth-gate {
      max-width: 440px;
      margin: 60px auto;
      background: var(--surface);
      backdrop-filter: blur(28px) saturate(180%);
      -webkit-backdrop-filter: blur(28px) saturate(180%);
      border: 1px solid var(--border-highlight);
      border-radius: 24px;
      padding: 34px;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.12);
      position: relative;
    }

    .auth-gate::before {
      content: none;
    }

    .input-field {
      width: 100%;
      background: rgba(0, 0, 0, 0.35);
      border: 1px solid var(--border);
      color: var(--text);
      padding: 10px 14px;
      border-radius: 12px;
      font-family: inherit;
      font-size: 0.9rem;
      outline: none;
      transition: all 0.2s ease;
    }
    .input-field:focus {
      border-color: var(--info);
      box-shadow: 0 0 0 4px rgba(10, 132, 255, 0.2);
    }

    /* Navigation Tabs (Apple Segmented Pill Bar) */
    .admin-nav {
      display: inline-flex;
      gap: 4px;
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid var(--border);
      border-radius: 9999px;
      padding: 4px;
      margin-bottom: 24px;
      overflow-x: auto;
      max-width: 100%;
    }

    .nav-tab {
      padding: 9px 16px;
      background: none;
      border: none;
      border-radius: 9999px;
      color: var(--text-muted);
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s cubic-bezier(0.25, 1, 0.5, 1);
      white-space: nowrap;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .nav-tab:hover {
      color: var(--text);
    }
    .nav-tab.active {
      color: #ffffff;
      background: rgba(255, 255, 255, 0.16);
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.18);
    }

    /* Frosted Glass Cards */
    .card {
      background: var(--surface);
      backdrop-filter: blur(24px) saturate(180%);
      -webkit-backdrop-filter: blur(24px) saturate(180%);
      border: 1px solid var(--border);
      border-radius: 22px;
      padding: 24px;
      margin-bottom: 24px;
      box-shadow: 0 12px 36px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.08);
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 18px;
      flex-wrap: wrap;
      gap: 12px;
    }

    .card-title {
      font-size: 1.15rem;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    /* KPI Metrics Grid */
    .kpi-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 16px;
      margin-bottom: 24px;
    }

    .kpi-box {
      background: var(--surface);
      backdrop-filter: blur(24px) saturate(180%);
      -webkit-backdrop-filter: blur(24px) saturate(180%);
      border: 1px solid var(--border);
      border-radius: 20px;
      padding: 20px;
      position: relative;
      box-shadow: 0 8px 28px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.08);
    }

    .kpi-label {
      font-size: 0.72rem;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin-bottom: 6px;
    }

    .kpi-value {
      font-size: 2rem;
      font-weight: 800;
      color: var(--text);
      line-height: 1.1;
    }

    /* Coverage Grid */
    .coverage-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(115px, 1fr));
      gap: 12px;
      margin-bottom: 24px;
    }

    .coverage-card {
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 14px;
      text-align: center;
      border-top: 3px solid var(--border);
    }
    .coverage-card.healthy { border-top-color: var(--success); }
    .coverage-card.warning { border-top-color: var(--warning); }
    .coverage-card.danger { border-top-color: var(--primary); }

    .coverage-blood-group {
      font-size: 1.4rem;
      font-weight: 800;
      color: var(--text);
    }

    /* Table Styles */
    .table-container {
      overflow-x: auto;
      border: 1px solid var(--border);
      border-radius: 16px;
      background: rgba(0, 0, 0, 0.22);
    }

    table {
      width: 100%;
      border-collapse: collapse;
      text-align: left;
      font-size: 0.85rem;
    }

    th {
      background: rgba(255, 255, 255, 0.04);
      padding: 12px 16px;
      font-weight: 700;
      color: var(--text-muted);
      border-bottom: 1px solid var(--border);
      text-transform: uppercase;
      font-size: 0.72rem;
      letter-spacing: 0.05em;
    }

    td {
      padding: 14px 16px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
      vertical-align: middle;
    }

    tr:hover td {
      background: rgba(255, 255, 255, 0.03);
    }

    .badge {
      display: inline-flex;
      align-items: center;
      padding: 3px 10px;
      border-radius: 9999px;
      font-size: 0.72rem;
      font-weight: 700;
    }
    .badge-verified { background: rgba(52, 199, 89, 0.16); color: #34c759; border: 1px solid rgba(52, 199, 89, 0.28); }
    .badge-unverified { background: rgba(255, 159, 10, 0.16); color: #ff9f0a; border: 1px solid rgba(255, 159, 10, 0.28); }
    .badge-admin { background: rgba(255, 59, 48, 0.18); color: #ff6961; border: 1px solid rgba(255, 59, 48, 0.3); }
    .badge-google { background: rgba(10, 132, 255, 0.16); color: #64d2ff; border: 1px solid rgba(10, 132, 255, 0.28); }
    .badge-email { background: rgba(255, 255, 255, 0.10); color: #e5e5ea; border: 1px solid rgba(255, 255, 255, 0.16); }

    .avatar-sm {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      border: 1px solid rgba(255, 255, 255, 0.22);
      object-fit: cover;
    }

    .toast-container {
      position: fixed;
      bottom: 20px;
      right: 20px;
      z-index: 9999;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .toast {
      background: rgba(28, 28, 30, 0.88);
      backdrop-filter: blur(24px);
      color: white;
      border: 1px solid rgba(255, 255, 255, 0.18);
      border-left: 4px solid var(--primary);
      padding: 12px 18px;
      border-radius: 16px;
      font-size: 0.84rem;
      box-shadow: 0 16px 36px rgba(0, 0, 0, 0.45);
    }
  </style>`;

const adminStyleStart = adminHtml.indexOf('  <style>');
const adminStyleEnd = adminHtml.indexOf('  </style>') + '  </style>'.length;
adminHtml = adminHtml.slice(0, adminStyleStart) + appleAdminCss + adminHtml.slice(adminStyleEnd);

fs.writeFileSync(adminPath, adminHtml, 'utf8');
console.log('Updated public/admin.html with macOS Dark Frosted Glass UI');

// Sync to root index.html and admin.html
fs.copyFileSync(indexPath, path.join(baseDir, 'index.html'));
fs.copyFileSync(adminPath, path.join(baseDir, 'admin.html'));
console.log('Synced to root index.html and admin.html');
