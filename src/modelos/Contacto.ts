export interface RedesSociales {
  facebook: string;
  instagram: string;
  tiktok: string;
}

export interface Contacto {
  pais: string;
  provincia: string;
  ciudad: string;
  direccion: string;
  telefono: string;
  telefonoEnlace: string;
  correo: string;
  whatsapp: string;
  mensajeWhatsApp: string;
  ubicacionGoogleMaps: string;
  redesSociales: RedesSociales;
}