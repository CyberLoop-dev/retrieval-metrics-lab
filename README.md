<div align="center">

![Animated header](https://capsule-render.vercel.app/api?type=waving&color=0:111827,100:7C3AED&height=180&section=header&text=Retrieval%20Metrics%20Lab&fontSize=38&fontColor=FFFFFF&animation=fadeIn)

[![Typing SVG](https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&pause=900&color=C4B5FD&center=true&vCenter=true&width=720&lines=Evaluate+ranked+search+results+with+clear+metrics.)](https://git.io/typing-svg)

[![License](https://img.shields.io/github/license/CyberLoop-dev/retrieval-metrics-lab)](LICENSE)
[![Top language](https://img.shields.io/github/languages/top/CyberLoop-dev/retrieval-metrics-lab)](https://github.com/CyberLoop-dev/retrieval-metrics-lab)
[![Stars](https://img.shields.io/github/stars/CyberLoop-dev/retrieval-metrics-lab?style=social)](https://github.com/CyberLoop-dev/retrieval-metrics-lab/stargazers)
[![Last commit](https://img.shields.io/github/last-commit/CyberLoop-dev/retrieval-metrics-lab)](https://github.com/CyberLoop-dev/retrieval-metrics-lab/commits/main)

<img src="public/assets/mark.svg" width="96" alt="Retrieval Metrics Lab mark">

</div>

## 🧭 Overview

A local browser tool for evaluating ranked retrieval results from relevance judgments. Paste query-to-document grades and ranked document IDs to calculate information-retrieval metrics without connecting to a model or external service.

## ✨ Features

- 🎯 Calculates precision@k and recall@k for each query.
- 🥇 Calculates reciprocal rank and graded nDCG@k.
- 📊 Shows per-query scores and macro averages.
- 🔒 Keeps pasted data in the browser tab; nothing is uploaded.

## 🖥️ Demo

Start the local server and use the included sample qrels and ranking data. No hosted demo is provided.

## ⚡ Quick Start

```bash
npm start
```

Open `http://127.0.0.1:4173` in your browser. Run the included checks with `npm test`.

## 🧰 Tech Stack

- **Node.js 20+** — built-in HTTP server and Node test runner.
- **Browser JavaScript** — metric calculations and local UI; no runtime dependencies.
- **License** — MIT

## 🗂️ Folder Structure

```text
retrieval-metrics-lab/
├── public/
│   ├── assets/mark.svg
│   ├── app.js
│   ├── index.html
│   ├── metrics.js
│   └── styles.css
├── tests/metrics.test.js
├── .gitignore
├── LICENSE
├── package.json
├── README.md
└── server.js
```

## 🛣️ Roadmap

- [ ] Add graded precision and recall variants.
- [ ] Add CSV import and export for evaluation runs.
- [ ] Add side-by-side comparison of two ranking systems.

## 🤝 Contributing

Issues and pull requests are welcome. Keep metric definitions explicit and include deterministic examples for new calculations.

## 📄 License

Released under the [MIT License](LICENSE).

<div align="center">

![Animated footer](https://capsule-render.vercel.app/api?type=waving&color=0:7C3AED,100:111827&height=110&section=footer&animation=fadeIn)

</div>
