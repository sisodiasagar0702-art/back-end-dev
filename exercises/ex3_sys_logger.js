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
