node### 9. Buscar empleado por nombre
- Se agregó la ruta `GET /api/employees/:name`.
- Devuelve el objeto del empleado cuyo nombre coincide con `:name` (por ejemplo, `/api/employees/Sue`).
- Si no se encuentra, responde con status 404 y `{ "code": "not_found" }`.
### 8. Filtrar empleados por badges
- Se agregó la opción de filtrar empleados que tengan un badge específico usando el query param `badges` en `/api/employees`.
- Ejemplo: `/api/employees?badges=black` devuelve solo los empleados que tienen "black" en su lista de badges.
- Se puede combinar con otros filtros y paginación.
### 7. Añadir un nuevo empleado
- Se agregó la ruta `POST /api/employees`.
- Permite añadir un nuevo empleado al listado en memoria enviando un objeto JSON en el body.
- El body debe tener el mismo formato que los empleados existentes.
- Si el formato es incorrecto, responde con status 400 y `{ "code": "bad_request" }`.
# Node HTTP API con Express.js

## Descripción
Esta aplicación es un API HTTP construida con Node.js y Express.js para servir información de empleados desde un archivo JSON.

## Pasos de desarrollo

### 1. Crear el archivo y servidor básico
- Se creó el archivo `server.js`.
- Se instaló Express con `npm install express`.
- Se importó Express y se creó una instancia de la app.

### 2. Ruta principal
- Se agregó la ruta `/` que responde con un mensaje de bienvenida.

### 3. Leer datos desde JSON
- Se importó el archivo `employees.json` usando `require`.
- Se creó la ruta `/api/employees` para devolver todos los empleados en formato JSON.


### 4. Paginación con query params
- Se modificó la ruta `/api/employees` para aceptar el parámetro `page`.
- Si se pasa `?page=N`, devuelve los empleados desde el índice `(2 * (N - 1))` hasta `(2 * (N - 1)) + 1` (dos empleados por página).
- Ejemplo: `?page=1` devuelve los empleados 0 y 1, `?page=2` devuelve los empleados 2 y 3, etc.
- Si no se pasa parámetro, devuelve todos los empleados.

### 5. Obtener el empleado más viejo
- Se agregó la ruta `/api/employees/oldest`.
- Devuelve el objeto del empleado con mayor edad.

### 6. Filtrar empleados por privileges
- Se agregó la opción de filtrar empleados con `privileges == "user"` usando el query param `user=true` en `/api/employees`.
- Ejemplo: `/api/employees?user=true` devuelve solo los empleados con privileges igual a "user".
- Se puede combinar con paginación: `/api/employees?user=true&page=1`.

## Cómo ejecutar

1. Instala las dependencias:
   ```
npm install express
   ```
2. Ejecuta el servidor:
   ```
nodemon server.js
   ```
   o
   ```
node server.js
   ```
3. Prueba las rutas en tu navegador o con Postman:
   - `http://localhost:8000/` — Mensaje de bienvenida
   - `http://localhost:8000/api/employees` — Todos los empleados
   - `http://localhost:8000/api/employees?page=1` — Empleados 0 y 1
   - `http://localhost:8000/api/employees?page=2` — Empleados 2 y 3

## Notas
- El archivo `employees.json` debe estar en la carpeta principal del proyecto.
- Puedes modificar el tamaño de página cambiando la variable `pageSize` en `server.js`.
