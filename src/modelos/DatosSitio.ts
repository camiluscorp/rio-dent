import type { Empresa } from "./Empresa";
import type { Personal } from "./Personal";
import type { Servicio } from "./Servicio";
import type { Instalacion } from "./Instalacion";
import type { Contacto } from "./Contacto";
import type { Horario } from "./Horario";
import type { Configuracion } from "./Configuracion";

export interface DatosSitio {
  empresa: Empresa;
  personal: Personal[];
  servicios: Servicio[];
  instalaciones: Instalacion[];
  contacto: Contacto;
  horarios: Horario[];
  configuracion: Configuracion;
}