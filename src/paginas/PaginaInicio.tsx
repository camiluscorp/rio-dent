import type { DatosSitio } from "../modelos/DatosSitio";

import BarraSuperior from "../componentes/navegacion/BarraSuperior";
import Cabecera from "../componentes/navegacion/Cabecera";

import Portada from "../componentes/inicio/Portada";
import Beneficios from "../componentes/inicio/Beneficios";

import Nosotros from "../componentes/nosotros/Nosotros";
import Servicios from "../componentes/servicios/Servicios";
import Especialistas from "../componentes/personal/Especialistas";
import Instalaciones from "../componentes/instalaciones/Instalaciones";

import InvitacionCita from "../componentes/contacto/InvitacionCita";
import Contacto from "../componentes/contacto/Contacto";
import BotonWhatsApp from "../componentes/contacto/BotonWhatsApp";

import PiePagina from "../componentes/pie/PiePagina";

interface Propiedades {
  datos: DatosSitio;
}

export default function PaginaInicio({
  datos,
}: Propiedades) {
  const {
    empresa,
    personal,
    servicios,
    instalaciones,
    contacto,
    horarios,
    configuracion,
  } = datos;

  const { secciones, funcionalidades } =
    configuracion;

  return (
    <div
      id="pagina"
      className="min-h-screen bg-white"
    >
      <a
        href="#contenido-principal"
        className="
          sr-only focus:not-sr-only
          focus:fixed focus:left-4
          focus:top-4 focus:z-[100]
          focus:rounded-lg
          focus:bg-white focus:p-4
          focus:text-primario-oscuro
        "
      >
        Ir al contenido principal
      </a>

      <BarraSuperior
        contacto={contacto}
        horarios={horarios}
        mostrarHorarios={secciones.horarios}
      />

      <Cabecera
        empresa={empresa}
        configuracion={configuracion}
      />

      {configuracion.modoDemostracion && (
        <div
          className="
            bg-crema px-4 py-2
            text-center text-xs
            text-primario-oscuro
          "
        >
          Sitio de demostración.
          Los datos del personal, servicios
          e imágenes son ilustrativos.
        </div>
      )}

      <main id="contenido-principal">
        {secciones.inicio && (
          <>
            <Portada
              empresa={empresa}
              configuracion={configuracion}
            />

            <Beneficios
              beneficios={empresa.beneficios}
            />
          </>
        )}

        {secciones.nosotros && (
          <Nosotros
            empresa={empresa}
            configuracion={configuracion}
          />
        )}

        {secciones.servicios && (
          <Servicios
            servicios={servicios}
            configuracion={configuracion}
          />
        )}

        {secciones.personal && (
          <Especialistas
            personal={personal}
            configuracion={configuracion}
          />
        )}

        {secciones.instalaciones &&
          instalaciones.length > 0 && (
            <Instalaciones
              instalaciones={instalaciones}
              configuracion={configuracion}
            />
          )}

        {secciones.contacto && (
          <>
            <InvitacionCita />

            <Contacto
              contacto={contacto}
              horarios={horarios}
              configuracion={configuracion}
            />
          </>
        )}
      </main>

      <PiePagina
        empresa={empresa}
        contacto={contacto}
        horarios={horarios}
        configuracion={configuracion}
      />

      <BotonWhatsApp
        contacto={contacto}
        habilitado={funcionalidades.whatsapp}
      />
    </div>
  );
}