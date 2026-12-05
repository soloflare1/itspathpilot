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

## Academic application architecture

- Keep the academic catalog, pure learning engine and client-only persistent store separate; the engine accepts catalog data rather than department identifiers, so new disciplines require data rather than page rewrites.
- All academic workspace routes read the same learner store; assessment and practice updates recalculate recommendations, gaps and roadmap comparisons together to prevent divergent module state.
- Preserve the legacy prototype modules only for backward-compatible source content; new academic screens use the configurable catalog and never the old Mathematics-only store.

## Website presentation

- Keep public website navigation and feature content in shared browser-safe site modules, with distinct content routes; this prevents inconsistent product descriptions and broken mobile navigation.
- Use one photo slideshow for the homepage with device-local controls and no API dependency; the website remains functional without a learning backend.
