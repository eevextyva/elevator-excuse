import { mkdirSync, writeFileSync } from "node:fs";

const line = "I saw Gary from sales waiting with his tuna sandwich, so I am holding you hostage in this concrete gap until he gives up and takes the stairs.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
