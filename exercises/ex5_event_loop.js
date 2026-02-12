console.log('script start');

setTimeout(() => console.log('timeout 0'), 0);

setImmediate(() => console.log('setImmediate'));

process.nextTick(() => console.log('nextTick'));

Promise.resolve().then(() => console.log('promise then'));

console.log('script end');
