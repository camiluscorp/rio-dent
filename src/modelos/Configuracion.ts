export interface Secciones {
  inicio: boolean;
  nosotros: boolean;
  servicios: boolean;
  personal: boolean;
  instalaciones: boolean;
  contacto: boolean;
  horarios: boolean;
}

export interface Funcionalidades {
  whatsapp: boolean;
  redesSociales: boolean;
  mapa: boolean;
  agendamiento: boolean;
}

export interface ImagenesConfiguracion {
  usuarioGenerico: string;
  imagenGenerica: string;
}

export interface Configuracion {
  modoDemostracion: boolean;
  secciones: Secciones;
  funcionalidades: Funcionalidades;
  imagenes: ImagenesConfiguracion;
}