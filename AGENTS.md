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
- Keep the business landing page in `src/routes/index.tsx`, with section anchors for in-page navigation; the root layout retains the shared document and providers.
- Keep WhatsApp message construction in the client-safe `src/lib/enquiry.ts` and cover enquiry rules in `src/test/enquiry.test.ts` so preferences remain consistent across contact paths.
- Import app media through CDN asset pointers; identify illustrative imagery separately from the supplied real property photos to avoid misrepresenting the accommodation.
- Use SSR-safe Framer Motion primitives for presentation; keep scroll listeners inside effects, disable spatial/continuous motion for reduced-motion visitors, and let Motion own transforms while CSS owns semantic hover shadows.
- Keep every property's details in the client-safe `src/lib/properties.ts` and render listings and enquiry paths from it, so a change to a price, charge or contact reaches every surface at once; assert those values in `src/test/properties.test.ts`.

- Pass all validated landing-page search keys on links to `/`, so navigation stays type-safe as URL-backed filters evolve.
