import { useState } from "react";

import {
  CalendarDays,
  Menu,
  X,
} from "lucide-react";

import type { Empresa } from "../../modelos/Empresa";
import type { Configuracion } from "../../modelos/Configuracion";

import Contenedor from "../comunes/Contenedor";
import ImagenSegura from "../comunes/ImagenSegura";

interface Propiedades {
  empresa: Empresa;
  configuracion: Configuracion;
}

interface OpcionMenu {
  titulo: string;
  enlace: string;
  visible: boolean;
}

export default function Cabecera({
  empresa,
  configuracion,
}: Propiedades) {
  const [menuAbierto, setMenuAbierto] =
    useState(false);

  const { secciones, imagenes } = configuracion;

  const opciones: OpcionMenu[] = [
    {
      titulo: "Inicio",
      enlace: "#inicio",
      visible: secciones.inicio,
    },
    {
      titulo: "Nosotros",
      enlace: "#nosotros",
      visible: secciones.nosotros,
    },
    {
      titulo: "Servicios",
      enlace: "#servicios",
      visible: secciones.servicios,
    },
    {
      titulo: "Especialistas",
      enlace: "#especialistas",
      visible: secciones.personal,
    },
    {
      titulo: "Instalaciones",
      enlace: "#instalaciones",
      visible: secciones.instalaciones,
    },
    {
      titulo: "Contacto",
      enlace: "#contacto",
      visible: secciones.contacto,
    },
  ];

  const opcionesVisibles = opciones.filter(
    (opcion) => opcion.visible
  );

  function cerrarMenu() {
    setMenuAbierto(false);
  }

  return (
    <header
      className="
        sticky top-0 z-50 border-b
        border-gris-perla bg-white/95
        shadow-sm backdrop-blur-md
      "
    >
      <Contenedor>
        <div
          className="
            flex min-h-24 items-center
            justify-between gap-5
          "
        >
          <a
            href="#pagina"
            aria-label={`Inicio - ${empresa.nombre}`}
            onClick={cerrarMenu}
            className="shrink-0"
          >
            <ImagenSegura
              ruta={empresa.logo}
              respaldo={imagenes.imagenGenerica}
              alternativa={empresa.nombreCompleto}
              clase="
                h-20 w-36 object-contain
                sm:h-24 sm:w-44
              "
              prioritaria
            />
          </a>

          <nav
            aria-label="Navegación principal"
            className="
              hidden items-center gap-5
              xl:flex
            "
          >
            {opcionesVisibles.map((opcion) => (
              <a
                key={opcion.enlace}
                href={opcion.enlace}
                className="
                  whitespace-nowrap text-sm
                  font-medium text-texto
                  transition-colors
                  hover:text-primario-oscuro
                "
              >
                {opcion.titulo}
              </a>
            ))}
          </nav>

          {secciones.contacto && (
            <a
              href="#contacto"
              className="
                hidden shrink-0 items-center
                gap-2 rounded-lg
                bg-primario-oscuro px-5 py-3
                text-sm font-semibold text-white
                transition hover:bg-texto
                xl:flex
              "
            >
              <CalendarDays size={18} />

              Agenda tu cita
            </a>
          )}

          <button
            type="button"
            aria-label={
              menuAbierto
                ? "Cerrar menú"
                : "Abrir menú"
            }
            aria-expanded={menuAbierto}
            aria-controls="menu-movil"
            onClick={() =>
              setMenuAbierto((anterior) => !anterior)
            }
            className="
              rounded-lg border border-gris-perla
              p-3 text-primario-oscuro
              transition hover:bg-fondo-alterno
              xl:hidden
            "
          >
            {menuAbierto ? (
              <X size={25} />
            ) : (
              <Menu size={25} />
            )}
          </button>
        </div>

        {menuAbierto && (
          <nav
            id="menu-movil"
            aria-label="Navegación móvil"
            className="
              space-y-1 border-t
              border-gris-perla py-4
              xl:hidden
            "
          >
            {opcionesVisibles.map((opcion) => (
              <a
                key={opcion.enlace}
                href={opcion.enlace}
                onClick={cerrarMenu}
                className="
                  block rounded-lg px-4 py-3
                  text-sm font-medium text-texto
                  transition
                  hover:bg-fondo-alterno
                  hover:text-primario-oscuro
                "
              >
                {opcion.titulo}
              </a>
            ))}

            {secciones.contacto && (
              <a
                href="#contacto"
                onClick={cerrarMenu}
                className="
                  mt-3 flex items-center
                  justify-center gap-2 rounded-lg
                  bg-primario-oscuro px-5 py-3
                  text-sm font-semibold text-white
                "
              >
                <CalendarDays size={18} />

                Agenda tu cita
              </a>
            )}
          </nav>
        )}
      </Contenedor>
    </header>
  );
}