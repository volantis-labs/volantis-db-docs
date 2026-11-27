# Volantis DB docs

The developer documentation of Volantis DB, an embedded database for vector, full-text, hybrid and graph search. Live at https://volantislabs.dev/volantis-db/docs/.

- Product repo: `../volantis-db` (Rust core, bindings in `bindings/`, C ABI in `crates/volantis-db-ffi`).
- Main site repo: `../volantislabs.github.io` (serves `/volantis-db/`, `/volantis-db/benchmarks/`).
- Sister docs: `../moxie-docs` (same setup, for Moxie).
- Generator: Astro Starlight. Host: Cloudflare Worker `volantis-db-docs` with static assets, route `volantislabs.dev/volantis-db/docs*`. A push to `main` builds and deploys.

## Commands

```sh
npm run dev      # local site at http://localhost:4321/volantis-db/docs/
npm run build    # build to dist/, with the link check
npm run check    # page-length check
npm run preview  # wrangler dev: the built site, served as Cloudflare serves it
npm test         # check + tracker tests
```

## Commit rules

- Never attribute a commit to Claude, Codex or a coding agent.
- Author `volantis-dev`. Remote through the SSH alias `github-volantis`.
- A commit message starts with the ticket key: `VDOCS-12: add the filters page`.
- Commit `tracker/tracker.json` in the same commit as the work.

## Ticket tracker rules

The tracker in `tracker/` is the only place where work is planned and tracked.

- UI: `node --no-warnings tracker/server.mjs`, then open http://localhost:4712
- CLI, from the repo root: `node --no-warnings tracker/cli.mjs <command>`
- Reference: `tracker/README.md`, skill `.agents/skills/tracker/SKILL.md`

1. **No work without a ticket.** Search first: `list --q "<words>"`. Then `create --title "..." --epic E<n> --type story|bug|research --theme <theme>`.
2. **Claim before work.** `move VDOCS-n in_progress`. If work stops, move the ticket to `todo` and add a progress note.
3. **Move the ticket when the state changes.** Move to done only after verification.
4. **The ticket is the record.** The description holds the goal, the acceptance criteria and the decisions.
5. **Close with a resolution.** `close VDOCS-n --resolution "..."`: what was done, how it was verified, which tickets hold the remaining work.
6. **Split, never nest.** A ticket too large for one session becomes more tickets with dependencies.
7. **Each ticket has an epic, a type and a theme.** Themes: `infra`, `content`, `design`.
8. **Dependencies are real.** `block VDOCS-n --by VDOCS-m`. Pick the next ticket from `frontier`.
9. **Delete only duplicates and mistakes.** Close all others with `Out of scope: <why>`.

Epics: E1 Foundation, E2 English content, E3 Launch.

## Writing rules

- Write in ASD-STE100 Simplified Technical English: short sentences, active voice, one instruction in each step.
- One task or one concept for each page. A maximum of approximately 200 words of text, code blocks not included. `npm run check` gives a warning above 300 words.
- Order on a page: one sentence that gives the result, the steps or the facts, an example, related pages.
- Each page has a minimum of one example: a code block, a command or a table.
- Show code in the language that has the feature. When several bindings have it, use Starlight `<Tabs syncKey="lang">` with the labels `Python`, `Node.js`, `Rust`, `Swift`, `C`.
- Write API names exactly as the source has them, in code format: `queryEmbeddedAsync`, `ze_text_query`.
- Write a link to another docs page as an absolute path with the base and an end slash: `/volantis-db/docs/search/hybrid/`. The build fails on a broken link.
- Model page: `src/content/docs/search/hybrid.mdx`.
- Do not document features that the product does not have. Check each statement against `../volantis-db` (source first, then the READMEs; where they disagree, the source wins and you record the conflict in a ticket).
- Say which platforms and bindings have a feature. Many features are Node.js and C only, or macOS only.
- Do not write numbers that are not in the product repo or in a recorded measurement.

Sources for content:

- Root guide: `../volantis-db/README.md`, `../volantis-db/CHANGELOG.md`
- Node.js: `../volantis-db/bindings/node/README.md`, `index.d.ts`
- Python: `../volantis-db/bindings/python/README.md`, `volantis_db/__init__.pyi`, `_store.py`, `_types.py`
- Swift: `../volantis-db/bindings/swift/README.md`, `Sources/VolantisDB/`
- Rust: `../volantis-db/crates/volantis-db/`, `../volantis-db/crates/volantis-db-text/README.md`
- C: `../volantis-db/crates/volantis-db-ffi/include/volantis_db.h`, `examples/`
- Cypher: `../volantis-db/crates/volantis-db-cypher/CYPHER_PROFILE.md`, `README.md`
