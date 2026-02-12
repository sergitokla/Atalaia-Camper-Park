# Bloque 1: Informe de Auditoría Técnica (Análisis)

**Sitio Web Analizado:** Atalaia Camper Park (Web Original)
**URL:** [https://atalaiacamperpark.com/](https://atalaiacamperpark.com/)

---

## 1. Definición del Target

### Objetivo Principal
Informar sobre los servicios de estacionamiento para autocaravanas y facilitar el contacto/reserva para viajeros en Galicia.

### User Persona: "Santiago el Nómada"
*   **Perfil:** 35 años, entusiasta del caravaning, viaja con su pareja y mascota.
*   **Competencia Digital:** Alta. Reservas online, uso de apps de mapas y redes sociales.
*   **Barreras:** 
    *   **Inmediatez:** Necesita confirmar disponibilidad rápido mientras conduce o está en ruta.
    *   **Confianza:** Si la web parece abandonada o tiene enlaces rotos, dudará de la seguridad o existencia del negocio.
    *   **Móvil:** Accede principalmente desde un Smartphone en condiciones de red variables.

---

## 2. Análisis Heurístico (Nielsen)

He identificado 5 fallos críticos de usabilidad que comprometen totalmente la experiencia:

1.  **Prevención de Errores (Heurística #5)**
    *   **Fallo:** Los enlaces críticos del cuerpo de la web ("Servicios" y "Contacto") conducen a errores **404 Page Not Found**.
    *   **Impacto:** El usuario no puede completar ninguna tarea principal, generando una frustración inmediata y abandono.
2.  **Relación entre el sistema y el mundo real (Heurística #2)**
    *   **Fallo:** Presencia de **texto de relleno (placeholder)** de la plantilla ("Esto es un párrafo...").
    *   **Impacto:** Transmite falta de profesionalidad y descuido, dañando la credibilidad del establecimiento.
3.  **Consistencia y estándares (Heurística #4)**
    *   **Fallo:** Ausencia de un **menú de navegación estándar**. Los enlaces están "enterrados" en párrafos de texto.
    *   **Impacto:** El usuario tiene que realizar un esfuerzo cognitivo extra para escanear y encontrar cómo navegar.
4.  **Reconocimiento antes que recuerdo (Heurística #7)**
    *   **Fallo:** Información vital como el teléfono o la dirección solo aparece al final de la página (footer).
    *   **Impacto:** Obliga al usuario a desplazarse hasta el final para realizar una acción que debería ser primaria (CTA).
5.  **Diseño estético y minimalista (Heurística #8)**
    *   **Fallo:** Encabezado ("Bienvenidos") excesivamente grande y sin valor funcional (Hero sin botón de acción).
    *   **Impacto:** Desperdicia el espacio "Above the Fold" (lo primero que se ve sin hacer scroll) sin invitar a la conversión.

---

## 3. Evaluación de Estándares

*   **Iconografía Universal:** Totalmente **ausente**. No se utilizan iconos para facilitar la comprensión rápida.
*   **Ubicación de Elementos Comunes:** Incumplido. No hay un header funcional con logo a la izquierda y menú a la derecha.
*   **Guías de Estilo:** El diseño utiliza una plantilla antigua que no respeta principios de **Material Design** ni **Responsive Design**, lo que dificulta la lectura en móviles modernos.
*   **W3C / Accesibilidad:** No cumple con los estándares WCAG; el contraste de colores y la estructura de encabezados (H1, H2) es decorativa en lugar de lógica, impidiendo el uso correcto con lectores de pantalla.
