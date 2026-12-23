const http = require('node:http');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const MarkdownIt = require('markdown-it');

const markdown = new MarkdownIt({ html: false });
const article = markdown.render(readFileSync(join(__dirname, 'README.md'), 'utf8'));
const port = Number(process.env.PORT || 3000);

const page = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>5letterwords Guide | Five-Letter Word Puzzles</title>
  <meta name="description" content="A practical guide to five-letter word puzzles, from spotting common letter patterns to narrowing possible answers with known clues.">
  <style>
    * { box-sizing: border-box; }

    body {
      margin: 0;
      padding: clamp(3.5rem, 7vw, 6rem) 1rem 3rem;
      background: #eef4ef;
      color: #364940;
      font: 1.0625rem/1.7 system-ui, sans-serif;
    }

    main {
      max-width: 54rem;
      margin: 0 auto;
      padding: clamp(1.25rem, 5vw, 4rem);
      background: #fff;
      border: 1px solid #d7e3d9;
      border-top: 5px solid #237451;
      border-radius: 1rem;
      box-shadow: 0 10px 32px rgba(28, 68, 46, .08);
      overflow-wrap: break-word;
    }

    h1, h2 { color: #16372a; line-height: 1.18; }

    h1 {
      margin: 0 0 1.15rem;
      font: 700 clamp(2rem, 5.8vw, 3.5rem)/1.1 Georgia, serif;
      letter-spacing: -.025em;
    }

    h2 {
      margin: 2rem 0 .8rem;
      padding-top: 1.25rem;
      border-top: 1px solid #d7e3d9;
      font-size: clamp(1.25rem, 3vw, 1.65rem);
    }

    p { margin: 0 0 1rem; }
    article > :last-child { margin-bottom: 0; }
    strong { color: #17392b; }

    ol {
      margin: 1.1rem 0 0;
      padding: 1.15rem 1.35rem 1.15rem 2.7rem;
      background: #f0f7f1;
      border-radius: .75rem;
    }

    li + li { margin-top: .65rem; }
    li::marker { color: #1f694a; font-weight: 700; }

    code {
      padding: .08em .28em;
      border-radius: .25rem;
      background: #e8f1e9;
      color: #244f3d;
      font-size: .9em;
    }

    a { color: #125f42; font-weight: 650; text-underline-offset: .18em; }
    a:hover { color: #0b432d; }
    a:focus-visible { outline: 2px solid #237451; outline-offset: 3px; }
  </style>
</head>
<body>
  <main>
    <article>${article}</article>
  </main>
</body>
</html>`;

http.createServer((req, res) => {
  const path = req.url.split('?')[0];
  if (path !== '/') {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Page not found.');
    return;
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' });
    res.end();
    return;
  }

  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(req.method === 'HEAD' ? undefined : page);
}).listen(port, '0.0.0.0', () => {
  console.log(`5letterwords Guide is listening on port ${port}`);
});
