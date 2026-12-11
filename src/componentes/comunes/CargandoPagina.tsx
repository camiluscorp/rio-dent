import { LoaderCircle } from "lucide-react";

export default function CargandoPagina() {
  return (
    <div
      role="status"
      className="
        flex min-h-screen flex-col
        items-center justify-center
        gap-5 bg-fondo-alterno
      "
    >
      <LoaderCircle
        size={48}
        className="
          animate-spin text-primario
        "
      />

      <h1
        className="
          text-3xl font-bold
          text-primario-oscuro
        "
      >
        Rio Dent
      </h1>

      <p className="text-texto-secundario">
        Cargando información...
      </p>
    </div>
  );
}