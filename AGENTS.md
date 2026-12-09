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

- Keep equipment entries and their category IDs in `src/lib/equipments.ts` so catalog, filters and navigation stay in sync.
- Keep site-wide motion in `SiteMotion` and the global motion tokens; use lazy Framer Motion features for interactive layout transitions to limit the bundle.
- Keep home page promotions in `src/lib/promotions.ts` (shape matches future admin-editable data) so the ticker can later read from the database.
- Keep bilingual draft flyer content in `src/lib/promotions.ts` and render it with `PromotionFlyers`; separating text from image assets keeps future edits simple and avoids unconfirmed offers in generated artwork.
- Render home specialty cards and appointment choices from `specialtyCatalog` so the home page stays aligned with the official bilingual list.
- Keep the home reassurance and care-service overview in `HomeCareSections` so additive home content remains separate from the existing editorial sections.
