import {
  useEffect,
  useState,
  useCallback,
} from "react";

import type { DatosSitio } from "../modelos/DatosSitio";

import {
  obtenerDatosSitio,
} from "../servicios/servicioDatos";

export function useDatosSitio() {
  const [datos, setDatos] =
    useState<DatosSitio | null>(null);

  const [cargando, setCargando] =
    useState(true);

  const [error, setError] =
    useState<string | null>(null);

  const [intento, setIntento] =
    useState(0);

  const recargar = useCallback(() => {
    setCargando(true);
    setError(null);

    setIntento(
      (valorAnterior) => valorAnterior + 1
    );
  }, []);

  useEffect(() => {
    const controlador = new AbortController();

    async function cargarDatos() {
      try {
        setCargando(true);
        setError(null);

        const informacion =
          await obtenerDatosSitio(
            controlador.signal
          );

        if (!controlador.signal.aborted) {
          setDatos(informacion);
        }
      } catch (excepcion) {
        if (controlador.signal.aborted) {
          return;
        }

        const mensaje =
          excepcion instanceof Error
            ? excepcion.message
            : "No se pudo cargar la información.";

        setError(mensaje);
      } finally {
        if (!controlador.signal.aborted) {
          setCargando(false);
        }
      }
    }

    void cargarDatos();

    return () => {
      controlador.abort();
    };
  }, [intento]);

  return {
    datos,
    cargando,
    error,
    recargar,
  };
}