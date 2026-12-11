import type { Beneficio } from "../../modelos/Empresa";

import Contenedor from "../comunes/Contenedor";
import IconoDinamico from "../comunes/IconoDinamico";

interface Propiedades {
  beneficios: Beneficio[];
}

export default function Beneficios({
  beneficios,
}: Propiedades) {
  if (beneficios.length === 0) {
    return null;
  }

  return (
    <section
      aria-label="Beneficios de Rio Dent"
      className="bg-primario-oscuro py-7"
    >
      <Contenedor>
        <div
          className="
            grid grid-cols-1 gap-6
            sm:grid-cols-3
          "
        >
          {beneficios.map((beneficio, indice) => (
            <div
              key={`${beneficio.titulo}-${indice}`}
              className="
                flex items-center justify-center
                gap-4 text-white
                sm:flex-col lg:flex-row
              "
            >
              <div
                className="
                  flex h-12 w-12 shrink-0
                  items-center justify-center
                  rounded-full bg-white/15
                "
              >
                <IconoDinamico
                  nombre={beneficio.icono}
                  tamano={27}
                  grosor={1.6}
                />
              </div>

              <p
                className="
                  text-sm font-semibold
                  sm:text-center
                "
              >
                {beneficio.titulo}
              </p>
            </div>
          ))}
        </div>
      </Contenedor>
    </section>
  );
}