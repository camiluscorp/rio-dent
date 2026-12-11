import {
  ArrowRight,
  CalendarDays,
} from "lucide-react";

import Contenedor from "../comunes/Contenedor";

export default function InvitacionCita() {
  return (
    <section
      className="
        relative overflow-hidden
        bg-primario-oscuro py-14
      "
    >
      <div
        aria-hidden="true"
        className="
          absolute -right-24 -top-24
          h-72 w-72 rounded-full
          border-[40px] border-white/10
        "
      />

      <Contenedor clase="relative">
        <div
          className="
            flex flex-col items-center
            justify-between gap-7
            text-center text-white
            lg:flex-row lg:text-left
          "
        >
          <div>
            <h2
              className="
                text-3xl font-bold
                md:text-4xl
              "
            >
              Tu mejor sonrisa comienza aquí
            </h2>

            <p className="mt-3 text-white/90">
              Estamos para cuidar de ti y de tu familia.
            </p>
          </div>

          <a
            href="#contacto"
            className="
              inline-flex shrink-0
              items-center justify-center
              gap-3 rounded-lg bg-white
              px-7 py-4 text-sm font-semibold
              text-primario-oscuro
              transition hover:bg-crema
            "
          >
            <CalendarDays size={20} />

            Solicitar una cita

            <ArrowRight size={18} />
          </a>
        </div>
      </Contenedor>
    </section>
  );
}