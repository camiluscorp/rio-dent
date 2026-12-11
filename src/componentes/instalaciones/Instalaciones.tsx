import { useState } from "react";
import { ZoomIn } from "lucide-react";

import type { Instalacion } from "../../modelos/Instalacion";
import type { Configuracion } from "../../modelos/Configuracion";

import Contenedor from "../comunes/Contenedor";
import TituloSeccion from "../comunes/TituloSeccion";
import ImagenSegura from "../comunes/ImagenSegura";
import Dialogo from "../comunes/Dialogo";

interface Propiedades {
  instalaciones: Instalacion[];
  configuracion: Configuracion;
}

export default function Instalaciones({
  instalaciones,
  configuracion,
}: Propiedades) {
  const [
    seleccionada,
    setSeleccionada,
  ] = useState<Instalacion | null>(null);

  function cerrarDialogo() {
    setSeleccionada(null);
  }

  if (instalaciones.length === 0) {
    return null;
  }

  return (
    <section
      id="instalaciones"
      className="bg-fondo-alterno py-16 lg:py-24"
    >
      <Contenedor>
        <TituloSeccion
          etiqueta="Comodidad y tecnología"
          titulo="Nuestras instalaciones"
          descripcion="
            Espacios pensados para brindar
            una atención cómoda y profesional.
          "
        />

        <div
          className="
            grid gap-6 sm:grid-cols-2
            lg:grid-cols-3
          "
        >
          {instalaciones.map((instalacion) => (
            <article
              key={instalacion.id}
              className="
                overflow-hidden rounded-2xl
                border border-gris-perla
                bg-white
              "
            >
              <button
                type="button"
                aria-label={`Ampliar imagen de ${instalacion.titulo}`}
                onClick={() =>
                  setSeleccionada(instalacion)
                }
                className="
                  group relative block
                  w-full overflow-hidden
                "
              >
                <ImagenSegura
                  ruta={instalacion.imagen}
                  respaldo={
                    configuracion.imagenes.imagenGenerica
                  }
                  alternativa={instalacion.titulo}
                  clase="
                    aspect-[4/3] w-full
                    object-cover transition-transform
                    duration-500
                    group-hover:scale-105
                  "
                />

                <span
                  className="
                    absolute bottom-4 right-4
                    flex h-10 w-10
                    items-center justify-center
                    rounded-full bg-white/90
                    text-primario-oscuro
                    shadow-sm
                  "
                >
                  <ZoomIn size={21} />
                </span>
              </button>

              <div className="p-6">
                <h3 className="mb-2 text-lg font-bold">
                  {instalacion.titulo}
                </h3>

                <p
                  className="
                    text-sm leading-relaxed
                    text-texto-secundario
                  "
                >
                  {instalacion.descripcion}
                </p>
              </div>
            </article>
          ))}
        </div>

        <Dialogo
          abierto={seleccionada !== null}
          titulo={seleccionada?.titulo || ""}
          cerrar={cerrarDialogo}
        >
          {seleccionada && (
            <div>
              <ImagenSegura
                ruta={seleccionada.imagen}
                respaldo={
                  configuracion.imagenes.imagenGenerica
                }
                alternativa={seleccionada.titulo}
                clase="
                  max-h-[55dvh] w-full
                  rounded-xl object-contain
                "
              />

              <p
                className="
                  mt-5 leading-relaxed
                  text-texto-secundario
                "
              >
                {seleccionada.descripcion}
              </p>
            </div>
          )}
        </Dialogo>
      </Contenedor>
    </section>
  );
}