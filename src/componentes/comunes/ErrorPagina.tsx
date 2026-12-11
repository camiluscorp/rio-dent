import {
  AlertCircle,
  RefreshCw,
} from "lucide-react";

interface Propiedades {
  mensaje: string;
  recargar: () => void;
}

export default function ErrorPagina({
  mensaje,
  recargar,
}: Propiedades) {
  return (
    <div
      className="
        flex min-h-screen items-center
        justify-center bg-fondo-alterno p-6
      "
    >
      <div
        role="alert"
        className="
          w-full max-w-md rounded-2xl
          border border-gris-perla
          bg-white p-8 text-center
        "
      >
        <AlertCircle
          size={48}
          className="
            mx-auto mb-5
            text-primario-oscuro
          "
        />

        <h1 className="mb-3 text-xl font-bold">
          No pudimos cargar la página
        </h1>

        <p className="mb-6 text-texto-secundario">
          {mensaje}
        </p>

        <button
          type="button"
          onClick={recargar}
          className="
            mx-auto flex items-center
            justify-center gap-2
            rounded-lg bg-primario-oscuro
            px-6 py-3 text-white
            transition hover:bg-texto
          "
        >
          <RefreshCw size={18} />
          Intentar nuevamente
        </button>
      </div>
    </div>
  );
}