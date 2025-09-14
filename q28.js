
import { setTimeout } from "timers/promises";

// Create an AbortController
const controller = new AbortController();
const { signal } = controller;

// Start a long timeout (e.g., 10 seconds)
const timeoutPromise = setTimeout(10000, "Done!", { signal });

timeoutPromise
  .then((msg) => console.log(msg))
  .catch((err) => console.error("Timeout aborted:", err.message));

// Cancel the timeout after 2 seconds
setTimeout(2000).then(() => {
  controller.abort(); // Abort the long timeout
});
