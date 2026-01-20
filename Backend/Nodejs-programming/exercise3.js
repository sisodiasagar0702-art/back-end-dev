const os = require('os');
const fs = require('fs');

function logSystemInfo() {
  const info = {
    platform: os.platform(),
    cpu: os.cpus()[0].model,
    memory: {
      total: os.totalmem(),
      free: os.freemem()
    },
    timestamp: new Date().toISOString()
  };

  const logEntry = JSON.stringify(info, null, 2) + '\n';

  fs.appendFile('system_log.txt', logEntry, (err) => {
    if (err) {
      console.error('Error writing to log:', err);
    } else {
      console.log('System info logged');
    }
  });
}

setInterval(logSystemInfo, 5000);