export const ROUTES = {
  TILE: "/waves",
  AUTH: "/login",
  DRAFT: "/draft"
}
export type RouteKeyType = keyof typeof ROUTES;
export const ROUTE_LABELS: { [key in RouteKeyType]: string } = {
  TILE: "Диапазоны",
  AUTH: "Вход",
  DRAFT: "Черновик"
};