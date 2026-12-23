const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

app.get('/', (req, res) => {
  const readmePath = path.join(__dirname, 'README.md');
  const readmeText = fs.readFileSync(readmePath, 'utf8');

  res.send(`<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>5letterwords Guide</title>
    <style>
      body { max-width: 780px; margin: 40px auto; padding: 0 20px; font-family: system-ui, sans-serif; line-height: 1.65; }
      pre { white-space: pre-wrap; word-wrap: break-word; font-family: inherit; }
    </style>
  </head>
  <body>
    <pre>${escapeHtml(readmeText)}</pre>
  </body>
</html>`);
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
