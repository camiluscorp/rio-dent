import { Clock } from "lucide-react";

import type { Horario } from "../../modelos/Horario";

interface Propiedades {
  horarios: Horario[];
}

export default function HorariosAtencion({
  horarios,
}: Propiedades) {
  return (
    <article
      className="
        rounded-2xl border
        border-gris-perla
        bg-white p-7
      "
    >
      <div
        className="
          mb-6 flex items-center gap-4
        "
      >
        <div
          className="
            flex h-12 w-12 shrink-0
            items-center justify-center
            rounded-xl bg-crema
            text-primario-oscuro
          "
        >
          <Clock size={25} />
        </div>

        <h3 className="text-lg font-bold">
          Horarios de atención
        </h3>
      </div>

      <div className="divide-y divide-gris-perla">
        {horarios.map((horario) => (
          <div
            key={horario.id}
            className="
              flex flex-wrap items-center
              justify-between gap-2 py-4
            "
          >
            <span className="text-sm font-medium">
              {horario.dias}
            </span>

            <span
              className={
                horario.cerrado
                  ? "text-sm text-texto-secundario"
                  : "text-sm font-semibold text-primario-oscuro"
              }
            >
              {horario.cerrado
                ? "Cerrado"
                : `${horario.horaApertura} - ${horario.horaCierre}`}
            </span>
          </div>
        ))}
      </div>
    </article>
  );
}