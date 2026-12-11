import { useState } from "react";

import type { Servicio } from "../../modelos/Servicio";
import type { Configuracion } from "../../modelos/Configuracion";

import Contenedor from "../comunes/Contenedor";
import TituloSeccion from "../comunes/TituloSeccion";
import IconoDinamico from "../comunes/IconoDinamico";
import ImagenSegura from "../comunes/ImagenSegura";
import Dialogo from "../comunes/Dialogo";

import TarjetaServicio from "./TarjetaServicio";

interface Propiedades {
  servicios: Servicio[];
  configuracion: Configuracion;
}

export default function Servicios({
  servicios,
  configuracion,
}: Propiedades) {
  const [
    servicioSeleccionado,
    setServicioSeleccionado,
  ] = useState<Servicio | null>(null);

  function cerrarDialogo() {
    setServicioSeleccionado(null);
  }

  return (
    <section
      id="servicios"
      className="bg-fondo-alterno py-16 lg:py-24"
    >
      <Contenedor>
        <TituloSeccion
          etiqueta="Especialidades odontológicas"
          titulo="Nuestros servicios"
          descripcion="
            Cuidamos tu sonrisa en cada
            etapa de tu vida.
          "
        />

        {servicios.length === 0 ? (
          <p
            className="
              text-center
              text-texto-secundario
            "
          >
            Próximamente publicaremos nuestros servicios.
          </p>
        ) : (
          <div
            className="
              grid gap-6 sm:grid-cols-2
              lg:grid-cols-3
            "
          >
            {servicios.map((servicio) => (
              <TarjetaServicio
                key={servicio.id}
                servicio={servicio}
                seleccionar={setServicioSeleccionado}
              />
            ))}
          </div>
        )}

        <Dialogo
          abierto={servicioSeleccionado !== null}
          titulo={servicioSeleccionado?.nombre || ""}
          cerrar={cerrarDialogo}
        >
          {servicioSeleccionado && (
            <div>
              {servicioSeleccionado.imagen ? (
                <ImagenSegura
                  ruta={servicioSeleccionado.imagen}
                  respaldo={
                    configuracion.imagenes.imagenGenerica
                  }
                  alternativa={servicioSeleccionado.nombre}
                  clase="
                    mb-5 aspect-video w-full
                    rounded-xl object-cover
                  "
                />
              ) : (
                <div
                  className="
                    mb-5 flex h-16 w-16
                    items-center justify-center
                    rounded-xl bg-crema
                    text-primario-oscuro
                  "
                >
                  <IconoDinamico
                    nombre={servicioSeleccionado.icono}
                    tamano={34}
                  />
                </div>
              )}

              <p
                className="
                  leading-relaxed
                  text-texto-secundario
                "
              >
                {servicioSeleccionado.descripcion}
              </p>

              {configuracion.secciones.contacto && (
                <a
                  href="#contacto"
                  onClick={cerrarDialogo}
                  className="
                    mt-6 block rounded-lg
                    bg-primario-oscuro
                    px-5 py-3 text-center
                    text-sm font-semibold
                    text-white transition
                    hover:bg-texto
                  "
                >
                  Solicitar información
                </a>
              )}
            </div>
          )}
        </Dialogo>
      </Contenedor>
    </section>
  );
}