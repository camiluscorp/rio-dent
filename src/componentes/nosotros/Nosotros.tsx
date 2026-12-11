import {
  CheckCircle2,
  Eye,
  Target,
} from "lucide-react";

import type { Empresa } from "../../modelos/Empresa";
import type { Configuracion } from "../../modelos/Configuracion";

import Contenedor from "../comunes/Contenedor";
import ImagenSegura from "../comunes/ImagenSegura";
import TituloSeccion from "../comunes/TituloSeccion";

interface Propiedades {
  empresa: Empresa;
  configuracion: Configuracion;
}

export default function Nosotros({
  empresa,
  configuracion,
}: Propiedades) {
  return (
    <section
      id="nosotros"
      className="bg-white py-16 lg:py-24"
    >
      <Contenedor>
        <TituloSeccion
          etiqueta={`Conoce ${empresa.nombre}`}
          titulo="Una sonrisa que inspira confianza"
        />

        <div
          className="
            grid items-center gap-10
            lg:grid-cols-2 lg:gap-16
          "
        >
          <ImagenSegura
            ruta={empresa.imagenNosotros}
            respaldo={
              configuracion.imagenes.imagenGenerica
            }
            alternativa={
              configuracion.modoDemostracion
                ? "Imagen ilustrativa de consultorio dental"
                : `Consultorios de ${empresa.nombre}`
            }
            clase="
              aspect-[5/4] w-full
              rounded-2xl object-cover
              shadow-md
            "
          />

          <div>
            <h3
              className="
                mb-5 text-2xl font-bold
                text-texto
              "
            >
              Comprometidos con tu bienestar
            </h3>

            <p
              className="
                leading-relaxed
                text-texto-secundario
              "
            >
              {empresa.descripcion}
            </p>

            <p
              className="
                mt-4 leading-relaxed
                text-texto-secundario
              "
            >
              {empresa.historia}
            </p>

            <div className="mt-7">
              <h4
                className="
                  mb-4 font-semibold
                  text-texto
                "
              >
                Nuestros valores
              </h4>

              <div
                className="
                  grid gap-3
                  sm:grid-cols-2
                "
              >
                {empresa.valores.map((valor) => (
                  <div
                    key={valor}
                    className="
                      flex items-center gap-3
                    "
                  >
                    <CheckCircle2
                      size={19}
                      className="
                        shrink-0
                        text-primario-oscuro
                      "
                    />

                    <span
                      className="
                        text-sm
                        text-texto-secundario
                      "
                    >
                      {valor}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div
          className="
            mt-12 grid gap-6
            md:grid-cols-2
          "
        >
          <article
            className="
              rounded-2xl border
              border-gris-perla
              bg-fondo-alterno p-7
            "
          >
            <Target
              size={34}
              className="mb-4 text-primario-oscuro"
            />

            <h3 className="mb-3 text-xl font-bold">
              Nuestra misión
            </h3>

            <p
              className="
                leading-relaxed
                text-texto-secundario
              "
            >
              {empresa.mision}
            </p>
          </article>

          <article
            className="
              rounded-2xl border
              border-gris-perla
              bg-fondo-alterno p-7
            "
          >
            <Eye
              size={34}
              className="mb-4 text-primario-oscuro"
            />

            <h3 className="mb-3 text-xl font-bold">
              Nuestra visión
            </h3>

            <p
              className="
                leading-relaxed
                text-texto-secundario
              "
            >
              {empresa.vision}
            </p>
          </article>
        </div>
      </Contenedor>
    </section>
  );
}