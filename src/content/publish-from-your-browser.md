---
title: Publish a website from your browser: Swarm in Freedom
description: Freedom runs a Swarm node, so you can put a file, a note or a whole website on Swarm from a page inside the browser. One xDAI payment buys the storage, and no hosting company is involved.
---

# Publish a website from your browser: Swarm in Freedom

*1 December 2026*

When we introduced Freedom in January, it could only read the decentralized web. You could open a `bzz://` page, but putting your own page there meant running a node, buying postage stamps on the command line and learning what a chequebook is.

That has changed. Freedom runs a Swarm node in every profile, and since 0.8.7 that node is ready to publish after a single payment. You pick a file, a folder or some text, and it gets a `bzz://` address that anyone on Swarm can open. There is no server to rent and no account to sign up for.

## Publishing

Publishing happens on `freedom://publish`, an internal page with three buttons:

- **Publish File** uploads a single file.
- **Publish Folder** uploads a directory as one site. If the folder has an `index.html` at its top, that is the page the site opens on.
- **Publish Text** publishes whatever you type or paste. `Cmd+Enter` on a Mac, or `Ctrl+Enter` elsewhere, sends it.

The upload goes to your own node, which pins it and pushes it out to the network while a progress bar follows along. At the end you get a `bzz://` URL and the bare reference, a 64-character hash, with buttons to copy either or open the result in a new tab. **Recent Publishes**, on the same page, lists every upload with its status and time, so you can find an old link again. That list is kept on your computer.

The page uploads only files you chose in the file picker; 0.8.8 tightened this so nothing else can slip in. Publishing is off in private windows, because every publish leaves a record in your profile and puts content on the network, which goes against what a private window promises.

## Paying for storage, once

Swarm stores data in small pieces spread across the computers that run it. To keep something there, you pay for storage up front: a postage batch that covers a given amount of data for a given time.

Open the wallet sidebar, go to the **Nodes** tab and click **Set Up Publishing** (also under **Settings → Nodes → Swarm publishing**). In Freedom 0.8.8 there are three plans:

- **Starter**: up to 100 MB for 1 month
- **Advanced**: up to 1 GB for 6 months
- **Plus**: up to 5 GB for 1 year

Each shows a live price in xDAI, the dollar-pegged token on Gnosis Chain. You send that amount to your Swarm node with **Pay from Your Freedom Wallet**, or from any Gnosis Chain wallet by scanning the QR code. The node does the rest: it swaps the xDAI for xBZZ, Swarm's token, buys the storage, and funds its chequebook, the deposit it uses to pay other nodes for carrying your uploads. The pay screen says how much of the price is that deposit, which stays yours until it is spent. If your money is on another chain or in another token, the screen points you to [fund.ethswarm.org](https://fund.ethswarm.org/).

For about a minute after the purchase the storage reads **Confirming** while the network learns about it. An upload started in that time waits in the node and finishes once the storage arrives.

Storage bought this way is immutable: a full batch takes no more uploads rather than overwriting what you published earlier. **Manage Storage** shows the time remaining on each batch and lets you extend or enlarge it. Watch that date for anything you want to stay up, because once a batch runs out, the network no longer has to keep what it paid for.

## How to try it

1. Download Freedom 0.8.8 from the [download section](https://freedom.baby/#download) and open it. The Swarm node starts on its own.
2. Open the wallet sidebar. If the profile has no identity yet, it walks you through creating one first.
3. In the **Nodes** tab, click **Set Up Publishing**, choose **Starter**, and pay the quoted xDAI.
4. Type `freedom://publish` in the address bar, choose **Publish Text**, write a line and press `Cmd+Enter` or `Ctrl+Enter`.
5. Click **Open in New Tab**. Your text is now on Swarm.
6. For a website, put an `index.html` and its files in a folder and use **Publish Folder**. Keep links relative (`./style.css`, not `http://localhost:1633/...`) so the site works in Freedom and through public Swarm gateways alike.

## Giving it a name

A `bzz://` reference never changes, but nobody wants to type it. Set an ENS name's content hash to your reference in any ENS manager, and `bzz://yourname.eth` opens your site in Freedom. The site you are reading is on Swarm too, at `freedombrowser.eth`.

If you'd rather not do this by hand, Freedom Agent in 0.8.8 can build a site, publish it and register and point a `.eth`, `.wei` or `.gwei` name at it, waiting for your approval before it pays or publishes anything.

## For developers

Web pages can publish too, through `window.swarm`, once the user approves the site. The [window.swarm reference](https://freedom.baby/developer/swarm.html) covers publishing, feeds and messaging through the user's own node.

The code is on [GitHub](https://github.com/solardev-xyz/freedom-browser) and [Radicle](https://radicle.network/nodes/iris.radicle.network/rad%3Az3QXuMvMmSeEX3ZgoUidZC1v5MkKE). If you publish something, show it at [t.me/freedom_browser](https://t.me/freedom_browser) or tag [@freedom_browser](https://x.com/freedom_browser) on X.
