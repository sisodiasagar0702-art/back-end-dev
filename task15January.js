/*Practice Exercises
Exercise 1: File Operations
Create a Node.js program that reads a text file, counts the number of words, and writes the
count to a new file.
Exercise 2: Custom Module
Build a module called stringUtils.js that exports functions for capitalizing strings, reversing
strings, and counting vowels.

Exercise 3: System Information Logger
Create an application that logs system information (CPU, memory, platform) to a file every 5
seconds using the os and fs modules.
Exercise 4: Simple API
Build a simple TODO API with endpoints for creating, reading, updating, and deleting tasks.
Store tasks in memory.
Exercise 5: Event Loop
Write a program demonstrating the execution order of setTimeout, setImmediate,
process.nextTick, and Promise callbacks.*/

1//

const fs = require('fs').promises;
const path = require('path');

async function countWords(inputPath, outputPath) {
  try {
    const text = await fs.readFile(inputPath, 'utf8');
    const words = text.trim().length ? text.trim().split(/\s+/) : [];
    const count = words.length;
    await fs.writeFile(outputPath, String(count), 'utf8');
    console.log(`Wrote word count (${count}) to ${outputPath}`);
  } catch (err) {
    console.error('Error:', err.message);
    process.exitCode = 1;
  }
}

if (require.main === module) {
  const input = path.join(__dirname, 'sample.txt');
  const output = path.join(__dirname, 'word_count.txt');
  countWords(input, output);
}

module.exports = { countWords };


//2

const { capitalize, reverseString, countVowels } = require('./stringUtils');

const sample = 'hello world';
console.log('capitalize:', capitalize(sample));
console.log('reverseString:', reverseString(sample));
console.log('countVowels:', countVowels(sample));


3//
const fs = require('fs');
const os = require('os');
const path = require('path');

const outPath = path.join(__dirname, 'sys_info.log');

function gatherInfo() {
  return {
    timestamp: new Date().toISOString(),
    platform: os.platform(),
    arch: os.arch(),
    cpus: os.cpus().length,
    loadavg: os.loadavg(),
    totalMem: os.totalmem(),
    freeMem: os.freemem(),
  };
}

function logOnce() {
  const info = gatherInfo();
  const line = JSON.stringify(info) + '\n';
  fs.appendFileSync(outPath, line, 'utf8');
  console.log('Logged system info at', info.timestamp);
}

if (require.main === module) {
  logOnce();
  const iv = setInterval(logOnce, 5000);
  // Stop after 11 seconds so this script can be used in tests
  setTimeout(() => {
    clearInterval(iv);
    console.log('Stopping sys logger.');
  }, 11000);
}

module.exports = { gatherInfo };


45//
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

module.exports = server;+


5//
console.log('script start');

setTimeout(() => console.log('timeout 0'), 0);

setImmediate(() => console.log('setImmediate'));

process.nextTick(() => console.log('nextTick'));

Promise.resolve().then(() => console.log('promise then'));

console.log('script end');







