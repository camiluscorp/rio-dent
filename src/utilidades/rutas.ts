export function obtenerRuta(
  ruta: string
): string {
  if (!ruta.trim()) {
    return "";
  }

  if (/^https?:\/\//i.test(ruta)) {
    return ruta;
  }

  const rutaLimpia = ruta.replace(/^\/+/, "");

  return `${import.meta.env.BASE_URL}${rutaLimpia}`;
}