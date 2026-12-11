# Compose Intent UI prototype

Screenshot-faithful **demo shell** (fictional “Acme Corp” spaces and intents): spaces rail, Compose Intent form, AI-DLC settings, two-column stage grid, and Work + Timeline. Scope-first guidance with customize stages collapsed by default.

Uses the same data and logic as the [Interactive Composer](https://awslabs.github.io/aidlc-workflows/guide/05-1-interactive-composer/) (`docs/assets/composer/composer-logic.js` + `scripts/docs-composer-data.ts`).

UI primitives use [shadcn/ui](https://ui.shadcn.com/) (Radix + Tailwind v4). Init pattern:

```bash
pnpm dlx shadcn@latest init -t vite -y
```

```bash
export PATH="$HOME/.bun/bin:$PATH"  # predev/prebuild: composer-data.json
cd apps/compose-intent-prototype
pnpm install
pnpm run dev
```

Open http://127.0.0.1:5179

Demo data lives in `src/data/demo.ts`. This prototype does not connect to real workspace backends.