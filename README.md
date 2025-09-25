# Tapistro - Workflow Management App (Test)

A compact workflow editor built with Vite, React and TypeScript. It uses React Flow for canvas/graph rendering and Tailwind CSS for styling. The app demonstrates a visual workflow editor with node types (Start, Action, Decision, Terminal), import/export, and a node configuration drawer.

## Loom video
[https://www.loom.com/share/cfd634b9731e4f0ea926600ab5be81c6]

## Overview

Visual workflow editor implemented with React Flow (nodes + edges + controls + minimap).

### Node types

- `BaseNode` - consistent framing, top target handle, bottom source handle, title, description, collapse control.
- `StartNode` - shows trigger type (manual/webhook/schedule/event) and endpoint when applicable.
- `ActionNode` - shows the action and parameter summary.
- `DecisionNode` - renders two bottom source handles (`yes` and `no`) and labels for branching.
- `TerminalNode` - final node showing result and optional output.


### Core features

- `Add node` - The toolbar generates a new node ID and position, then appends the node. (Click the Node buttons on the toolbar.)
- `Edit vs View mode` - Toggles draggable, connectable, and selectable behavior. (Click the Mode button on the toolbar.)
- `Import/Export` - Imports or exports the current workflow as a JSON file. (Click the Import/Export button on the toolbar.)
- `Save` - Normalizes edges (removes animation and dashed styles) and updates the workflow. (Click the Save button on the toolbar.)
- `Expand/Collapse` - Expands or collapses a node and hides or shows all descendant nodes and edges. (Click the toggle button on the node.)
- `Detail panel` - Edits node metadata and type-specific settings. (Double-click the node.)
- `Error handling` - Validates JSON on import.

### Upcoming features/enhancements

1. Fix pitfalls and minor issues
  - Prevent from infinitive edges looping between nodes
  - Remove expand/collapse button for a leaf node
2. Improve import/export validation and error UX.
3. Add autosave to `localStorage` (something like the local version history) or wire a backend (Supabase) with optimistic updates.
4. if multiple users edit workflows, implement backend locking/merge logic.


## Technical stack

- Framework: React 18 + TypeScript
- Bundler/dev server: Vite
- Styling: Tailwind CSS + PostCSS
- Canvas/graph: React Flow

## Requirements

- Node.js >= 18 (recommended)
- npm

## Install

From the project root:

```bash
npm install
```

## Available scripts

Run scripts with `npm run <script>`:

- `dev` - start the Vite dev server (hot reload)
- `build` - produce a production build (`dist`)
- `preview` - locally preview the production build
- `lint` - run ESLint across the project

Examples:

```bash
npm run dev      # start dev server
npm run build    # create production build
npm run preview  # preview production build locally
npm run lint     # run linter
```

## How to run (local development)

Requirements: Node.js >= 18, npm (or yarn/pnpm). From the project root:

```bash
npm install
npm run dev
```


---
