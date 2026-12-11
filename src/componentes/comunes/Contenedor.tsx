import type { ReactNode } from "react";

interface Propiedades {
  children: ReactNode;
  clase?: string;
}

export default function Contenedor({
  children,
  clase = "",
}: Propiedades) {
  return (
    <div
      className={
        `mx-auto w-full max-w-7xl ` +
        `px-5 sm:px-8 lg:px-12 ${clase}`
      }
    >
      {children}
    </div>
  );
}