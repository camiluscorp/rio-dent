import {
  Activity,
  Baby,
  CalendarDays,
  CircleHelp,
  Clock,
  Grid3X3,
  HeartHandshake,
  HeartPulse,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  ShieldPlus,
  Smile,
  Sparkles,
  Stethoscope,
  UserRound,
  Users,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

const iconos: Record<string, LucideIcon> = {
  Activity,
  Baby,
  CalendarDays,
  Clock,
  Grid3X3,
  HeartHandshake,
  HeartPulse,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  ShieldPlus,
  Smile,
  Sparkles,
  Stethoscope,
  UserRound,
  Users,
};

interface Propiedades {
  nombre: string;
  tamano?: number;
  clase?: string;
  grosor?: number;
}

export default function IconoDinamico({
  nombre,
  tamano = 24,
  clase = "",
  grosor = 1.8,
}: Propiedades) {
  const Icono = iconos[nombre] || CircleHelp;

  return (
    <Icono
      size={tamano}
      strokeWidth={grosor}
      className={clase}
      aria-hidden="true"
    />
  );
}