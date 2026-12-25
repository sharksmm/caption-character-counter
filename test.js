const assert = require("node:assert");
const { test } = require("node:test");
const { measure, check, xLength } = require("./counter");

const left = (text, name) => check(text).find((row) => row.name === name).left;

test("counts characters, words, hashtags and lines", () => {
  const m = measure("Hello world 🙂\n#one #दो # three");
  assert.deepStrictEqual([m.characters, m.words, m.hashtags, m.lines], [30, 7, 2, 2]);
});

test("empty text is all zeros", () => {
  assert.deepStrictEqual(measure(""), { characters: 0, words: 0, hashtags: 0, lines: 0, xLength: 0 });
});

test("X counts a link as 23 and an emoji as 2", () => {
  assert.strictEqual(xLength("https://example.com/a/very/long/address/that/goes/on"), 23);
  assert.strictEqual(xLength("hi 👨‍👩‍👧"), 5);
  assert.strictEqual(xLength("नमस्ते"), 6);
});

test("goes negative when the text is too long", () => {
  assert.strictEqual(left("a".repeat(151), "Instagram bio"), -1);
  assert.strictEqual(left("#a #b #c #d #e #f", "Instagram hashtags"), -1);
});
