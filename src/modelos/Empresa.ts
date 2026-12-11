export interface Beneficio {
  titulo: string;
  icono: string;
}

export interface Empresa {
  nombre: string;
  nombreCompleto: string;
  especialidad: string;
  eslogan: string;
  logo: string;
  imagenPortada: string;
  imagenNosotros: string;
  descripcionCorta: string;
  descripcion: string;
  historia: string;
  mision: string;
  vision: string;
  valores: string[];
  beneficios: Beneficio[];
}