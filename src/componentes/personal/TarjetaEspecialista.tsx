import { Award } from "lucide-react";

import type { Personal } from "../../modelos/Personal";

import ImagenSegura from "../comunes/ImagenSegura";

interface Propiedades {
  persona: Personal;
  imagenRespaldo: string;
}

export default function TarjetaEspecialista({
  persona,
  imagenRespaldo,
}: Propiedades) {
  return (
    <article
      className="
        group flex h-full flex-col
        overflow-hidden rounded-2xl
        border border-gris-perla
        bg-white transition
        hover:shadow-lg
      "
    >
      <div
        className="
          relative overflow-hidden
          bg-fondo-alterno
        "
      >
        <ImagenSegura
          ruta={persona.foto}
          respaldo={imagenRespaldo}
          alternativa={`Fotografía de ${persona.nombre}`}
          clase="
            aspect-[4/5] w-full
            object-cover object-top
            transition-transform duration-500
            group-hover:scale-105
          "
        />

        <div
          className="
            absolute bottom-3 left-3
            flex items-center gap-2
            rounded-full bg-white/95
            px-3 py-2 text-xs
            font-medium text-primario-oscuro
            shadow-sm
          "
        >
          <Award size={15} />

          {persona.experiencia}{" "}
          {persona.experiencia === 1 ? "año" : "años"}
          {" "}de experiencia
        </div>
      </div>

      <div className="flex-1 p-6 text-center">
        <h3
          className="
            text-lg font-bold
            text-texto
          "
        >
          {persona.nombre}
        </h3>

        <p
          className="
            mt-2 text-sm font-medium
            text-primario-oscuro
          "
        >
          {persona.especialidad}
        </p>

        <div
          className="
            mx-auto my-4 h-0.5 w-10
            rounded-full bg-primario-claro
          "
        />

        <p
          className="
            text-sm leading-relaxed
            text-texto-secundario
          "
        >
          {persona.descripcion}
        </p>
      </div>
    </article>
  );
}