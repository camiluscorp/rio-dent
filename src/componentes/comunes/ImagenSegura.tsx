import { useState } from "react";
import { ImageOff } from "lucide-react";

import {
  obtenerRuta,
} from "../../utilidades/rutas";

interface Propiedades {
  ruta?: string;
  respaldo: string;
  alternativa: string;
  clase?: string;
  prioritaria?: boolean;
}

interface PropiedadesImagen {
  rutaPrincipal: string;
  rutaRespaldo: string;
  alternativa: string;
  clase: string;
  prioritaria: boolean;
}

function ImagenConRespaldo({
  rutaPrincipal,
  rutaRespaldo,
  alternativa,
  clase,
  prioritaria,
}: PropiedadesImagen) {
  const [origen, setOrigen] = useState(
    rutaPrincipal || rutaRespaldo
  );

  const [sinImagen, setSinImagen] =
    useState(false);

  function manejarError() {
    if (
      rutaRespaldo &&
      origen !== rutaRespaldo
    ) {
      setOrigen(rutaRespaldo);
      return;
    }

    setSinImagen(true);
  }

  if (sinImagen || !origen) {
    return (
      <div
        role="img"
        aria-label={alternativa}
        className={`
          flex items-center justify-center
          bg-fondo-alterno ${clase}
        `}
      >
        <ImageOff
          size={48}
          className="text-gris-corporativo"
          aria-hidden="true"
        />
      </div>
    );
  }

  return (
    <img
      src={origen}
      alt={alternativa}
      className={clase}
      loading={
        prioritaria ? "eager" : "lazy"
      }
      decoding="async"
      onError={manejarError}
    />
  );
}

export default function ImagenSegura({
  ruta = "",
  respaldo,
  alternativa,
  clase = "",
  prioritaria = false,
}: Propiedades) {
  const rutaPrincipal = obtenerRuta(ruta);

  const rutaRespaldo = obtenerRuta(respaldo);

  return (
    <ImagenConRespaldo
      key={JSON.stringify([
        rutaPrincipal,
        rutaRespaldo,
      ])}
      rutaPrincipal={rutaPrincipal}
      rutaRespaldo={rutaRespaldo}
      alternativa={alternativa}
      clase={clase}
      prioritaria={prioritaria}
    />
  );
}