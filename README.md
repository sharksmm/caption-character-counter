# Caption character counter

Paste a caption, bio, title or post and see at once whether it fits on Instagram, YouTube, X, Threads, Facebook, Telegram and LinkedIn. Plain HTML and JavaScript, no dependencies, and nothing you type leaves your browser.

Made by [SharkSMM.in](https://sharksmm.in/). A hosted version with writing tips: [caption character counter](https://sharksmm.in/caption-character-counter).

## Use it

Download the files and open `index.html` in a browser.

In your own Node.js code:

```js
const { measure, check } = require("./counter");

measure("New video is up #travel");
// { characters: 23, words: 5, hashtags: 1, lines: 1, xLength: 23 }

check("New video is up #travel");
// [{ name: "Instagram caption", max: 2200, left: 2177 }, ...]
```

## Limits

| Where | Limit |
| --- | --- |
| Instagram caption | 2,200 characters |
| Instagram bio | 150 characters |
| Instagram hashtags | 5 |
| YouTube title | 100 characters |
| YouTube description | 5,000 characters |
| X post | 280 characters |
| Threads post | 500 characters |
| Facebook post | 63,206 characters |
| Telegram photo or video caption | 1,024 characters |
| LinkedIn post | 3,000 characters |

Checked in December 2026. X and Telegram allow more on paid plans. Platforms change these numbers, so open an issue if one is out of date.

The X count is close to X's own but not identical: a link counts as 23 and an emoji as 2. Links without `https://` are counted letter by letter.

## Tests

```
node --test test.js
```

## License

MIT
