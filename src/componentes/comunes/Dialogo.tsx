import {
  useEffect,
  useRef,
} from "react";

import type { ReactNode } from "react";

import { X } from "lucide-react";

interface Propiedades {
  abierto: boolean;
  titulo: string;
  cerrar: () => void;
  children: ReactNode;
}

export default function Dialogo({
  abierto,
  titulo,
  cerrar,
  children,
}: Propiedades) {
  const referencia =
    useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialogo = referencia.current;

    if (!dialogo) {
      return;
    }

    if (abierto && !dialogo.open) {
      dialogo.showModal();
    }

    if (!abierto && dialogo.open) {
      dialogo.close();
    }
  }, [abierto]);

  return (
    <dialog
      ref={referencia}
      aria-label={titulo}
      onCancel={(evento) => {
        evento.preventDefault();
        cerrar();
      }}
      onClick={(evento) => {
        if (evento.target === evento.currentTarget) {
          cerrar();
        }
      }}
      className="
        fixed inset-0 m-auto
        max-h-[85dvh] w-[calc(100%-2rem)]
        max-w-lg overflow-y-auto
        rounded-2xl border
        border-gris-perla bg-white
        p-0 text-texto shadow-2xl
        backdrop:bg-black/50
        backdrop:backdrop-blur-sm
      "
    >
      <div className="p-6 sm:p-8">
        <div
          className="
            mb-5 flex items-start
            justify-between gap-4
          "
        >
          <h2
            className="
              text-xl font-bold
              text-texto
            "
          >
            {titulo}
          </h2>

          <button
            type="button"
            aria-label="Cerrar diálogo"
            onClick={cerrar}
            className="
              shrink-0 rounded-full p-2
              text-texto-secundario
              transition
              hover:bg-fondo-alterno
            "
          >
            <X size={22} />
          </button>
        </div>

        {children}

        <button
          type="button"
          onClick={cerrar}
          className="
            mt-6 w-full rounded-lg
            border border-gris-perla
            px-5 py-3 text-sm
            font-medium transition
            hover:bg-fondo-alterno
          "
        >
          Cerrar
        </button>
      </div>
    </dialog>
  );
}