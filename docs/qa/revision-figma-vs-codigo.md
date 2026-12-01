# Revisión de pantallas: Figma vs código

Figma todavía no sirve como referencia única para probar: hay varias versiones de cada pantalla, dos nombres de producto y dos estilos de navegación. El login y el registro sí coinciden con el código; el resto difiere en nombres, textos o estructura.

Método: comparé capturas de los frames más recientes de Figma (archivo "Lumi - Equipo 3", 28/10/2026) con el código de `develop` y de las ramas pendientes, sin ejecutar la app.

## Pantalla por pantalla

| Pantalla     | Frame en Figma                                                                                                        | En el código                         | Coherencia                                                                  |
| ------------ | --------------------------------------------------------------------------------------------------------------------- | ------------------------------------ | --------------------------------------------------------------------------- |
| Landing      | [Landing 106:3884](https://www.figma.com/design/OdZZAqe5roNpmuzmt3I24U/Lumi---Equipo-3?node-id=106-3884) (wireframe)  | `develop`, PR #24                    | Parcial: mismas secciones; cambian el menú, los textos y el pie             |
| Login        | [Login 106:4073](https://www.figma.com/design/OdZZAqe5roNpmuzmt3I24U/Lumi---Equipo-3?node-id=106-4073) (wireframe)    | `develop`, PR #37                    | Coincide: mismos campos, textos y botones                                   |
| Registro     | [Register 106:4125](https://www.figma.com/design/OdZZAqe5roNpmuzmt3I24U/Lumi---Equipo-3?node-id=106-4125) (wireframe) | `develop`, PR #37                    | Coincide, salvo el enlace a los términos                                    |
| Inicio       | [Home - Dashboard 9 106:4197](https://www.figma.com/design/OdZZAqe5roNpmuzmt3I24U/Lumi---Equipo-3?node-id=106-4197)   | `develop`: `/inicio` de demostración | No coincide: Figma tiene saludo, zona de carga y últimos documentos         |
| Analizando   | [Carga 106:4402](https://www.figma.com/design/OdZZAqe5roNpmuzmt3I24U/Lumi---Equipo-3?node-id=106-4402)                | No existe                            | Sin código                                                                  |
| Diagnóstico  | [Material analizado 106:4471](https://www.figma.com/design/OdZZAqe5roNpmuzmt3I24U/Lumi---Equipo-3?node-id=106-4471)   | No existe                            | Sin código                                                                  |
| Mis carpetas | [Mis carpetas 2.0 106:4713](https://www.figma.com/design/OdZZAqe5roNpmuzmt3I24U/Lumi---Equipo-3?node-id=106-4713)     | Ramas FE-12 y FE-13, "Mis archivos"  | Parcial: misma idea con otros nombres y otra navegación                     |
| Edición      | [Edición 6 106:5106](https://www.figma.com/design/OdZZAqe5roNpmuzmt3I24U/Lumi---Equipo-3?node-id=106-5106)            | Rama FE-07, editor                   | Parcial: misma lógica de revisión; cambian severidades, acciones y columnas |

## Incoherencias dentro de Figma

Estas son para UX/UI: hay que resolverlas en el diseño antes de usarlo como resultado esperado.

| ID   | Hallazgo                                                                                                                                                                                                                                 | Dónde                                                      |
| ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| F-01 | Hay varias versiones de cada pantalla (Login ×3, Registro ×3, Landing ×2, Edición 1 a 9) y las páginas "Prototipo Desktop" y "Prototipo Mobile" están vacías: no se sabe cuál es la vigente                                              | Todo el archivo                                            |
| F-02 | Dos nombres de producto: LUMI e InclusIA. El registro, además, dice "Deseo recibir novedades de COTZIA"                                                                                                                                  | Mis carpetas, Edición, pie y texto de la landing, Registro |
| F-03 | Dos navegaciones: menú superior en Inicio, Analizando y Edición; panel lateral en Mis carpetas. La misma sección se llama "Mis carpetas" o "Mis archivos"                                                                                | Inicio, Mis carpetas, Edición                              |
| F-04 | Los pasos del proceso cambian: Analizar, Revisar, Finalizar (3) en Analizando; Resumen, Revisar, Editar, Lector de pantalla (4) en Diagnóstico y Edición                                                                                 | Analizando, Diagnóstico, Edición                           |
| F-05 | La severidad es Alta, Media y Baja; el brief define Correcto, Para revisar y Barrera detectada                                                                                                                                           | Diagnóstico, Edición                                       |
| F-06 | Dice "Se encontraron 5 barreras" pero lista 4, con dos repetidas. Muestra 68/100 y también "68% legibilidad", que se confunde con el puntaje                                                                                             | Diagnóstico                                                |
| F-07 | La acción se llama "Ignorar" (el brief dice Descartar) y las tarjetas no muestran "Editar"                                                                                                                                               | Edición                                                    |
| F-08 | Errores de texto: "PRGUNTAS", "documentolisto", "¿Que quieres analizar el dia de hoy?" (sin tildes y en tú, cuando el resto usa vos), "Este puede tardar" y "Acortar ñas frases"                                                         | Landing, Inicio, Analizando, Diagnóstico                   |
| F-09 | Promesas que contradicen el brief: "Tus archivos se guardan de forma privada" (el brief pide no almacenar archivos innecesariamente) y "garantiza mejores resultados" (el puntaje es orientativo). El código ya usa textos más prudentes | Landing, Beneficios                                        |
| F-10 | Fidelidad mezclada: landing, login y registro son wireframes (TITULO, SUBTITULO, IMAGEN) y Analizando tiene el encabezado sin terminar ("LOGO"). No hay paleta ni tipografía final para comparar con el código                           | Landing, Login, Registro, Analizando                       |

## Diferencias entre Figma y el código

| ID   | Pantalla          | Figma                                                                                                                                                             | Código                                                                                                                                                       |
| ---- | ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| D-01 | Landing, menú     | Inicio, Cómo funciona, Beneficios, Contacto e Iniciar sesión                                                                                                      | Sin Inicio; agrega Preguntas y Crear cuenta                                                                                                                  |
| D-02 | Landing, textos   | Viñetas, pasos y beneficios con otra redacción (por ejemplo, "Detecta errores")                                                                                   | Misma intención con otros textos (por ejemplo, "Revisá los hallazgos")                                                                                       |
| D-03 | Landing, pie      | Términos y condiciones, Privacidad, Contacto; íconos de GitHub, LinkedIn y Figma                                                                                  | Aviso legal y Privacidad; LinkedIn, Instagram, YouTube y Facebook genéricos (O-01)                                                                           |
| D-04 | Landing, contacto | 4 campos                                                                                                                                                          | 5 campos (agrega Institución)                                                                                                                                |
| D-05 | Login             | "¿Olvidaste la contraseña?" y botón "Google"                                                                                                                      | "¿Olvidaste tu contraseña?", "Continuar con Google" y asteriscos de obligatorio. Diferencias menores                                                         |
| D-06 | Registro          | "términos y condiciones" se ve como enlace                                                                                                                        | No hay enlace: confirma la observación O-02. El código corrige COTZIA por LUMI                                                                               |
| D-07 | Inicio            | Saludo, zona para subir un PDF (máx. 25 MB) y tabla de últimos documentos                                                                                         | Pantalla provisoria de "Modo demostración"                                                                                                                   |
| D-08 | Mis carpetas      | "Mis carpetas", agrupadas por curso, vistas Lista e Íconos, "Añadir una carpeta nueva"                                                                            | "Mis archivos", agrupados por materia, tres vistas, modal "Crear grupo". El mismo concepto tiene tres nombres: carpeta, grupo y materia                      |
| D-09 | Edición           | Dos documentos completos (original y en edición), tarjetas por barrera con "Ver sugerencia" e "Ignorar", Vista previa, Finalizar, Descargar PDF y Guardar cambios | Original vs. propuesta por cada sugerencia, Aplicar, Editar propuesta y Descartar, Deshacer, Rehacer y Restaurar                                             |
| D-10 | Edición, colores  | Color según severidad (Alta, Media, Baja)                                                                                                                         | Color según categoría (Claridad en rojo, Organización en amarillo, Estructura en verde). El brief usa el color para el nivel: ya hay tres sistemas distintos |

## Faltantes contra el brief

En las pantallas revisadas no encontré:

- **Pegar texto** (REQ-02, US-02): la zona de carga del inicio solo acepta PDF.
- **Aviso de procesamiento con IA externa** (REQ-16, US-03): no aparece en la carga ni en el análisis.
- **Aclaración de que el puntaje es orientativo** y no una certificación (US-05), en el diagnóstico.
- **Pantallas de error** (archivo no admitido, PDF vacío, falla de la IA) (US-01, US-20).
- **Versión mobile:** la página está vacía; solo hay dos frames del inicio a 668 px.
  Un dato que sí sirve para pruebas: Figma fija el límite de carga en **PDF de hasta 25 MB**. Cuando exista la pantalla de carga, se suma un caso de borde con un archivo de más de 25 MB.

## Para acordar con UX/UI

- Marcar la versión vigente de cada pantalla y moverla a la página de prototipo.
- Elegir un solo nombre de producto y corregir COTZIA.
- Definir una sola navegación (superior o lateral) y un solo nombre para la sección de archivos.
- Unificar los pasos del proceso en todas las pantallas.
- Usar los niveles del brief (Correcto, Para revisar, Barrera detectada) o acordar cambiarlos en la documentación.
- Corregir los textos de F-08 y F-09.
- Diseñar pegar texto, el aviso de IA, la aclaración del puntaje y las pantallas de error.
- Definir la paleta y la tipografía finales.

## Actualización 09/11

Figma sumó la sección "2.5": Historial 2.5, Inicio 2.5 en tres estados y dos variantes del menú superior. Las páginas "Prototipo Desktop" y "Prototipo Mobile" siguen vacías.

| Pantalla    | Frame en Figma                                                                                                                                                                                                                                                                                                   | En el código                | Coherencia                                                                                                                                                                                                                           |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Inicio      | [Inicio 2.5 123:2988](https://www.figma.com/design/OdZZAqe5roNpmuzmt3I24U/Lumi---Equipo-3?node-id=123-2988), [123:2805](https://www.figma.com/design/OdZZAqe5roNpmuzmt3I24U/Lumi---Equipo-3?node-id=123-2805) y [123:2623](https://www.figma.com/design/OdZZAqe5roNpmuzmt3I24U/Lumi---Equipo-3?node-id=123-2623) | `/inicio`, PR #45           | Parcial: misma zona de carga y tabla. Figma tiene un paso para confirmar ("Cambiar archivo" y "Analizar archivo") y un error dentro de la página; el código analiza apenas se elige el archivo y avisa con una ventana del navegador |
| Historial   | [Historial 2.5 123:2339](https://www.figma.com/design/OdZZAqe5roNpmuzmt3I24U/Lumi---Equipo-3?node-id=123-2339)                                                                                                                                                                                                   | `/historial`, PR #49        | Parcial: Figma tiene columnas Tipo, Fecha de subida y Errores, filtros por tipo y fecha, y paginación; el código tiene Nombre, Fecha, Estado y Acciones, con búsqueda y filtro por estado                                            |
| Analizando  | [Carga 106:4402](https://www.figma.com/design/OdZZAqe5roNpmuzmt3I24U/Lumi---Equipo-3?node-id=106-4402)                                                                                                                                                                                                           | `/analizando`, PR #46       | Ya tiene código: barra de progreso y 4 etapas                                                                                                                                                                                        |
| Diagnóstico | [Material analizado 106:4471](https://www.figma.com/design/OdZZAqe5roNpmuzmt3I24U/Lumi---Equipo-3?node-id=106-4471)                                                                                                                                                                                              | `/diagnostico/{id}`, PR #39 | Ya tiene código. Los dos usan Alta, Media y Baja, distinto del brief (F-05)                                                                                                                                                          |

### Estado de las incoherencias

- **F-01:** sigue abierta. Hay una versión más (2.5) y los prototipos siguen vacíos.
- **F-02:** sigue abierta y se invirtió: Figma 2.5 dice InclusIA y el código dice LUMI.
- **F-03:** resuelta en parte. El menú superior de 2.5 dice Inicio, Mis archivos e Historial, igual que el código; los frames anteriores siguen con "Mis carpetas".
- **F-04 a F-10:** sin cambios en los frames revisados.
- **Faltantes contra el brief:** ya hay una pantalla de error para la carga (Inicio 2.5). Siguen faltando pegar texto, el aviso de IA, la aclaración del puntaje en Figma y la versión mobile.
