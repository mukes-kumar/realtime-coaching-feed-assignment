const PRIMARY_COLOR = "#6366f1"; // Premium Indigo
const SECONDARY_COLOR = "#a855f7"; // Premium Purple

/**
 * Server Status HTML Template for Coaching Feed API
 */
const serverStatusTemplate = (port, env, appName = "Coaching Feed API") => {
  // Normalize appName if it contains hyphenated or web scraper references
  const displayName = appName === "Web Scraper API" || appName === "Coaching-Feed-App" ? "Coaching Feed API" : appName;

  return `
  <!DOCTYPE html>
  <html lang="en">
  <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${displayName} - Server Status</title>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet">
      <style>
          :root {
              --primary: ${PRIMARY_COLOR};
              --secondary: ${SECONDARY_COLOR};
              --bg: #090d16;
              --card-bg: rgba(17, 24, 39, 0.7);
              --text: #f8fafc;
              --text-muted: #94a3b8;
              --glow: rgba(99, 102, 241, 0.25);
              --success: #10b981;
              --success-glow: rgba(16, 185, 129, 0.3);
          }

          * {
              margin: 0;
              padding: 0;
              box-sizing: border-box;
          }

          body {
              font-family: 'Outfit', sans-serif;
              background-color: var(--bg);
              color: var(--text);
              display: flex;
              justify-content: center;
              align-items: center;
              min-height: 100vh;
              overflow-x: hidden;
              position: relative;
          }

          /* Animated Background Blobs */
          .blob {
              position: absolute;
              width: 600px;
              height: 600px;
              background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
              filter: blur(100px);
              border-radius: 50%;
              z-index: -1;
              opacity: 0.12;
              animation: float 25s infinite alternate ease-in-out;
          }

          .blob-1 { top: -10%; left: -10%; }
          .blob-2 { bottom: -10%; right: -10%; animation-delay: -12s; }

          @keyframes float {
              0% { transform: translate(0, 0) scale(1) rotate(0deg); }
              100% { transform: translate(80px, 60px) scale(1.15) rotate(360deg); }
          }

          .container {
              max-width: 650px;
              width: 90%;
              padding: 3rem 2.5rem;
              background: var(--card-bg);
              backdrop-filter: blur(20px);
              -webkit-backdrop-filter: blur(20px);
              border: 1px solid rgba(255, 255, 255, 0.08);
              border-radius: 32px;
              box-shadow: 0 30px 60px -15px rgba(0, 0, 0, 0.6), 
                          0 0 40px var(--glow);
              animation: fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1);
              position: relative;
              overflow: hidden;
          }

          .container::before {
              content: '';
              position: absolute;
              top: 0;
              left: 0;
              right: 0;
              height: 4px;
              background: linear-gradient(90deg, var(--primary), var(--secondary));
          }

          @keyframes fadeIn {
              from { opacity: 0; transform: translateY(30px); }
              to { opacity: 1; transform: translateY(0); }
          }

          .header-group {
              text-align: center;
              margin-bottom: 2.5rem;
          }

          .icon-container {
              display: inline-flex;
              align-items: center;
              justify-content: center;
              width: 70px;
              height: 70px;
              background: linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(168, 85, 247, 0.15) 100%);
              border: 1px solid rgba(255, 255, 255, 0.15);
              border-radius: 20px;
              margin-bottom: 1.25rem;
              box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
              color: var(--primary);
          }

          .logo {
              font-size: 2.5rem;
              font-weight: 700;
              background: linear-gradient(135deg, #ffffff 30%, #c084fc 100%);
              -webkit-background-clip: text;
              -webkit-text-fill-color: transparent;
              letter-spacing: -0.5px;
              margin-bottom: 0.5rem;
          }

          .subtitle {
              color: var(--text-muted);
              font-size: 1.05rem;
              font-weight: 400;
              margin-bottom: 1.5rem;
          }

          .status-badge {
              display: inline-flex;
              align-items: center;
              padding: 0.6rem 1.35rem;
              background: rgba(16, 185, 129, 0.08);
              border: 1px solid rgba(16, 185, 129, 0.3);
              border-radius: 100px;
              color: var(--success);
              font-weight: 600;
              font-size: 0.9rem;
              letter-spacing: 0.3px;
              box-shadow: 0 0 15px var(--success-glow);
          }

          .status-dot {
              width: 10px;
              height: 10px;
              background-color: var(--success);
              border-radius: 50%;
              margin-right: 12px;
              box-shadow: 0 0 10px var(--success);
              animation: pulse 2s infinite;
          }

          @keyframes pulse {
              0% { opacity: 1; transform: scale(1); }
              50% { opacity: 0.4; transform: scale(1.25); }
              100% { opacity: 1; transform: scale(1); }
          }

          /* Info Grid styling */
          .info-grid {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 1.25rem;
              margin-bottom: 2rem;
          }

          .info-item {
              background: rgba(255, 255, 255, 0.02);
              padding: 1.25rem;
              border-radius: 20px;
              border: 1px solid rgba(255, 255, 255, 0.04);
              transition: all 0.3s ease;
          }

          .info-item:hover {
              background: rgba(255, 255, 255, 0.04);
              border-color: rgba(255, 255, 255, 0.08);
              transform: translateY(-2px);
          }

          .info-label {
              font-size: 0.75rem;
              color: var(--text-muted);
              text-transform: uppercase;
              letter-spacing: 0.08em;
              margin-bottom: 0.5rem;
              font-weight: 600;
          }

          .info-value {
              font-size: 1.15rem;
              font-weight: 600;
              color: var(--text);
          }

          /* Endpoints Section */
          .endpoints-section {
              background: rgba(255, 255, 255, 0.01);
              border: 1px solid rgba(255, 255, 255, 0.04);
              border-radius: 24px;
              padding: 1.5rem;
              margin-top: 1.5rem;
              text-align: left;
          }

          .endpoints-title {
              font-size: 0.95rem;
              font-weight: 600;
              margin-bottom: 1rem;
              color: var(--text-muted);
              display: flex;
              align-items: center;
              gap: 0.5rem;
              text-transform: uppercase;
              letter-spacing: 0.05em;
          }

          .endpoint-list {
              display: flex;
              flex-direction: column;
              gap: 0.75rem;
          }

          .endpoint-row {
              display: flex;
              align-items: center;
              font-family: monospace;
              font-size: 0.85rem;
              background: rgba(0, 0, 0, 0.2);
              padding: 0.75rem 1rem;
              border-radius: 12px;
              border: 1px solid rgba(255, 255, 255, 0.03);
          }

          .method {
              font-weight: 700;
              padding: 0.2rem 0.5rem;
              border-radius: 6px;
              margin-right: 0.75rem;
              font-size: 0.75rem;
          }

          .method.get {
              background: rgba(59, 130, 246, 0.15);
              color: #60a5fa;
              border: 1px solid rgba(59, 130, 246, 0.3);
          }

          .method.post {
              background: rgba(16, 185, 129, 0.15);
              color: #34d399;
              border: 1px solid rgba(16, 185, 129, 0.3);
          }

          .path {
              color: #e2e8f0;
              flex-grow: 1;
          }

          .desc {
              color: var(--text-muted);
              font-size: 0.8rem;
          }

          .footer {
              margin-top: 2.5rem;
              text-align: center;
              font-size: 0.85rem;
              color: var(--text-muted);
          }

          .footer strong {
              color: var(--text);
          }

          @media (max-width: 580px) {
              .info-grid { grid-template-columns: 1fr; }
              .container { padding: 2rem 1.5rem; }
              .endpoint-row { flex-direction: column; align-items: flex-start; gap: 0.3rem; }
              .method { margin-bottom: 0.25rem; }
          }
      </style>
  </head>
  <body>
      <div class="blob blob-1"></div>
      <div class="blob blob-2"></div>

      <div class="container">
          <div class="header-group">
              <div class="icon-container">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"></path>
                      <line x1="4" y1="22" x2="4" y2="15"></line>
                  </svg>
              </div>
              <h1 class="logo">${displayName}</h1>
              <p class="subtitle">Real-time Coaching Feed API Gateway</p>
              <div class="status-badge">
                  <span class="status-dot"></span>
                  SYSTEM ONLINE
              </div>
          </div>

          <div class="info-grid">
              <div class="info-item">
                  <div class="info-label">Port Config</div>
                  <div class="info-value">${port}</div>
              </div>
              <div class="info-item">
                  <div class="info-label">Environment</div>
                  <div class="info-value" style="text-transform: capitalize;">${env}</div>
              </div>
              <div class="info-item">
                  <div class="info-label">Database Connection</div>
                  <div class="info-value" style="color: var(--success);">Connected</div>
              </div>
              <div class="info-item">
                  <div class="info-label">Websocket Gateway</div>
                  <div class="info-value" style="color: var(--primary);">Socket.IO Active</div>
              </div>
          </div>

          <div class="endpoints-section">
              <div class="endpoints-title">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
                      <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
                      <line x1="6" y1="6" x2="6.01" y2="6"></line>
                      <line x1="6" y1="18" x2="6.01" y2="18"></line>
                  </svg>
                  Available Feed Endpoints
              </div>
              <div class="endpoint-list">
                  <div class="endpoint-row">
                      <span class="method get">GET</span>
                      <span class="path">/api/coaching-feed/v1/feeds</span>
                      <span class="desc">Fetch cached wall feeds</span>
                  </div>
                  <div class="endpoint-row">
                      <span class="method post">POST</span>
                      <span class="path">/api/coaching-feed/v1/feed</span>
                      <span class="desc">Publish & broadcast feed</span>
                  </div>
              </div>
          </div>

          <div class="footer">
              &copy; ${new Date().getFullYear()} <strong>${displayName}</strong>. All rights reserved.
          </div>
      </div>
  </body>
  </html>
  `;
};

module.exports = {
  serverStatusTemplate,
};
