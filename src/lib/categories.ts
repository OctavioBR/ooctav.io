// Project categories. Each icon is the inner markup of a 24×24 stroked
// SVG (Lucide style), drawn by ProjectList next to the year.

export const TOOL = {
  label: 'Tool',
  // Lucide "cog"
  icon:
    '<path d="M11 10.27 7 3.34"/><path d="m11 13.73-4 6.93"/><path d="M12 22v-2"/><path d="M12 2v2"/>' +
    '<path d="M14 12h8"/><path d="m17 20.66-1-1.73"/><path d="m17 3.34-1 1.73"/><path d="M2 12h2"/>' +
    '<path d="m20.66 17-1.73-1"/><path d="m20.66 7-1.73 1"/><path d="m3.34 17 1.73-1"/><path d="m3.34 7 1.73 1"/>' +
    '<circle cx="12" cy="12" r="2"/><circle cx="12" cy="12" r="8"/>',
}

export const SAAS = {
  label: 'SaaS',
  // Lucide "app-window"
  icon: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M10 4v4"/><path d="M2 8h20"/><path d="M6 4v4"/>',
}

// Keyed by the `category` value in project frontmatter.
export const CATEGORIES = { tool: TOOL, saas: SAAS }
export type Category = keyof typeof CATEGORIES
export const CATEGORY_IDS = Object.keys(CATEGORIES) as [Category, ...Category[]]
