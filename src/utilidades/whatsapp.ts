export function obtenerEnlaceWhatsApp(
  numero: string,
  mensaje: string
): string {
  const numeroLimpio = numero.replace(/\D/g, "");

  if (!/^[1-9]\d{7,14}$/.test(numeroLimpio)) {
    return "";
  }

  const mensajeCodificado =
    encodeURIComponent(mensaje);

  return (
    `https://wa.me/${numeroLimpio}` +
    `?text=${mensajeCodificado}`
  );
}