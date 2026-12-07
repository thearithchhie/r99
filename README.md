# Nuxt 3 Admin Dashboard

A minimal, shadcn/ui-inspired admin dashboard built with Nuxt 3 and TypeScript. No UI library — the primitives live in `components/ui`.

```bash
npm install
npm run dev
```

Open http://localhost:3000/users.

## Structure

| Path | What it is |
| --- | --- |
| `layouts/default.vue` | App shell: sidebar + sticky header; sidebar becomes a drawer below 1024px |
| `components/layout/` | `AppSidebar`, `AppHeader` |
| `components/ui/` | `UiButton`, `UiCard`, `UiBadge`, `UiInput`, `UiSelect`, `UiAvatar`, `UiPagination` |
| `components/users/` | `UserStats`, `UserFilters`, `UserTable`, `ConfirmDialog` |
| `composables/usePagination.ts` | Generic client-side pagination (10 per page) |
| `data/users.ts` | 20 sample users |
| `types/` | `User`, `UserRole`, `UserStatus`, `BadgeVariant` |
| `assets/css/main.css` | Design tokens (neutral zinc palette) |

Search and filters reset to page 1; deleting asks for confirmation and keeps the current page valid.
