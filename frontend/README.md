## Tecnologías utilizadas

### Core y arquitectura

| Tecnología            | Versión  | Uso en el proyecto                                                                                         |
| :-------------------- | :------- | :--------------------------------------------------------------------------------------------------------- |
| **Next.js**           | `16.3.8` | Framework principal con App Router, enrutamiento de vistas, optimización de assets y despliegue en Vercel. |
| **React / React DOM** | `19.2.8` | Biblioteca base para construir los componentes e interfaces interactivas.                                  |
| **TypeScript**        | `^5`     | Tipado estático de componentes, estados y respuestas de la API (`npm run typecheck`).                      |

### UI, estilos y accesibilidad

| Tecnología                                            | Versión             | Uso en el proyecto                                                                                                                                                   |
| :---------------------------------------------------- | :------------------ | :------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Tailwind CSS** (`@tailwindcss/postcss`)             | `^4`                | Sistema de estilos utility-first para maquetación responsive y soporte de preferencias visuales (como contraste reforzado).                                          |
| **@tailwindcss/typography**                           | `^0.5.20`           | Estilizado legible para bloques de texto largo y contenido editorial/educativo extraído de los PDFs.                                                                 |
| **Radix UI** (`dialog`, `progress`, `select`, `tabs`) | `^1.1` – `^2.3`     | Primitivas de interfaz accesibles (navegación por teclado y roles ARIA) para modales (_Guía de informe_, confirmaciones), barras de progreso, selectores y pestañas. |
| **Lucide React**                                      | `^1.51.0`           | Librería de íconos vectoriales utilizada en toda la plataforma.                                                                                                      |
| **clsx** & **tailwind-merge**                         | `^2.1.1` / `^3.7.0` | Composición de clases CSS condicionales evitando conflictos entre utilidades de Tailwind.                                                                            |

### Estado, datos y formularios

| Tecnología               | Versión    | Uso en el proyecto                                                                                             |
| :----------------------- | :--------- | :------------------------------------------------------------------------------------------------------------- |
| **TanStack React Query** | `^5.104.1` | Gestión de peticiones al backend, caché, estados de carga/error y sincronización de datos del servidor.        |
| **Zustand**              | `^5.0.15`  | Manejo de estado global liviano en el cliente (estado de sesión, flujo de trabajo y preferencias de interfaz). |
| **React Hook Form**      | `^7.89.0`  | Gestión performante de formularios (registro, inicio de sesión, perfil y acciones sobre documentos).           |
| **Zod**                  | `^4.6.5`   | Definición y validación de esquemas para formularios y verificación de datos en tiempo de ejecución.           |

### Procesamiento de documentos y seguridad

| Tecnología    | Versión   | Uso en el proyecto                                                                                             |
| :------------ | :-------- | :------------------------------------------------------------------------------------------------------------- |
| **jsPDF**     | `^4.2.1`  | Generación y descarga en el cliente de los documentos PDF adaptados en la etapa final del flujo.               |
| **diff**      | `^9.0.0`  | Comparación de cambios entre el contenido original del documento y las versiones editadas/sugeridas.           |
| **DOMPurify** | `^3.4.17` | Sanitización de HTML antes de renderizar contenido dinámico o extraído de documentos, previniendo ataques XSS. |

### Calidad de código y auditoría (Desarrollo)

| Tecnología                                          | Versión         | Uso en el proyecto                                                                                                           |
| :-------------------------------------------------- | :-------------- | :--------------------------------------------------------------------------------------------------------------------------- |
| **@axe-core/react**                                 | `^4.13.0`       | Auditoría automatizada de accesibilidad en desarrollo para detectar problemas de WCAG directamente en los componentes React. |
| **ESLint** (`eslint-config-next`)                   | `^9` / `16.3.8` | Análisis estático de código y validación de buenas prácticas de Next.js y React (`npm run lint`).                            |
| **@types/*** (`node`, `react`, `react-dom`, `diff`) | —               | Definiciones de tipos para garantizar autocompletado y chequeo estricto con TypeScript.                                      |
