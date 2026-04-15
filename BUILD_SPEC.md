# Auto-Structured Market Map

## Product Goal

Build a tool that turns a messy market research prompt into a clean, editable market map a consultant could use in a deck with minimal cleanup.

Core test:

Can a user go from prompt to a deck-usable market map in under 10 minutes?

## Why This First

Phase 1 is `Market Map` because it is:

- faster to ship
- easier to demo
- easier to test with early users
- a strong foundation for the later `Hypothesis Tracker`

This is not a generic research assistant. The product job is to structure ambiguity into a usable market model.

## User

Primary early user:

- students doing case prep
- analysts building first-pass market views
- consultants under time pressure

Primary use case:

- "I need a first-pass market structure for this industry fast, and I need to edit it into client-ready output."

## MVP Outcome

The MVP should produce a structured market map with:

- 3 to 6 mutually exclusive market segments
- key players for each segment
- a simple value chain from upstream to downstream
- 3 to 5 concrete trends

The output must be editable and exportable.

## MVP Inputs

Required:

- industry

Optional:

- geography
- sub-segment or focus area
- segmentation lens

If the user does not choose a segmentation lens, the system should ask:

- by customer
- by product
- by value chain

Default fallback:

- `by product`

## MVP Outputs

The output should be rendered in both:

- structured JSON for internal use
- clean human-readable format for UI and export

Minimum visible output:

1. Market summary
2. Segments
3. Key players by segment
4. Value chain
5. Trends
6. Sources

## Success Metrics

Primary metric:

- time to deck-usable first draft under 10 minutes

Secondary metrics:

- user needs fewer than 10 manual edits to the initial structure
- at least 80 percent of segments are judged non-overlapping by test users
- at least 1 export generated per user session in successful runs

## Non-Goals For V1

Do not build these in the first version:

- broad chat assistant behavior
- live collaborative editing
- automated slide design
- advanced ranking or scoring of companies
- hypothesis graphing
- deep financial modeling
- a general note-taking system

## Product Principles

1. Structure over prose
2. Clear segmentation logic over broad coverage
3. Editable output over perfect first-pass accuracy
4. Source-backed claims over unsupported model guesses
5. Fast first draft over complex workflow

## Core User Flow

1. User enters industry and optional geography/focus.
2. User selects a segmentation lens.
3. System retrieves relevant sources.
4. System proposes a draft market map in a strict schema.
5. System checks for overlap and excessive sprawl.
6. User edits segments, companies, and trends.
7. User exports a slide-ready summary.

## Functional Requirements

### 1. Input Capture

The system must collect:

- industry
- geography if provided
- focus area if provided
- segmentation lens

The system should reject empty or overly vague inputs like:

- "tech"
- "healthcare"

Instead, it should prompt for narrower framing.

### 2. Retrieval Layer

The system must use retrieval, not raw LLM memory, for factual grounding.

Preferred source categories:

- company websites
- industry reports
- public databases
- trade associations
- credible news coverage

Each extracted claim shown to the user should be traceable to a source.

### 3. Structuring Layer

The model should transform retrieved content into a fixed schema.

### 4. Constraint Logic

The system must enforce:

- maximum 6 segments
- minimum 3 segments when enough evidence exists
- mutual exclusivity between segments
- concise descriptions
- trends that are specific enough to be useful

Examples of bad trends:

- "AI is growing"
- "Technology is changing"

Examples of better trends:

- "Utilities are bundling charging deployment with grid load management software"
- "Fleet customers are shifting procurement toward turnkey charging plus maintenance contracts"

### 5. Editing Experience

The user must be able to:

- rename segments
- move companies between segments
- add or remove companies
- reorder value chain stages
- edit trend statements

Nice-to-have if time allows:

- drag-and-drop movement of companies and stages

### 6. Export

The MVP should export:

- markdown summary
- structured JSON

Phase 1.5:

- PowerPoint-friendly outline

## V1 Data Schema

```json
{
  "query": {
    "industry": "EV charging infrastructure",
    "geography": "North America",
    "focus": "commercial and fleet",
    "segmentation_lens": "value_chain"
  },
  "market_summary": {
    "title": "EV Charging Infrastructure Market Map",
    "description": "High-level overview of the market structure and current dynamics."
  },
  "segments": [
    {
      "id": "seg_1",
      "name": "Charging Hardware",
      "description": "Manufacturers of charging stations and related equipment.",
      "inclusion_rule": "Companies whose primary role is producing charging hardware.",
      "companies": [
        {
          "name": "ABB E-mobility",
          "description": "Provider of DC fast chargers and infrastructure systems.",
          "source_ids": ["src_1", "src_4"]
        }
      ]
    }
  ],
  "value_chain": [
    {
      "stage": "Component Suppliers",
      "players": ["TE Connectivity", "Infineon"],
      "source_ids": ["src_2"]
    },
    {
      "stage": "Charger Manufacturers",
      "players": ["ABB E-mobility", "Tritium"],
      "source_ids": ["src_1", "src_3"]
    }
  ],
  "trends": [
    {
      "statement": "Fleet buyers are increasingly favoring bundled hardware, software, and maintenance offerings.",
      "source_ids": ["src_5", "src_6"]
    }
  ],
  "sources": [
    {
      "id": "src_1",
      "title": "ABB E-mobility company site",
      "url": "https://example.com",
      "type": "company_site"
    }
  ]
}
```

## Segmentation Rules

The segmentation lens determines how the market is grouped.

Supported lenses in V1:

- `customer`
- `product`
- `value_chain`

Rules:

- every company should appear in one primary segment only
- segments should have a clear inclusion rule
- if overlap is detected, the system should either merge segments or force a clearer naming distinction
- the lens should be visible in the final output

## Technical Architecture

## Recommended Stack

For fastest delivery:

- frontend: Next.js
- backend: Next.js API routes or a small Node service
- LLM orchestration: server-side TypeScript
- storage: Postgres or SQLite for MVP
- search index: simple vector store or document index
- export: markdown first, PowerPoint outline second

If speed matters more than polish, a CLI prototype is acceptable before the UI.

## Pipeline

### Step 1: Query normalization

Normalize user input into a structured request.

Output:

- cleaned industry label
- geography
- focus
- lens

### Step 2: Retrieval

Collect candidate documents from approved source types.

Store:

- title
- URL
- source type
- extracted snippets

### Step 3: Evidence extraction

Extract candidate:

- segments
- company names
- value chain stages
- trend statements

### Step 4: Structured generation

Generate a market map in the target schema.

Prompting should require:

- fixed number bounds
- concise descriptions
- no unsupported claims
- explicit source references

### Step 5: Validation

Run deterministic checks:

- segment count within bounds
- no empty segments
- no duplicate companies across segments
- trends have enough specificity
- source ids exist

### Step 6: User editing

Present a clean editing interface.

### Step 7: Export

Export markdown and JSON.

## Validation Logic

The system should fail gracefully when evidence is weak.

Examples:

- if fewer than 3 strong segments are supported, say the map is low confidence
- if the geography is too broad for clean segmentation, recommend narrowing
- if sources disagree, show ambiguity instead of collapsing it silently

## Prompting Requirements

The generation step should use prompts that enforce:

- maximum 6 segments
- mutually exclusive buckets
- source-backed company placement
- trends stated as concrete market developments
- no filler text

The prompt should also remind the model:

- this output will be edited by a consultant
- clarity is more important than exhaustiveness
- unsupported claims should be omitted

## UI Scope

## MVP Screens

1. Input form
2. Results view
3. Edit mode
4. Export modal

## Results View Sections

- market summary
- segmentation lens used
- segments with companies
- value chain visualization
- trends
- source list

## Editing Controls

- inline text edit
- add or remove company
- move company to another segment
- reorder value chain stages
- regenerate a single section if needed

## User Testing Plan

Test with 3 to 5 users after the first working version.

Observe:

- where they hesitate
- what they edit first
- whether they trust the segment logic
- whether they export the result

Do not ask for opinion-only feedback like:

- "Would you use this?"

Instead ask task-based questions like:

- "What would you change before this goes into a deck?"
- "Which part feels least trustworthy?"

## Six-Week Delivery Plan

### Week 1

- define schema
- set up project repo
- build input flow
- build retrieval stubs

### Week 2

- implement retrieval plus structured generation
- add validation checks
- generate JSON output reliably

### Week 3

- build simple UI or CLI demo
- run user tests with 3 to 5 people
- capture edits and friction points

### Week 4

- improve editing controls
- tighten segmentation logic
- improve source display

### Week 5

- add export flows
- improve trend quality
- reduce generic outputs

### Week 6

- polish demo
- document user learnings
- decide whether the product has real pull

## Risks

### 1. Generic output

Risk:

- map reads like boilerplate market research

Mitigation:

- strict trend examples
- retrieval-backed prompts
- user-selected segmentation lens

### 2. Segment overlap

Risk:

- output is confusing and not usable

Mitigation:

- inclusion rules per segment
- overlap validator
- company uniqueness check

### 3. Too much scope

Risk:

- product never becomes usable

Mitigation:

- hold V1 to one main job
- do not add broad chat features
- optimize for one-hour saved

## Definition Of Done For MVP

The MVP is done when a user can:

1. enter an industry and lens
2. get a structured map with sources
3. make a few edits quickly
4. export a deliverable they would actually reuse

If it cannot produce something usable before a client meeting, it is not done.

## Phase 2 Connection: Hypothesis Tracker

The Phase 1 market map should feed a later hypothesis system.

Future flow:

1. Market Map creates a first-pass structure.
2. User selects claims worth testing.
3. Hypothesis Tracker creates hypotheses from those claims.
4. New evidence updates confidence over time.

Examples of claims that should later become hypotheses:

- "Fleet charging is the fastest-growing segment in North America."
- "Software-led charging platforms will capture more value than pure hardware vendors."

This connection matters because it turns the product from an information tool into a reasoning system.

## Immediate Build Recommendation

Start with a thin vertical slice:

- input form
- retrieval for one market
- schema generation
- JSON plus markdown export

Do not start with drag-and-drop or advanced styling.

The first milestone is not "feature complete."

The first milestone is:

- one credible market map generated end-to-end
