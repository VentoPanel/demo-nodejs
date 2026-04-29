const http = require("http");

const PORT = process.env.PORT || 3000;

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>VentoPanel Demo</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: system-ui, sans-serif;
      background: #0f172a;
      color: #e2e8f0;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
    }
    .card {
      text-align: center;
      padding: 3rem 4rem;
      background: #1e293b;
      border-radius: 1rem;
      border: 1px solid #334155;
      box-shadow: 0 25px 50px rgba(0,0,0,0.5);
    }
    .dot { width: 12px; height: 12px; background: #22c55e; border-radius: 50%;
           display: inline-block; margin-right: 8px; animation: pulse 2s infinite; }
    @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.4} }
    h1 { font-size: 2rem; font-weight: 700; margin: 1rem 0 0.5rem; }
    p  { color: #94a3b8; font-size: 0.95rem; }
    .badge {
      display: inline-block; margin-top: 1.5rem;
      padding: 0.35rem 0.9rem;
      background: #0ea5e9;
      border-radius: 999px;
      font-size: 0.8rem;
      font-weight: 600;
      letter-spacing: 0.05em;
    }
  </style>
</head>
<body>
  <div class="card">
    <div><span class="dot"></span><span style="font-size:.85rem;color:#22c55e">RUNNING</span></div>
    <h1>VentoPanel Demo</h1>
    <p>Node.js app deployed via git push</p>
    <div class="badge">Node ${process.version}</div>
  </div>
</body>
</html>`;

http
  .createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(html);
  })
  .listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
