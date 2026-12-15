# API REST de Productos

## 1. Descripción del proyecto

El presente proyecto consiste en el desarrollo de una API REST
orientada a la gestión de productos eléctricos, utilizando
Node.js y el framework Express.js.

La aplicación permite realizar las cuatro operaciones CRUD:
crear, consultar, actualizar y eliminar productos mediante
los métodos HTTP POST, GET, PUT y DELETE, respectivamente.

Cada producto cuenta con un identificador único, nombre,
precio y categoría. Los datos se almacenan temporalmente
en un array de JavaScript, sin utilizar una base de datos.

Además, se incorporan validaciones de datos y manejo de
errores mediante códigos de estado HTTP, cuyo funcionamiento
ha sido comprobado utilizando Postman.
## 2. Tecnologías utilizadas

Para el desarrollo del proyecto se utilizaron las siguientes
tecnologías y herramientas:

- **Node.js:** entorno de ejecución de JavaScript utilizado
  para implementar el servidor.

- **Express.js:** framework utilizado para gestionar las
  rutas y peticiones HTTP de la API REST.

- **JavaScript:** lenguaje de programación utilizado para
  desarrollar la lógica y las operaciones CRUD.

- **JSON:** formato utilizado para el intercambio de datos
  entre el cliente y el servidor.

- **NPM:** gestor de paquetes utilizado para instalar y
  administrar las dependencias del proyecto.

- **Postman:** herramienta utilizada para realizar pruebas
  de los endpoints y verificar las respuestas HTTP.

- **Visual Studio Code:** editor de código utilizado
  durante el desarrollo del proyecto.

  ## 3. Estructura del proyecto

El proyecto se encuentra organizado de la siguiente manera:

```text
api-productos/
├── capturas/
│   ├── get.png
│   ├── post.png
│   ├── put.png
│   ├── delete.png
│   ├── error400.png
│   ├── error404.png
│   └── error400_put.png
├── node_modules/
├── .gitignore
├── data.js
├── index.js
├── routes.js
├── package.json
├── package-lock.json
└── README.md
```
### Descripción de los archivos y carpetas

- **index.js:** archivo principal encargado de configurar
  e iniciar el servidor Express en el puerto 3000.

- **routes.js:** contiene las rutas HTTP, las operaciones
  CRUD, las validaciones y el manejo de errores.

- **data.js:** contiene el array de productos utilizado
  para almacenar los datos en memoria.

- **package.json:** contiene la información del proyecto
  y sus dependencias.

- **package-lock.json:** registra las versiones exactas
  de las dependencias instaladas.

- **node_modules/:** carpeta que contiene las dependencias
  necesarias para ejecutar la aplicación.

- **.gitignore:** permite excluir archivos y carpetas
  del control de versiones de Git.

- **capturas/:** almacena las evidencias de las pruebas
  realizadas mediante Postman.

- **README.md:** contiene la documentación técnica
  y funcional del proyecto.

  ## 4. Instalación y ejecución del proyecto

### 4.1. Requisitos previos

Para ejecutar el proyecto es necesario disponer de:

- Node.js.
- NPM (Node Package Manager).
- Postman para realizar las pruebas de la API.

### 4.2. Instalación de dependencias

Abrir una terminal dentro de la carpeta api-productos
y ejecutar el siguiente comando:

```bash
npm install
```

Este comando permite instalar las dependencias definidas
en el archivo package.json.

En caso de utilizar PowerShell y presentar restricciones
de ejecución, se puede utilizar:

```bash
npm.cmd install
```

### 4.3. Ejecución del servidor

Para iniciar el servidor, ejecutar:

```bash
node index.js
```

La terminal mostrará el siguiente mensaje:

```text
Servidor ejecutándose en http://localhost:3000
```

### 4.4. Comprobación del funcionamiento

Para verificar que la API se encuentra operativa,
acceder a la siguiente dirección desde un navegador
web o mediante Postman:

http://localhost:3000/productos

La API devolverá el listado de productos disponibles
en formato JSON.

### 4.5. Detención del servidor

Para detener la ejecución del servidor, presionar
Ctrl + C en la terminal.

## 5. Flujo de funcionamiento de la API REST

El funcionamiento de la API se basa en una arquitectura
cliente-servidor, donde el cliente realiza solicitudes HTTP
y el servidor procesa las operaciones correspondientes.

El flujo de funcionamiento se desarrolla de la siguiente manera:

1. El cliente envía una solicitud HTTP mediante Postman.

2. El servidor Express, configurado en index.js, recibe
   la solicitud a través del puerto 3000.

3. El archivo routes.js identifica el método HTTP solicitado
   y ejecuta la operación correspondiente.

4. Se realizan las validaciones necesarias según la operación.

5. Se consultan o modifican los datos almacenados en el
   array definido en data.js.

6. El servidor devuelve una respuesta en formato JSON,
   acompañada del código de estado HTTP correspondiente.

### Diagrama de funcionamiento

```mermaid
flowchart TD
    A[Cliente - Postman] -->|Solicitud HTTP| B[index.js - Servidor Express]
    B --> C[routes.js - Operaciones CRUD]
    C --> D{Validación}
    D -->|Solicitud válida| E[data.js - Array de productos]
    D -->|Solicitud inválida| F[Respuesta de error JSON]
    E --> G[Respuesta exitosa JSON]
    F --> A
    G --> A
```
## 6. Decisiones de diseño del proyecto

Durante el desarrollo de la API REST se consideraron
las siguientes decisiones de diseño:

- **Arquitectura modular:** se separaron las responsabilidades
  del servidor, las rutas y el almacenamiento de datos
  mediante los archivos index.js, routes.js y data.js,
  facilitando el mantenimiento del código.

- **Almacenamiento en memoria:** se utilizó un array de
  JavaScript para almacenar los productos, evitando la
  necesidad de implementar una base de datos.

- **Arquitectura REST:** se utilizaron los métodos HTTP
  GET, POST, PUT y DELETE para implementar las operaciones
  CRUD.

- **Formato JSON:** se estandarizó el intercambio de datos
  entre el cliente y el servidor.

- **Validación de datos:** se incorporaron mecanismos para
  evitar el ingreso de campos vacíos, precios negativos
  y tipos de datos incorrectos.

- **Manejo de errores:** se utilizaron códigos de estado
  HTTP 200, 201, 400 y 404 para comunicar el resultado
  de las solicitudes.

- **Pruebas funcionales:** se utilizó Postman para verificar
  el comportamiento de los endpoints ante solicitudes
  válidas e inválidas.

### Limitaciones del proyecto

Debido al almacenamiento en memoria, las modificaciones
realizadas sobre los productos se pierden al reiniciar
el servidor. La aplicación tampoco incorpora mecanismos
de autenticación ni una base de datos persistente.

## 7. Endpoints de la API REST

La URL base de la API es:

http://localhost:3000

### 7.1. Rutas disponibles

| Método HTTP | Endpoint | Operación CRUD | Descripción |
|---|---|---|---|
| GET | /productos | Read | Consultar todos los productos |
| POST | /productos | Create | Crear un nuevo producto |
| PUT | /productos/:id | Update | Actualizar un producto existente |
| DELETE | /productos/:id | Delete | Eliminar un producto existente |

### 7.2. Códigos de estado HTTP

| Código | Estado | Descripción |
|---|---|---|
| 200 | OK | Operación realizada correctamente |
| 201 | Created | Producto creado correctamente |
| 400 | Bad Request | Datos del producto inválidos |
| 404 | Not Found | Producto no encontrado |

## 8. Pruebas realizadas en Postman

### 8.1. Método GET - Consultar productos

**Solicitud:** GET http://localhost:3000/productos

**Código de respuesta:** 200 OK

**Respuesta JSON:**

```json
[
    {
        "id": 1,
        "nombre": "Interruptor automático 16A",
        "precio": 5990,
        "categoria": "Protecciones eléctricas"
    }
]
```

**Evidencia:**

![Prueba GET](capturas/get.png)

### 8.2. Método POST - Crear producto

**Solicitud:** POST http://localhost:3000/productos

**Cuerpo de la solicitud:**

```json
{
    "nombre": "Interruptor diferencial 25A",
    "precio": 18990,
    "categoria": "Protecciones eléctricas"
}
```

**Código de respuesta:** 201 Created

**Respuesta JSON:**

```json
{
    "id": 2,
    "nombre": "Interruptor diferencial 25A",
    "precio": 18990,
    "categoria": "Protecciones eléctricas"
}
```

**Evidencia:**

![Prueba POST](capturas/post.png)

### 8.3. Método PUT - Actualizar producto

**Solicitud:** PUT http://localhost:3000/productos/1

**Cuerpo de la solicitud:**

```json
{
    "nombre": "Interruptor automático 16A",
    "precio": 6990,
    "categoria": "Protecciones eléctricas"
}
```

**Código de respuesta:** 200 OK

**Respuesta JSON:**

```json
{
    "id": 1,
    "nombre": "Interruptor automático 16A",
    "precio": 6990,
    "categoria": "Protecciones eléctricas"
}
```

**Evidencia:**

![Prueba PUT](capturas/put.png)

### 8.4. Método DELETE - Eliminar producto

**Solicitud:** DELETE http://localhost:3000/productos/1

**Código de respuesta:** 200 OK

**Respuesta JSON:**

```json
{
    "mensaje": "Producto eliminado correctamente"
}
```

**Evidencia:**

![Prueba DELETE](capturas/delete.png)

### 8.5. Error 400 - Validación del método POST

**Solicitud:** POST http://localhost:3000/productos

**Cuerpo de la solicitud:**

```json
{
    "nombre": "Interruptor automático 16A",
    "precio": -5000,
    "categoria": "Protecciones eléctricas"
}
```

**Código de respuesta:** 400 Bad Request

**Respuesta JSON:**

```json
{
    "mensaje": "Datos del producto inválidos"
}
```

**Evidencia:**

![Error 400 POST](capturas/error400.png)

### 8.6. Error 404 - Producto no encontrado

**Solicitud:** PUT http://localhost:3000/productos/999

**Cuerpo de la solicitud:**

```json
{
    "nombre": "Interruptor automático 16A",
    "precio": 6990,
    "categoria": "Protecciones eléctricas"
}
```

**Código de respuesta:** 404 Not Found

**Respuesta JSON:**

```json
{
    "mensaje": "Producto no encontrado"
}
```

**Evidencia:**

![Error 404 PUT](capturas/error404.png)

### 8.7. Error 400 - Validación del método PUT

**Solicitud:** PUT http://localhost:3000/productos/1

**Cuerpo de la solicitud:**

```json
{
    "nombre": "Interruptor automático 16A",
    "precio": -6990,
    "categoria": "Protecciones eléctricas"
}
```

**Código de respuesta:** 400 Bad Request

**Respuesta JSON:**

```json
{
    "mensaje": "Datos del producto inválidos"
}
```

**Evidencia:**

![Error 400 PUT](capturas/error400_put.png)