/** Rutas que se renderizan de forma autónoma, sin el encabezado ni el pie del sitio. */
export const STANDALONE_ROUTES = ["/elartequeconecta"];

export function esRutaAutonoma(pathname: string): boolean {
  return STANDALONE_ROUTES.some((ruta) => pathname === ruta || pathname.startsWith(`${ruta}/`));
}
