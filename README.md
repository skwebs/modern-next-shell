# Modern Next.js Workspace Shell

A fresh responsive Next.js App Router starter with a two-section navigation architecture:

- **Primary navigation** stays in the desktop sidebar and in the mobile slide-in drawer.
- **Secondary navigation** stays in the desktop sidebar and moves to a fixed mobile bottom bar below 768 CSS pixels.
- Desktop sidebar is 260px wide, collapsible, and configurable on the left or right.
- Mobile drawer opens from the selected sidebar side.
- Light, dark and system themes using `next-themes`.
- Sidebar position and collapsed state persist in `localStorage`.
- Each navigation destination is a real App Router page with sample content.
- CSS viewport breakpoints are used instead of user-agent/device detection. This is intentional for Android Chrome's Desktop site mode: when the browser exposes a desktop-width layout viewport, the desktop shell is used.

## Requirements

- Node.js 20.9+ (Node.js 24 LTS is a good choice)
- npm 10+

## Install and run

```bash
npm install
npm run dev
```

Open http://localhost:3000. The root route redirects to `/dashboard`.

## Production checks

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

## Project structure

```text
src/
  app/
    (workspace)/
      analytics/page.tsx
      dashboard/page.tsx
      documents/page.tsx
      help/page.tsx
      messages/page.tsx
      notifications/page.tsx
      projects/page.tsx
      settings/page.tsx
      team/page.tsx
      layout.tsx
    globals.css
    layout.tsx
    page.tsx
  components/
    layout/
      app-shell.tsx
      page-heading.tsx
    ui/
      button.tsx
    theme-provider.tsx
  lib/
    navigation.ts
    utils.ts
```

## Navigation model

Edit `src/lib/navigation.ts` to add, remove or rename navigation entries:

- `primaryNavigation`: items shown in the desktop sidebar and mobile drawer.
- `secondaryNavigation`: items shown in the desktop sidebar and moved to the mobile bottom bar.

The sidebar side is changed from Settings and persisted under `workspace-sidebar-position`. The desktop collapsed state is persisted under `workspace-sidebar-collapsed`.

## shadcn/ui

This project follows the shadcn/ui New York conventions and includes a local Button primitive plus `components.json`. shadcn/ui is source-owned, not a runtime component library. Add further primitives when needed, for example:

```bash
npx shadcn@latest add card dialog dropdown-menu sheet tooltip separator
```

Review generated component files before committing them.

## Notes

- No database, authentication, analytics SDK or external image assets are included; this is a UI shell starter with sample content.
- `maximumScale` is deliberately not set in the viewport configuration, preserving user zoom accessibility.
- The mobile bottom navigation accounts for device safe-area insets.
