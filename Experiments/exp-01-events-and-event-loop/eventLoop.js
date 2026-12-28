// Experiment 1.3: Visualize the Node.js Event Loop
// Order: synchronous -> process.nextTick -> Promise microtasks -> setTimeout / setImmediate

console.log("1. [sync] Start");

setTimeout(() => {
  console.log("5. [timers] setTimeout(..., 0)");
}, 0);

setImmediate(() => {
  console.log("6. [check] setImmediate");
});

process.nextTick(() => {
  console.log("3. [nextTick] process.nextTick");
});

Promise.resolve().then(() => {
  console.log("4. [microtask] Promise.then");
});

console.log("2. [sync] End");
