---
title: "Building Two Demo Business Websites"
excerpt: "A fictional law firm and a fictional builder, and how to look convincing without misleading anyone."
category: "Software Development"
date: "2026-12-08"
draft: true
---

## Two different visitors

My portfolio includes two multi-page demonstration websites. Both businesses are fictional: Calder Vaughn & Reid is a Jamaican law firm, and Bluestone Build & Maintain is a Jamaican builder. Each one starts from what a visitor needs to find out.

Someone choosing a lawyer wants to know whether the firm handles their kind of matter and who they would be dealing with. So the law firm site has practice area pages, an attorney directory filtered by position, individual profiles, short articles and a consultation request form. Attorneys and practice areas link to each other.

People planning building work compare a few firms quickly, and some live overseas and need to know how they would follow the job. The builder's site states each service on its own page, shows a project gallery filtered by type, outlines the process, answers common questions and keeps a quote request one tap away.

## Two looks of their own

The law firm uses a restrained navy and serif design. The builder is bolder, in slate grey and safety orange, with large photography. The rest of my portfolio uses theme colours, but the demos use fixed colours, so switching the portfolio's theme does not change them.

## Keeping it light

Both sites are statically generated Next.js pages, with their content in typed data files and Tailwind CSS for layout. The browser does very little work:

- The attorney and project filters use CSS only.
- The mobile menu and the builder's FAQ open with native HTML elements.
- There are two small client components: one menu marks the current page, and one form handles the demonstration.

## Looking real without misleading anyone

A demo should feel like a real business, but nobody should mistake it for one.

- Every page carries a demonstration banner.
- There are no testimonials, case results or statistics.
- Contact details are reserved examples.
- The forms send and store nothing.
- Monograms stand in for attorney portraits, so no real face carries a made-up name.
- Building projects are labelled as samples and shown with stock photos from Unsplash.
- The demo pages are kept out of search engines and the sitemap.

## What I took from it

For a professional firm, how pages link people to services matters more than decoration. A service site works when the next step is obvious from anywhere on the page.

You can try both: the [law firm](/demos/calder-vaughn-reid) and the [builder](/demos/bluestone-build).
