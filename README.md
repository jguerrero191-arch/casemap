# Auto-Structured Market Map MVP

This repository now contains a polished static prototype for the `Market Map` phase of the consulting workflow.

The product is built around a practical consultant loop:

1. frame the market
2. paste or curate evidence
3. generate a structured market map
4. pressure-test the logic
5. export a slide-ready brief

## What is implemented

- structured input for industry, geography, focus, client question, and segmentation lens
- evidence workbench for curated sources and pasted research notes
- evidence-aware synthesis into segments, value chain, trends, implications, and open questions
- deterministic validation checks for source depth, overlap, and structure quality
- editable output for summary, segments, value chain, trends, implications, and questions
- slide-ready storyline generation
- Markdown, JSON, and consulting-brief export
- local session autosave
- sample packs for multiple markets

## What this version is good for

- building a first-pass market structure from curated notes
- turning research into a cleaner consultant storyline
- pressure-testing whether segment logic is actually defensible
- preparing something that is easier to move into slides

## What is intentionally not in this version

- live web retrieval
- LLM-backed synthesis
- persistent multi-user storage
- PowerPoint file generation

Those are valid next steps, but this version is already usable as a source-backed structuring tool instead of just a canned demo.

## Run locally

Open [index.html](/Users/joseguerrero/Documents/New%20project/index.html) directly in a browser.

If you want to serve it locally:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Recommended next phase

1. Replace manual evidence entry with a retrieval layer.
2. Add structured LLM generation behind the current schema and validator.
3. Persist projects and export directly into presentation tools.
