const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');

const PORT = 3000;
const BASE_DIR = __dirname;

// MIME types
const mimeTypes = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

// Process SSI includes
function processSSI(content, filePath) {
  const includeRegex = /<!--#include\s+file=["']([^"']+)["']\s*-->/g;
  let processed = content;
  let match;

  while ((match = includeRegex.exec(content)) !== null) {
    const includePath = match[1];
    const fullPath = path.resolve(path.dirname(filePath), includePath);
    
    try {
      if (fs.existsSync(fullPath)) {
        let includedContent = fs.readFileSync(fullPath, 'utf8');
        // Recursively process includes in included files
        includedContent = processSSI(includedContent, fullPath);
        processed = processed.replace(match[0], includedContent);
      } else {
        console.warn(`SSI include not found: ${includePath}`);
        processed = processed.replace(match[0], `<!-- SSI include not found: ${includePath} -->`);
      }
    } catch (error) {
      console.error(`Error processing SSI include ${includePath}:`, error);
      processed = processed.replace(match[0], `<!-- Error including: ${includePath} -->`);
    }
  }

  return processed;
}

// Get MIME type
function getMimeType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  return mimeTypes[ext] || 'application/octet-stream';
}

// Create server
const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  let filePath = path.join(BASE_DIR, url.pathname === '/' ? '/index.html' : url.pathname);

  // Security: prevent directory traversal
  if (!filePath.startsWith(BASE_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  // Check if file exists
  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      // Try index.html for directories
      if (url.pathname.endsWith('/')) {
        filePath = path.join(filePath, 'index.html');
      } else {
        res.writeHead(404);
        res.end('File not found');
        return;
      }
    }

    // Read file
    fs.readFile(filePath, 'utf8', (err, content) => {
      if (err) {
        res.writeHead(404);
        res.end('File not found');
        return;
      }

      // Process SSI includes for HTML files
      if (path.extname(filePath) === '.html') {
        content = processSSI(content, filePath);
      }

      res.writeHead(200, { 'Content-Type': getMimeType(filePath) });
      res.end(content);
    });
  });
});

server.listen(PORT, () => {
  console.log(`\n🚀 Server running at http://localhost:${PORT}\n`);
  console.log('Press Ctrl+C to stop the server\n');
});

