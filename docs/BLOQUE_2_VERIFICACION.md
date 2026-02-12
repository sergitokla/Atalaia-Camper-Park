# Bloque 2: Plan de Verificación (Testing)

**Sitio Web Analizado:** Atalaia Camper Park

---

## 1. Informe Cross-Browser

Análisis de compatibilidad y visualización en diferentes plataformas:

| Navegador | Resultado | Observaciones |
| :--- | :--- | :--- |
| **Google Chrome (v121)** | **Deficiente** | La web carga, pero los enlaces internos llevan a 404. Layout muy rígido. |
| **Mozilla Firefox** | **Deficiente** | Carga lenta de recursos externos (imágenes en servidores genéricos). |
| **Safari (Mobile)** | **Obsoleto** | La web no es responsive. En un iPhone, el texto es diminuto y los enlaces imposibles de pulsar. |
| **Android (Chrome)** | **No Aprobado** | La estructura colapsa y los 404 impiden cualquier navegación. |

---

## 2. Test de Periféricos

### Navegación por Teclado
*   **Foco Visual:** Inexistente. Al tabular por la página, no se resalta el enlace activo, haciendo imposible la navegación para personas con movilidad reducida.
*   **Orden de Tabulación:** Incoherente. Se salta directamente a los enlaces de Facebook sin pasar por la información central.

### Simulación Táctica (Pantalla Táctil)
*   **Touch Targets:** Fallo crítico. Los enlaces dentro de los párrafos son demasiado pequeños para interactuar con el dedo sin "clics accidentales".
*   **Scroll:** El exceso de espacio vacío central obliga a un scrolling innecesario para llegar a la información de contacto.

---

## 3. Métricas de Rendimiento (Lighthouse)

Resultados estimados tras la auditoría técnica:

*   **Rendimiento:** 55% (Aparenta rapidez por falta de contenido, pero falla en optimización).
*   **Accesibilidad:** 30% (Puntuación muy baja por falta de etiquetas ARIA y contraste).
*   **Imágenes:** No optimizadas (formato .jpg pesado vinculado directamente a servidores de almacenamiento sin compresión).

### Medidas Técnicas de Mejora

1.  **Implementación de un Diseño 100% Responsive con CSS Flexbox/Grid:**
    *   *Propuesta:* Reconstruir la estructura actual para que se adapte dinámicamente a móviles (Android/Safari).
    *   *Impacto en Usabilidad:* Permitirá que el 80% de los usuarios (que viajan con móvil) puedan leer la web sin hacer zoom.

2.  **Reparación de Enlaces y Definición de Navegación Clara:**
    *   *Propuesta:* Corregir las rutas de "Servicios" y "Contacto" y crear un menú de navegación fijo (Sticky Header).
    *   *Impacto en Usabilidad:* Elimina los errores 404, permitiendo que la web cumpla su función informativa y reduciendo la tasa de rebote.
