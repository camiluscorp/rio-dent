import { ArrowRight } from "lucide-react";

import type { Servicio } from "../../modelos/Servicio";

import IconoDinamico from "../comunes/IconoDinamico";

interface Propiedades {
  servicio: Servicio;
  seleccionar: (servicio: Servicio) => void;
}

export default function TarjetaServicio({
  servicio,
  seleccionar,
}: Propiedades) {
  return (
    <article
      className="
        group flex h-full flex-col
        rounded-2xl border
        border-gris-perla bg-white p-7
        transition duration-300
        hover:-translate-y-1
        hover:border-primario-claro
        hover:shadow-lg
      "
    >
      <div
        className="
          mb-5 flex h-14 w-14
          items-center justify-center
          rounded-xl bg-crema
          text-primario-oscuro
          transition
          group-hover:bg-primario-oscuro
          group-hover:text-white
        "
      >
        <IconoDinamico
          nombre={servicio.icono}
          tamano={29}
        />
      </div>

      <h3
        className="
          mb-3 text-lg font-bold
          text-texto
        "
      >
        {servicio.nombre}
      </h3>

      <p
        className="
          mb-5 flex-1 text-sm
          leading-relaxed
          text-texto-secundario
        "
      >
        {servicio.descripcionCorta}
      </p>

      <button
        type="button"
        onClick={() => seleccionar(servicio)}
        className="
          flex w-fit items-center gap-2
          text-sm font-semibold
          text-primario-oscuro
          transition hover:text-texto
        "
      >
        Más información

        <ArrowRight
          size={16}
          className="
            transition-transform
            group-hover:translate-x-1
          "
        />
      </button>
    </article>
  );
}