<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- The school game is the user's prebuilt bundle kept in `paintball/host/original/` (no source). `paintball/build-host.py` patches it (portal → lazy paintball module, pause/resume hooks, XP refund for paintball purchases) and writes `public/jogo.html` + `public/assets/`; never hand-edit files in `public/assets/`. Why: the upload had no source code.
- Paintball do Loyola is a separate vanilla three.js + DOM module in `paintball/src/`, built with `npx vite build -c paintball/vite.config.ts` into `public/pb/paintball.js`, then rerun `python3 paintball/build-host.py` (it versions the import URL). Why: players in the normal school never download or run paintball code.
- Paintball rules/economy live in pure modules (`paintball/src/game/rules.ts`, `weapons.ts`) tested by `src/test/paintball-rules.test.ts`. Debug: open with `?pbdebug` to get `window.__pb` (Match) with `sim(seconds)`.
- Arena data (`public/pb/map.json`, `map.dat` gzip, `tex/`) was extracted from the school's world builder by the scripts in `paintball/host/`; regenerate only if the school layout changes.
- `src/routes/index.tsx` hosts `OnlineGame`, which frames `/jogo.html` and owns Cloud accounts, presence, chat and X1 bridging; the Netlify ZIP serves `jogo.html` as `index.html` with `assets/`, `pb/`, `_redirects`, `_headers`. Why: the Lovable version is online, while the ZIP remains the independent offline build.
- School mods load in filename order from `paintball/host/mods/`; `40-quests.js` owns story quests, the almoxarifado key/lock, hatch teleport, underground darkness and the anti-limbo net through `window.__JL_*` hooks patched in by `build-host.py`; extra images live in `paintball/host/extra/` and are copied to `public/assets/`. Why: the school bundle has no source, so all logic hangs off guarded hooks.
- Online accounts and persistence live in the TanStack parent, with a same-origin message bridge to the standalone school; keep account credentials out of the school bundle. Why: the static offline export must stay independent of Cloud and privileged code.
- Registration confirms synthetic addresses only inside the validated, rate-limited signup server function; roles are assigned separately through privileged provisioning, never signup metadata. Why: username-only accounts cannot receive confirmation mail and must not self-promote.
- School mods: 70-npcfix.js unsticks NPCs whose route stops progressing (snap to next waypoint, then to destination). Why: bundle pathing has no source to fix.
