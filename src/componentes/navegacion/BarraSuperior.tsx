import {
  Clock,
  MapPin,
  Phone,
} from "lucide-react";

import type { Contacto } from "../../modelos/Contacto";
import type { Horario } from "../../modelos/Horario";

import Contenedor from "../comunes/Contenedor";

interface Propiedades {
  contacto: Contacto;
  horarios: Horario[];
  mostrarHorarios: boolean;
}

export default function BarraSuperior({
  contacto,
  horarios,
  mostrarHorarios,
}: Propiedades) {
  return (
    <div className="bg-texto py-2.5 text-white">
      <Contenedor>
        <div
          className="
            flex flex-wrap items-center
            justify-center gap-x-6 gap-y-2
            text-xs lg:justify-between
          "
        >
          <div className="flex items-center gap-2">
            <MapPin
              size={15}
              className="text-primario-claro"
            />

            <span>
              {contacto.ciudad}, {contacto.pais}
            </span>
          </div>

          {mostrarHorarios && (
            <div
              className="
                hidden flex-wrap items-center
                gap-4 md:flex
              "
            >
              {horarios
                .filter((horario) => !horario.cerrado)
                .map((horario) => (
                  <div
                    key={horario.id}
                    className="flex items-center gap-2"
                  >
                    <Clock
                      size={14}
                      className="text-primario-claro"
                    />

                    <span>
                      {horario.dias}:{" "}
                      {horario.horaApertura} -{" "}
                      {horario.horaCierre}
                    </span>
                  </div>
                ))}
            </div>
          )}

          {contacto.telefonoEnlace && (
            <a
              href={`tel:${contacto.telefonoEnlace}`}
              className="
                flex items-center gap-2
                transition hover:text-primario-claro
              "
            >
              <Phone
                size={14}
                className="text-primario-claro"
              />

              {contacto.telefono}
            </a>
          )}
        </div>
      </Contenedor>
    </div>
  );
}