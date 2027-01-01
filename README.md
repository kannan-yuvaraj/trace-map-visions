<div align="center">

# 🗺️ TraceMap

### A rumour can look like news in 11 days. Watch how.

TraceMap follows one false story from a tiny blog to a senator's speech, step by step.

### [▶ Open TraceMap](https://trace-map-visions.vercel.app)

[![TraceMap's home page](docs/images/home.png)](https://trace-map-visions.vercel.app)

</div>

> **This is a design demo.** The story, accounts, numbers and quotes are made up. Whatever you type, you see the same example: TraceMap doesn't check real claims.

## What you can explore

| | |
|---|---|
| **🌍 Heatmap**<br>Where the rumour took off, and the places that ignored it.<br><br>![World map of the rumour](docs/images/heatmap.png) | **🕸️ Network**<br>Who passed it to whom.<br><br>![Accounts linked by who shared the rumour](docs/images/network.png) |
| **🧼 Laundering**<br>How each step made it sound more believable.<br><br>![Six steps from a blog to a senator](docs/images/laundering.png) | **📈 Timeline**<br>How fast it grew, and how it faded.<br><br>![Posts rising and falling over a month](docs/images/timeline.png) |

<details>
<summary><b>🧠 Quick quiz: which of these is true?</b></summary>

<br>

1. 5G can use higher-frequency radio waves than 4G.
2. 5G breaks your DNA.

<details>
<summary>Show the answer</summary>

<br>

**Only the first.** That's the trick TraceMap shows: a rumour wraps something false in something true.

</details>
</details>

## Run it on your computer

You need [Node.js](https://nodejs.org) (the LTS version).

1. On this page, click **Code**, then **Download ZIP**, and unzip it.
2. Open a terminal in that folder and run these, one at a time:

```
npm ci
```
```
npm run dev
```

3. Open **http://localhost:8080**.

To stop it, press **Ctrl + C**.

<details>
<summary><b>Something not working?</b></summary>

<br>

- **"npm is not recognized"**: install Node.js, then open a new terminal.
- **The map is empty**: the country shapes come from the internet, so check your connection.

</details>

<details>
<summary><b>For developers</b></summary>

<br>

React, TypeScript, Vite and Tailwind. There's no server: the example lives in `src/data/mockData.ts`.

Every push to `main` updates the live site, usually within a minute or two. `npm test` runs the tests, and `npm run build` makes the website. Started in [Lovable](https://lovable.dev).

</details>
