export const ROUTES = {
  TILE: "/waves"
}
export type RouteKeyType = keyof typeof ROUTES;
export const ROUTE_LABELS: { [key in RouteKeyType]: string } = {
  TILE: "Плитка"
};