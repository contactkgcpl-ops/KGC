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
- All site content (services, industries, approach, contact) lives in `src/data/site.ts`; pages read from it so copy changes happen in one place.
- Old URLs (/industrial-consulting/*, /engineering-solutions/*, /methodology) are kept as redirect routes because the site was already published.
- No enquiry form: contact happens only via direct email, phone and WhatsApp links (client's decision); a floating WhatsApp button (WhatsAppFloat in primitives.tsx) sits site-wide at bottom-right, with BackToTop stacked above it.
- Shared layout and motion tokens live in src/styles.css; reuse section-space, hero-space and portrait utilities to keep page rhythm consistent.
- Reuse ExpertisePanel for editorial profile layouts; it reads existing service data rather than introducing unverified credentials.
- Entrance motion uses CSS and IntersectionObserver, with reduced-motion support and no animation dependency, to keep mobile rendering lightweight.
- Keep the homepage portrait separate from the profile portrait in the shared image data. The homepage portrait is a transparent-background cutout that sits directly on the navy hero, with only a bottom fade mask; keep that mask and the entrance motion in homepage-only utilities so other pages stay unchanged.
