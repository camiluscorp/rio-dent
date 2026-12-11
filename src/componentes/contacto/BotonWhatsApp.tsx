import type { Contacto } from "../../modelos/Contacto";

import { obtenerEnlaceWhatsApp } from "../../utilidades/whatsapp";

interface Propiedades {
  contacto: Contacto;
  habilitado: boolean;
}

export default function BotonWhatsApp({
  contacto,
  habilitado,
}: Propiedades) {
  const enlace = obtenerEnlaceWhatsApp(
    contacto.whatsapp,
    contacto.mensajeWhatsApp
  );

  if (!habilitado || !enlace) {
    return null;
  }

  return (
    <a
      href={enlace}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar a Rio Dent por WhatsApp"
      title="Escríbenos por WhatsApp"
      className="
        fixed bottom-5 right-5 z-40
        flex h-14 w-14
        items-center justify-center
        rounded-full bg-[#25D366]
        text-white shadow-lg
        transition duration-300
        hover:scale-110
        hover:bg-[#128C7E]
        sm:bottom-7 sm:right-7
      "
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width="30"
        height="30"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          d="M12.04 2a9.84 9.84 0 0 0-8.5
          14.8L2 22l5.35-1.4A9.96 9.96 0 1 0
          12.04 2Zm0 18.3a8.27 8.27 0 0 1-4.2-1.15
          l-.3-.18-3.18.83.85-3.1-.2-.32A8.28
          8.28 0 1 1 12.04 20.3Zm4.55-6.2
          c-.25-.12-1.47-.72-1.7-.8-.23-.08-.4-.12
          -.57.13-.16.24-.64.8-.78.97-.14.16-.28.18
          -.53.06-.25-.12-1.05-.38-2-1.23-.74-.66
          -1.24-1.47-1.38-1.72-.15-.24-.02-.38.1-.5
          .11-.11.25-.29.37-.43.12-.14.16-.24.24-.4
          .08-.17.04-.31-.02-.43-.06-.12-.56-1.34
          -.76-1.83-.2-.48-.4-.41-.56-.42h-.48
          c-.16 0-.43.06-.65.3-.23.25-.86.84-.86
          2.05s.88 2.38 1 2.54c.13.17 1.73 2.65
          4.2 3.71.58.25 1.04.4 1.4.51.59.19
          1.12.16 1.55.1.47-.07 1.47-.6 1.68-1.17
          .2-.58.2-1.07.14-1.17-.06-.1-.22-.16
          -.47-.28Z"
        />
      </svg>
    </a>
  );
}