# Compose Intent UI prototype

TaxWell-style **Compose Intent** flow for AI-DLC: scope-first picker, collapsed advanced stages, plan summary, and engine-accurate `/aidlc` command generation.

Uses the same data and logic as the [Interactive Composer](https://awslabs.github.io/aidlc-workflows/guide/05-1-interactive-composer/) (`docs/assets/composer/composer-logic.js` + `scripts/docs-composer-data.ts`).

```bash
export PATH="$HOME/.bun/bin:$PATH"  # if bun is not on PATH
cd apps/compose-intent-prototype
npm install
npm run dev
```

Open http://127.0.0.1:5179

This is a **reference implementation** for aidlc.taxwell.tools; it does not connect to TaxWell backends.