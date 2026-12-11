---
title: Freedom for iPhone: public beta on TestFlight
description: Freedom for iPhone and iPad is out as a public beta on Apple TestFlight. It opens everyday websites and sites on Swarm and IPFS from one address bar, resolves .eth names, and carries a built-in wallet.
---

# Freedom for iPhone: public beta on TestFlight

*11 December 2026*

Freedom for iPhone is out as a public beta on Apple TestFlight. Anyone can install it from the public link, with no invitation by email: [join the TestFlight beta](https://testflight.apple.com/join/yeXZSZbZ).

Like Freedom on the desktop, the iPhone app is a browser for the regular web and the decentralized web in one. The TestFlight page puts it this way: "Browse everyday websites and open sites hosted on IPFS and Swarm from the same address bar. Try a .eth name, open a second tab, or bookmark a page to revisit later." It is built for iPhone and iPad.

## How to get it

1. Install Apple's [TestFlight](https://apps.apple.com/app/testflight/id899247664) app from the App Store on your iPhone or iPad.
2. Open [the TestFlight link](https://testflight.apple.com/join/yeXZSZbZ) on that device and tap **Install**.

TestFlight tells you when a new build is out. Each build can be used for up to 90 days after it was uploaded, so keep it updated.

## Nodes on the phone

Freedom doesn't fetch Swarm or IPFS content through a public gateway. The app carries its own nodes: a Swarm node and an IPFS node, both started when the app launches. A `bzz://`, `ipfs://` or `ipns://` address is loaded from your own node, peer to peer. If you want the memory back, you can switch either node off in Settings, and pages on that network won't load until you turn it on again.

A `.eth` name is resolved on the phone as well. By default Freedom checks the name cryptographically with Colibri, and it can fall back to asking several public Ethereum endpoints and comparing their answers. If a name's answer comes from only one endpoint, Freedom shows a warning page and asks you to tap **Continue once** before loading it. A shield in the address bar shows how the name was resolved. The app also resolves `.wei` and `.gwei` names and Tezos Domains (`.tez`).

## Browsing

Besides tabs and bookmarks, the app has history, find in page, downloads and private tabs. A private tab keeps no history, and its cookies and site data are gone when the tab closes. Swiping from the left edge goes Back and from the right edge goes Forward, as in Safari. Ad blocking is on by default and uses filter lists from the EasyList family and uBlock Origin.

A `bzz://`, `ipfs://`, `ens://` or other decentralized-web link tapped in another app, such as Mail or Messages, can open in Freedom.

## Wallet and publishing

The app has a built-in Ethereum wallet, protected by the Keychain and unlockable with Face ID. You can create a new wallet or import a recovery phrase, keep several wallets under one phrase, and send and receive. Websites can ask to connect to it through `window.ethereum`, and you approve each connection and signature yourself.

Your Swarm node can publish too. After you buy storage with xDAI on Gnosis Chain, **Publish on Swarm** in the Swarm node's page uploads a file, a folder or some text from the phone and gives you a `bzz://` address.

The app also runs a Radicle node and opens apps stored in smart contracts at `web3://` addresses.

## A beta

This is a beta, so expect rough edges, and please tell us when you hit one. Freedom for [Android](https://github.com/solardev-xyz/freedom-browser-android) is still in development.

## Feedback

The iPhone app's code is public on [GitHub](https://github.com/solardev-xyz/freedom-browser-ios). Report bugs and ideas as [issues on the iOS repo](https://github.com/solardev-xyz/freedom-browser-ios/issues), or talk to us at [t.me/freedom_browser](https://t.me/freedom_browser) and on X at [@freedom_browser](https://x.com/freedom_browser). The desktop browser's code is on [GitHub](https://github.com/solardev-xyz/freedom-browser) and [Radicle](https://radicle.network/nodes/iris.radicle.network/rad%3Az3QXuMvMmSeEX3ZgoUidZC1v5MkKE).
