# QA y pruebas — Ayudante PDF

Esta carpeta reúne el trabajo de QA y testing del proyecto. Responsable: Evangelina Sol Arce (QA / tester).

Estado al 30/11/2026, sobre `develop` en el commit `ddc0fd6`. La versión de trabajo de estos archivos está en el documento de Google Drive "Documentación del proyecto – Herramienta de accesibilidad para docentes"; estos archivos son una copia en Markdown para el repositorio.

## Contenido

| Archivo                                                                        | Qué tiene                                                                                                  |
| ------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| [casos-de-prueba.md](casos-de-prueba.md)                                       | Casos de prueba en 4 rondas (28/10, 09/11, 15/11 y 30/11), estado de cada caso y observaciones O-01 a O-29 |
| [decisiones-tecnicas-y-limitaciones.md](decisiones-tecnicas-y-limitaciones.md) | Decisiones técnicas principales y limitaciones conocidas, con su fuente                                    |
| [documentacion-del-proyecto.md](documentacion-del-proyecto.md)                 | Documentación del proyecto según las cuatro unidades de la guía del curso                                  |
| [epicas-us-y-gherkin.md](epicas-us-y-gherkin.md)                               | Épicas, historias de usuario, criterios de aceptación en Gherkin y prioridad MoSCoW                        |
| [flujo-de-trabajo.md](flujo-de-trabajo.md)                                     | Flujo de trabajo del equipo, incluido el paso por QA                                                       |
| [revision-figma-vs-codigo.md](revision-figma-vs-codigo.md)                     | Comparación entre el diseño de Figma y lo implementado                                                     |

## Cómo se registra una prueba

1. Cada caso tiene un ID (por ejemplo `CP-AUTH-01`), pasos, datos, resultado esperado y prioridad.
2. Al ejecutarlo se completa "Resultado obtenido" y el estado: Sin ejecutar, OK, Falla, Bloqueado u Obsoleto.
3. Cada falla se carga como Issue en GitHub con el ID del caso, los pasos, una captura y la severidad.
4. Los datos de prueba son ficticios: nunca se usan correos, teléfonos ni materiales con datos reales de estudiantes.

## Resumen al 30/11

- 160 casos escritos (3 obsoletos); el detalle por ronda está en `casos-de-prueba.md`.
- Observaciones de mayor severidad abiertas: O-25 (el PDF exportado conserva el texto original oculto) y O-26 (la API no pide usuario).
- La ejecución completa queda pendiente del ambiente de QAS (O-23).
