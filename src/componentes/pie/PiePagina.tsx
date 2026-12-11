import {
  MapPin,
  Phone,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
} from "react-icons/fa6";

import type { Empresa } from "../../modelos/Empresa";
import type { Contacto } from "../../modelos/Contacto";
import type { Horario } from "../../modelos/Horario";
import type { Configuracion } from "../../modelos/Configuracion";

import Contenedor from "../comunes/Contenedor";
import ImagenSegura from "../comunes/ImagenSegura";

interface Propiedades {
  empresa: Empresa;
  contacto: Contacto;
  horarios: Horario[];
  configuracion: Configuracion;
}

export default function PiePagina({
  empresa,
  contacto,
  horarios,
  configuracion,
}: Propiedades) {
  const { secciones, funcionalidades } =
    configuracion;

  const enlaces = [
    {
      titulo: "Inicio",
      ruta: "#inicio",
      visible: secciones.inicio,
    },
    {
      titulo: "Nosotros",
      ruta: "#nosotros",
      visible: secciones.nosotros,
    },
    {
      titulo: "Servicios",
      ruta: "#servicios",
      visible: secciones.servicios,
    },
    {
      titulo: "Especialistas",
      ruta: "#especialistas",
      visible: secciones.personal,
    },
    {
      titulo: "Instalaciones",
      ruta: "#instalaciones",
      visible: secciones.instalaciones,
    },
    {
      titulo: "Contacto",
      ruta: "#contacto",
      visible: secciones.contacto,
    },
  ];

  const redes = [
    {
      nombre: "Facebook",
      enlace: contacto.redesSociales.facebook,
      Icono: FaFacebookF,
    },
    {
      nombre: "Instagram",
      enlace: contacto.redesSociales.instagram,
      Icono: FaInstagram,
    },
    {
      nombre: "TikTok",
      enlace: contacto.redesSociales.tiktok,
      Icono: FaTiktok,
    },
  ];

  return (
    <footer className="bg-texto text-white">
      <Contenedor clase="py-12">
        <div
          className="
            grid gap-10 sm:grid-cols-2
            lg:grid-cols-4
          "
        >
          {/* Información empresarial */}
          <div>
            <div
              className="
                mb-5 inline-block
                rounded-xl bg-white p-3
              "
            >
              <ImagenSegura
                ruta={empresa.logo}
                respaldo={
                  configuracion.imagenes.imagenGenerica
                }
                alternativa={empresa.nombreCompleto}
                clase="h-20 w-36 object-contain"
              />
            </div>

            <p
              className="
                text-sm leading-relaxed
                text-gray-300
              "
            >
              {empresa.descripcionCorta}
            </p>

            {/* Redes sociales */}
            {funcionalidades.redesSociales && (
              <div className="mt-5 flex gap-3">
                {redes
                  .filter((red) => red.enlace)
                  .map(({ nombre, enlace, Icono }) => (
                    <a
                      key={nombre}
                      href={enlace}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={nombre}
                      title={nombre}
                      className="
                        flex h-10 w-10
                        items-center justify-center
                        rounded-full bg-white/10
                        text-white transition
                        hover:bg-primario-oscuro
                      "
                    >
                      <Icono
                        size={19}
                        aria-hidden="true"
                      />
                    </a>
                  ))}
              </div>
            )}
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h3
              className="
                mb-5 font-semibold
                text-primario-claro
              "
            >
              Enlaces rápidos
            </h3>

            <nav
              aria-label="Navegación del pie de página"
              className="space-y-3"
            >
              {enlaces
                .filter((enlace) => enlace.visible)
                .map((enlace) => (
                  <a
                    key={enlace.ruta}
                    href={enlace.ruta}
                    className="
                      block text-sm text-gray-300
                      transition
                      hover:text-primario-claro
                    "
                  >
                    {enlace.titulo}
                  </a>
                ))}
            </nav>
          </div>

          {/* Información de contacto */}
          {secciones.contacto && (
            <div>
              <h3
                className="
                  mb-5 font-semibold
                  text-primario-claro
                "
              >
                Contáctanos
              </h3>

              <div
                className="
                  space-y-4 text-sm
                  text-gray-300
                "
              >
                <div className="flex items-start gap-3">
                  <MapPin
                    size={18}
                    className="
                      mt-0.5 shrink-0
                      text-primario-claro
                    "
                  />

                  <div>
                    <p>{contacto.direccion}</p>

                    <p>
                      {contacto.ciudad}, {contacto.pais}
                    </p>
                  </div>
                </div>

                {contacto.telefonoEnlace && (
                  <a
                    href={`tel:${contacto.telefonoEnlace}`}
                    className="
                      flex items-center gap-3
                      hover:text-primario-claro
                    "
                  >
                    <Phone
                      size={18}
                      className="text-primario-claro"
                    />

                    {contacto.telefono}
                  </a>
                )}
              </div>
            </div>
          )}

          {/* Horarios de atención */}
          {secciones.horarios && (
            <div>
              <h3
                className="
                  mb-5 font-semibold
                  text-primario-claro
                "
              >
                Horarios de atención
              </h3>

              <div className="space-y-4">
                {horarios.map((horario) => (
                  <div key={horario.id}>
                    <p className="text-sm font-medium">
                      {horario.dias}
                    </p>

                    <p className="mt-1 text-xs text-gray-300">
                      {horario.cerrado
                        ? "Cerrado"
                        : `${horario.horaApertura} - ${horario.horaCierre}`}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Derechos reservados */}
        <div
          className="
            mt-10 border-t border-white/15
            pt-6 text-center text-xs
            text-gray-300
          "
        >
          <p>
            © {new Date().getFullYear()}{" "}
            {empresa.nombre}.
            Todos los derechos reservados.
          </p>

          {configuracion.modoDemostracion && (
            <p className="mt-3 text-primario-claro">
              Versión de demostración · Datos ilustrativos
            </p>
          )}
        </div>
      </Contenedor>
    </footer>
  );
}