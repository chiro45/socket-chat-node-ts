# Chat con API RESTful

Este proyecto es un servidor backend robusto y completo, desarrollado con Node.js, Express y TypeScript, diseñado para dar soporte a una aplicación de chat en tiempo real. Además de la funcionalidad de chat, ofrece una API RESTful completa para la gestión de usuarios, productos, categorías, y carga de archivos.

## Características Principales

*   **Comunicación en Tiempo Real (Chat):** Implementa `socket.io` para una comunicación bidireccional y en tiempo real, fundamental para la funcionalidad de chat.
*   **API RESTful:** Proporciona una serie de endpoints para:
    *   **Autenticación:** Registro y login de usuarios (`/api/auth`).
    *   **Usuarios:** Gestión de usuarios (`/api/users`).
    *   **Categorías:** Creación, lectura, actualización y eliminación de categorías (`/api/categories`).
    *   **Productos:** Creación, lectura, actualización y eliminación de productos (`/api/products`).
    *   **Búsqueda:** Funcionalidad de búsqueda integral (`/api/search`).
    *   **Carga de Archivos:** Subida de imágenes y otros archivos, con soporte para Cloudinary (`/api/uploads`).
*   **Base de Datos NoSQL:** Conexión con MongoDB utilizando `mongoose` para la persistencia de datos.
*   **Seguridad:** Implementa autenticación basada en JSON Web Tokens (JWT) y cifrado de contraseñas con `bcryptjs`.
*   **Manejo de Archivos:** Utiliza `express-fileupload` para una gestión eficiente de la carga de archivos.
*   **Documentación de API:** Integración con Swagger para una fácil exploración y prueba de los endpoints de la API.
*   **Middleware:** Configuración de CORS y servir contenido estático.
*   **Desarrollo Moderno:** Desarrollado con TypeScript para una mayor robustez y mantenimiento del código.

## Tecnologías Utilizadas

*   **Node.js**
*   **Express.js**
*   **TypeScript**
*   **Socket.IO**
*   **MongoDB (Mongoose)**
*   **JSON Web Token (JWT)**
*   **Bcryptjs**
*   **Cloudinary**
*   **Express-fileupload**
*   **CORS**
*   **Swagger-jsdoc & Swagger-ui-express**
*   **tsx** (para desarrollo)
*   **Biome** (para linting y formato de código)

## Configuración del Entorno

1.  **Clona el repositorio:**
    ```bash
    git clone <URL_DEL_REPOSITORIO>
    cd socket-chat
    ```
2.  **Instala las dependencias:**
    ```bash
    pnpm install
    # o npm install si usas npm
    # o yarn install si usas yarn
    ```
3.  **Variables de Entorno:**
    Crea un archivo `.env` en la raíz del proyecto basándote en `.example.env` y configura las siguientes variables:
    ```env
    PORT=8080
    MONGODB_CNN=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/<dbname>
    SECRETORPRIVATEKEY=YOUR_SECRET_KEY
    CLOUDINARY_URL=cloudinary://<API_KEY>:<API_SECRET>@<CLOUD_NAME>
    GOOGLE_CLIENT_ID=YOUR_GOOGLE_CLIENT_ID
    GOOGLE_SECRET=YOUR_GOOGLE_SECRET
    ```
    Asegúrate de reemplazar los placeholders con tus propias credenciales.

## Ejecución del Proyecto

### Modo Desarrollo

Para iniciar el servidor en modo desarrollo con recarga automática:

```bash
pnpm run dev
# o npm run dev
```

El servidor estará disponible en `http://localhost:<PORT>`, donde `<PORT>` es el puerto configurado en tu archivo `.env` (por defecto, `8080`).

### Modo Producción

Para construir y luego iniciar el servidor en modo producción:

1.  **Construir el proyecto:**
    ```bash
    pnpm run build
    # o npm run build
    ```
2.  **Iniciar el servidor:**
    ```bash
    pnpm run start
    # o npm run start
    ```

## Endpoints de la API

La documentación interactiva de la API está disponible en `/api-docs` una vez que el servidor esté corriendo.

Por ejemplo, si el servidor corre en `http://localhost:8080`, puedes acceder a la documentación en `http://localhost:8080/api-docs`.

## Sockets (Chat)

El servidor de `socket.io` escucha en el mismo puerto que el servidor HTTP. Puedes conectarte desde tu cliente de chat a la URL base del servidor (ej. `http://localhost:8080`).

## Linting y Formato

Este proyecto utiliza Biome para linting y formato de código.

*   **Linting:**
    ```bash
    pnpm run lint
    ```
*   **Formato:**
    ```bash
    pnpm run format
    ```
*   **Comprobar y corregir automáticamente:**
    ```bash
    pnpm run check
    ```

---