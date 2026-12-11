import type { Personal } from "../../modelos/Personal";
import type { Configuracion } from "../../modelos/Configuracion";

import Contenedor from "../comunes/Contenedor";
import TituloSeccion from "../comunes/TituloSeccion";

import TarjetaEspecialista from "./TarjetaEspecialista";

interface Propiedades {
  personal: Personal[];
  configuracion: Configuracion;
}

export default function Especialistas({
  personal,
  configuracion,
}: Propiedades) {
  return (
    <section
      id="especialistas"
      className="bg-white py-16 lg:py-24"
    >
      <Contenedor>
        <TituloSeccion
          etiqueta="Profesionales a tu servicio"
          titulo="Nuestro equipo"
          descripcion="
            Conoce a los profesionales
            comprometidos con tu salud bucal.
          "
        />

        {personal.length === 0 ? (
          <p
            className="
              text-center
              text-texto-secundario
            "
          >
            Próximamente conocerás a nuestro equipo.
          </p>
        ) : (
          <div
            className="
              grid gap-6 sm:grid-cols-2
              lg:grid-cols-4
            "
          >
            {personal.map((persona) => (
              <TarjetaEspecialista
                key={persona.id}
                persona={persona}
                imagenRespaldo={
                  configuracion.imagenes.usuarioGenerico
                }
              />
            ))}
          </div>
        )}
      </Contenedor>
    </section>
  );
}