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

## Application architecture
- Preserve the imported TanStack storefront and static catalog; why: source has no database or visitor accounts to migrate.
- Keep cart and favorites in the existing browser-only ShopProvider with guarded storage reads and writes; why: preserve device persistence without hydration errors or storage crashes.
- Keep checkout as a WhatsApp handoff, and render its coupon control without a nested form; why: preserve the real order channel and prevent coupon submissions from submitting delivery data.
- Keep ViaCEP in a cancellable browser hook with current-CEP guards and manual-edit protection; why: no credentials are needed and late responses must not overwrite customer changes.
- Preserve the original image bytes through project-scoped asset pointers; why: copied pointers from another project do not resolve locally.
- Preserve AI recommendations in the existing server function and gateway SDK; why: keep its catalog constraints and credentials off the browser.
- Keep customer reviews in CustomerReviews with explicit demo/verified flags; why: sample reviews must never show as real buyers or verified purchases.
- No backend is connected; the copied Supabase integration was removed; why: the storefront uses only a static catalog and browser storage.
