# Flujo de trabajo

El trabajo que falta se ordena en 4 fases según sus dependencias: cada fase necesita la anterior. Hoy existe la base técnica y varias pantallas, pero el núcleo del MVP (cargar, analizar y diagnosticar) todavía no empezó.

## Estados del workflow

Cada historia o tarea avanza por estos estados. Solo QA la pasa a Hecho.

| Estado        | Qué significa                                                                | Quién la mueve              |
| ------------- | ---------------------------------------------------------------------------- | --------------------------- |
| Por hacer     | Lista para tomar, con sus criterios Gherkin                                  | Equipo, en la planificación |
| En desarrollo | Alguien la tomó y trabaja en su rama `feature/...`                           | Dev                         |
| En revisión   | Pull Request abierto hacia `develop`, con los controles automáticos en verde | Dev                         |
| Lista para QA | Código revisado y disponible para probar                                     | Dev                         |
| En QA         | Se prueba contra sus escenarios Gherkin y los criterios generales            | QA                          |
| Hecho         | Pasó QA y se unió a `develop`                                                | QA                          |

Si en "En QA" algo falla, la tarea vuelve a "En desarrollo" con el bug cargado. Un bug crítico o alto bloquea el paso a Hecho.

**Ciclo de un bug:** Nuevo → Asignado → En corrección → Listo para verificar → Cerrado (o Reabierto si sigue fallando).

## Fases

Diagrama: fases del MVP en orden de dependencia. Base técnica y pantallas (hecha) → Fase 1 Carga → Fase 2 Análisis → Fase 3 Adaptación → Fase 4 Resultado → Demo Day, con un gate entre cada fase y QA validando en todas (disponible en la versión online del documento en Claude).

- **Base técnica y pantallas:** estructura, CI y backend inicial unidos a develop; landing, menú, Mis archivos y editor en ramas, listos para QA. Gate: ramas probadas por QA y unidas a develop.
- **Fase 1 · Carga:** contrato de API, pantalla de carga, lectura del PDF y aviso de privacidad. Es el próximo paso: el comienzo del flujo y hoy no existe. Gate: se carga un PDF y se extrae su contenido.
- **Fase 2 · Análisis:** reglas automáticas, IA (OpenRouter), puntaje, diagnóstico y detalle de barrera. Gate: diagnóstico real de punta a punta.
- **Fase 3 · Adaptación:** propuestas de texto y texto alternativo con IA; editor conectado a datos reales. Gate: una propuesta real se acepta en el editor.
- **Fase 4 · Resultado:** versión final, informe de cambios, descarga y onboarding. Gate: flujo mínimo completo, probado de punta a punta.
- **Demo Day:** presentación del MVP.
  La revisión docente (Fase 3) ya tiene pantallas, pero no sirve sin lo anterior: hasta que no exista la carga y el análisis, el editor solo muestra ejemplos fijos.

## Tablero de tareas

2 tareas están hechas, 4 esperan QA y 19 están por hacer. La columna "Depende de" indica qué tarea (por su número) tiene que estar terminada antes. Cambiá el estado a medida que avanza cada una.

| #   | Tarea                                                                                      | Historias     | Rol                      | Fase      | Depende de | Estado        |
| --- | ------------------------------------------------------------------------------------------ | ------------- | ------------------------ | --------- | ---------- | ------------- |
| 1   | Estructura del proyecto y controles automáticos (CI)                                       | —             | Frontend y Backend       | Base      | —          | Hecho         |
| 2   | Backend inicial con healthcheck                                                            | —             | Backend                  | Base      | —          | Hecho         |
| 3   | Landing pública (PR #24, unida a develop sin QA)                                           | —             | Frontend                 | Base      | —          | Lista para QA |
| 4   | Menú lateral (rama FE-02)                                                                  | US-19         | Frontend                 | Base      | —          | Lista para QA |
| 5   | Mis archivos y grupos (ramas FE-12 y FE-13)                                                | —             | Frontend                 | A decidir | —          | Lista para QA |
| 6   | Editor: comparar, aceptar, editar, descartar y deshacer, con datos de ejemplo (rama FE-07) | US-10 a US-14 | Frontend                 | Fase 3    | —          | Lista para QA |
| 7   | Definir el contrato de la API entre frontend y backend                                     | —             | Backend y Frontend       | Fase 1    | —          | Por hacer     |
| 8   | Pantalla de carga: subir PDF y pegar texto                                                 | US-01, US-02  | Frontend y UX/UI         | Fase 1    | 7          | Por hacer     |
| 9   | Extraer texto, estructura e imágenes del PDF                                               | US-01         | Backend                  | Fase 1    | 7          | Por hacer     |
| 10  | Aviso de procesamiento con IA y borrado de temporales                                      | US-03         | Frontend y Backend       | Fase 1    | 8, 9       | Por hacer     |
| 11  | Set de materiales de prueba con barreras conocidas                                         | US-04 a US-09 | QA, Data y Accesibilidad | Fase 1    | —          | Por hacer     |
| 12  | Reglas automáticas del escáner                                                             | US-04         | Backend y Accesibilidad  | Fase 2    | 9          | Por hacer     |
| 13  | Análisis con IA vía OpenRouter, con respuesta en JSON                                      | US-04         | Backend / IA             | Fase 2    | 9          | Por hacer     |
| 14  | Puntaje y diagnóstico agrupado por categoría y nivel                                       | US-05, US-06  | Backend y Frontend       | Fase 2    | 12, 13     | Por hacer     |
| 15  | Detalle de barrera: explicación y recomendación                                            | US-07         | Frontend y Accesibilidad | Fase 2    | 14         | Por hacer     |
| 16  | Propuestas de adaptación de texto con IA                                                   | US-08         | Backend / IA             | Fase 3    | 14         | Por hacer     |
| 17  | Texto alternativo para imágenes con IA                                                     | US-09         | Backend / IA             | Fase 3    | 9, 13      | Por hacer     |
| 18  | Conectar el editor a las propuestas reales                                                 | US-10 a US-13 | Frontend                 | Fase 3    | 6, 16      | Por hacer     |
| 19  | Versión final con solo los cambios aceptados                                               | US-15         | Backend y Frontend       | Fase 4    | 18         | Por hacer     |
| 20  | Informe de barreras y cambios                                                              | US-16         | Backend y Frontend       | Fase 4    | 14, 19     | Por hacer     |
| 21  | Descarga del resultado (formato a definir)                                                 | US-17         | Frontend y Backend       | Fase 4    | 19, 20     | Por hacer     |
| 22  | Onboarding                                                                                 | US-18         | UX/UI y Frontend         | Fase 4    | —          | Por hacer     |
| 23  | Estados de carga y error en todas las pantallas                                            | US-20         | Frontend                 | Todas     | —          | Por hacer     |
| 24  | Accesibilidad de la interfaz: axe-core, Lighthouse y teclado                               | US-19         | QA y Frontend            | Todas     | —          | Por hacer     |
| 25  | Casos de prueba y pruebas automáticas                                                      | Todas         | QA y Backend             | Todas     | —          | Por hacer     |

Las tareas 3 a 6 ya tienen código en ramas sin unir a `develop`: entran al workflow en "Lista para QA". La tarea 5 queda "A decidir" porque el brief deja la biblioteca de materiales fuera del MVP.

**Actualización 28/10:** se unieron a `develop` el PR #24 (landing) y el PR #37 (login, registro y una pantalla de inicio de demostración), los dos sin pasar por QA. El login no está en este tablero porque el brief lo deja fuera del MVP. Sus casos de prueba están en la pestaña Casos de prueba.

## Decisiones pendientes

Para acordar con el equipo antes de arrancar la Fase 1:

- Herramienta del tablero: Jira + Zephyr (como dice el brief) o GitHub Projects con Issues.
- Cómo se avisa que una tarea está "Lista para QA" (por ejemplo, etiquetando a QA en el Pull Request).
- Dónde se prueba: un deploy de prueba en Vercel o cada rama en local.
- Nombre del producto: Lumi (Figma) o InclusIA (código).
- Si Mis archivos, historial y login entran al MVP (el brief los deja afuera).
- Formato de descarga del resultado (tarea 21).
- Responsable de cada tarea del tablero.

## Actualización 09/11

Entre el 28/10 y el 05/11 se unieron 27 PR a develop, todos sin pasar por QA. Así queda el tablero:

| #       | Tarea                                | Qué cambió                                                                | Estado        |
| ------- | ------------------------------------ | ------------------------------------------------------------------------- | ------------- |
| 3 a 6   | Landing, menú, Mis archivos y editor | Unidos a develop (PR #20 a #24)                                           | Lista para QA |
| 7       | Contrato de la API                   | No hay archivo de contrato; FastAPI genera la documentación en /docs      | Por hacer     |
| 8       | Pantalla de carga                    | Inicio con carga de PDF (PR #45), con datos de ejemplo; falta pegar texto | En desarrollo |
| 9       | Extraer texto, estructura e imágenes | Backend hecho, con 42 tests (PR #40 a #43)                                | Lista para QA |
| 10      | Aviso de IA y borrado de temporales  | Sin cambios                                                               | Por hacer     |
| 14 y 15 | Puntaje, diagnóstico y detalle       | Pantallas con datos de ejemplo (PR #39); falta el escáner                 | En desarrollo |
| 18      | Editor conectado a propuestas reales | Editor mejorado (PR #44, #51, #52, #56), todavía con datos de ejemplo     | En desarrollo |
| 21      | Descarga del resultado               | PDF descargable, pero es una imagen (O-08)                                | En desarrollo |
| 25      | Casos de prueba y tests              | 46 casos nuevos; los tests del backend no corren en el CI (O-13)          | En desarrollo |

**Gate de la Fase 1** ("se carga un PDF y se extrae su contenido"): se cumple solo en el backend. Falta conectar el frontend (O-09).

**Próximo paso sugerido:** acordar que QA apruebe cada PR antes de unirlo, hacer que el CI corra los tests y conectar la carga del frontend con el backend.
