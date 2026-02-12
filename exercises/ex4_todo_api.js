const http = require('http');
const url = require('url');

let tasks = [];
let idCounter = 1;

function sendJSON(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(body);
}

function collectBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', chunk => data += chunk);
    req.on('end', () => resolve(data));
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const parsed = url.parse(req.url, true);
  const method = req.method;

  if (parsed.pathname === '/tasks' && method === 'GET') {
    return sendJSON(res, 200, tasks);
  }

  if (parsed.pathname === '/tasks' && method === 'POST') {
    try {
      const raw = await collectBody(req);
      const body = raw ? JSON.parse(raw) : {};
      const task = { id: idCounter++, title: body.title || 'Untitled', done: !!body.done };
      tasks.push(task);
      return sendJSON(res, 201, task);
    } catch (err) {
      return sendJSON(res, 400, { error: 'Invalid JSON' });
    }
  }

  const match = parsed.pathname.match(/^\/tasks\/(\d+)$/);
  if (match) {
    const id = Number(match[1]);
    const idx = tasks.findIndex(t => t.id === id);
    if (method === 'GET') {
      if (idx === -1) return sendJSON(res, 404, { error: 'Not found' });
      return sendJSON(res, 200, tasks[idx]);
    }
    if (method === 'PUT') {
      try {
        const raw = await collectBody(req);
        const body = raw ? JSON.parse(raw) : {};
        if (idx === -1) return sendJSON(res, 404, { error: 'Not found' });
        tasks[idx] = { ...tasks[idx], ...body };
        return sendJSON(res, 200, tasks[idx]);
      } catch (err) {
        return sendJSON(res, 400, { error: 'Invalid JSON' });
      }
    }
    if (method === 'DELETE') {
      if (idx === -1) return sendJSON(res, 404, { error: 'Not found' });
      const removed = tasks.splice(idx, 1)[0];
      return sendJSON(res, 200, removed);
    }
  }

  sendJSON(res, 404, { error: 'Not found' });
});

if (require.main === module) {
  const port = process.env.PORT || 3000;
  server.listen(port, () => console.log(`Todo API listening on http://localhost:${port}`));
}

module.exports = server;
