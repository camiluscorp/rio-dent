interface Propiedades {
  etiqueta?: string;
  titulo: string;
  descripcion?: string;
}

export default function TituloSeccion({
  etiqueta,
  titulo,
  descripcion,
}: Propiedades) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      {etiqueta && (
        <p
          className="
            mb-3 text-xs font-semibold
            uppercase tracking-[0.22em]
            text-primario-oscuro
          "
        >
          {etiqueta}
        </p>
      )}

      <h2
        className="
          text-3xl font-bold
          text-texto md:text-4xl
        "
      >
        {titulo}
      </h2>

      <div
        className="
          mx-auto my-5 h-1 w-12
          rounded-full bg-primario
        "
      />

      {descripcion && (
        <p
          className="
            leading-relaxed
            text-texto-secundario
          "
        >
          {descripcion}
        </p>
      )}
    </div>
  );
}