import Document from "./Document.js";

const original = new Document("Original", "Main text");
const copy = original.clone();

console.log(original, copy);
