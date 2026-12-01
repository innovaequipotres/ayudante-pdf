# Documentación del proyecto – Herramienta de accesibilidad para docentes

Última actualización: 28/10/2026

Aplicación web con Inteligencia Artificial para que docentes identifiquen y reduzcan barreras de accesibilidad en sus materiales educativos digitales. Esta documentación sigue las cuatro unidades de la guía del curso y toma su contenido del brief del producto.

## Unidad 1 – Contexto y definición del proyecto

**Responsables:** UX / UI Verificación: Eva -

**Objetivo:** definir identidad, usuarios y alcance del proyecto.

### Misión, Visión y Valores

**¿Qué necesidad central cubre el sistema para el docente?**

Concentrar en una sola herramienta un proceso que hoy está disperso: identificar barreras → comprender por qué representan una dificultad → recibir recomendaciones → adaptar el material.

**Misión:** facilitar a docentes y equipos educativos la identificación y reducción de barreras de accesibilidad en sus materiales educativos digitales, mediante análisis y asistencia con Inteligencia Artificial, sin reemplazar la decisión pedagógica del docente.

**¿Cómo queremos que el sistema sea percibido en el futuro (visión)?**

**Visión:** evolucionar de un escáner inicial hacia un asistente integral para la producción de materiales educativos accesibles.

**Nombre del producto:** el UI Kit de Figma propone diez nombres y el archivo de diseño usa **Lumi** ("Ilumina el aprendizaje"). La landing en GitHub usa **InclusIA**. Queda a unificar.

**¿Qué valores deben guiar el diseño?**

- **Simplicidad de uso.**
- **Claridad** de las recomendaciones.
- **Acompañamiento** al docente durante el proceso.
- **Reducción de barreras** de acceso y comprensión.
- **Transparencia** sobre los cambios propuestos.
- **Criterio pedagógico del docente** como decisión final.
- **Enfoque en barreras y necesidades**, no en categorías diagnósticas: no se asume una única solución para todas las personas.
- **Privacidad:** procesar solo la información necesaria e informar qué se envía al servicio de IA.

### Proto Persona y Mapa de Empatía

**¿Quién es el usuario principal?**

Hay dos tipos de usuarios:

- **Usuario operativo** (usa la aplicación): docentes de educación común de primario y secundario, Docentes de Apoyo a la Inclusión (DAI), maestros integradores y gabinetes psicopedagógicos.
- **Usuario destinado** (recibe el beneficio): estudiantes que acceden al material adaptado, con lectura más clara, consignas estructuradas, textos alternativos y apoyos visuales.
  El MVP está orientado exclusivamente a la experiencia docente. El equipo de diseño definió dos proto personas:

| Campo                    | Proto persona 1                                                                                                                                 | Proto persona 2                                                                                             |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Nombre                   | Lucía Peralta                                                                                                                                   | Lucía Peralta (en Figma repite el nombre de la persona 1; a corregir)                                       |
| Edad y lugar             | 38 años, Caballito                                                                                                                              | 44 años, Flores                                                                                             |
| Rol                      | Docente de Apoyo a la Inclusión (DAI) / maestra integradora, en primaria y secundaria                                                           | Profesor de Historia y Ciencias Sociales, nivel secundario, cursos de más de 30 alumnos                     |
| Frase                    | "Adaptar un material me lleva horas. Necesito un asistente rápido."                                                                             | "Necesito saber si mis materiales se entienden bien sin complicarme la vida."                               |
| Habilidades tecnológicas | Nivel medio: Word, Google Docs, PDF y aulas virtuales; inicial en edición y diseño                                                              | Nivel medio-bajo: correo, Word, PowerPoint y WhatsApp Web; inicial en IA                                    |
| Conocimientos            | Alto en didáctica y pautas de accesibilidad pedagógica; bajo en normas técnicas (WCAG, etiquetado de PDF)                                       | Alto en su disciplina; nulo en accesibilidad digital                                                        |
| Objetivos                | Reducir el tiempo de adaptación; propuestas de simplificación y descripción de imágenes con IA; exportar en formatos editables                  | Verificar rápido que guías y evaluaciones sean claras; simplificar consignas; descargar versiones mejoradas |
| Necesidades              | Plataforma unificada que detecte barreras; revisión original vs. propuesta con aceptar, editar o descartar; explicaciones del motivo pedagógico | Escáner simple con puntaje rápido; sugerencias sin tecnicismos; botones directos para autorizar mejoras     |
| Frustraciones            | Falta de tiempo, dispersión de herramientas y procesos repetitivos de noche                                                                     | Desconoce pautas de accesibilidad; redacta consignas extensas con varias instrucciones; se siente abrumado  |
| Motivaciones             | Equidad y acceso real a la educación; recuperar tiempo personal                                                                                 | Que los alumnos no se traben con las consignas; ahorrar tiempo de preparación                               |

**Point of View (POV):** Lucía necesita una plataforma web simple y unificada que escanee sus materiales (PDF, Word, PPT) y le sugiera adaptaciones con IA, porque pierde horas de trabajo nocturno saltando entre herramientas dispersas y necesita conservar el control pedagógico.

Mapa de empatía

| Cuadrante                    | Lucía Peralta (DAI)                                                                                                                                                                                                                             |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ¿Qué piensa y siente?        | Frustración por la sobrecarga de trabajo nocturno. Le preocupa que sus estudiantes no sigan el ritmo por barreras en los textos. Cree que la tecnología debería facilitarle la vida. Siente un compromiso enorme con que la inclusión sea real. |
| ¿Qué escucha?                | Directivos y familias que piden adaptaciones personalizadas. Docentes que dicen no tener tiempo o no saber cómo adaptar. Capacitaciones sobre DUA y accesibilidad digital. Colegas que recomiendan herramientas dispersas o IA.                 |
| ¿Qué ve?                     | Estudiantes que se frustran con materiales no adecuados. PDF escaneados, con mal contraste, sin texto alternativo y con fuentes difíciles. Un ecosistema digital fragmentado. Grupos de docentes que comparten recursos adaptados.              |
| ¿Qué dice y hace?            | Habla con entusiasmo de los logros de sus alumnos. Pasa horas reescribiendo consignas, agregando pictogramas y recortando PDF. Explica a docentes de aula común cómo aplicar apoyos. Busca plantillas y atajos en internet.                     |
| ¿Cuáles son sus dolores?     | Falta extrema de tiempo y agotamiento por trabajo repetitivo. Dispersión y complejidad de las herramientas. Miedo a perder calidad pedagógica al automatizar.                                                                                   |
| ¿Cuáles son sus necesidades? | Unificar escaneo, simplificación y exportación en un solo lugar. Un asistente con IA que le deje el control editorial final. Explicaciones claras del motivo pedagógico de cada barrera.                                                        |

### Justificación del proyecto

**¿Por qué los materiales educativos necesitan esta solución hoy?**

Los materiales digitales no siempre contemplan la diversidad de formas en que los estudiantes acceden, comprenden e interactúan con la información. Pueden presentar barreras en su estructura, lenguaje, organización visual, imágenes, recursos multimedia o instrucciones. Accesibilidad no es solo poder abrir un archivo: la información tiene que poder comprenderse y usarse con distintas formas de acceso y tecnologías de asistencia.

**¿Qué problemas actuales quedarían resueltos?**

- Falta de conocimientos sobre accesibilidad → explicaciones en lenguaje claro de cada barrera.
- Falta de tiempo → escaneo automático y propuestas generadas con IA.
- Dificultad para identificar barreras → diagnóstico por dimensiones y niveles de atención.
- Dificultad para transformar materiales existentes → adaptación sobre el material cargado.
- Dispersión de herramientas → todo el proceso en una sola aplicación.
- Ausencia de criterios simples → puntaje orientativo y criterios explicados.
- Dificultad para generar otras representaciones → propuestas de alternativas (por ejemplo, textos alternativos para imágenes).

### Objetivos

**Objetivo general:** desarrollar una aplicación web que permita a docentes analizar, revisar y adaptar materiales educativos digitales según criterios de accesibilidad, combinando verificaciones automáticas con Inteligencia Artificial.

Objetivos específicos (verificables en el MVP):

| SMART      | Objetivo definido por el equipo                                                                                                                        |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Específico | Validar la usabilidad y efectividad del MVP mediante pruebas de usuario y métricas de adaptación de materiales.                                        |
| Medible    | Lograr un 80% de completitud del flujo principal (cargar → escanear → revisar → exportar) y reducir un 50% el tiempo promedio para adaptar un archivo. |
| Alcanzable | Reclutar de 15 a 20 docentes (secundario y DAI) para card sorting y testeo del prototipo.                                                              |
| Relevante  | Resolver la sobrecarga laboral docente y conservar el criterio pedagógico en la adaptación con IA.                                                     |
| Temporal   | Validar arquitectura de información, card sorting y prototipado en 6 semanas (Sprints 1 a 3).                                                          |

**Criterios verificables del MVP:**

- Analizar materiales en PDF y texto evaluando como mínimo 7 criterios: claridad del lenguaje, consignas, títulos y secciones, organización, imágenes sin texto alternativo, información solo visual y recomendaciones generales.
- Explicar el 100% de las barreras detectadas con su motivo y una recomendación concreta.
- Generar como mínimo 5 tipos de adaptación con IA: lenguaje más claro, consigna en pasos, reorganización de contenido extenso, texto alternativo y mejora de estructura.
- Garantizar que la versión final incorpore únicamente los cambios aceptados por el docente, conservando siempre el original.
  El equipo de diseño también espera que el docente vea el diagnóstico en menos de un minuto.

### Límites del sistema

**¿Qué NO vamos a cubrir en esta versión?**

- Experiencia para estudiantes (modo estudiante).
- Procesamiento completo de Word y PowerPoint: se incorporan solo si la complejidad técnica lo permite.
- Certificación formal de accesibilidad: el puntaje es orientativo.
- Aplicación automática de cambios: toda modificación requiere revisión docente.
- Contenido multimedia: subtítulos, transcripciones y análisis audiovisual.
- Texto a voz, modo de lectura fácil y pictogramas.
- Análisis visual avanzado (contraste, tamaño tipográfico, color, distribución).
- Cuentas de usuario, historial, dashboard, biblioteca de materiales y trabajo colaborativo.
- Integraciones con LMS (Moodle) y servicios externos (Google Drive).
- Materiales con información personal sensible de estudiantes sin las condiciones de privacidad correspondientes.
  En Figma, el equipo ordenó el alcance en tres niveles: **imprescindibles** (carga de PDF y texto, escáner en 4 dimensiones, puntaje con 3 niveles, explicación pedagógica, sugerencias con IA, vista comparativa y descarga con informe), **deseables** (Word y PowerPoint, lectura fácil o texto a voz, historial básico) y **versión posterior** (LMS y Google Drive, análisis multimedia, modo estudiante).

**Punto a unificar:** la arquitectura de información de Figma incluye registro e inicio de sesión, dashboard, carpetas, historial, perfil, configuración y notificaciones, mientras que el brief deja cuentas de usuario, historial y biblioteca fuera del MVP.

### Contexto (VUCA, BANI, Cynefin)

¿Qué factores externos hacen difícil la operación?

| Factor VUCA   | En este proyecto                                                                                  |
| ------------- | ------------------------------------------------------------------------------------------------- |
| Volatilidad   | Los modelos y servicios de IA evolucionan rápido, al igual que sus costos.                        |
| Incertidumbre | Las respuestas de la IA pueden variar y el escáner puede dar falsos positivos o negativos.        |
| Complejidad   | La accesibilidad tiene múltiples dimensiones y cada persona tiene necesidades distintas.          |
| Ambigüedad    | Accesibilidad no es solo acceso técnico, también comprensión; no hay una única solución correcta. |

**¿Cómo encaja el proyecto en un entorno complejo y cambiante?**

Según Cynefin, el proyecto está en el dominio complejo: no hay una respuesta única conocida de antemano, y la solución se ajusta probando. Por eso el documento establece que los criterios de análisis no se consideran cerrados y se revisan con pruebas de usabilidad, docentes, especialistas y personas con distintas necesidades de acceso. La arquitectura permite sumar reglas, criterios y tipos de adaptación sin rehacer la aplicación.

**Resultado esperado:** documento con misión, visión y valores definidos, proto persona con mapa de empatía, objetivos claros y análisis de contexto con límites explícitos.

## Unidad 2 – Estudio de viabilidad

**Responsable:** a definir.

**Objetivo:** determinar si el proyecto es factible y sostenible.

### Factibilidad técnica

**¿Qué tecnologías pueden usarse para una web responsiva?**

La arquitectura separa cuatro partes: la interfaz del docente, el procesamiento de materiales, el motor de accesibilidad y el análisis con IA. El motor combina reglas automáticas con análisis mediante IA. El equipo decidió usar OpenRouter en lugar de Gemini API, que proponía el brief: con una sola API da acceso a varios modelos de IA, incluido Gemini.

| Necesidad                    | Tecnologías / herramientas                                       |
| ---------------------------- | ---------------------------------------------------------------- |
| Base de desarrollo frontend  | HTML, CSS y JavaScript                                           |
| Desarrollo web               | React / Next.js                                                  |
| Lenguaje frontend            | JavaScript / TypeScript                                          |
| Backend / APIs               | Python + FastAPI                                                 |
| Inteligencia Artificial      | OpenRouter (varios modelos de IA con una sola API)               |
| Procesamiento de PDF         | PyMuPDF / pypdf / pdfplumber                                     |
| Procesamiento de imágenes    | Pillow / OpenCV                                                  |
| Motor de accesibilidad       | Reglas automáticas + análisis con IA vía OpenRouter              |
| Respuestas de IA             | JSON / salidas estructuradas                                     |
| Base de datos                | Supabase / PostgreSQL / Firebase                                 |
| Almacenamiento de archivos   | Procesamiento temporal / almacenamiento cloud si fuera necesario |
| Integración frontend–backend | APIs REST                                                        |
| Testing de APIs              | Postman                                                          |
| Testing de accesibilidad     | axe-core / Lighthouse                                            |
| Diseño UX/UI                 | Figma                                                            |
| Trabajo colaborativo UX      | FigJam / Miro                                                    |
| Gestión de QA                | Jira + Zephyr / SpiraPlan                                        |
| Control de versiones         | Git + GitHub                                                     |
| Hosting frontend             | Vercel                                                           |
| Hosting backend              | Render / Railway                                                 |

**¿Qué requerimientos mínimos de hardware y software existen?**

- **Usuario docente:** un navegador web y conexión a internet; la aplicación es web y responsive.
- **Equipo de desarrollo:** una clave de API de OpenRouter, entornos configurados (frontend y backend), materiales educativos de prueba y documentación de criterios de accesibilidad.
- **Infraestructura:** hosting para frontend (Vercel) y backend (Render / Railway).

### Factibilidad económica

**¿Qué modelo de negocio es más realista?**

El documento del producto no define un modelo de negocio. Queda a definir por el equipo (suscripción, freemium o subsidio institucional).

**¿Qué costos fijos tendríamos?**

El documento identifica estos rubros, sin montos estimados:

- Consumo de la API de IA (OpenRouter cobra según el modelo elegido y el uso); el Future Scope prevé optimizar consumo y costos.
- Hosting de frontend y backend.
- Base de datos y almacenamiento, si fuera necesario.
- Mantenimiento y soporte: a definir.

### Riesgos

¿Qué riesgos existen si los docentes no adoptan el sistema, y qué riesgos técnicos hay?

| Riesgo                                                                    | Tipo                | Prioridad | Mitigación prevista                                                               |
| ------------------------------------------------------------------------- | ------------------- | --------- | --------------------------------------------------------------------------------- |
| Falsos positivos o negativos del escáner                                  | Técnico             | Alta      | Revisión de criterios y pruebas con materiales variados (Semanas 9–11)            |
| Respuestas de la IA inconsistentes o incompletas                          | Técnico             | Alta      | Salidas estructuradas en JSON, ajuste de prompts y manejo de errores              |
| Envío de materiales a un servicio externo de IA                           | Privacidad          | Alta      | Informar al usuario, no almacenar archivos innecesariamente y eliminar temporales |
| Procesamiento de Word y PowerPoint más complejo de lo previsto            | Técnico             | Media     | MVP con PDF y texto; Word y PowerPoint quedan opcionales                          |
| Detección limitada de contraste y legibilidad                             | Técnico             | Media     | Se incluye solo cuando sea técnicamente posible; avanzado en Future Scope         |
| Que el puntaje se interprete como certificación                           | Adopción            | Media     | Mostrarlo como orientativo y explicarlo en la interfaz                            |
| Que los docentes no confíen en las propuestas o no adopten la herramienta | Adopción            | Media     | Control docente sobre cada cambio y explicaciones en lenguaje claro               |
| Dependencia de la API externa (acceso y costos)                           | Técnico / económico | Media     | Evaluar a futuro modelos locales u open source                                    |

### Estimación preliminar de tiempos y recursos

¿Cuánto tomaría cada fase? El plan de trabajo prevé 12 semanas más una semana inicial.

| Fase                   | Semanas | Objetivo                                                                                                             |
| ---------------------- | ------- | -------------------------------------------------------------------------------------------------------------------- |
| Sprint planning        | 0       | Organizar el equipo, validar el alcance del MVP y definir los criterios iniciales del escáner                        |
| Sprint 1 – Exploración | 1–2     | Validar los criterios del escáner y la viabilidad técnica; definir el flujo completo y la estructura del diagnóstico |
| Sprint 2 – Ideación    | 3–4     | Desarrollar la base del escáner e implementar su primera versión con el puntaje orientativo                          |
| Sprint 3 – Desarrollo  | 5–6     | Implementar las adaptaciones e integrar análisis y adaptación en un único flujo                                      |
| Sprint 4 – Desarrollo  | 7–8     | Completar el informe de accesibilidad y consolidar el MVP                                                            |
| Sprint 5 – Iterar      | 9–10    | Optimizar con pruebas y preparar una versión candidata                                                               |
| Sprint 6 – Cierre      | 11–12   | Validar la versión final y presentar en Demo Day                                                                     |

**¿Qué roles mínimos se necesitan?**

- **UX/UI:** recorrido del docente, wireframes, pantallas y usabilidad.
- **Frontend:** interfaz, navegación, visualización del diagnóstico y de las adaptaciones.
- **Backend / IA:** procesamiento de archivos, reglas del escáner e integración con la IA vía OpenRouter.
- **Accesibilidad:** criterios, severidades, recomendaciones y calidad de las adaptaciones.
- **QA:** casos de prueba, criterios de aceptación, testing y registro de bugs.
  **Resultado esperado:** informe corto con factibilidad técnica y económica, lista de riesgos priorizados y cronograma estimado de fases.

## Unidad 3 – Técnicas y herramientas de relevamiento

**Responsable:** a definir.

**Objetivo:** definir cómo obtener la información del usuario y simular un relevamiento.

### Técnicas

**¿Qué técnica da mejor resultado con docentes?**

- **Encuesta online** a docentes (Google Forms, anónima, de unos 5 minutos): diseñada.
- **Benchmark** de 8 herramientas: realizado.
- **Card sorting** con 20 tarjetas, para validar la arquitectura de información: preparado.
- **Proto personas, mapa de empatía y POV:** elaborados (ver Unidad 1).
- **Pruebas de usabilidad** del prototipo con 15 a 20 docentes: previstas en el objetivo SMART.
  La encuesta permite llegar a muchos docentes con poco tiempo; el card sorting y las pruebas con el prototipo validan la organización y el flujo.

**¿Qué técnica es más práctica con otros participantes?**

El MVP no incluye a estudiantes como usuarios. Para validar criterios, el documento prevé la revisión de especialistas en accesibilidad y la participación de personas con diferentes necesidades de acceso, mediante pruebas y retroalimentación.

### Instrumentos

Encuesta base: "¿Cómo adaptás tus materiales educativos?" — 23 preguntas en 5 secciones ([formulario](https://forms.gle/qNQY5Vb4RYJCWmjN6)):

| Sección                                              | Qué releva                                                                                                                                   |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Contexto docente (1 a 5)                             | Nivel educativo, uso de materiales, formatos más usados (PDF, Word, PowerPoint, Google Docs y Slides) y frecuencia de adaptación             |
| Dinámica de clase y atención a la diversidad (6 a 8) | Perfiles de aprendizaje en el aula, quién prepara las adaptaciones y cómo se organiza la clase                                               |
| Proceso de adaptación (9 a 14)                       | Tiempo promedio por material, aspectos más difíciles, seguridad para detectar barreras, qué hace al encontrarlas y qué aspectos considera    |
| Herramientas y uso de IA (15 a 21)                   | Uso de IA (ChatGPT, Gemini, Copilot, Canva Magic, Claude), tareas, qué necesita para confiar, intención de uso y formato de salida preferido |
| Participación en futuras pruebas (22 y 23)           | Disposición a compartir un material y contacto para pruebas                                                                                  |

**Benchmark** — 8 herramientas comparadas en formatos, carga, análisis, detección de barreras, adaptación con IA y descarga ([planilla](https://docs.google.com/spreadsheets/d/1IVUA5-WSWZ70REvUIsjVYoPgwoKRqNkXfWhYHQvB4t4/edit?usp=sharing)): EqualWeb PDF Tools, DocAble (ScholAccess), AdaptaEDU, Amphaty, Microsoft Accessibility Checker, Diffit for Teachers, Auroria y Teachy AI.

- EqualWeb y DocAble son las únicas que escanean el archivo completo y dan un diagnóstico. AdaptaEDU y Amphaty se enfocan en adaptar con IA, sin auditoría previa.
- Conclusión del equipo: combinar el escáner y puntaje de EqualWeb, la explicación pedagógica de Amphaty y la edición por bloques (aceptar, editar, descartar) de Diffit.
  **Card sorting** — 20 tarjetas: cargar archivo, pegar texto, puntaje general, explicación de barreras, ver imágenes sin texto alternativo, revisar contraste y legibilidad, simplificar lenguaje, dividir consigna en pasos, generar descripción de imagen con IA, seleccionar necesidades de acceso, comparar original y adaptado, aceptar/editar/descartar, descargar material adaptado, descargar informe, ver historial, configurar perfil, guardar en Google Drive, preguntas frecuentes, tutorial de uso y reportar un error.

**¿Qué pantallas deberíamos prototipar?**

Según la arquitectura de información de Figma:

- Landing page, y registro e inicio de sesión.
- Dashboard principal.
- Mis carpetas: borradores, materiales originales y materiales adaptados.
- Diagnóstico del material: resumen de barreras con gráfico en porcentaje, tipo, total y categoría.
- Historial y actividad, perfil, configuración y notificaciones.
  El equipo ya tiene UI Kit, wireframes y prototipos desktop y mobile.

### Simulación

**Entrevista ficticia a una docente** (ejercicio de simulación; no son datos reales)

- Prepara consignas y apuntes en Word y los comparte en PDF.
- Sabe que tiene estudiantes con distintas necesidades, pero no sabe qué revisar en un documento.
- Cuando adapta un material lo hace de memoria, y con varias herramientas distintas.
- Le preocupa que una herramienta cambie su material sin que ella lo controle.
- Valora que le expliquen el porqué de cada cambio.
  **Hallazgos de la simulación**

- Necesita un diagnóstico claro antes de adaptar: primero saber qué está mal.
- La explicación de cada barrera en lenguaje claro es tan importante como la propuesta.
- El control docente (aceptar, editar, descartar) es condición para confiar en la herramienta.
- PDF y Word son los formatos prioritarios en su trabajo.
  **Resultado esperado:** técnicas seleccionadas, instrumentos diseñados (lista de preguntas y prototipo) y breve simulación ficticia con conclusiones.

## Unidad 4 – Análisis y documentación funcional

**Responsable:** a definir.

**Objetivo:** bajar los requerimientos a historias de usuario y diagramas claros.

### Historias de Usuario

**¿Qué rol acciona cada funcionalidad?** En el MVP, el único rol es el **docente**. La aplicación y el servicio de IA intervienen como sistema.

Las historias de esta sección resumen el flujo principal. El backlog completo, con épicas, historias y criterios de aceptación en Gherkin, está en la pestaña Épicas, US y Gherkin.

**HU-01 – Cargar material**

Como docente quiero cargar un PDF o pegar un texto, para analizar la accesibilidad de un material que ya tengo.

- Dado que estoy en la pantalla de carga, cuando subo un PDF válido, entonces el sistema procesa el contenido y habilita el análisis.
- Dado que estoy en la pantalla de carga, cuando pego un texto, entonces el sistema lo acepta como material a analizar.
- Dado que subo un archivo en un formato no admitido, cuando confirmo la carga, entonces el sistema muestra un mensaje claro y no lo procesa.
- Dado que el contenido se procesará con un servicio externo de IA, cuando inicio el análisis, entonces el sistema me lo informa.
  **HU-02 – Ver el diagnóstico**

Como docente quiero ver un diagnóstico agrupado por categorías y niveles de atención, para saber qué revisar primero.

- Dado que el análisis terminó, cuando veo el diagnóstico, entonces se muestra un nivel orientativo de accesibilidad (por ejemplo, 74/100).
- Dado que hay observaciones, cuando las veo, entonces aparecen agrupadas por categoría y con su nivel: Correcto, Para revisar o Barrera detectada.
- Dado que veo el puntaje, cuando lo consulto, entonces el sistema aclara que es orientativo y no una certificación.
  **HU-03 – Entender una barrera**

Como docente quiero saber por qué un elemento es una barrera y qué hacer, para decidir con criterio.

- Dado que selecciono una barrera, cuando abro su detalle, entonces veo dónde se detectó, por qué es importante y una recomendación concreta.
  **HU-04 – Generar una propuesta con IA**

Como docente quiero generar una propuesta de adaptación para una barrera seleccionada, para ahorrar tiempo al adaptar el material.

- Dado que seleccioné una barrera, cuando pido una propuesta, entonces la IA genera una adaptación acorde (lenguaje más claro, consigna en pasos, reorganización, texto alternativo o mejora de estructura).
- Dado que la IA genera la propuesta, cuando la recibo, entonces no se aplica automáticamente al material.
  **HU-05 – Revisar la propuesta**

Como docente quiero comparar el contenido original con la propuesta y decidir, para conservar el control pedagógico.

- Dado que hay una propuesta, cuando la reviso, entonces veo el contenido original y la propuesta lado a lado.
- Dado que la propuesta me sirve, cuando la acepto, entonces se incorpora al material.
- Dado que quiero ajustarla, cuando la edito y la acepto, entonces se incorpora mi versión editada.
- Dado que no me sirve, cuando la descarto, entonces el material no cambia.
  **HU-06 – Obtener el resultado**

Como docente quiero obtener la versión adaptada y un resumen de cambios, para usar el material y saber qué se modificó.

- Dado que terminé la revisión, cuando genero el resultado, entonces la nueva versión incluye únicamente los cambios aceptados.
- Dado que terminé la revisión, cuando consulto el informe, entonces veo las barreras detectadas y las modificaciones realizadas.
- Dado que se generó la nueva versión, cuando la consulto, entonces el material original se conserva sin modificaciones.

### Diagramas de flujo / UML

**¿Cuál es el flujo mínimo?** Ingresar a la aplicación → cargar o ingresar contenido → ejecutar análisis → visualizar diagnóstico → seleccionar una barrera → generar una propuesta con IA → revisar la adaptación → aceptar o editar el cambio → obtener una nueva versión del contenido → consultar el resumen de modificaciones.

**¿Qué actores principales intervienen?** El docente, la aplicación (interfaz, procesamiento y motor de accesibilidad) y el servicio de IA (el modelo elegido, a través de OpenRouter).

**¿Qué diagrama representa mejor este caso?** Un diagrama de actividad con un carril por actor: muestra el orden de los pasos, quién hace cada uno y dónde decide el docente.

Diagrama: diagrama de actividad del flujo principal del MVP, con 3 carriles (Docente, Aplicación y Servicio de IA vía OpenRouter) y 2 decisiones del docente (disponible en la versión online del documento en Claude).

Las propuestas de la IA nunca se aplican solas: cada una pasa por la decisión del docente, y el ciclo se repite hasta revisar todas las barreras elegidas.

### Trazabilidad

¿Cómo se relacionan los requisitos con las historias de usuario, y cómo se marcan las dependencias? Cada fila de la tabla de requisitos mínimos del MVP recibe un identificador (REQ-01 a REQ-17). La columna "Depende de" indica qué requisito tiene que estar resuelto antes.

| REQ    | Requisito mínimo del MVP                                                                             | Historia     | Depende de             |
| ------ | ---------------------------------------------------------------------------------------------------- | ------------ | ---------------------- |
| REQ-01 | Aplicación web funcional y accesible desde navegador                                                 | Todas        | —                      |
| REQ-02 | Carga de al menos PDF y texto directo                                                                | HU-01        | REQ-01                 |
| REQ-03 | Procesamiento del contenido para el análisis                                                         | HU-01        | REQ-02                 |
| REQ-04 | Escáner de accesibilidad (reglas automáticas y/o IA)                                                 | HU-02        | REQ-03                 |
| REQ-05 | Comprensión: lenguaje complejo, consignas extensas o con múltiples acciones                          | HU-02        | REQ-04                 |
| REQ-06 | Estructura: títulos, jerarquías, organización y división                                             | HU-02        | REQ-04                 |
| REQ-07 | Accesibilidad visual: imágenes que requieren descripción, legibilidad y contraste cuando sea posible | HU-02        | REQ-04                 |
| REQ-08 | Diagnóstico agrupado por categorías y niveles de atención                                            | HU-02        | REQ-05, REQ-06, REQ-07 |
| REQ-09 | Explicación sencilla de cada barrera                                                                 | HU-03        | REQ-08                 |
| REQ-10 | Recomendación concreta para cada barrera                                                             | HU-03        | REQ-08                 |
| REQ-11 | Adaptación con IA: simplificación, consignas, reorganización y textos alternativos                   | HU-04        | REQ-08                 |
| REQ-12 | Control docente: ver original y propuesta antes de aplicar                                           | HU-05        | REQ-11                 |
| REQ-13 | Decisión docente: aceptar, editar o descartar                                                        | HU-05        | REQ-12                 |
| REQ-14 | Versión final solo con los cambios aceptados                                                         | HU-06        | REQ-13                 |
| REQ-15 | Informe con barreras detectadas y modificaciones                                                     | HU-06        | REQ-08, REQ-14         |
| REQ-16 | Privacidad: aviso de procesamiento externo y no almacenar archivos innecesariamente                  | HU-01, HU-04 | REQ-02, REQ-11         |
| REQ-17 | UX y accesibilidad de la propia interfaz                                                             | Todas        | —                      |

**Resultado esperado:** al menos 3 historias de usuario completas con criterios, un diagrama UML o de flujo representativo, y trazabilidad vinculada al backlog.
