// Experiment 1.2: Simulate DOM-like event handling in Node.js using events
const EventEmitter = require("events");

class Button extends EventEmitter {
  constructor(label) {
    super();
    this.label = label;
  }

  click() {
    this.emit("click", { target: this.label, timestamp: new Date().toISOString() });
  }

  mouseover() {
    this.emit("mouseover", { target: this.label });
  }
}

class TextInput extends EventEmitter {
  constructor(name) {
    super();
    this.name = name;
    this.value = "";
  }

  setValue(nextValue) {
    const previousValue = this.value;
    this.value = nextValue;
    this.emit("input", { name: this.name, previousValue, value: nextValue });
  }
}

const submitBtn = new Button("Submit");
submitBtn.on("mouseover", (e) => console.log(`[mouseover] Hovered over "${e.target}"`));
submitBtn.on("click", (e) => console.log(`[click] "${e.target}" clicked at ${e.timestamp}`));

const nameInput = new TextInput("studentName");
nameInput.on("input", (e) =>
  console.log(`[input] ${e.name}: "${e.previousValue}" -> "${e.value}"`)
);

nameInput.setValue("Pushkar");
submitBtn.mouseover();
submitBtn.click();
