import { EventEmitter } from "events";

const emitter = new EventEmitter();

emitter.on("log1", () => {
  console.log("This is from log1");
});

function logger2() {
  console.log("This is from log2");
}
emitter.on("log2", logger2);

emitter.emit("log1");
emitter.emit("log2");

emitter.removeListener("log2", logger2);

emitter.emit("log1");
emitter.emit("log2");
