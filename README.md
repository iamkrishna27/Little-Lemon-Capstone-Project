<style>
  /* 🎬 README Animations */
  @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.6; } }
  @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
  @keyframes glow { 0%, 100% { text-shadow: 0 0 4px #61dafb, 0 0 8px #61dafb; } 50% { text-shadow: 0 0 12px #61dafb, 0 0 20px #61dafb; } }
  @keyframes slideIn { from { opacity: 0; transform: translateX(-16px); } to { opacity: 1; transform: translateX(0); } }
  @keyframes borderPulse { 0%, 100% { border-color: #30363d; } 50% { border-color: #61dafb; } }

  .anim-pulse { animation: pulse 2s infinite; }
  .anim-float { animation: float 3s ease-in-out infinite; display: inline-block; }
  .anim-glow { animation: glow 2.5s ease-in-out infinite; }
  .anim-slide { animation: slideIn 0.5s ease-out both; }
  .anim-border { animation: borderPulse 3s infinite; }

  .cmd-box {
    background: #0d1117; border: 1px solid #30363d; border-radius: 8px;
    padding: 10px 14px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    color: #58a6ff; margin: 6px 0 10px; transition: all 0.3s;
  }
  .cmd-box:hover { border-color: #61dafb; box-shadow: 0 0 10px rgba(97,218,251,0.25); }

  .warning-box {
    background: #2d1215; border-left: 4px solid #f85149; padding: 12px;
    border-radius: 6px; margin: 10px 0; color: #f85149;
  }

  .link-grid {
    display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
    gap: 10px; margin: 14px 0;
  }
  .link-card {
    background: #161b22; border: 1px solid #30363d; border-radius: 8px;
    padding: 12px; text-decoration: none; color: #c9d1d9; transition: all 0.3s;
    display: block;
  }
  .link-card:hover {
    border-color: #61dafb; transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(97,218,251,0.15); color: #fff;
  }
  .link-card small { color: #8b949e; display: block; margin-top: 4px; }
</style>

<div align="center">
  <span class="anim-float">⚛️</span>
  <h1 class="anim-glow">Welcome to Your React Universe</h1>
  <p><em>Bootstrapped with <a href="https://github.com/facebook/create-react-app">Create React App</a> — where empty folders become living, breathing applications.</em></p>
  <img src="https://img.shields.io/badge/status-ready%20to%20code-00D4AA?style=for-the-badge&logo=react&logoColor=white" alt="Status" class="anim-pulse" />
</div>

---

## 🎛️ The Control Panel

<div class="anim-slide" style="animation-delay: 0.1s">
In your project directory, these commands are your levers, dials, and launch buttons:
</div>

### ⚡ `npm start` — *Ignition Sequence*
<div class="cmd-box">npm start</div>
Fires up the app in **development mode**.  
Open [http://localhost:3000](http://localhost:3000) and watch your code materialize in the browser.  
🔁 Edit → Save → **Instant reload**. Like magic, but reproducible.  
🐛 Lint errors? They’ll politely announce themselves in the console.

### 🧪 `npm test` — *The Proving Grounds*
<div class="cmd-box">npm test</div>
Launches the test runner in **interactive watch mode**. Your code, under pressure.  
📖 Dive deeper: [Running Tests](https://facebook.github.io/create-react-app/docs/running-tests)

### 📦 `npm run build` — *Launch Sequence*
<div class="cmd-box">npm run build</div>
Compresses your entire app into the `build` folder, optimized for the real world.  
⚡ React bundled in production mode. Minified. Hashed filenames. Cache-ready.  
🌍 **Your app is ready to be deployed.**  
🚀 Guide: [Deployment](https://facebook.github.io/create-react-app/docs/deployment)

### ☢️ `npm run eject` — *Point of No Return*
<div class="warning-box">
  <strong>⚠️ WARNING: This is a one-way operation. Once you eject, you can't go back.</strong>
</div>
Not satisfied with the build tooling? Eject at any time. This command removes the single build dependency and copies **every** configuration file and transitive dependency — webpack, Babel, ESLint, all of it — directly into your project.  
🔓 Total control. 🔧 Total responsibility.  
You may never need this. The curated setup handles small and mid-sized projects beautifully — but the escape hatch is there for the day you outgrow it.

---

## 📚 Go Deeper

<div class="link-grid">
  <a href="https://facebook.github.io/create-react-app/docs/getting-started" class="link-card">🧭 <strong>CRA Docs</strong><small>The official field manual</small></a>
  <a href="https://reactjs.org/" class="link-card">⚛️ <strong>Learn React</strong><small>Master the core library</small></a>
  <a href="https://facebook.github.io/create-react-app/docs/code-splitting" class="link-card">✂️ <strong>Code Splitting</strong><small>Ship less, load faster</small></a>
  <a href="https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size" class="link-card">📊 <strong>Bundle Analysis</strong><small>See what's really inside</small></a>
  <a href="https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app" class="link-card">📱 <strong>PWA Guide</strong><small>Offline-ready & installable</small></a>
  <a href="https://facebook.github.io/create-react-app/docs/advanced-configuration" class="link-card">🔧 <strong>Advanced Config</strong><small>Bend the tooling to your will</small></a>
  <a href="https://facebook.github.io/create-react-app/docs/deployment" class="link-card">🚢 <strong>Deployment</strong><small>Get it live, anywhere</small></a>
  <a href="https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify" class="link-card">🐛 <strong>Build Fails?</strong><small>Don't panic. Fix it.</small></a>
</div>

---

<div align="center">
  <em class="anim-glow">Now go build something worth deploying.</em> ✨
</div>

> 💡 **Note on animations:** CSS keyframes render beautifully in VS Code, GitHub Pages, and most modern Markdown viewers. GitHub's web UI may strip `<style>` blocks for security, but all content remains fully readable and functional without animations.
