// Character limits as published by each platform, checked December 2026.
const LIMITS = [
  { name: "Instagram caption", max: 2200 },
  { name: "Instagram bio", max: 150 },
  { name: "Instagram hashtags", max: 5, count: "hashtags" },
  { name: "YouTube title", max: 100 },
  { name: "YouTube description", max: 5000 },
  { name: "X post", max: 280, count: "xLength" },
  { name: "Threads post", max: 500 },
  { name: "Facebook post", max: 63206 },
  { name: "Telegram media caption", max: 1024 },
  { name: "LinkedIn post", max: 3000 },
];

const X_LINK_LENGTH = 23;

// An approximation of X's own count: a link is 23, an emoji or a letter
// outside the basic ranges is 2, everything else is 1.
function xLength(text) {
  let total = 0;
  const rest = text.normalize("NFC").replace(/https?:\/\/\S+/g, () => {
    total += X_LINK_LENGTH;
    return "";
  });
  const single = (c) =>
    c <= 0x10ff || (c >= 0x2000 && c <= 0x200d) || (c >= 0x2010 && c <= 0x201f) || (c >= 0x2032 && c <= 0x2037);
  for (const { segment } of new Intl.Segmenter(undefined, { granularity: "grapheme" }).segment(rest)) {
    if (/\p{Extended_Pictographic}|\p{Regional_Indicator}|\u20e3/u.test(segment) && !/^[\u00a9\u00ae]$/.test(segment)) {
      total += 2;
    } else {
      for (const ch of segment) total += single(ch.codePointAt(0)) ? 1 : 2;
    }
  }
  return total;
}

function measure(text) {
  return {
    characters: Array.from(text).length,
    words: (text.match(/\S+/g) || []).length,
    hashtags: (text.match(/#[\p{L}\p{M}\p{N}_]+/gu) || []).length,
    lines: text ? text.split("\n").length : 0,
    xLength: xLength(text),
  };
}

// One entry per platform. "left" is negative when the text is too long.
function check(text) {
  const size = measure(text);
  return LIMITS.map(({ name, max, count = "characters" }) => ({ name, max, left: max - size[count] }));
}

if (typeof module !== "undefined") module.exports = { LIMITS, measure, check, xLength };
