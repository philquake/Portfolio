---
title: "Moving My Portfolio from Vercel to Cloudflare Workers"
excerpt: "Why this site moved, and what a Next.js app needed before it would run well on Workers."
category: "Lessons Learned"
date: "2026-12-08"
draft: true
---

## Why it moved

This portfolio started on Vercel. Vercel's Hobby plan is restricted to non-commercial use, and this site advertises services, so on 9 November 2026 I moved it to Cloudflare Workers.

The site is built with Next.js, and it runs on Workers through the `@opennextjs/cloudflare` adapter. Cloudflare Workers Builds rebuilds it on every push to the main branch.

## What had to change

### Cache Components had to go

With Next.js `cacheComponents` switched on, the app hung on Workers and returned error 1101. I turned it off, and it has stayed off.

### There is no filesystem

The blog is a folder of Markdown files, and Workers cannot read files when a request arrives. A small script now turns every post into one JSON file before the build, and the pages read from that.

### Images need a binding

`next/image` only resizes on Workers when an images binding is configured. Without it, images are served at full size and the mobile Lighthouse score drops below 90.

### A theme script broke on the live site

The theme script that runs in the page threw an error because Wrangler added `__name()` calls to it, and `__name` does not exist in the browser. Setting `keep_names` to `false` in `wrangler.jsonc` fixed it.

## Variables and secrets

The contact form needs an email address and a Resend API key. I keep the ordinary variables in the repository and the key as a Worker secret, which survives deploys.

The catch is the Cloudflare dashboard: editing or deleting a variable there creates a version that drops the repository's variables, and the contact form then answers with a 503. The form has a fallback message for that case, and I now change variables only in the repository.

## Checking before deploying

`npm run build` is not enough to show that something works on Workers. I build with `npm run cf:build` and run `wrangler dev`, which tests the site on the Workers runtime itself.
