#!/usr/bin/env node
// Entry point for `npx skillpedia-mcp`. See src/server.mjs.
import { main } from '../src/server.mjs';

main().catch((err) => {
  process.stderr.write(`[skillpedia-mcp] fatal: ${err?.stack ?? err}\n`);
  process.exit(1);
});
