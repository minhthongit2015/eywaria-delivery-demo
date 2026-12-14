// Writes the site into dist/. DEMO_GREETING is an environment variable of the system's environment,
// set in Eywaria and sent to Render by the delivery engine; the page shows it so the reach is visible.
import { mkdirSync, writeFileSync } from 'node:fs';

const greeting = process.env.DEMO_GREETING ?? '(DEMO_GREETING is not set)';
const builtAt = new Date().toISOString();
const escape = (text) => text.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

mkdirSync('dist', { recursive: true });
writeFileSync(
  'dist/index.html',
  `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Eywaria delivery demo</title></head>
<body>
<h1>Eywaria delivery demo</h1>
<p id="greeting">${escape(greeting)}</p>
<p>Built ${builtAt} from commit ${escape(process.env.RENDER_GIT_COMMIT ?? 'unknown')}.</p>
</body></html>
`,
);
console.log('wrote dist/index.html');
