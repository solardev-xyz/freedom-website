---
title: Git without a host: Radicle repositories in Freedom
description: Freedom runs a Radicle node, so a rad:// address opens a Git repository the way a URL opens a web page, read from your own node instead of a hosting company. How to browse, seed and bring a GitHub repository over.
---

# Git without a host: Radicle repositories in Freedom

*8 December 2026*

Most open-source code lives on one company's servers. If a project's account is suspended, a repository taken down or the site is simply unreachable from where you are, the code is gone from the place everyone links to, even though thousands of people have a copy.

[Radicle](https://radicle.xyz) is Git without that host. Repositories are replicated between peers, called seeds, and each one has a Repository ID that starts with `z` and does not depend on any domain. Issues and comments travel with the repository too. Freedom runs a Radicle node in every profile, so you can open a repository by typing its address, the way you would open a web page.

## A node inside the browser

Freedom's Radicle node is not a separate program. Since 0.8.5 it runs inside Freedom through [libradicle](https://github.com/solardev-xyz/libradicle), with no extra daemon, no command line and no local port. Each profile has its own node and its own Radicle identity, which Freedom creates for you on first run. The node ships in the macOS, Linux and Windows builds.

Radicle is on by default but does not start with the browser. Switch it on from the **Nodes** menu in the toolbar, which then shows its connected peers, how many repositories you seed and the node's version. If you want it running every time, turn on **Start Radicle node** under **Settings → Nodes → Startup**. A profile that should have no Radicle at all can switch it off under **Settings → Nodes**.

## Opening a repository

Type `rad://` and a Repository ID in the address bar, and Freedom shows the repository from your own node: its name and description, how many seeds carry it and who its delegates are, counts of commits, branches and contributors, the last commit, the file tree and the rendered README. You can click through folders and open files. A link of the form `rad://<id>/tree/<commit>/…` pins the view to that commit, so you can share exactly the version you looked at.

The address bar shows a seedling icon on Radicle pages. You can bookmark a `rad://` address like any other page.

## Seeding: getting a repository onto your node

The view reads only what your node stores. If you open a repository it does not have yet, Freedom says so and offers **Seed this repository**. Seeding tells your node to fetch the repository from the network and keep a copy. The page follows along as it tries seeds one after another ("Connecting to …", "Trying another seed …"), then reloads once the repository has arrived. If that takes more than four minutes, the fetch carries on in the background and you can reload the page later.

Seeding is also how Radicle stays available: a repository you seed is one your node can hand on to other peers. On that page, **Your Seeded Repositories** lists what your node already holds, and **Browse Network** lists popular repositories. That list is the one place this page asks a public server, seed.radicle.xyz, rather than your own node.

## Bringing a GitHub repository over

Open a repository on github.com in Freedom and a **Seed to Radicle** button appears in the address bar. Click it, then **Seed to Radicle** in the panel, and Freedom clones the repository, turns it into a public Radicle repository and announces it to the network. At the end you get its new `rad:` ID, with buttons to copy it or browse it on Radicle. Freedom remembers which GitHub repositories you have already brought over and hides the button for them.

Three things to know. The import needs Git installed on your computer and the Radicle node running, and the panel tells you if either is missing. It copies the default branch, not GitHub issues or pull requests. And the new repository is signed by your node's identity, so it is your copy with its own ID, not the project's official one, unless you are the maintainer and choose to make it so.

## How to try it

1. Download Freedom 0.8.8 from the [download section](https://freedom.baby/#download) and open it.
2. Open the **Nodes** menu in the toolbar and switch on **Radicle**.
3. Type `rad://z3QXuMvMmSeEX3ZgoUidZC1v5MkKE` in the address bar. That is Freedom's own source code, which a fresh node fetches after it starts. If the page says the repository isn't on your node yet, click **Seed this repository**.
4. Click into `src/` and open a file, then bookmark the page.
5. Go to a small repository of your own on github.com and click **Seed to Radicle** in the address bar.

## For developers

Pages can read public repositories with plain `fetch('rad:<id>/…')` calls against the user's node, with no prompt. Anything more goes through `window.radicle` and asks first: seeding a repository, seeing which repositories the user seeds, or writing issues and comments as the user. [Canopy](https://github.com/solardev-xyz/canopy), a GitHub-style forge served from Swarm, is built this way. Start with the [Radicle guide](https://freedom.baby/developer/guide-radicle.html) and the [window.radicle reference](https://freedom.baby/developer/radicle.html).

The code is on [GitHub](https://github.com/solardev-xyz/freedom-browser) and [Radicle](https://radicle.network/nodes/iris.radicle.network/rad%3Az3QXuMvMmSeEX3ZgoUidZC1v5MkKE). Tell us what you are seeding at [t.me/freedom_browser](https://t.me/freedom_browser) or tag [@freedom_browser](https://x.com/freedom_browser) on X.
