<p align="center">
  <img src="docs/images/tracetruth.svg" width="100%" alt="TraceTruth AI. A rumour can look like news in 11 days. Six dots climb from a blog that seems 5% believable to a senator who seems 92% believable. A demo with a made-up story, not a fact-checker.">
</p>

<h3 align="center">A tiny blog makes something up. Eleven days later, a senator repeats it. TraceTruth AI shows every step in between.</h3>

<h2 align="center"><a href="https://trace-map-visions.vercel.app">Try it now: trace-map-visions.vercel.app</a></h2>

<p align="center">Free, no account, nothing to install.</p>

<p align="center">
  <a href="#play-spot-the-trick">Spot the trick</a> &nbsp;·&nbsp;
  <a href="#what-you-can-explore">What you can explore</a> &nbsp;·&nbsp;
  <a href="#run-it">Run it</a> &nbsp;·&nbsp;
  <a href="#good-to-know">Good to know</a>
</p>

Rumours don't become believable all at once. Each time one is passed on, it loses a little of where it came from and picks up a little trust.

TraceTruth AI takes one made-up story, "5G damages your DNA", and lets you follow it from person to person, place to place and day to day.

**It doesn't check real claims. It shows how a false one travels.**

![TraceTruth AI's home page, with a search box and the words: See how a rumour travels](docs/images/home.png)

## Play: spot the trick

Each of these is a step in the story. What makes it sound true? Guess, then click.

<details>
<summary>📝 <b>"Leaked documents prove 5G towers emit DNA-fragmenting radiation…"</b></summary>
<br>

**The documents don't exist.** "Leaked" sounds exciting, and explains why you can't see them.

*How believable it seems so far: 5%*
</details>

<details>
<summary>📣 <b>"They don't want you to see this."</b></summary>
<br>

**It makes you feel, so you don't stop to ask.** Who are "they"? It never says.

*Now: 18%*
</details>

<details>
<summary>🥼 <b>"As a former research scientist, I can confirm…"</b></summary>
<br>

**"Former" is doing a lot of work.** In the story, this person lost their credentials, and the studies they mention were made up.

*Now: 42%*
</details>

<details>
<summary>📰 <b>"Concerns grow over 5G safety as scientists raise alarm"</b></summary>
<br>

**"Scientists" is one person with a video.** The same one.

*Now: 61%*
</details>

<details>
<summary>🏛️ <b>"Multiple news outlets have confirmed growing scientific concerns."</b></summary>
<br>

**They all copied each other.** Follow the chain back and there is still just one blog.

*Now: 92%* 🎉 *for the rumour, anyway.*
</details>

### One trick question

<details>
<summary>🤔 <b>5G can use higher-frequency radio waves than 4G. True or false?</b></summary>
<br>

**True.** That's how it works: wrap one false thing in a few true ones, and the whole parcel looks honest.
</details>

## What you can explore

| | |
|---|---|
| 🌍 **Heatmap** | Where the story took off, and the cities that shrugged. |
| 🕸️ **Network** | Who passed it to whom. Point at a dot to see more. |
| 🧼 **Laundering** | The six steps that made it believable. Click one to see its trick. |
| 📈 **Timeline** | How fast it grew, and how it faded. |

![The Laundering tab. How believable the story seems climbs from 5% at a blog to 78% after a TV programme.](docs/images/laundering.png)

<details>
<summary><b>See the other three</b></summary>
<br>

![A world map with coloured dots where the story spread](docs/images/heatmap.png)

![Accounts joined by lines showing who passed the story on](docs/images/network.png)

![Reddit and YouTube posts rising to a peak, then falling away](docs/images/timeline.png)
</details>

## Run it

You only need the [website](https://trace-map-visions.vercel.app) to use TraceTruth AI. To run your own copy, you need [Node.js](https://nodejs.org) 20 or newer.

**1. Download it.** On this page click the green **Code** button, then **Download ZIP**. Unzip it.

**2. Open a terminal in that folder.** On Windows, open the unzipped folder that has `README.md` in it, click the address bar, type `powershell` and press Enter.

**3. Type these lines**, one at a time:

```bash
npm ci
npm run dev
```

**4. Open http://localhost:8080** 🎉 Keep the terminal open while you use it.

**Next time**, you only need the last line.

<details>
<summary><b>🩹 Something isn't working</b></summary>
<br>

- **"npm is not recognized":** install Node.js, then open a new terminal.
- **"running scripts is disabled on this system":** type `npm.cmd` instead of `npm`.
- **The map is empty:** the country shapes come from the internet, so check your connection.
</details>

## Good to know

- **Everything in it is invented.** The accounts, numbers, quotes and dates are made up. Names of real places, websites and online groups are only there as scenery. They didn't do any of this.
- **It gives everyone the same story.** Whatever you type, you see the 5G example. Don't use it to decide if something is true.
- **There's no AI in it yet.** The report is written in advance, not worked out from what you type.
- **It doesn't keep what you type.** There's no server and no account.

<details>
<summary><b>For developers</b></summary>
<br>

React, TypeScript, Vite and Tailwind, started in [Lovable](https://lovable.dev). There's no backend: the whole story lives in [`src/data/mockData.ts`](src/data/mockData.ts) and [`LaunderingPathway.tsx`](src/components/tracetruth/LaunderingPathway.tsx).

`npm test` runs the tests and `npm run build` makes the website. Every push to `main` updates the live site.
</details>
