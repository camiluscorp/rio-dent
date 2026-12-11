import {
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

import type {
  Contacto as ModeloContacto,
} from "../../modelos/Contacto";

import type { Horario } from "../../modelos/Horario";
import type { Configuracion } from "../../modelos/Configuracion";

import { obtenerEnlaceWhatsApp } from "../../utilidades/whatsapp";

import Contenedor from "../comunes/Contenedor";
import TituloSeccion from "../comunes/TituloSeccion";

import HorariosAtencion from "./HorariosAtencion";

interface Propiedades {
  contacto: ModeloContacto;
  horarios: Horario[];
  configuracion: Configuracion;
}

export default function Contacto({
  contacto,
  horarios,
  configuracion,
}: Propiedades) {
  const enlaceWhatsApp =
    obtenerEnlaceWhatsApp(
      contacto.whatsapp,
      contacto.mensajeWhatsApp
    );

  const mostrarWhatsApp =
    configuracion.funcionalidades.whatsapp &&
    Boolean(enlaceWhatsApp);

  return (
    <section
      id="contacto"
      className="bg-white py-16 lg:py-24"
    >
      <Contenedor>
        <TituloSeccion
          etiqueta="Estamos para atenderte"
          titulo="Contáctanos"
          descripcion="
            Estamos a tu disposición para
            resolver tus inquietudes y ayudarte
            a solicitar una cita.
          "
        />

        <div
          className="
            grid items-start gap-7
            lg:grid-cols-2
          "
        >
          <article
            className="
              rounded-2xl border
              border-gris-perla
              bg-fondo-alterno p-7
            "
          >
            <h3 className="mb-7 text-xl font-bold">
              Información de contacto
            </h3>

            <div className="space-y-7">
              <div className="flex items-start gap-4">
                <MapPin
                  size={24}
                  className="
                    mt-1 shrink-0
                    text-primario-oscuro
                  "
                />

                <div>
                  <h4 className="font-semibold">
                    Dirección
                  </h4>

                  <p
                    className="
                      mt-1 text-sm leading-relaxed
                      text-texto-secundario
                    "
                  >
                    {contacto.direccion}
                  </p>

                  <p className="text-sm text-texto-secundario">
                    {contacto.ciudad},{" "}
                    {contacto.provincia},{" "}
                    {contacto.pais}
                  </p>

                  {configuracion.funcionalidades.mapa &&
                    contacto.ubicacionGoogleMaps && (
                      <a
                        href={contacto.ubicacionGoogleMaps}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                          mt-2 inline-block
                          text-sm font-semibold
                          text-primario-oscuro
                          hover:underline
                        "
                      >
                        Ver ubicación en el mapa
                      </a>
                    )}
                </div>
              </div>

              {contacto.telefono && (
                <div className="flex items-start gap-4">
                  <Phone
                    size={24}
                    className="
                      mt-1 shrink-0
                      text-primario-oscuro
                    "
                  />

                  <div>
                    <h4 className="font-semibold">
                      Teléfono
                    </h4>

                    {contacto.telefonoEnlace ? (
                      <a
                        href={`tel:${contacto.telefonoEnlace}`}
                        className="
                          mt-1 block text-sm
                          text-texto-secundario
                          hover:text-primario-oscuro
                        "
                      >
                        {contacto.telefono}
                      </a>
                    ) : (
                      <p
                        className="
                          mt-1 text-sm
                          text-texto-secundario
                        "
                      >
                        {contacto.telefono}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {contacto.correo && (
                <div className="flex items-start gap-4">
                  <Mail
                    size={24}
                    className="
                      mt-1 shrink-0
                      text-primario-oscuro
                    "
                  />

                  <div className="min-w-0">
                    <h4 className="font-semibold">
                      Correo electrónico
                    </h4>

                    {configuracion.modoDemostracion ? (
                      <p
                        className="
                          mt-1 break-all text-sm
                          text-texto-secundario
                        "
                      >
                        {contacto.correo}
                      </p>
                    ) : (
                      <a
                        href={`mailto:${contacto.correo}`}
                        className="
                          mt-1 block break-all
                          text-sm text-texto-secundario
                          hover:text-primario-oscuro
                        "
                      >
                        {contacto.correo}
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>

            {mostrarWhatsApp && (
              <a
                href={enlaceWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  mt-8 flex items-center
                  justify-center gap-3
                  rounded-lg bg-[#128C7E]
                  px-6 py-4 text-sm
                  font-semibold text-white
                  transition hover:bg-[#08776B]
                "
              >
                <MessageCircle size={21} />

                Escríbenos por WhatsApp
              </a>
            )}

            {configuracion.modoDemostracion && (
              <p
                className="
                  mt-6 rounded-lg bg-crema
                  p-3 text-xs
                  text-primario-oscuro
                "
              >
                Información de contacto provisional.
              </p>
            )}
          </article>

          {configuracion.secciones.horarios && (
            <HorariosAtencion horarios={horarios} />
          )}
        </div>
      </Contenedor>
    </section>
  );
}