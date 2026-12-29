---
summary: Researchers bring examples to look at (pictures, films, sounds, 3D, texts) for every new piece of work, and makers open them before they start and hold the result beside them.
status: accepted
date: 2026-12-28
---
# Examples to look at, not only words

## Decision

For everything new, in every field, the researchers collect examples of different kinds, as many as the job needs, in `work/<job>/examples/`. The brief names the folder, the maker opens the files before starting, the reviewer compares. `system/examples.mjs` finds, fetches and shows them. What an agent cannot open, the user loads.

## Why

In the first trials it had to be asked for again and again. Until then the makers got links and text, because no rule asked for pictures and no tool made films visible to an agent. The rule stood nowhere in the kit.

## Consequences

- What others made lies in `files/`, which git ignores, and never goes into a product without a fitting licence.
- Sites that shut out programs are not gone around. YouTube gives an agent only the cover picture.
- From the same trials came four smaller rules: choices in one style, the accepted drawing is the measure for the model, sounds start from real recordings and the user picks from numbered candidates, a game step needs a purpose one can see.
