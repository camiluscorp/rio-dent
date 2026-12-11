import {
  ArrowRight,
  CalendarDays,
  ShieldCheck,
} from "lucide-react";

import type { Empresa } from "../../modelos/Empresa";
import type { Configuracion } from "../../modelos/Configuracion";

import Contenedor from "../comunes/Contenedor";
import ImagenSegura from "../comunes/ImagenSegura";

interface Propiedades {
  empresa: Empresa;
  configuracion: Configuracion;
}

export default function Portada({
  empresa,
  configuracion,
}: Propiedades) {
  const posicionComa = empresa.eslogan.indexOf(",");

  const primeraParte =
    posicionComa >= 0
      ? empresa.eslogan.slice(0, posicionComa + 1)
      : empresa.eslogan;

  const segundaParte =
    posicionComa >= 0
      ? empresa.eslogan.slice(posicionComa + 1).trim()
      : "";

  return (
    <section
      id="inicio"
      className="
        relative overflow-hidden
        bg-fondo-alterno
      "
    >
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-32 -top-32 h-96 w-96
          rounded-full bg-primario-claro/20
          blur-3xl
        "
      />

      <Contenedor clase="relative py-12 lg:py-20">
        <div
          className="
            grid items-center gap-12
            lg:grid-cols-2 lg:gap-16
          "
        >
          <div>
            <div
              className="
                mb-6 inline-flex items-center
                gap-2 rounded-full
                border border-primario-claro
                bg-crema px-4 py-2
                text-xs font-semibold
                uppercase tracking-wider
                text-primario-oscuro
              "
            >
              <ShieldCheck size={16} />

              Bienvenidos a {empresa.nombre}
            </div>

            <h1
              className="
                text-4xl font-bold leading-tight
                tracking-tight text-texto
                sm:text-5xl xl:text-6xl
              "
            >
              {primeraParte}

              {segundaParte && (
                <span
                  className="
                    mt-2 block
                    text-primario-oscuro
                  "
                >
                  {segundaParte}
                </span>
              )}
            </h1>

            <p
              className="
                mt-6 max-w-xl text-base
                leading-relaxed
                text-texto-secundario
                sm:text-lg
              "
            >
              {empresa.descripcionCorta}
            </p>

            <div
              className="
                mt-8 flex flex-wrap gap-4
              "
            >
              {configuracion.secciones.contacto && (
                <a
                  href="#contacto"
                  className="
                    inline-flex items-center
                    justify-center gap-3
                    rounded-lg bg-primario-oscuro
                    px-6 py-4 text-sm
                    font-semibold text-white
                    shadow-sm transition
                    hover:bg-texto
                  "
                >
                  <CalendarDays size={19} />

                  Agenda tu cita

                  <ArrowRight size={17} />
                </a>
              )}

              {configuracion.secciones.servicios && (
                <a
                  href="#servicios"
                  className="
                    inline-flex items-center
                    justify-center rounded-lg
                    border border-primario-oscuro
                    px-6 py-4 text-sm
                    font-semibold
                    text-primario-oscuro
                    transition hover:bg-crema
                  "
                >
                  Ver servicios
                </a>
              )}
            </div>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="
                absolute -bottom-3 -right-3
                h-full w-full rounded-3xl
                border-2 border-primario-claro
              "
            />

            <ImagenSegura
              ruta={empresa.imagenPortada}
              respaldo={
                configuracion.imagenes.imagenGenerica
              }
              alternativa={
                configuracion.modoDemostracion
                  ? "Imagen ilustrativa de atención odontológica"
                  : "Atención odontológica en Rio Dent"
              }
              clase="
                relative aspect-[5/4] w-full
                rounded-3xl object-cover
                shadow-xl lg:aspect-[6/5]
              "
              prioritaria
            />
          </div>
        </div>
      </Contenedor>
    </section>
  );
}