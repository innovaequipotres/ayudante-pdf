# Épicas, historias de usuario y criterios de aceptación

El backlog del MVP se organiza en 6 épicas y 20 historias de usuario. Cada historia lleva sus criterios de aceptación escritos en Gherkin (Dado / Cuando / Entonces). La prioridad usa el método MoSCoW (Must, Should, Could, Won't), explicado al final de esta pestaña.

## Criterios generales de aceptación

Una historia se da por terminada solo si, además de pasar sus escenarios Gherkin, cumple estos criterios (definición de terminado):

- Funciona en Chrome, Firefox y Edge, en escritorio y en celular (responsive).
- Se puede usar solo con teclado y el foco es visible.
- Los textos tienen contraste suficiente y el estado no se indica solo con color.
- Los mensajes, ayudas y errores están en lenguaje claro.
- Ante un error, la aplicación muestra un mensaje entendible y no deja la pantalla en blanco.
- Mientras se procesa algo, la pantalla indica que está cargando.
- Coincide con el diseño de Figma o las diferencias están acordadas con UX/UI.
- QA la probó y no tiene bugs críticos abiertos.
- El material original nunca se modifica.

## EP-01 – Carga y procesamiento de materiales

El docente ingresa su material a la aplicación y el sistema extrae el contenido necesario para analizarlo.

### US-01 – Cargar un PDF

Como docente quiero subir un material en PDF, para analizar la accesibilidad de un archivo que ya tengo.

**Prioridad:** Must · **Requisitos:** REQ-01, REQ-02, REQ-03

`Característica: Carga de un PDF`

`Escenario: Carga de un PDF válido`

    `Dado que estoy en la pantalla de carga`

    `Cuando selecciono un archivo PDF con texto`

    `Entonces veo el nombre del archivo cargado`

    `Y se habilita la opción para analizarlo`

`Escenario: Archivo en un formato no admitido`

    `Dado que estoy en la pantalla de carga`

    `Cuando selecciono un archivo que no es PDF`

    `Entonces veo un mensaje que indica los formatos admitidos`

    `Y el archivo no se procesa`

`Escenario: PDF sin texto que se pueda extraer`

    `Dado que estoy en la pantalla de carga`

    `Cuando selecciono un PDF vacío, dañado o escaneado como imagen`

    `Entonces veo un mensaje que explica que no se pudo leer el contenido`

### US-02 – Pegar texto directamente

Como docente quiero pegar o escribir un texto en la aplicación, para analizar una consigna sin tener que crear un archivo.

**Prioridad:** Must · **Requisitos:** REQ-02, REQ-03

`Característica: Ingreso de texto directo`

`Escenario: Texto pegado válido`

    `Dado que estoy en la pantalla de carga`

    `Cuando pego un texto en el campo de contenido`

    `Entonces se habilita la opción para analizarlo`

`Escenario: Campo vacío`

    `Dado que estoy en la pantalla de carga`

    `Y el campo de contenido está vacío`

    `Cuando intento analizar`

    `Entonces veo un mensaje que me pide ingresar contenido`

### US-03 – Aviso de procesamiento con IA

Como docente quiero saber que mi material se procesa con un servicio externo de IA, para decidir qué contenido cargo.

**Prioridad:** Must · **Requisitos:** REQ-16

`Característica: Aviso de privacidad`

`Escenario: Aviso antes del análisis`

    `Dado que cargué un material`

    `Cuando inicio el análisis`

    `Entonces veo un aviso de que el contenido se procesa con un servicio externo de IA`

`Escenario: Archivos temporales`

    `Dado que el análisis terminó`

    `Cuando finaliza el procesamiento`

    `Entonces el sistema elimina los archivos temporales que ya no necesita`

## EP-02 – Escáner y diagnóstico

La aplicación analiza el material con reglas automáticas y con IA, y presenta un diagnóstico orientativo.

### US-04 – Analizar el material

Como docente quiero analizar mi material con un solo paso, para saber si tiene barreras de accesibilidad.

**Prioridad:** Must · **Requisitos:** REQ-04, REQ-05, REQ-06, REQ-07

`Característica: Análisis de accesibilidad`

`Escenario: Análisis completo`

    `Dado que cargué un material válido`

    `Cuando inicio el análisis`

    `Entonces veo que el análisis está en proceso`

    `Y al terminar se muestra el diagnóstico`

`Escenario: Detección de barreras de comprensión`

    `Dado que el material tiene una consigna con varias acciones en la misma oración`

    `Cuando se analiza`

    `Entonces el diagnóstico la marca en la categoría Comprensión`

`Escenario: Detección de imágenes sin descripción`

    `Dado que el material tiene imágenes sin texto alternativo`

    `Cuando se analiza`

    `Entonces el diagnóstico indica cuántas imágenes no tienen descripción`

`Escenario: Falla del servicio de IA`

    `Dado que el servicio de IA no responde`

    `Cuando inicio el análisis`

    `Entonces veo un mensaje claro con la opción de reintentar`

### US-05 – Ver el puntaje orientativo

Como docente quiero ver un nivel orientativo de accesibilidad, para tener una idea rápida del estado de mi material.

**Prioridad:** Must · **Requisitos:** REQ-08

`Característica: Puntaje orientativo`

`Escenario: Visualización del puntaje`

    `Dado que el análisis terminó`

    `Cuando veo el diagnóstico`

    `Entonces veo un puntaje sobre 100`

    `Y una aclaración de que es orientativo y no una certificación`

`Escenario: Coherencia del puntaje`

    `Dado dos materiales, uno con más barreras detectadas que el otro`

    `Cuando se analizan ambos`

    `Entonces el material con más barreras obtiene un puntaje menor`

### US-06 – Ver las barreras agrupadas

Como docente quiero ver las observaciones agrupadas por categoría y nivel de atención, para saber qué revisar primero.

**Prioridad:** Must · **Requisitos:** REQ-08

`Característica: Diagnóstico agrupado`

`Escenario: Observaciones por categoría`

    `Dado que el análisis encontró observaciones`

    `Cuando veo el diagnóstico`

    `Entonces las observaciones aparecen agrupadas por categoría`

`Escenario: Niveles de atención`

    `Dado que veo una observación`

    `Cuando reviso su nivel`

    `Entonces aparece como Correcto, Para revisar o Barrera detectada`

    `Y el nivel se indica con texto además de color`

### US-07 – Entender una barrera

Como docente quiero saber dónde está cada barrera, por qué es un problema y qué hacer, para decidir con criterio.

**Prioridad:** Must · **Requisitos:** REQ-09, REQ-10

`Característica: Detalle de la barrera`

`Escenario: Explicación y recomendación`

    `Dado que el diagnóstico muestra una barrera`

    `Cuando abro su detalle`

    `Entonces veo en qué parte del material se detectó`

    `Y veo por qué es importante, en lenguaje claro`

    `Y veo una recomendación concreta para reducirla`

## EP-03 – Adaptación con IA

La IA genera propuestas para reducir las barreras que el docente eligió. Ninguna propuesta se aplica sola.

### US-08 – Generar una propuesta de texto

Como docente quiero pedir una propuesta para una barrera de texto, para adaptar el material sin rehacerlo a mano.

**Prioridad:** Must · **Requisitos:** REQ-11

`Característica: Propuestas de adaptación de texto`

`Esquema del escenario: Propuesta según el tipo de barrera`

    `Dado que seleccioné una barrera de tipo <barrera>`

    `Cuando pido una propuesta`

    `Entonces la IA genera <propuesta>`

    `Y la propuesta no se aplica automáticamente al material`

    `Ejemplos:`

      `\| barrera                 \| propuesta                                 \|`

      `\| lenguaje complejo       \| una versión en lenguaje más claro         \|`

      `\| consigna con varias acciones \| la consigna dividida en pasos        \|`

      `\| contenido extenso       \| una reorganización del contenido          \|`

      `\| títulos desordenados    \| una mejora de la estructura de títulos    \|`

`Escenario: Se conserva el objetivo pedagógico`

    `Dado que la IA generó una propuesta`

    `Cuando la comparo con el original`

    `Entonces la propuesta mantiene el contenido y el objetivo de la consigna`

`Escenario: Falla al generar la propuesta`

    `Dado que el servicio de IA no responde`

    `Cuando pido una propuesta`

    `Entonces veo un mensaje claro y el material no cambia`

### US-09 – Generar un texto alternativo para una imagen

Como docente quiero obtener una descripción propuesta para cada imagen sin texto alternativo, para que la información visual llegue a quien usa lector de pantalla.

**Prioridad:** Must · **Requisitos:** REQ-11

`Característica: Texto alternativo para imágenes`

`Escenario: Propuesta de descripción`

    `Dado que el diagnóstico marcó una imagen sin descripción`

    `Cuando pido una propuesta`

    `Entonces la IA genera un texto alternativo según el contenido y el contexto de la imagen`

    `Y puedo revisarlo antes de aplicarlo`

## EP-04 – Revisión docente

El docente compara cada propuesta con el original y decide. Es el control pedagógico que pide el brief.

### US-10 – Comparar original y propuesta

Como docente quiero ver el contenido original junto a la propuesta, para evaluar el cambio antes de aplicarlo.

**Prioridad:** Must · **Requisitos:** REQ-12

`Característica: Vista comparativa`

`Escenario: Original y propuesta lado a lado`

    `Dado que la IA generó una propuesta`

    `Cuando la abro`

    `Entonces veo el contenido original y la propuesta uno junto al otro`

    `Y veo las opciones Aceptar, Editar y Descartar`

### US-11 – Aceptar una propuesta

Como docente quiero aceptar una propuesta, para incorporarla a mi material.

**Prioridad:** Must · **Requisitos:** REQ-13, REQ-14

`Característica: Aceptar una propuesta`

`Escenario: Aceptación`

    `Dado que estoy revisando una propuesta`

    `Cuando elijo Aceptar`

    `Entonces el cambio se incorpora a la versión adaptada`

    `Y la propuesta queda marcada como aplicada`

`Escenario: Propuesta ya aplicada`

    `Dado que una propuesta ya fue aplicada`

    `Cuando intento aceptarla de nuevo`

    `Entonces veo un aviso y el contenido no se duplica`

### US-12 – Editar una propuesta

Como docente quiero modificar una propuesta antes de aplicarla, para ajustarla a mi grupo.

**Prioridad:** Must · **Requisitos:** REQ-13

`Característica: Editar una propuesta`

`Escenario: Edición y aplicación`

    `Dado que estoy revisando una propuesta`

    `Cuando la edito y la acepto`

    `Entonces se incorpora mi versión editada, no la original de la IA`

`Escenario: Edición vacía`

    `Dado que estoy editando una propuesta`

    `Cuando borro todo el texto e intento guardar`

    `Entonces veo un aviso de que la propuesta no puede quedar vacía`

`Escenario: Cancelar la edición`

    `Dado que estoy editando una propuesta`

    `Cuando cancelo`

    `Entonces la propuesta vuelve a su texto anterior`

### US-13 – Descartar una propuesta

Como docente quiero descartar una propuesta, para dejar esa parte del material como está.

**Prioridad:** Must · **Requisitos:** REQ-13

`Característica: Descartar una propuesta`

`Escenario: Descarte`

    `Dado que estoy revisando una propuesta`

    `Cuando elijo Descartar`

    `Entonces el material no cambia`

    `Y la propuesta queda marcada como descartada`

### US-14 – Deshacer un cambio

Como docente quiero volver atrás sobre una modificación, para corregir una decisión.

**Prioridad:** Should · **Requisitos:** REQ-13

`Característica: Deshacer y restaurar`

`Escenario: Deshacer el último cambio`

    `Dado que acepté una propuesta`

    `Cuando elijo Deshacer`

    `Entonces el material vuelve al estado anterior`

`Escenario: Restaurar el original`

    `Dado que apliqué varios cambios`

    `Cuando elijo Restaurar original`

    `Entonces el material vuelve a su versión original`

`Escenario: Nada para deshacer`

    `Dado que no hice ningún cambio`

    `Cuando elijo Deshacer`

    `Entonces veo un aviso de que no hay cambios para deshacer`

## EP-05 – Resultado e informe

Al terminar la revisión, el docente obtiene la versión adaptada y un informe de lo que cambió.

### US-15 – Obtener la versión adaptada

Como docente quiero obtener una nueva versión con los cambios que acepté, para usarla en clase.

**Prioridad:** Must · **Requisitos:** REQ-14

`Característica: Versión adaptada`

`Escenario: Solo los cambios aceptados`

    `Dado que acepté dos propuestas y descarté una`

    `Cuando genero la versión final`

    `Entonces la versión incluye solo las dos propuestas aceptadas`

`Escenario: Se conserva el original`

    `Dado que generé la versión final`

    `Cuando consulto el material original`

    `Entonces el original no tiene ninguna modificación`

### US-16 – Consultar el informe de cambios

Como docente quiero ver un resumen de las barreras detectadas y los cambios aplicados, para saber qué se mejoró.

**Prioridad:** Must · **Requisitos:** REQ-15

`Característica: Informe de accesibilidad`

`Escenario: Resumen de la revisión`

    `Dado que terminé la revisión`

    `Cuando consulto el informe`

    `Entonces veo las barreras detectadas en el diagnóstico inicial`

    `Y veo los cambios aplicados, por ejemplo "Se simplificaron 4 consignas"`

`Escenario: Informe coherente`

    `Dado que descarté una propuesta`

    `Cuando consulto el informe`

    `Entonces esa propuesta no figura como cambio aplicado`

### US-17 – Descargar el resultado

Como docente quiero descargar el material adaptado y el informe, para compartirlos con mis estudiantes o mi equipo.

**Prioridad:** Should · **Requisitos:** REQ-14, REQ-15

`Característica: Descarga`

`Escenario: Descarga del material adaptado`

    `Dado que generé la versión final`

    `Cuando elijo descargarla`

    `Entonces obtengo un archivo con los cambios aceptados`

`Escenario: Descarga del informe`

    `Dado que el informe está disponible`

    `Cuando elijo descargarlo`

    `Entonces obtengo el informe de barreras y modificaciones`

El formato de descarga queda a definir con el equipo: el brief pide formatos que conserven bien los cambios, y la encuesta pregunta qué formato prefieren los docentes.

## EP-06 – Experiencia y accesibilidad de la interfaz

La propia aplicación tiene que ser clara y accesible: una herramienta de accesibilidad que no lo es pierde credibilidad.

### US-18 – Conocer cómo funciona la herramienta

Como docente quiero una introducción breve al entrar por primera vez, para entender el recorrido sin ayuda externa.

**Prioridad:** Should · **Requisitos:** REQ-17

`Característica: Onboarding`

`Escenario: Primer ingreso`

    `Dado que entro a la aplicación por primera vez`

    `Cuando se carga la pantalla inicial`

    `Entonces veo una explicación breve de los pasos: cargar, analizar, revisar y obtener el resultado`

`Escenario: Omitir la introducción`

    `Dado que veo la introducción`

    `Cuando elijo omitirla`

    `Entonces paso directamente a la pantalla de carga`

### US-19 – Usar la aplicación con distintas formas de acceso

Como docente quiero navegar con teclado o lector de pantalla, para usar la herramienta sin barreras.

**Prioridad:** Must · **Requisitos:** REQ-01, REQ-17

`Característica: Accesibilidad de la interfaz`

`Escenario: Navegación con teclado`

    `Dado que estoy en cualquier pantalla`

    `Cuando navego solo con el teclado`

    `Entonces puedo llegar a todos los botones y campos`

    `Y veo en todo momento dónde está el foco`

`Escenario: Revisión automática`

    `Dado que una pantalla está terminada`

    `Cuando la reviso con axe-core y Lighthouse`

    `Entonces no aparecen errores críticos de accesibilidad`

`Escenario: Uso en celular`

    `Dado que abro la aplicación en un celular`

    `Cuando recorro el flujo principal`

    `Entonces todo el contenido se ve sin desplazamiento horizontal`

### US-20 – Saber qué está pasando

Como docente quiero ver cuándo la aplicación está procesando o si algo falló, para no quedarme sin saber qué hacer.

**Prioridad:** Must · **Requisitos:** REQ-17

`Característica: Estados de carga y error`

`Escenario: Procesamiento en curso`

    `Dado que inicié una acción que tarda, como el análisis`

    `Cuando la aplicación está procesando`

    `Entonces veo un indicador de carga`

`Escenario: Error inesperado`

    `Dado que ocurre un error en el sistema`

    `Cuando la aplicación no puede completar la acción`

    `Entonces veo un mensaje en lenguaje claro con qué puedo hacer`

    `Y la pantalla no queda en blanco`

## Resumen del backlog

17 de las 20 historias son Must: sin ellas no se cumple el MVP. La columna Estado QA sirve para seguir las pruebas de cada historia.

| Épica                             | Historia                                                | MoSCoW | Requisitos             | Estado QA  |
| --------------------------------- | ------------------------------------------------------- | ------ | ---------------------- | ---------- |
| EP-01 Carga y procesamiento       | US-01 Cargar un PDF                                     | Must   | REQ-01, REQ-02, REQ-03 | Sin probar |
| EP-01 Carga y procesamiento       | US-02 Pegar texto directamente                          | Must   | REQ-02, REQ-03         | Sin probar |
| EP-01 Carga y procesamiento       | US-03 Aviso de procesamiento con IA                     | Must   | REQ-16                 | Sin probar |
| EP-02 Escáner y diagnóstico       | US-04 Analizar el material                              | Must   | REQ-04 a REQ-07        | Sin probar |
| EP-02 Escáner y diagnóstico       | US-05 Ver el puntaje orientativo                        | Must   | REQ-08                 | Sin probar |
| EP-02 Escáner y diagnóstico       | US-06 Ver las barreras agrupadas                        | Must   | REQ-08                 | Sin probar |
| EP-02 Escáner y diagnóstico       | US-07 Entender una barrera                              | Must   | REQ-09, REQ-10         | Sin probar |
| EP-03 Adaptación con IA           | US-08 Generar una propuesta de texto                    | Must   | REQ-11                 | Sin probar |
| EP-03 Adaptación con IA           | US-09 Generar un texto alternativo                      | Must   | REQ-11                 | Sin probar |
| EP-04 Revisión docente            | US-10 Comparar original y propuesta                     | Must   | REQ-12                 | Sin probar |
| EP-04 Revisión docente            | US-11 Aceptar una propuesta                             | Must   | REQ-13, REQ-14         | Sin probar |
| EP-04 Revisión docente            | US-12 Editar una propuesta                              | Must   | REQ-13                 | Sin probar |
| EP-04 Revisión docente            | US-13 Descartar una propuesta                           | Must   | REQ-13                 | Sin probar |
| EP-04 Revisión docente            | US-14 Deshacer un cambio                                | Should | REQ-13                 | Sin probar |
| EP-05 Resultado e informe         | US-15 Obtener la versión adaptada                       | Must   | REQ-14                 | Sin probar |
| EP-05 Resultado e informe         | US-16 Consultar el informe de cambios                   | Must   | REQ-15                 | Sin probar |
| EP-05 Resultado e informe         | US-17 Descargar el resultado                            | Should | REQ-14, REQ-15         | Sin probar |
| EP-06 Experiencia y accesibilidad | US-18 Conocer cómo funciona la herramienta              | Should | REQ-17                 | Sin probar |
| EP-06 Experiencia y accesibilidad | US-19 Usar la aplicación con distintas formas de acceso | Must   | REQ-01, REQ-17         | Sin probar |
| EP-06 Experiencia y accesibilidad | US-20 Saber qué está pasando                            | Must   | REQ-17                 | Sin probar |

Los requisitos REQ-01 a REQ-17 son los de la tabla de trazabilidad de la Unidad 4.

## Priorización MoSCoW

El criterio parte de la tabla de requisitos mínimos del brief: lo que el brief exige para aprobar el MVP es Must; lo que deja afuera es Won't.

| Nivel                   | Criterio                                              | Qué incluye                                                                                                                                                                                                      | Fuente                                                                                   |
| ----------------------- | ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Must (17)               | Requisito mínimo del MVP: sin esto no se aprueba      | US-01 a US-13, US-15, US-16, US-19 y US-20                                                                                                                                                                       | Requisitos mínimos del MVP (REQ-01 a REQ-17)                                             |
| Should (3)              | Importante, pero el flujo mínimo se completa sin esto | US-14 Deshacer un cambio, US-17 Descargar el resultado, US-18 Conocer cómo funciona la herramienta                                                                                                               | Figma (tareas deseables); el brief no las exige                                          |
| Could                   | Suma valor si sobra tiempo; todavía sin historia      | Carga de Word y PowerPoint; historial básico (solo registro, sin guardar el PDF); modo lectura fácil o texto a voz                                                                                               | Brief: Word y PowerPoint "si la complejidad técnica lo permite"; Figma: tareas deseables |
| Won't (en esta versión) | Fuera del MVP; queda para el Future Scope             | Login y cuentas; historial completo con archivos; dashboard y biblioteca; modo estudiante; integración con Moodle, Classroom o Google Drive; análisis multimedia; análisis visual avanzado; certificación formal | Brief: límites del MVP y Future Scope; Figma: versión posterior                          |

**Orden sugerido dentro de Must:** primero el comienzo del flujo (US-01, US-02, US-04 a US-07: cargar, analizar y diagnosticar), porque es lo que hoy no existe en el código. La revisión docente (US-10 a US-13) ya tiene pantallas avanzadas.

**Para decidir con el equipo:** Figma marca la descarga (US-17) como imprescindible, pero el brief solo exige obtener la versión adaptada y el informe, y el formato de descarga no está definido. Queda como Should hasta que el equipo lo resuelva.
