# Experiment 1 — Node.js Events & Event Loop

Covers all 3 parts of Syllabus Experiment 1 (`25VA351`):
1. `customEventEmitter.js` — Custom `EventEmitter` triggering `"greet"` and `"exit"` (plus `once()` demo).
2. `domLikeEvents.js` — DOM-like `Button` (`click`, `mouseover`) and `TextInput` (`input`) event handling using Node's `events` module.
3. `eventLoop.js` — Visualizes execution order of synchronous code, `process.nextTick`, `Promise.then`, `setTimeout`, and `setImmediate`.

## Run
```bash
npm start
# or individually:
npm run greet
npm run dom
npm run loop
```

> Note: Inside top-level script execution, `setTimeout(..., 0)` and `setImmediate` order can vary depending on system timing, while `sync` -> `process.nextTick` -> `Promise.then` always runs first.
