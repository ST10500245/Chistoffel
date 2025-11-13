export const categories = [
  "Appetizers",
  "Main Courses",
  "Desserts",
  "Beverages",
] as const;

export type Category = typeof categories[number];
