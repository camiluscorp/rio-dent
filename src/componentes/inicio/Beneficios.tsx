
import type { Beneficio } from "../../modelos/Empresa";

import Contenedor from "../comunes/Contenedor";
import IconoDinamico from "../comunes/IconoDinamico";

interface BeneficiosProps {
  beneficios: Beneficio[];
}

export default function Beneficios({
  beneficios,
}: BeneficiosProps) {
  if (beneficios.length === 0) {
    return null;
  }

  return (
    <section
      aria-label="Beneficios de Rio Dent"
      className="
        bg-crema
        py-4
        sm:bg-primario-oscuro
        sm:py-7
      "
    >
      <Contenedor>
        <div
          className="
            grid
            grid-cols-3
            gap-y-4
            sm:gap-6
          "
        >
          {beneficios.map((beneficio, indice) => (
            <div
              key={`${beneficio.titulo}-${indice}`}
              className={`
                flex
                min-w-0
                flex-col
                items-center
                justify-center
                gap-2
                px-1
                py-1
                text-primario-oscuro

                ${
                  indice % 3 !== 0
                    ? "border-l border-primario-claro"
                    : ""
                }

                sm:border-0
                sm:gap-4
                sm:px-0
                sm:py-0
                sm:text-white

                lg:flex-row
              `}
            >
              <div
                className="
                  flex
                  h-9
                  w-9
                  shrink-0
                  items-center
                  justify-center

                  sm:h-12
                  sm:w-12
                  sm:rounded-full
                  sm:bg-white/15

                  [&_svg]:h-7
                  [&_svg]:w-7
                  sm:[&_svg]:h-6
                  sm:[&_svg]:w-6
                "
              >
                <IconoDinamico
                  nombre={beneficio.icono}
                />
              </div>

              <span
                className="
                  text-center
                  text-[11px]
                  leading-tight
                  font-semibold

                  min-[380px]:text-xs

                  sm:text-sm
                  sm:leading-normal
                  lg:text-left
                "
              >
                {beneficio.titulo}
              </span>
            </div>
          ))}
        </div>
      </Contenedor>
    </section>
  );
}
