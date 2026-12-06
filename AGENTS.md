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

- The active school build is the user's prebuilt import in `paintball/host/current/` (currently v10); `paintball/build-host.py` delegates to `paintball/import-current.py`, which copies it into `public/` and rewrites the lazy online import to the adapter in `paintball/host/integration/online.js`. Never hand-edit `public/assets/` or rebuild paintball over this import. Why: the upload has no editable source and must stay reproducible from the imported folder.
- Paintball do Loyola is a separate vanilla three.js + DOM module in `paintball/src/`, built with `npx vite build -c paintball/vite.config.ts` into `public/pb/paintball.js`, then rerun `python3 paintball/build-host.py` (it versions the import URL). Why: players in the normal school never download or run paintball code.
- Paintball rules/economy live in pure modules (`paintball/src/game/rules.ts`, `weapons.ts`) tested by `src/test/paintball-rules.test.ts`. Debug: open with `?pbdebug` to get `window.__pb` (Match) with `sim(seconds)`.
- Arena data (`public/pb/map.json`, `map.dat` gzip, `tex/`) was extracted from the school's world builder by the scripts in `paintball/host/`; regenerate only if the school layout changes.
- `src/routes/index.tsx` hosts `OnlineGame`, framing `/jogo.html`; the imported lobby/chat send validated same-origin requests through a credential-free adapter to the parent, which owns Cloud accounts, presence and X1. Exclude the uploaded foreign online client. Why: keep current accounts/security while retaining the imported in-game interface.
- School mods load in filename order from `paintball/host/mods/`; `40-quests.js` owns story quests, the almoxarifado key/lock, hatch teleport, underground darkness and the anti-limbo net through `window.__JL_*` hooks patched in by `build-host.py`; extra images live in `paintball/host/extra/` and are copied to `public/assets/`. Why: the school bundle has no source, so all logic hangs off guarded hooks.
- Online accounts and persistence live in the TanStack parent, with a same-origin message bridge to the standalone school; keep account credentials out of the school bundle. Why: the static offline export must stay independent of Cloud and privileged code.
- Registration confirms synthetic addresses only inside the validated, rate-limited signup server function; roles are assigned separately through privileged provisioning, never signup metadata. Why: username-only accounts cannot receive confirmation mail and must not self-promote.
- School mods: 70-npcfix.js unsticks NPCs whose route stops progressing (snap to next waypoint, then to destination). Why: bundle pathing has no source to fix.
- School visual budgets live in `paintball/host/integration/school-performance.js`, inserted by `import-current.py`; only pose animation, render layers, shadow casters and canvas resolution may be throttled, never NPC simulation or online hooks. Why: the imported bundle must stay reproducible and multiplayer must keep its original timing.
- The teacher panel at `/professor` uses admin-checked server functions and RLS; default Physics lessons remain in `paintball/host/physics-lessons.json`, while `question_overrides` stores only online edits. Why: teachers can manage classes without making offline play dependent on Cloud or exposing student progress.
- Extra school features (admin badges, aura, physics cape and Inverted Loyola extras) use `import-current.py:add_school_extras`, `school-extras.js` and the shoulder-mounted cloth module `school-cape.js`; aura/cape share the existing back slot and remote equipment flags are filtered by parent-verified admin IDs. Why: keep imports reproducible, cloth lightweight and badges non-self-claimed.
- `question_overrides` is readable directly only by admins; `enterOnline` serves edited questions to students server-side. Why: no blanket table read.
- Third-person locomotion (body turns toward strafe/diagonal movement, reversed stride when walking back), remote-player heading, staff-room seated teacher heading and the classroom chair backrest tilt are patched by `import-current.py:add_school_motion` plus `paintball/host/integration/school-motion.js`. Visual only. Why: the bundle has no source and online/NPC simulation must stay untouched.
