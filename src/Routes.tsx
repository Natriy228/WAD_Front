export const ROUTES = {
  TILE: "/waves",
  TAPE: "/tape",
  AUTH: "/login",
  DRAFT: "/draft"
}
export type RouteKeyType = keyof typeof ROUTES;
export const ROUTE_LABELS: { [key in RouteKeyType]: string } = {
  TILE: "Диапазоны",
  TAPE: "Лента",
  AUTH: "Вход",
  DRAFT: "Черновик"
};