async function retry(fn, times) {
  let lastError;
  for (let index = 0; index < times; index++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      console.log(`Attempt ${index + 1} failed: ${err.message}`);
    }
  }

  throw lastError;
}

let counter = 0;

async function unstableTask() {
  counter++;
  if (counter < 3) {
    throw new Error("Failed attempt");
  }
  return "Success on attempt " + counter;
}

retry(unstableTask, 5).then(console.log).catch(console.error);

