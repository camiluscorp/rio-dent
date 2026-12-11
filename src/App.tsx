import { useDatosSitio } from "./hooks/useDatosSitio";

import CargandoPagina from "./componentes/comunes/CargandoPagina";
import ErrorPagina from "./componentes/comunes/ErrorPagina";
import PaginaInicio from "./paginas/PaginaInicio";

export default function App() {
  const {
    datos,
    cargando,
    error,
    recargar,
  } = useDatosSitio();

  if (cargando) {
    return <CargandoPagina />;
  }

  if (error || !datos) {
    return (
      <ErrorPagina
        mensaje={
          error ||
          "No se encontró la información del sitio."
        }
        recargar={recargar}
      />
    );
  }

  return (
    <PaginaInicio datos={datos} />
  );
}