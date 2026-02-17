# Buscador de Productos "Pro" - API & Frontend

Este proyecto es una práctica integral de desarrollo web que simula el motor de búsqueda de una tienda en línea. Conecta una interfaz moderna con un servidor propio para filtrar productos en tiempo real.

##  Características del Proyecto (Según Rúbrica)

### 1.  API REST & Datos (Backend)
* **Servidor Propio:** No usamos datos falsos de internet. He creado mi propia API con **Node.js**.
* **Respuesta Inteligente:** El servidor entrega los datos en formato **JSON** limpio.
* **Paginación Real:** Los productos no se cargan todos de golpe; se dividen en páginas (de 9 en 9) para optimizar el rendimiento.

### 2. Búsqueda Simple
* **Buscador Tipo Google:** Una barra central que busca coincidencias en **títulos, descripciones y categorías**.
* **Relevancia:** El sistema es capaz de entender que si la palabra está en el título, es más importante que si está en la descripción.

### 3. Filtros Avanzados
Para búsquedas precisas, el sistema permite combinar múltiples condiciones al mismo tiempo:
* **Categoría:** Filtrado exacto (Ej: Electrónica, Ropa).
* **Rango de Precios:** Mínimos y máximos.
* **Etiquetas (Tags):** Búsqueda por etiquetas especiales (Ej: "oferta", "nuevo").
* **Ordenamiento:** Por precio (ascendente/descendente) o relevancia.

### 4.  Experiencia de Usuario (UX)
* **Feedback Visual:** Indicadores de carga (Spinner) mientras el servidor responde.
* **Manejo de Errores:** Mensajes amigables cuando no se encuentran resultados.
* **Limpieza:** Botón para resetear todos los filtros fácilmente.

---

##  Tecnologías Usadas
* **Backend:** Node.js, Express.
* **Frontend:** HTML5, CSS3 (Grid/Flexbox), JavaScript (Vanilla).

---
**Materia:** Desarrollo Web Profesional