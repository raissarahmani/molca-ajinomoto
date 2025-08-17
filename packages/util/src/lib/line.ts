export const LINE_CATEGORY = {
  PACKAGE: "PACKAGE",
  BULK: "BULK",
} as const;

export type LineCategory = typeof LINE_CATEGORY[keyof typeof LINE_CATEGORY];

export const LINE_CATEGORY_OPTIONS = Object.values(LINE_CATEGORY).map(category => ({
  value: category,
  label: category,
}));
