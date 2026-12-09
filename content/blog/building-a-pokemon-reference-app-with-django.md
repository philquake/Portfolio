---
title: "Building a Pokémon Reference App with Django"
excerpt: "Turning data from PokéAPI into a local database with a Pokédex, team builder and JSON API."
category: "Python and Backend Development"
date: "2026-12-08"
draft: true
---

## The idea

[PokéAPI](https://pokeapi.co/) is a rich public data source, but its data is spread across many endpoints. Pokédatabase pulls it into a local database and presents it as one browsable reference. It is a Django app with SQLite and Bootstrap, and it is still in active development.

## The data model

There are separate models for alternate forms, moves, abilities and items. Three models carry the core Pokémon data:

- `Pokemon`: one row per species, with stats, types, abilities, matchups, evolution chain, generation and region.
- `PokemonMove`: one row per move, game version and learn method.
- `PokemonEncounter`: one row per wild encounter location and game version.

Storing the data locally means a page does not have to wait on PokéAPI.

## Getting the data in

A fresh copy of the project does not need PokéAPI at all. The repository includes a compressed seed with all 1025 Pokémon, their alternate forms, learnsets and encounters, plus moves, abilities and items. One command loads it:

```bash
python manage.py import_pokemon_json
```

It is safe to run again, because existing rows are updated rather than duplicated.

Refreshing from the API is a different job. A full refresh takes too long for a web request, so larger syncs run as a management command. Each Pokémon is saved as soon as it is fetched, so an interrupted sync keeps its progress. A staff-only page handles refreshes from the browser.

## What you can do with it

- Search and filter the Pokédex by region and type.
- Open a detail page with stats, moves, encounters, alternate forms and the requirements for each evolution step.
- Compare two to four Pokémon.
- Build a team of up to six and see its defensive weaknesses and move-type coverage.
- Query a read-only JSON API under `/api/`.

The team builder needs no account. The team lives in the address, for example `/team/?p=bulbasaur,charizard`, so sharing a team means sharing a link.

## Testing

The project has Django tests for data, templates, URLs and views, plus Selenium tests that drive a real browser. Writing tests alongside features made it safe to restructure the data layer.

The code is on [GitHub](https://github.com/philquake/PokeDatabase). Pokédatabase is an independent project and is not affiliated with or endorsed by Nintendo, Game Freak, Creatures Inc. or The Pokémon Company.
