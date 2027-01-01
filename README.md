# Bloom AI Research

Function 23. Ask a question in English or Hindi and get the passages that answer it, each with its source and time. It searches news, research, quarterly results, company events and your own text.

## Start

Open the page with Node 22.13 or newer. There is nothing to install.

```sh
node server.js
```

It prints an address such as `http://127.0.0.1:8323/`. The page also works from any static host, such as GitHub Pages, and can be added to a phone's home screen. It opens with sample data about made-up companies.

## How it answers

- There is no AI model inside. Bloom ranks passages by the words in the question, including synonyms, Hindi and romanised Hindi.
- Passages are exact copies. Quarterly results are the filing's own figures, laid out in crore, with the change from the same quarter a year earlier on the same basis.
- When no source covers most of the question, it says so and gives no answer. It lists words it found nowhere.
- "Q2 FY27" and company names in the question narrow the search.

A match means the words agree. Read the source before relying on it.

## With an AI assistant

**Copy question and sources** makes a text for any assistant, with numbered sources and strict rules. Paste the answer back and **Check the answer** flags sentences with no source, and numbers, units or quotations that are not in the source they cite. It cannot judge meaning.

## Your own sources

Add `.txt` and `.md` files, paste an article, or load a JSON file with lists named `news`, `research`, `events`, `statements` or `documents`. They stay on your device. PDF files are not read: copy their text instead.

## Use it in code

```js
import { createIndex } from "./src/index.js";

const index = createIndex({ news, research, events, statements, instruments });
const result = index.search({ query: "Triva profit Q2 FY27", limit: 5 });
```

`run({ ...lists, query })` does both in one call. On the command line: `node cli.js src/sample.json "chip design"`.

## Inside Bloom

`bloom.json` describes this function to the Bloom dashboard. The files in `shared/` are unmodified copies from [bloom-infrastructure](https://github.com/Samapth-003/bloom-infrastructure), so this repository runs alone. This tool describes data. It gives no advice to buy or sell.
