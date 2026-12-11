import type { Empresa } from "../modelos/Empresa";
import type { Personal } from "../modelos/Personal";
import type { Servicio } from "../modelos/Servicio";
import type { Instalacion } from "../modelos/Instalacion";
import type { Contacto } from "../modelos/Contacto";
import type { Horario } from "../modelos/Horario";
import type { Configuracion } from "../modelos/Configuracion";
import type { DatosSitio } from "../modelos/DatosSitio";

import { obtenerRuta } from "../utilidades/rutas";

async function leerArchivoJson<T>(
  archivo: string,
  senal?: AbortSignal
): Promise<T> {
  const respuesta = await fetch(
    obtenerRuta(`datos/${archivo}`),
    {
      signal: senal,
      cache: "no-cache",
    }
  );

  if (!respuesta.ok) {
    throw new Error(
      `No se pudo cargar ${archivo}. ` +
      `Código HTTP: ${respuesta.status}`
    );
  }

  return (await respuesta.json()) as T;
}

export async function obtenerDatosSitio(
  senal?: AbortSignal
): Promise<DatosSitio> {
  const [
    empresa,
    personal,
    servicios,
    instalaciones,
    contacto,
    horarios,
    configuracion,
  ] = await Promise.all([
    leerArchivoJson<Empresa>(
      "empresa.json",
      senal
    ),

    leerArchivoJson<Personal[]>(
      "personal.json",
      senal
    ),

    leerArchivoJson<Servicio[]>(
      "servicios.json",
      senal
    ),

    leerArchivoJson<Instalacion[]>(
      "instalaciones.json",
      senal
    ),

    leerArchivoJson<Contacto>(
      "contacto.json",
      senal
    ),

    leerArchivoJson<Horario[]>(
      "horarios.json",
      senal
    ),

    leerArchivoJson<Configuracion>(
      "configuracion.json",
      senal
    ),
  ]);

  return {
    empresa,

    personal: personal
      .filter((persona) => persona.activo)
      .sort((a, b) => a.orden - b.orden),

    servicios: servicios
      .filter((servicio) => servicio.activo)
      .sort((a, b) => a.orden - b.orden),

    instalaciones: instalaciones
      .filter((instalacion) => instalacion.activo)
      .sort((a, b) => a.orden - b.orden),

    contacto,

    horarios: horarios.sort(
      (a, b) => a.orden - b.orden
    ),

    configuracion,
  };
}