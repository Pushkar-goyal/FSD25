// Experiment 1.1: Custom EventEmitter triggering "greet" and "exit"
const EventEmitter = require("events");

class MyEmitter extends EventEmitter {}

const emitter = new MyEmitter();

emitter.on("greet", (name) => {
  console.log(`Hello, ${name}! Welcome to FSD Workshop-I.`);
});

emitter.once("firstVisit", () => {
  console.log("This listener runs only once.");
});

emitter.on("exit", (code = 0) => {
  console.log(`Exiting custom EventEmitter with code ${code}...`);
});

emitter.emit("firstVisit");
emitter.emit("firstVisit"); // ignored because registered with once()
emitter.emit("greet", "CSE25");
emitter.emit("exit", 0);
