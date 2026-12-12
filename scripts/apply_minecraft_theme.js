const fs = require('fs');
const path = require('path');

const baseDir = path.join(__dirname, '..');

// ============================================================
// 1. MINECRAFT THEME FOR public/index.html
// ============================================================
const indexPath = path.join(baseDir, 'public', 'index.html');
let indexHtml = fs.readFileSync(indexPath, 'utf8');

// Replace Google Fonts link
indexHtml = indexHtml.replace(
  /<link href="https:\/\/fonts\.googleapis\.com\/css2\?family=JetBrains\+Mono[^"]+" rel="stylesheet">/,
  `<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700;800&family=Press+Start+2P&family=Silkscreen:wght@400;700&display=swap" rel="stylesheet">`
);

const newIndexCss = `  <style>
    :root {
      --bg: #1f1914;
      --surface: #c6c6c6;
      --surface-subtle: #b0b0b0;
      --surface-dark: #8b8b8b;
      --border: #555555;
      --border-light: #ffffff;
      --border-dark: #000000;
      --primary: #d92626;
      --primary-hover: #ef4444;
      --accent: #ff3333;
      --grass: #5b8731;
      --grass-hover: #6fa33c;
      --emerald: #17dd62;
      --gold: #ffaa00;
      --diamond: #38bdf8;
      --text: #1b1b1b;
      --text-muted: #3b3b3b;
      --text-dim: #52525b;
      --success: #15803d;
      --success-light: #bbf7d0;
      --warning: #b45309;
      --warning-light: #fef08a;
      --info: #0369a1;
      --info-light: #bae6fd;
      --radius-sm: 0px;
      --radius-md: 0px;
      --radius-lg: 0px;
      --radius-full: 0px;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      background-color: #1e1813;
      color: var(--text);
      font-family: 'Silkscreen', 'JetBrains Mono', monospace;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      /* Pixelated Minecraft Dirt & Stone Grid Texture */
      background-image:
        linear-gradient(45deg, rgba(0,0,0,0.14) 25%, transparent 25%),
        linear-gradient(-45deg, rgba(0,0,0,0.14) 25%, transparent 25%),
        linear-gradient(45deg, transparent 75%, rgba(255,255,255,0.03) 75%),
        linear-gradient(-45deg, transparent 75%, rgba(255,255,255,0.03) 75%);
      background-size: 32px 32px;
      background-position: 0 0, 0 16px, 16px -16px, -16px 0;
      image-rendering: pixelated;
    }

    .mono { font-family: 'JetBrains Mono', monospace; }
    .display { font-family: 'Silkscreen', 'Press Start 2P', monospace; }

    /* Minecraft 3D Bevel Helpers */
    .mc-panel {
      background: var(--surface);
      border: 3px solid #000000;
      box-shadow: inset 3px 3px 0 #ffffff, inset -3px -3px 0 #555555, 0 6px 0 rgba(0,0,0,0.45);
    }

    /* Telemetry Top Bar (Minecraft Server MOTD / Boss Bar) */
    .telemetry-bar {
      background: #111111;
      color: #e4e4e7;
      padding: 8px 20px;
      font-size: 0.72rem;
      border-bottom: 3px solid #000000;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 12px;
      z-index: 100;
      font-family: 'Silkscreen', monospace;
    }

    .telemetry-left {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .status-pulse-dot {
      display: inline-block;
      width: 10px;
      height: 10px;
      border-radius: 0px;
      background: #17dd62;
      border: 2px solid #000;
      box-shadow: 0 0 8px #17dd62;
      animation: pulseDot 1.6s infinite steps(2);
    }
    @keyframes pulseDot {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.35; }
    }

    .telemetry-right {
      display: flex;
      align-items: center;
      gap: 16px;
      color: #a1a1aa;
    }

    .telemetry-tag {
      background: #2b2b2b;
      border: 2px solid #000;
      box-shadow: inset 2px 2px 0 #4a4a4a, inset -2px -2px 0 #141414;
      padding: 2px 8px;
      color: #ffff55;
    }

    /* Main Navigation (Stone Brick + Grass Trim) */
    .navbar {
      background: #363636;
      border-bottom: 4px solid var(--grass);
      box-shadow: 0 4px 0 #000000;
      position: sticky;
      top: 0;
      z-index: 90;
    }

    .nav-container {
      max-width: 1300px;
      margin: 0 auto;
      padding: 12px 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      flex-wrap: wrap;
    }

    .logo-area {
      display: flex;
      align-items: center;
      gap: 12px;
      cursor: pointer;
      text-decoration: none;
      color: #ffffff;
    }

    .logo-symbol {
      width: 38px;
      height: 38px;
      background: var(--primary);
      color: white;
      border: 2px solid #000000;
      box-shadow: inset 3px 3px 0 #ff7b7b, inset -3px -3px 0 #7f1d1d;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: 'Press Start 2P', monospace;
      font-weight: 800;
      font-size: 0.78rem;
      text-shadow: 2px 2px 0 #000;
    }

    .logo-text {
      font-family: 'Press Start 2P', monospace;
      font-size: 1.05rem;
      font-weight: 800;
      letter-spacing: 0px;
      color: #ffffff;
      text-shadow: 3px 3px 0 #000000;
    }

    .logo-text span {
      color: #ff5555;
    }

    .nav-menu {
      display: flex;
      align-items: center;
      gap: 6px;
      list-style: none;
      flex-wrap: wrap;
    }

    .nav-link {
      padding: 8px 12px;
      font-size: 0.78rem;
      font-weight: 700;
      color: #e4e4e7;
      background: #4b4b4b;
      border: 2px solid #000000;
      box-shadow: inset 2px 2px 0 #6e6e6e, inset -2px -2px 0 #2b2b2b;
      cursor: pointer;
      transition: transform 0.08s ease;
      display: flex;
      align-items: center;
      gap: 6px;
      text-decoration: none;
      text-shadow: 1px 1px 0 #000;
    }

    .nav-link:hover {
      background: #5c5c5c;
      color: #ffffff;
    }

    .nav-link.active {
      color: #ffffff;
      background: var(--grass);
      box-shadow: inset 2px 2px 0 #8cc456, inset -2px -2px 0 #39571d;
    }

    .nav-counter {
      background: var(--primary);
      color: white;
      font-size: 0.68rem;
      padding: 1px 6px;
      border: 2px solid #000;
      font-weight: 800;
    }

    /* Minecraft 3D Pixel Buttons */
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      font-family: 'Silkscreen', monospace;
      font-weight: 700;
      font-size: 0.78rem;
      padding: 9px 16px;
      border-radius: 0px;
      border: 2px solid #000000;
      box-shadow: inset 3px 3px 0 rgba(255,255,255,0.42), inset -3px -3px 0 rgba(0,0,0,0.42);
      cursor: pointer;
      transition: transform 0.06s ease, filter 0.1s ease;
      text-decoration: none;
      white-space: nowrap;
      text-shadow: 1px 1px 0 rgba(0,0,0,0.55);
    }
    .btn:active {
      transform: translateY(2px);
      box-shadow: inset 2px 2px 0 rgba(0,0,0,0.4), inset -2px -2px 0 rgba(255,255,255,0.2);
    }

    .btn-primary {
      background: var(--grass);
      color: #ffffff;
    }
    .btn-primary:hover {
      background: var(--grass-hover);
    }

    .btn-crimson {
      background: var(--primary);
      color: #ffffff;
    }
    .btn-crimson:hover {
      background: var(--primary-hover);
    }

    .btn-outline {
      background: #d4d4d8;
      color: #18181b;
      text-shadow: 1px 1px 0 #ffffff;
    }
    .btn-outline:hover {
      background: #e4e4e7;
    }

    .btn-secondary {
      background: #8b8b8b;
      color: #ffffff;
    }
    .btn-secondary:hover {
      background: #9f9f9f;
    }

    .btn-google {
      background: #ffffff;
      color: #1f2937;
      border: 2px solid #000000;
      box-shadow: inset 3px 3px 0 #ffffff, inset -3px -3px 0 #b0b0b0;
      font-weight: 700;
      padding: 8px 14px;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 0.78rem;
      text-shadow: none;
    }
    .btn-google:hover {
      background: #f3f4f6;
    }

    .btn-sm {
      padding: 6px 10px;
      font-size: 0.72rem;
    }
    .btn-lg {
      padding: 12px 24px;
      font-size: 0.9rem;
    }

    /* Container & Page Sections */
    .main-wrapper {
      max-width: 1300px;
      margin: 0 auto;
      padding: 28px 20px 60px;
      width: 100%;
      flex: 1;
    }

    .page-section {
      display: none;
      animation: fadeIn 0.2s steps(4);
    }
    .page-section.active {
      display: block;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(4px); }
      to { opacity: 1; transform: translateY(0); }
    }

    /* Section Header on World Background */
    .section-eyebrow {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 16px;
      margin-bottom: 22px;
      background: rgba(0, 0, 0, 0.55);
      border: 3px solid #000000;
      box-shadow: inset 2px 2px 0 #4a4a4a, inset -2px -2px 0 #181818;
      padding: 16px 20px;
    }

    .section-title-wrap {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .section-index {
      font-size: 0.72rem;
      font-weight: 800;
      color: #ffff55;
      letter-spacing: 1px;
      text-shadow: 2px 2px 0 #000;
    }

    .section-title {
      font-family: 'Press Start 2P', monospace;
      font-size: 1.25rem;
      font-weight: 800;
      color: #ffffff;
      line-height: 1.45;
      text-shadow: 3px 3px 0 #000000;
    }

    .section-desc {
      font-size: 0.82rem;
      color: #d4d4d8;
      font-family: 'JetBrains Mono', monospace;
    }

    /* Minecraft Inventory GUI Card Frame */
    .cyber-card {
      background: var(--surface);
      border: 3px solid #000000;
      box-shadow: inset 4px 4px 0 #ffffff, inset -4px -4px 0 #555555, 0 6px 0 rgba(0,0,0,0.45);
      padding: 24px;
      position: relative;
      margin-bottom: 24px;
      color: var(--text);
    }

    .cyber-card::before, .cyber-card::after {
      content: '■';
      position: absolute;
      font-family: 'Silkscreen', monospace;
      color: #555555;
      font-size: 10px;
      line-height: 1;
    }
    .cyber-card::before { top: 8px; left: 8px; }
    .cyber-card::after { bottom: 8px; right: 8px; }

    /* Obsidian Hero Override */
    .cyber-card[style*="background: #09090b"] {
      background: #1a1523 !important;
      border: 3px solid #000000 !important;
      box-shadow: inset 4px 4px 0 #453659, inset -4px -4px 0 #0d0a12, 0 6px 0 rgba(0,0,0,0.55) !important;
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
      border: 6px solid #7d5a36;
      outline: 3px solid #000000;
      box-shadow: inset 0 0 0 3px #4e361e, 0 6px 0 rgba(0,0,0,0.45);
      z-index: 10;
    }

    .map-controls-panel {
      background: var(--surface);
      border: 3px solid #000000;
      box-shadow: inset 4px 4px 0 #ffffff, inset -4px -4px 0 #555555, 0 6px 0 rgba(0,0,0,0.45);
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    /* Donoro 90-Day Tracker Hub (Netherite / Redstone Altar) */
    .donoro-hero-card {
      background: #1a1421;
      color: white;
      border: 3px solid #000000;
      box-shadow: inset 4px 4px 0 #48385c, inset -4px -4px 0 #0c0910, 0 6px 0 rgba(0,0,0,0.55);
      padding: 32px;
      position: relative;
      overflow: hidden;
      margin-bottom: 24px;
    }

    .donoro-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: #450a0a;
      color: #fca5a5;
      border: 2px solid #000000;
      box-shadow: inset 2px 2px 0 #7f1d1d, inset -2px -2px 0 #260505;
      padding: 5px 12px;
      font-size: 0.72rem;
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
      width: 170px;
      height: 170px;
      border-radius: 0px;
      border: 8px solid #2e2538;
      border-top-color: var(--accent);
      background: #0f0b14;
      box-shadow: 0 0 0 3px #000000, inset 0 0 0 3px #000000;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      margin: 0 auto;
      text-align: center;
      transition: all 0.3s steps(4);
    }

    .cooldown-days-large {
      font-family: 'Press Start 2P', monospace;
      font-size: 2.2rem;
      font-weight: 800;
      line-height: 1.2;
      text-shadow: 3px 3px 0 #000;
    }

    .recovery-phase-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 14px;
      background: #272030;
      margin-bottom: 8px;
      border: 2px solid #000000;
      box-shadow: inset 2px 2px 0 #3f344d, inset -2px -2px 0 #16111c;
      font-size: 0.8rem;
      font-family: 'JetBrains Mono', monospace;
    }

    /* Focused Search Matrix */
    .search-matrix-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 14px;
      margin-bottom: 16px;
    }

    .field-label {
      font-family: 'Silkscreen', monospace;
      font-size: 0.72rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: #27272a;
      margin-bottom: 5px;
      display: block;
    }

    .input-box, .select-box {
      width: 100%;
      padding: 9px 12px;
      border: 2px solid #000000;
      box-shadow: inset 2px 2px 0 #09090b, inset -2px -2px 0 #3f3f46;
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.88rem;
      background: #141414;
      color: #ffffff;
      outline: none;
    }
    .input-box::placeholder {
      color: #71717a;
    }
    .input-box:focus, .select-box:focus {
      border-color: var(--emerald);
    }

    /* Dispatch Notification Banner */
    .dispatch-banner {
      background: #450a0a;
      color: #ffffff;
      border: 3px solid #000000;
      box-shadow: inset 3px 3px 0 #991b1b, inset -3px -3px 0 #2b0404, 0 5px 0 rgba(0,0,0,0.4);
      padding: 16px 20px;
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
      color: #ffff55;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      display: inline-block;
      margin-bottom: 4px;
    }

    /* Donor Card (Minecraft Chest Slot Card) */
    .donor-card {
      background: var(--surface);
      border: 3px solid #000000;
      box-shadow: inset 4px 4px 0 #ffffff, inset -4px -4px 0 #555555, 0 5px 0 rgba(0,0,0,0.4);
      padding: 16px 18px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      transition: transform 0.1s ease;
      position: relative;
      color: var(--text);
    }
    .donor-card:hover {
      transform: translateY(-2px);
    }

    .donor-card-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 12px;
    }

    /* Minecraft Inventory Slot Badge */
    .blood-badge-square {
      width: 48px;
      height: 48px;
      background: #8b8b8b;
      color: #ff2a2a;
      border: 2px solid #000000;
      box-shadow: inset 3px 3px 0 #373737, inset -3px -3px 0 #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: 'Press Start 2P', monospace;
      font-weight: 800;
      font-size: 0.9rem;
      text-shadow: 2px 2px 0 #000000;
      flex-shrink: 0;
    }

    .distance-pill {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      background: #1e3a8a;
      color: #ffffff;
      border: 2px solid #000000;
      padding: 2px 7px;
      font-size: 0.7rem;
      font-weight: 700;
    }

    .badge {
      display: inline-block;
      padding: 3px 8px;
      border: 2px solid #000000;
      font-family: 'Silkscreen', monospace;
      font-size: 0.72rem;
    }

    /* Minecraft "Advancement Made!" Toast */
    .toast-container {
      position: fixed;
      bottom: 24px;
      right: 24px;
      z-index: 300;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .toast {
      background: #212121;
      color: #ffff55;
      padding: 14px 18px;
      border: 3px solid #000000;
      box-shadow: inset 3px 3px 0 #555555, inset -3px -3px 0 #111111, 0 6px 0 rgba(0,0,0,0.6);
      font-family: 'Silkscreen', monospace;
      font-size: 0.78rem;
      max-width: 380px;
    }

    /* Modals */
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.72);
      z-index: 200;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.15s ease;
    }
    .modal-backdrop.open {
      opacity: 1;
      pointer-events: auto;
    }

    .modal-box {
      background: var(--surface);
      border: 3px solid #000000;
      box-shadow: inset 4px 4px 0 #ffffff, inset -4px -4px 0 #555555, 0 12px 0 rgba(0,0,0,0.65);
      width: 100%;
      max-width: 540px;
      max-height: 90vh;
      overflow-y: auto;
      padding: 26px;
      color: var(--text);
    }

    /* Pixel Avatars */
    img.avatar-sm, #profile-avatar, #complete-google-avatar {
      border-radius: 0px !important;
      border: 2px solid #000000;
      background: #8b8b8b;
    }

    /* Footer (Bedrock Base) */
    .site-footer {
      background: #141414;
      color: #a1a1aa;
      padding: 26px 20px;
      border-top: 4px solid #000000;
      box-shadow: inset 0 4px 0 #2e2e2e;
      font-size: 0.78rem;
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
      color: #ffff55;
      background: #2b2b2b;
      text-decoration: none;
      border: 2px solid #000000;
      box-shadow: inset 2px 2px 0 #555555, inset -2px -2px 0 #141414;
      padding: 7px 14px;
      display: inline-block;
    }
    .admin-link-pill:hover {
      background: var(--grass);
      color: #ffffff;
    }

    /* Medical Screening Questionnaire */
    .screening-card {
      background: #b0b0b0;
      border: 2px solid #000000;
      box-shadow: inset 2px 2px 0 #e4e4e7, inset -2px -2px 0 #666666;
      padding: 12px 14px;
      margin-bottom: 10px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
    }
    .screening-q {
      font-size: 0.82rem;
      font-weight: 700;
      color: #18181b;
    }
    .screening-sub {
      font-size: 0.72rem;
      color: #3f3f46;
      font-family: 'JetBrains Mono', monospace;
      margin-top: 2px;
    }
    .screening-options {
      display: flex;
      gap: 6px;
    }
    .screening-pill-label {
      cursor: pointer;
      font-family: 'Silkscreen', monospace;
      font-size: 0.74rem;
      font-weight: 700;
      padding: 6px 12px;
      border: 2px solid #000000;
      background: #8b8b8b;
      color: #ffffff;
      box-shadow: inset 2px 2px 0 #b4b4b4, inset -2px -2px 0 #555555;
      user-select: none;
    }
    .screening-pill-input {
      display: none;
    }
    .screening-pill-input:checked + .screening-pill-label.pill-yes {
      background: var(--grass);
      box-shadow: inset 2px 2px 0 #8cc456, inset -2px -2px 0 #39571d;
      color: white;
    }
    .screening-pill-input:checked + .screening-pill-label.pill-no {
      background: var(--primary);
      box-shadow: inset 2px 2px 0 #ff7b7b, inset -2px -2px 0 #7f1d1d;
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
      border: 3px solid #000000;
      box-shadow: inset 4px 4px 0 #ffffff, inset -4px -4px 0 #555555, 0 5px 0 rgba(0,0,0,0.45);
      padding: 16px;
      position: relative;
    }
    .bloodbank-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 5px;
      background: #0284c7;
    }
    .bloodbank-stock-table {
      width: 100%;
      border-collapse: collapse;
      margin: 10px 0;
      font-size: 0.74rem;
    }
    .bloodbank-stock-table td {
      padding: 5px 6px;
      border-bottom: 2px solid #8b8b8b;
    }
    .stock-badge-low {
      background: #dc2626;
      color: #ffffff;
      border: 1px solid #000;
      font-weight: 800;
      padding: 2px 6px;
    }
    .stock-badge-good {
      background: #15803d;
      color: #ffffff;
      border: 1px solid #000;
      font-weight: 800;
      padding: 2px 6px;
    }

    /* Lifesaver Certificate Modal & Print Styling */
    .certificate-wrap {
      background: #fffbeb;
      border: 8px double #b91c1c;
      padding: 28px 24px;
      position: relative;
      color: #09090b;
      font-family: 'Silkscreen', 'JetBrains Mono', monospace;
      text-align: center;
      box-shadow: inset 0 0 0 3px #000000;
    }
    .cert-seal {
      width: 78px;
      height: 78px;
      border: 3px solid #000000;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: #fef2f2;
      color: #b91c1c;
      font-family: 'Press Start 2P', monospace;
      font-weight: 800;
      font-size: 0.52rem;
      text-transform: uppercase;
      margin: 12px auto;
      line-height: 1.4;
    }
    .cert-signatures {
      display: flex;
      justify-content: space-around;
      margin-top: 24px;
      padding-top: 14px;
      border-top: 2px dashed #71717a;
    }
    .cert-sig-line {
      width: 130px;
      border-top: 2px solid #000000;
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
if (styleStart === -1 || styleEnd === -1) {
  throw new Error('Could not find <style> block in public/index.html');
}
indexHtml = indexHtml.slice(0, styleStart) + newIndexCss + indexHtml.slice(styleEnd);

// Also update the white-background Blood Bank heading text on dark background so it's readable!
indexHtml = indexHtml.replace(
  '<h3 class="display" style="font-size: 1.25rem;">Hospital Blood Bank Inventory Radar</h3>\n            <p style="font-size: 0.82rem; color: var(--text-muted); margin-top: 2px;">Real-time stock units monitored across certified regional hospital blood transfusion centers.</p>',
  '<h3 class="display" style="font-size: 1.25rem; color: #ffffff; text-shadow: 2px 2px 0 #000;">Hospital Blood Bank Inventory Radar</h3>\n            <p style="font-size: 0.82rem; color: #d4d4d8; margin-top: 2px;">Real-time stock units monitored across certified regional hospital blood transfusion centers.</p>'
);

fs.writeFileSync(indexPath, indexHtml, 'utf8');
console.log('Updated public/index.html with Minecraft theme');

// ============================================================
// 2. MINECRAFT COMMAND BLOCK THEME FOR public/admin.html
// ============================================================
const adminPath = path.join(baseDir, 'public', 'admin.html');
let adminHtml = fs.readFileSync(adminPath, 'utf8');

adminHtml = adminHtml.replace(
  /<link href="https:\/\/fonts\.googleapis\.com\/css2\?family=JetBrains\+Mono[^"]+" rel="stylesheet">/,
  `<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700;800&family=Press+Start+2P&family=Silkscreen:wght@400;700&display=swap" rel="stylesheet">`
);

// Replace root variables & key styles in admin.html
const adminStyleStart = adminHtml.indexOf('  <style>');
const adminStyleEnd = adminHtml.indexOf('  </style>') + '  </style>'.length;
if (adminStyleStart === -1 || adminStyleEnd === -1) {
  throw new Error('Could not find <style> block in public/admin.html');
}

// Read original admin CSS to keep any classes we don't rewrite, or rewrite cleanly
const newAdminCss = `  <style>
    :root {
      --bg: #121016;
      --surface: #25222c;
      --surface-elevated: #312d3b;
      --border: #000000;
      --border-highlight: #5a526b;
      --primary: #d92626;
      --primary-hover: #ef4444;
      --grass: #5b8731;
      --command-orange: #d97706;
      --text: #f4f4f5;
      --text-muted: #c4c4cc;
      --text-dim: #92929e;
      --success: #17dd62;
      --warning: #ffaa00;
      --info: #38bdf8;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      background-color: var(--bg);
      color: var(--text);
      font-family: 'Silkscreen', 'JetBrains Mono', monospace;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      overflow-x: hidden;
      background-image:
        linear-gradient(45deg, rgba(255,255,255,0.025) 25%, transparent 25%),
        linear-gradient(-45deg, rgba(255,255,255,0.025) 25%, transparent 25%);
      background-size: 32px 32px;
      image-rendering: pixelated;
    }

    .mono { font-family: 'JetBrains Mono', monospace; }
    .display { font-family: 'Silkscreen', 'Press Start 2P', monospace; }

    /* Top Telemetry Header */
    .telemetry-bar {
      background: #0a090c;
      border-bottom: 3px solid #000000;
      padding: 8px 20px;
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
      width: 10px;
      height: 10px;
      background: var(--success);
      border: 2px solid #000;
      box-shadow: 0 0 8px var(--success);
      margin-right: 6px;
      animation: pulse 1.6s infinite steps(2);
    }

    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.35; }
    }

    /* Admin Navbar */
    .admin-navbar {
      background: #2f2a38;
      border-bottom: 4px solid var(--command-orange);
      box-shadow: 0 4px 0 #000000;
      padding: 14px 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 12px;
    }

    .brand-group {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .brand-badge {
      background: var(--primary);
      color: white;
      font-size: 0.68rem;
      font-weight: 800;
      padding: 4px 8px;
      border: 2px solid #000000;
      box-shadow: inset 2px 2px 0 #ff7b7b, inset -2px -2px 0 #7f1d1d;
    }

    .brand-title {
      font-family: 'Press Start 2P', monospace;
      font-size: 1rem;
      font-weight: 800;
      display: flex;
      align-items: center;
      gap: 10px;
      text-shadow: 3px 3px 0 #000;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      font-size: 0.76rem;
      font-weight: 700;
      padding: 8px 14px;
      border-radius: 0px;
      cursor: pointer;
      text-decoration: none;
      border: 2px solid #000000;
      box-shadow: inset 3px 3px 0 rgba(255,255,255,0.35), inset -3px -3px 0 rgba(0,0,0,0.45);
      font-family: 'Silkscreen', monospace;
      text-shadow: 1px 1px 0 rgba(0,0,0,0.6);
    }
    .btn:active {
      transform: translateY(2px);
    }

    .btn-primary {
      background: var(--primary);
      color: white;
    }
    .btn-primary:hover {
      background: var(--primary-hover);
    }

    .btn-secondary {
      background: #4e495c;
      color: var(--text);
    }
    .btn-secondary:hover {
      background: #615b73;
    }

    .btn-danger {
      background: #7f1d1d;
      color: #fecaca;
    }
    .btn-danger:hover {
      background: #b91c1c;
      color: white;
    }

    .btn-sm {
      padding: 5px 10px;
      font-size: 0.7rem;
    }

    /* Layout */
    .container {
      max-width: 1300px;
      margin: 0 auto;
      padding: 24px 20px 60px;
      width: 100%;
      flex: 1;
    }

    /* Auth Gate Screen */
    .auth-gate {
      max-width: 460px;
      margin: 60px auto;
      background: var(--surface);
      border: 3px solid #000000;
      box-shadow: inset 4px 4px 0 #484257, inset -4px -4px 0 #141218, 0 10px 0 rgba(0,0,0,0.65);
      padding: 32px;
      position: relative;
    }

    .auth-gate::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 5px;
      background: var(--command-orange);
    }

    .input-field {
      width: 100%;
      background: #0d0c10;
      border: 2px solid #000000;
      box-shadow: inset 2px 2px 0 #000, inset -2px -2px 0 #3d3847;
      color: var(--text);
      padding: 10px 14px;
      border-radius: 0px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.88rem;
      outline: none;
    }
    .input-field:focus {
      border-color: var(--success);
    }

    /* Navigation Tabs */
    .admin-nav {
      display: flex;
      gap: 6px;
      margin-bottom: 24px;
      overflow-x: auto;
      padding-bottom: 4px;
    }

    .nav-tab {
      padding: 10px 16px;
      background: #2f2a38;
      border: 2px solid #000000;
      box-shadow: inset 2px 2px 0 #4f485e, inset -2px -2px 0 #1b1821;
      color: var(--text-muted);
      font-family: 'Silkscreen', monospace;
      font-size: 0.76rem;
      font-weight: 700;
      cursor: pointer;
      white-space: nowrap;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .nav-tab:hover {
      color: #ffffff;
      background: #3e384a;
    }
    .nav-tab.active {
      color: #ffffff;
      background: var(--command-orange);
      box-shadow: inset 2px 2px 0 #fbbf24, inset -2px -2px 0 #92400e;
      text-shadow: 1px 1px 0 #000;
    }

    /* Cards */
    .card {
      background: var(--surface);
      border: 3px solid #000000;
      box-shadow: inset 4px 4px 0 #484257, inset -4px -4px 0 #141218, 0 6px 0 rgba(0,0,0,0.55);
      padding: 24px;
      margin-bottom: 24px;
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
      font-size: 1.05rem;
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 8px;
      text-shadow: 2px 2px 0 #000;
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
      border: 3px solid #000000;
      box-shadow: inset 3px 3px 0 #484257, inset -3px -3px 0 #141218, 0 5px 0 rgba(0,0,0,0.5);
      padding: 18px;
      position: relative;
    }

    .kpi-label {
      font-size: 0.7rem;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 8px;
    }

    .kpi-value {
      font-family: 'Press Start 2P', monospace;
      font-size: 1.5rem;
      font-weight: 800;
      color: var(--text);
      line-height: 1.2;
      text-shadow: 2px 2px 0 #000;
    }

    /* Coverage Grid */
    .coverage-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(115px, 1fr));
      gap: 12px;
      margin-bottom: 24px;
    }

    .coverage-card {
      background: #1a1820;
      border: 3px solid #000000;
      box-shadow: inset 2px 2px 0 #393545, inset -2px -2px 0 #0d0c10;
      padding: 14px;
      text-align: center;
      border-top: 5px solid #555;
    }
    .coverage-card.healthy { border-top-color: var(--success); }
    .coverage-card.warning { border-top-color: var(--warning); }
    .coverage-card.danger { border-top-color: var(--primary); }

    .coverage-blood-group {
      font-family: 'Press Start 2P', monospace;
      font-size: 1.1rem;
      font-weight: 800;
      color: var(--text);
      text-shadow: 2px 2px 0 #000;
    }

    /* Table Styles */
    .table-container {
      overflow-x: auto;
      border: 3px solid #000000;
      background: #18161d;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      text-align: left;
      font-size: 0.82rem;
      font-family: 'JetBrains Mono', monospace;
    }

    th {
      background: #0d0c10;
      padding: 12px 16px;
      font-family: 'Silkscreen', monospace;
      font-weight: 700;
      color: #ffff55;
      border-bottom: 3px solid #000000;
      text-transform: uppercase;
      font-size: 0.7rem;
      letter-spacing: 0.5px;
    }

    td {
      padding: 12px 16px;
      border-bottom: 2px solid #2b2735;
      vertical-align: middle;
    }

    tr:hover td {
      background: rgba(255,255,255,0.03);
    }

    .badge {
      display: inline-flex;
      align-items: center;
      padding: 3px 8px;
      border: 2px solid #000000;
      font-family: 'Silkscreen', monospace;
      font-size: 0.68rem;
      font-weight: 700;
    }
    .badge-verified { background: #14532d; color: #4ade80; }
    .badge-unverified { background: #78350f; color: #fde047; }
    .badge-admin { background: #7f1d1d; color: #fca5a5; }
    .badge-google { background: #1e3a8a; color: #93c5fd; }
    .badge-email { background: #3f3f46; color: #e4e4e7; }

    .avatar-sm {
      width: 34px;
      height: 34px;
      border: 2px solid #000000;
      background: #8b8b8b;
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
      background: #212121;
      color: #ffff55;
      border: 3px solid #000000;
      box-shadow: inset 3px 3px 0 #555, inset -3px -3px 0 #111;
      padding: 12px 18px;
      font-family: 'Silkscreen', monospace;
      font-size: 0.78rem;
    }
  </style>`;

adminHtml = adminHtml.slice(0, adminStyleStart) + newAdminCss + adminHtml.slice(adminStyleEnd);

fs.writeFileSync(adminPath, adminHtml, 'utf8');
console.log('Updated public/admin.html with Minecraft Command Block theme');

// Sync to root index.html and admin.html
fs.copyFileSync(indexPath, path.join(baseDir, 'index.html'));
fs.copyFileSync(adminPath, path.join(baseDir, 'admin.html'));
console.log('Synced to root index.html and admin.html');
