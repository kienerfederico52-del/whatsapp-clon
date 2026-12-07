# Clon de WhatsApp Web - Trabajo Final Frontend

Aplicación web de mensajería inspirada en WhatsApp Web, desarrollada como proyecto final de Frontend. Permite visualizar una lista de contactos, filtrar chats mediante parámetros de búsqueda en la URL, navegar entre conversaciones y enviar mensajes en tiempo real.

## Librerías utilizadas
* **React** (Vite)
* **React Router DOM** (`BrowserRouter`, `Routes`, `Route`, `Link`, `useParams`, `useSearchParams`)

## Dificultades presentadas y cómo se resolvieron
* **Manejo de rutas en dispositivos móviles vs. escritorio:** Se resolvió combinando el parámetro dinámico `:chatId` de React Router con media queries en CSS, ocultando la lista lateral en pantallas menores a 768px cuando hay un chat activo.
* **Sincronización de mensajes entre componentes:** Se implementó `ChatContext` para centralizar el estado de los contactos y actualizar automáticamente el último mensaje tanto en la ventana de chat como en la lista lateral.
