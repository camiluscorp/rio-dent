# 🦷 Rio Dent — Consultorios Dentales Asociados

Sitio web corporativo de odontología integral, desarrollado con React, TypeScript, Vite y Tailwind CSS. Presenta información institucional, servicios, especialistas, instalaciones, horarios y canales de contacto mediante una interfaz adaptable a dispositivos móviles, tablets y computadoras.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)


> Documentación interna de desarrollo y mantenimiento. No incluye instrucciones de publicación en producción. El sitio es informativo. No requiere backend ni base de datos. El contenido de demostración debe sustituirse por información autorizada antes de publicar el sitio oficial. El contacto por WhatsApp no constituye un sistema de reservas.

## Índice

- [Características](#características)
- [Creación del proyecto desde cero](#creación-del-proyecto-desde-cero)
- [Requisitos e instalación](#requisitos-e-instalación)
- [Comandos disponibles](#comandos-disponibles)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Administración de contenidos](#administración-de-contenidos)
- [Imágenes y diseño](#imágenes-y-diseño)
- [Compilación y ejecución local](#compilación-y-ejecución-local)
- [Publicación del demo en GitHub desde docs](#publicación-del-demo-en-github-desde-docs)
- [Mantenimiento y solución de problemas](#mantenimiento-y-solución-de-problemas)

## Características

- Diseño corporativo responsive con identidad visual dorada, crema y blanca.
- Portada, beneficios, información institucional, misión, visión y valores.
- Catálogo de servicios con detalles en ventanas de diálogo.
- Directorio de especialistas y galería de instalaciones.
- Horarios, teléfono, correo, Google Maps, WhatsApp y redes sociales.
- Imágenes de respaldo cuando no existe una fotografía.
- Contenido administrado mediante JSON y secciones configurables.
- Iconos mediante Lucide React y React Icons para redes sociales.

## Creación del proyecto desde cero

Esta sección documenta el origen del proyecto. No repetir estos comandos sobre un proyecto existente.

```bash
npm create vite@latest rio-dent -- --template react-ts
cd rio-dent
npm install
```

Durante la creación se seleccionó ESLint y no se habilitaron las herramientas adicionales de Vite DevTools. Se utilizó React con TypeScript.

Dependencias principales utilizadas durante el desarrollo:

```bash
npm install tailwindcss @tailwindcss/vite
npm install lucide-react react-icons
npm install @fontsource-variable/montserrat @fontsource-variable/inter
```

Consultar `package.json` y `package-lock.json` para conocer las dependencias y versiones exactas instaladas. Los comandos anteriores son una referencia de construcción, no un sustituto del archivo de bloqueo.

Tailwind CSS se integra mediante el plugin `@tailwindcss/vite` en `vite.config.ts` y la directiva `@import "tailwindcss";` en `src/estilos/global.css`. Conservar los demás plugins y opciones existentes. Las fuentes variables se importan desde el punto de entrada o los estilos según la configuración actual.

## Requisitos e instalación

- Git.
- Node.js 24 LTS recomendado (comprobar `engines` en `package.json` y los requisitos de la versión instalada de Vite).
- npm.
- Visual Studio Code (opcional).

```bash
node -v
npm -v
git --version
cd rio-dent
npm ci
npm run dev
```

Ejecutar los comandos desde la carpeta que contiene `package.json`. Si no existe `package-lock.json`, utilizar `npm install` y guardar el archivo de bloqueo generado. No instalar dependencias individualmente si ya están declaradas en `package.json`.

Abrir http://localhost:5173 (o la URL indicada por Vite).

## Comandos disponibles

| Comando | Descripción |
|---|---|
| `npm ci` | Instala dependencias según el archivo de bloqueo. |
| `npm run dev` | Inicia el servidor de desarrollo. |
| `npm run lint` | Ejecuta ESLint. |
| `npm run build` | Genera la compilación de producción en `dist/`. |
| `npm run preview` | Sirve localmente la compilación de producción. |
| `npm run dev -- --host 0.0.0.0` | Permite probar desde otro dispositivo de la red local de confianza. |

Para validar y ejecutar localmente una compilación:

```bash
npm run lint
npm run build
npm run preview
```

La vista previa normalmente utiliza http://localhost:4173. Si la base de Vite es `/rio-dent/`, acceder a esa ruta bajo el servidor local.

## Estructura del proyecto

Estructura de referencia de los archivos principales desarrollados; no representa necesariamente todos los archivos del repositorio.

```text
rio-dent/
├── docs/                 # Compilación publicada del demo
├── dist/                 # Salida local de npm run build
├── public/
│   ├── datos/
│   │   ├── empresa.json
│   │   ├── servicios.json
│   │   ├── personal.json
│   │   ├── instalaciones.json
│   │   ├── contacto.json
│   │   ├── horarios.json
│   │   └── configuracion.json
│   └── imagenes/
│       ├── logos/
│       ├── portada/
│       ├── personal/
│       ├── instalaciones/
│       └── comunes/
├── src/
│   ├── componentes/
│   │   ├── comunes/
│   │   ├── navegacion/
│   │   ├── inicio/
│   │   ├── nosotros/
│   │   ├── servicios/
│   │   ├── personal/
│   │   ├── instalaciones/
│   │   ├── contacto/
│   │   └── pie/
│   ├── modelos/
│   ├── paginas/PaginaInicio.tsx
│   ├── estilos/global.css
│   ├── utilidades/whatsapp.ts
│   └── App.tsx
├── index.html
├── vite.config.ts
├── package.json
├── package-lock.json
└── README.md
```

`App.tsx` coordina la carga de datos mediante `useDatosSitio`; `PaginaInicio.tsx` integra las secciones. Los modelos TypeScript definen los contratos de datos y los componentes presentan el contenido.

## Administración de contenidos

Los archivos de `public/datos/` son públicos y se copian al resultado de compilación. Para modificar textos, contactos o fotografías normalmente no es necesario editar React. Conservar las claves existentes y los tipos definidos en `src/modelos/`. Los ejemplos siguientes son fragmentos ilustrativos: no reemplazar un JSON completo con un fragmento ni eliminar propiedades existentes.

| Archivo | Información que administra |
|---|---|
| `empresa.json` | Nombre, eslogan, logo, portada, descripción, historia, misión, visión, valores y beneficios. |
| `servicios.json` | Catálogo y descripción de tratamientos. |
| `personal.json` | Especialistas, especialidad, experiencia, fotografías y descripción. |
| `instalaciones.json` | Fotografías y descripción de espacios. |
| `contacto.json` | Dirección, teléfono, correo, WhatsApp, Google Maps y redes sociales. |
| `horarios.json` | Días y horas de atención. |
| `configuracion.json` | Visibilidad de secciones, funcionalidades y modo demostración. |

### Información institucional y beneficios

Editar `public/datos/empresa.json`. Entre las propiedades utilizadas se encuentran `nombre`, `nombreCompleto`, `especialidad`, `eslogan`, `descripcionCorta`, `descripcion`, `historia`, `mision`, `vision`, `valores` y `beneficios`.

Ejemplo de beneficios:

```json
{
  "beneficios": [
    { "titulo": "Atención integral", "icono": "HeartPulse" },
    { "titulo": "Trato personalizado", "icono": "HeartHandshake" },
    { "titulo": "Profesionalismo", "icono": "ShieldCheck" }
  ]
}
```

Los beneficios aparecen debajo de la portada. En móviles se muestran en tres columnas con fondo crema y separadores dorados; en pantallas mayores se conserva la franja dorada. El componente es `src/componentes/inicio/Beneficios.tsx`.

Los nombres de iconos deben estar registrados en `src/componentes/comunes/IconoDinamico.tsx`. Entre los iconos previstos: `HeartPulse`, `HeartHandshake`, `ShieldCheck`, `Smile`, `Sparkles`, `Stethoscope`, `Baby`, `Users`, `Clock` y `CalendarDays`. Si se necesita otro icono, incorporarlo al mapa de iconos del componente.

### Servicios, especialistas e instalaciones

Editar el JSON correspondiente. Para agregar un registro, duplicar un objeto existente, asignar un identificador único y modificar sus valores. Cuando el registro dispone de `orden` y `activo`, utilizar estas propiedades para ordenar u ocultar elementos sin eliminarlos.

- Servicios: modificar nombre, descripción, icono e imagen según las claves existentes. Componentes: `servicios/Servicios.tsx` y `servicios/TarjetaServicio.tsx`.
- Especialistas: modificar nombre, especialidad, experiencia, descripción y fotografía. Componentes: `personal/Especialistas.tsx` y `personal/TarjetaEspecialista.tsx`.
- Instalaciones: modificar título, descripción y ruta de imagen. Componente: `instalaciones/Instalaciones.tsx`.

Si un especialista no tiene fotografía, conservar la propiedad de imagen vacía según el contrato existente para utilizar la imagen de respaldo. Utilizar únicamente imágenes y datos autorizados.

### Contacto, WhatsApp y redes sociales

Editar `public/datos/contacto.json`. Ejemplo de configuración (confirmar las claves con el archivo y modelo actuales):

```json
{
  "pais": "Ecuador",
  "provincia": "Chimborazo",
  "ciudad": "Riobamba",
  "direccion": "Dirección por confirmar",
  "telefono": "099 123 4567",
  "telefonoEnlace": "+593991234567",
  "correo": "contacto@example.com",
  "whatsapp": "593991234567",
  "mensajeWhatsApp": "Hola, me gustaría obtener información y agendar una cita.",
  "ubicacionGoogleMaps": "",
  "redesSociales": {
    "facebook": "",
    "instagram": "",
    "tiktok": ""
  }
}
```

Los datos anteriores son ficticios. Sustituirlos antes de publicar.

**Teléfono:** usar un número legible para mostrar y formato internacional para el enlace telefónico, si el modelo lo contempla.

**WhatsApp:** utilizar código de país y número sin `+`, espacios ni guiones. En Ecuador, eliminar el cero inicial del celular y anteponer `593`. La utilidad `src/utilidades/whatsapp.ts` construye el enlace `wa.me` y codifica el mensaje. Verificar el número con un dispositivo real.

**Google Maps:** buscar el establecimiento en https://maps.google.com, seleccionar Compartir y Copiar enlace. Guardar la URL en la propiedad de ubicación existente. Un enlace compartido abre Maps; no equivale a un mapa embebido.

**Redes sociales:** copiar las URLs completas de los perfiles oficiales. Ejemplos de formato: `https://www.facebook.com/usuario`, `https://www.instagram.com/usuario/`, `https://www.tiktok.com/@usuario`. Dejar vacías las redes no disponibles; el pie de página oculta sus iconos.

Componentes relacionados: `contacto/Contacto.tsx`, `contacto/InvitacionCita.tsx`, `contacto/BotonWhatsApp.tsx`, `navegacion/BarraSuperior.tsx` y `pie/PiePagina.tsx`.

### Horarios de atención

Editar `public/datos/horarios.json`. Conservar la estructura existente. Las propiedades utilizadas por el pie de página incluyen `dias`, `horaApertura`, `horaCierre` y `cerrado`. Usar `cerrado: true` para los días sin atención. Revisar los horarios tanto en contacto como en el pie de página.

### Configuración general: `configuracion.json`

**Ruta:** `public/datos/configuracion.json`.

Este archivo controla la presentación y las funcionalidades del sitio sin editar los componentes React. El modelo asociado es `src/modelos/Configuracion.ts`.

#### Estructura de referencia

El siguiente ejemplo utiliza las propiedades de la configuración original del proyecto. Los valores booleanos son ilustrativos; conservar los valores y la convención de rutas del archivo actual cuando no se desee cambiarlos.

```json
{
  "modoDemostracion": true,
  "secciones": {
    "inicio": true,
    "nosotros": true,
    "servicios": true,
    "personal": true,
    "instalaciones": true,
    "contacto": true,
    "horarios": true
  },
  "funcionalidades": {
    "whatsapp": true,
    "redesSociales": true,
    "mapa": true,
    "agendamiento": false
  },
  "imagenes": {
    "usuarioGenerico": "imagenes/personal/usuario-generico.svg",
    "imagenGenerica": "imagenes/comunes/imagen-generica.svg"
  }
}
```

#### Modo demostración

| Parámetro | Valor | Comportamiento |
|---|---|---|
| `modoDemostracion` | `true` | Habilita los avisos de demostración o información provisional implementados. |
| `modoDemostracion` | `false` | Oculta los avisos condicionados por esta propiedad. No reemplaza ni valida los datos ficticios. |

Desactivar únicamente cuando la información sea real y autorizada. Si algún aviso continúa apareciendo, buscar su texto exacto con `Cmd + Shift + F` (macOS) o `Ctrl + Shift + F` (Windows/Linux).

#### Secciones (`secciones`)

Todas las propiedades de este grupo son booleanas: `true` habilita la sección y `false` la deshabilita, según las condiciones implementadas en React.

| Parámetro | Sección | Archivo de contenido |
|---|---|---|
| `inicio` | Portada y beneficios | `empresa.json` |
| `nosotros` | Historia, misión, visión y valores | `empresa.json` |
| `servicios` | Tratamientos odontológicos | `servicios.json` |
| `personal` | Especialistas | `personal.json` |
| `instalaciones` | Galería de instalaciones | `instalaciones.json` |
| `contacto` | Información de contacto | `contacto.json` |
| `horarios` | Horarios de atención | `horarios.json` |

Los beneficios dependen de `inicio`; no existe una clave independiente `beneficios` en la configuración original. Para ocultar especialistas, por ejemplo, cambiar únicamente `secciones.personal` a `false`. Verificar también el menú y el pie de página.

#### Funcionalidades (`funcionalidades`)

| Parámetro | Tipo | Qué hacer para utilizarlo |
|---|---|---|
| `whatsapp` | Booleano | Activar y completar el número internacional y mensaje en `contacto.json`. Verificar el botón flotante y los enlaces de contacto. |
| `redesSociales` | Booleano | Activar y completar los enlaces reales de Facebook, Instagram y TikTok en `contacto.json`. Dejar vacíos los enlaces no disponibles. |
| `mapa` | Booleano | Activar y completar el enlace de Google Maps en `contacto.json`. Verificar que abra la ubicación correcta. |
| `agendamiento` | Booleano | Control previsto para la funcionalidad de citas. Mantener desactivado si no se necesita; no crea un sistema de reservas, calendario ni backend. Verificar qué botones están condicionados por esta propiedad en el código actual. |

`true` permite mostrar una funcionalidad implementada, pero no sustituye sus datos requeridos. `false` deshabilita los elementos que consultan esa propiedad. No todas las acciones de contacto necesariamente dependen del mismo interruptor.

#### Imágenes de respaldo (`imagenes`)

| Parámetro | Tipo | Uso |
|---|---|---|
| `usuarioGenerico` | Cadena | Imagen alternativa para especialistas sin fotografía o con una imagen no disponible. |
| `imagenGenerica` | Cadena | Imagen alternativa para recursos visuales generales. |

Los archivos se encuentran en `public/imagenes/personal/usuario-generico.svg` y `public/imagenes/comunes/imagen-generica.svg`. Si se sustituyen conservando sus nombres, no es necesario cambiar las referencias. Si se cambian los nombres, actualizar las rutas en el JSON respetando la convención existente (no incluir `public/` en la URL pública).

#### Ejemplos prácticos

Modificar solamente las propiedades indicadas, sin sustituir los grupos completos:

| Necesidad | Cambio |
|---|---|
| Quitar avisos provisionales | `modoDemostracion: false` |
| Ocultar especialistas temporalmente | `secciones.personal: false` |
| Ocultar instalaciones | `secciones.instalaciones: false` |
| Desactivar WhatsApp | `funcionalidades.whatsapp: false` |
| Ocultar redes sociales | `funcionalidades.redesSociales: false` |
| Desactivar mapa | `funcionalidades.mapa: false` |
| Volver a mostrar una sección | Cambiar su propiedad a `true`. |

#### Procedimiento de modificación y comprobación

1. Abrir `public/datos/configuracion.json`.
2. Localizar el grupo y la propiedad que se desea modificar.
3. Utilizar `true` o `false` sin comillas para booleanos y comillas dobles para cadenas. No agregar comentarios ni comas finales.
4. Guardar y ejecutar `npm run dev` si el servidor no está iniciado.
5. Actualizar el navegador y verificar la sección, sus enlaces y el comportamiento móvil.
6. Ejecutar `npm run lint` y `npm run build`. Comprobar también el JSON en ejecución, pues la compilación no garantiza que los datos públicos tengan la estructura correcta.
7. Ejecutar `npm run preview` para revisar la compilación local.

#### Componentes relacionados

- `src/modelos/Configuracion.ts`: interfaces `Configuracion`, `Secciones`, `Funcionalidades` e `ImagenesConfiguracion`.
- `src/paginas/PaginaInicio.tsx`: integración y visibilidad de secciones.
- `src/componentes/navegacion/Cabecera.tsx`: navegación.
- `src/componentes/pie/PiePagina.tsx`: enlaces, horarios y redes sociales.
- `src/componentes/contacto/Contacto.tsx`, `BotonWhatsApp.tsx` e `InvitacionCita.tsx`: funcionalidades de contacto.
- `src/componentes/comunes/ImagenSegura.tsx`: imágenes alternativas.

Para incorporar una propiedad nueva, actualizar el JSON, el modelo TypeScript y los componentes que deben interpretarla. Agregar una propiedad al JSON por sí solo no implementa una funcionalidad.

**Nota de verificación:** esta estructura se basa en la configuración original documentada durante el desarrollo. No se ha inspeccionado el JSON actual del repositorio; comprobar los valores iniciales, rutas y condiciones concretas antes de sustituir el archivo completo.

## Imágenes y diseño

### Ubicación de imágenes

| Carpeta dentro de `public/imagenes/` | Uso |
|---|---|
| `logos/` | Logo institucional (`logo-rio-dent.webp`). |
| `portada/` | `portada.webp`, `nosotros.webp`. |
| `personal/` | Fotografías de especialistas y `usuario-generico.svg`. |
| `instalaciones/` | `recepcion.webp`, `consultorio.webp`, `equipamiento.webp`. |
| `comunes/` | `imagen-generica.svg` y otros recursos comunes. |

Para sustituir una imagen, mantener el nombre y ruta existentes o actualizar la referencia en el JSON. Respetar mayúsculas y minúsculas. Preferir WebP optimizado y conservar las imágenes de respaldo. `ImagenSegura.tsx` gestiona los recursos alternativos.

No usar rutas locales del equipo. Para archivos públicos, conservar la convención de rutas del proyecto y resolverlas con la base de Vite cuando corresponda. Evitar concatenar la base dos veces. Por ejemplo, para un recurso relativo:

```ts
const ruta = `${import.meta.env.BASE_URL}datos/empresa.json`;
```

### Colores y tipografías

Editar `src/estilos/global.css`. Tailwind CSS utiliza los tokens corporativos definidos en `@theme`.

| Token | Color |
|---|---|
| `primario` | `#C59628` |
| `primario-oscuro` | `#92701C` |
| `primario-claro` | `#DCC487` |
| `crema` | `#F4EBD6` |
| `gris-corporativo` | `#858585` |
| `gris-perla` | `#DDE3E3` |
| `texto` | `#333333` |
| `texto-secundario` | `#666666` |
| `fondo` | `#FFFFFF` |
| `fondo-alterno` | `#F8F7F4` |

Tipografías previstas: Montserrat para encabezados e Inter para textos. Revisar contraste y legibilidad después de cualquier cambio de color.

### Dónde modificar el diseño

| Elemento | Archivo dentro de `src/componentes/` |
|---|---|
| Barra superior | `navegacion/BarraSuperior.tsx` |
| Menú y logo | `navegacion/Cabecera.tsx` |
| Portada | `inicio/Portada.tsx` |
| Beneficios responsive | `inicio/Beneficios.tsx` |
| Nosotros | `nosotros/Nosotros.tsx` |
| Servicios | `servicios/Servicios.tsx`, `servicios/TarjetaServicio.tsx` |
| Especialistas | `personal/Especialistas.tsx`, `personal/TarjetaEspecialista.tsx` |
| Galería | `instalaciones/Instalaciones.tsx` |
| Horarios | `contacto/HorariosAtencion.tsx` |
| Contacto y citas | `contacto/Contacto.tsx`, `contacto/InvitacionCita.tsx` |
| WhatsApp flotante | `contacto/BotonWhatsApp.tsx` |
| Pie de página | `pie/PiePagina.tsx` |
| Diálogos | `comunes/Dialogo.tsx` |
| Iconos | `comunes/IconoDinamico.tsx` |

Para cambiar el orden de las secciones, editar `src/paginas/PaginaInicio.tsx`. Para título de pestaña, descripción SEO y favicon, revisar `index.html` y el recurso de favicon en `public/`.

## Compilación y ejecución local

Para generar los archivos estáticos de distribución:

```bash
npm ci
npm run lint
npm run build
npm run preview
```

El resultado se genera en `dist/`. Abrir la URL que indique Vite, normalmente `http://localhost:4173`. La carpeta contiene el HTML, JavaScript, CSS y recursos públicos necesarios para servir el sitio. `npm run preview` es una herramienta de comprobación local, no un servidor de producción.

Para probar desde un celular conectado a la misma red de confianza:

```bash
npm run dev -- --host 0.0.0.0
```

Abrir desde el celular la URL de red que indique Vite. Detener el servidor con `Ctrl+C` al finalizar.

No se define todavía una infraestructura de producción ni se modifica la configuración de despliegue existente.

## Publicación del demo en GitHub desde `docs`

El demo utiliza la carpeta `docs/` del repositorio como origen de publicación. Este procedimiento no corresponde al despliegue oficial en producción.

Desde la raíz del proyecto, ejecutar:

```bash
npm run lint && npm run build
```

Una vez finalizada correctamente la compilación, copiar **el contenido** de `dist/` a `docs/`, no la carpeta `dist` completa. En macOS o Linux:

```bash
mkdir -p docs
rsync -av --delete dist/ docs/
```

**Importante:** `--delete` elimina de `docs/` los archivos que ya no existen en `dist/`. Utilizarlo únicamente si `docs/` está dedicada a la compilación del demo. No guardar documentación manual ni otros archivos independientes allí.

La estructura resultante debe ser similar a:

```text
rio-dent/
├── dist/
└── docs/
    ├── index.html
    ├── assets/
    ├── datos/
    └── imagenes/
```

El archivo de entrada debe quedar en `docs/index.html`, no en `docs/dist/index.html`.

Si el demo se publica bajo `/rio-dent/`, comprobar que `vite.config.ts` conserva la base correspondiente (`base: "/rio-dent/"`). No cambiarla si la configuración actual ya funciona.

Publicar los cambios en GitHub:

```bash
git add docs/
git commit -m "build: actualiza demo de Rio Dent"
git push origin main
```

Incluir también los archivos fuente modificados en el commit cuando corresponda. Si la rama de publicación no es `main`, utilizar la rama configurada en el repositorio.

En GitHub, verificar en **Settings → Pages → Build and deployment** que el origen sea **Deploy from a branch**, con la rama correspondiente y la carpeta **/docs**. Si ya está configurado, no es necesario repetir este paso. Comprobar el resultado una vez finalizada la publicación.

Repetir la compilación y la copia a `docs/` cada vez que se modifiquen componentes, JSON, imágenes o estilos. No editar directamente los archivos compilados: los cambios deben realizarse en `src/` o `public/`.

## Mantenimiento y solución de problemas

### Actualización de contenido

1. Modificar los JSON o imágenes correspondientes.
2. Probar localmente con `npm run dev`.
3. Ejecutar `npm run lint` y `npm run build`.
4. Comprobar el resultado con `npm run preview`.
5. Si se actualiza el demo, copiar la compilación a `docs/` siguiendo el procedimiento anterior.
6. Registrar los cambios en el control de versiones cuando corresponda.

### Problemas frecuentes

| Problema | Verificación o solución |
|---|---|
| Página en blanco al ejecutar la compilación | Revisar `base` de Vite, consola del navegador y rutas de recursos. |
| JSON no encontrado o error de parseo | Verificar ruta, respuesta HTTP y sintaxis JSON; una respuesta HTML no es JSON. |
| Imágenes no visibles | Revisar nombre, extensión, mayúsculas y ruta bajo `public/imagenes/`. |
| Aviso de información provisional | Revisar `modoDemostracion` y buscar el texto en los componentes. |
| WhatsApp no abre | Revisar código de país, número y configuración de la funcionalidad. |
| Redes sociales no aparecen | Comprobar URLs no vacías y configuración correspondiente. |
| Error `className` en `IconoDinamico` | Utilizar las propiedades admitidas por el componente; aplicar clases al contenedor, por ejemplo `[&_svg]:h-7`. |
| Facebook o Instagram no exportados por Lucide | Utilizar `react-icons/fa6` según la implementación del pie de página. |
| Falla `npm ci` | Comprobar versión de Node y coherencia de `package-lock.json` con `package.json`. |
| Cambios no visibles | Guardar los cambios, recargar y comprobar caché y URL correcta. |

### Lista de verificación de una versión local

- [ ] Compilación y lint sin errores.
- [ ] Datos institucionales, horarios y contactos reales y autorizados.
- [ ] Fotografías autorizadas y optimizadas; imágenes de respaldo operativas.
- [ ] Menú móvil, beneficios, diálogos y galería funcionando.
- [ ] Pruebas en anchos de 320, 375, 428, 768 y 1440 px.
- [ ] Enlaces telefónicos, WhatsApp, Google Maps y redes sociales verificados.
- [ ] Modo demostración desactivado únicamente cuando corresponda.
- [ ] Título, descripción, favicon y metadatos revisados.
- [ ] Ninguna contraseña, token, dato de paciente o información clínica en el repositorio o los JSON públicos.

### Versionado

Se recomienda versionado semántico: `MAJOR.MINOR.PATCH`. Por ejemplo, `1.0.1` para correcciones, `1.1.0` para mejoras compatibles y `2.0.0` para cambios incompatibles. Registrar las versiones estables en el control de versiones cuando corresponda.

## Créditos y uso

Proyecto: **Rio Dent — Consultorios Dentales Asociados**.

Desarrollo: **Camilus Corp**.

No se establece una licencia de código mediante este README. Consultar el archivo `LICENSE` del repositorio, si existe, y las autorizaciones de uso de marca, fotografías y contenido institucional.
