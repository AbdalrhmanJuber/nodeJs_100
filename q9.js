import { writeFile } from "fs/promises";

async function main() {
  try {
    const obj = { ok: true };

    await writeFile("result.json", JSON.stringify(obj));

    console.log("Wrote result.json");
  } catch (err) {
    console.error(err);
  }
}

main();
