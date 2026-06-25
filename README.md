# Fireblocks dApp

A standalone [Vite](https://vite.dev/) + React app embedding the Yield.xyz widget.

## Getting Started

### Prerequisites

Tooling is managed with [mise](https://mise.jdx.dev/). Install the pinned Node and pnpm versions:

```bash
mise install
```

### Installation

```bash
pnpm install
```

Copy the example env file and set your API key:

```bash
cp .env.example .env
```

### Run development app

```bash
pnpm dev
```

Open [http://localhost:3002](http://localhost:3002) with your browser to see the result.

### Run production app

Create a production build:

```bash
pnpm build
```

Preview the build:

```bash
pnpm start
```

## Linting

```bash
pnpm lint        # biome check + tsc
pnpm format      # biome check --write
```
