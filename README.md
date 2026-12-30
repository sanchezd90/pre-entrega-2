# Pre-entrega 2

## Descripción

API REST de gestión de servicios de jardinería, hecha con Express. Permite listar, buscar, agregar, editar y eliminar servicios. Los datos se guardan en un archivo JSON usando el módulo `fs/promises` de Node.

## Instalación

Necesitás tener Node 20.11 o superior instalado.

```bash
npm install
```

## Ejecución

1. Copiá `.env.example` como `.env` y completá las variables.
2. Corré:

```bash
npm start
```

El servidor queda escuchando en `http://localhost:<PORT>`.

## Variables de entorno

| Variable   | Descripción             |
| ---------- | ----------------------- |
| `PORT`     | Puerto de la aplicación |
| `NODE_ENV` | Entorno de ejecución    |

## Estructura

```
src/
├── server.js                  # Levanta el servidor
├── app.js                     # Configuración de Express y rutas
├── config/env.config.js       # Carga de variables de entorno
├── data/services.json         # Archivo donde se guardan los servicios
├── managers/ServiceManager.js # Lógica de los servicios y lectura/escritura del archivo
└── routes/services.router.js  # Endpoints de /api/services
```

## Recurso `services`

`ServiceManager` lee y guarda los servicios de forma asíncrona en `src/data/services.json`, por lo que los datos se conservan aunque se reinicie el servidor.

El archivo arranca vacío (`[]`), así que primero tenés que crear un servicio con `POST /api/services`. Si el archivo no existe, se crea automáticamente con una lista vacía en la primera lectura.

Cada servicio tiene:

- `id`: número (number) generado automáticamente con `Date.now()` al crear el servicio.
- `name`: nombre (string).
- `description`: descripción (string).
- `duration`: duración (string).
- `price`: precio (number).
- `category`: categoría (string).
- `available`: disponible o no (boolean).

## Endpoints

| Método   | Ruta                 | Descripción                     |
| -------- | -------------------- | ------------------------------- |
| `GET`    | `/`                  | Verifica que la API funciona    |
| `GET`    | `/api/services`      | Lista los servicios             |
| `GET`    | `/api/services/:sid` | Obtiene un servicio por id      |
| `POST`   | `/api/services`      | Crea un servicio                |
| `PUT`    | `/api/services/:sid` | Actualiza un servicio           |
| `DELETE` | `/api/services/:sid` | Elimina un servicio             |

Los ejemplos usan el puerto `8080`. Reemplazá el id `1796580000000` por el `id` que te devuelva `POST /api/services`.

### `GET /api/services`

Acepta filtros opcionales por query:

- `category`: filtra por categoría exacta.
- `available`: `true` o `false`.

```bash
curl "http://localhost:8080/api/services?category=Mantenimiento&available=true"
```

### `GET /api/services/:sid`

Devuelve el servicio o `404` si no existe.

```bash
curl http://localhost:8080/api/services/1796580000000
```

### `POST /api/services`

Todos los campos son obligatorios excepto `id`. `price` debe ser un número mayor o igual a 0. Si falta algún dato responde `400`; si sale bien, `201` con el servicio creado.

```bash
curl -X POST http://localhost:8080/api/services \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Poda de árboles",
    "description": "Poda de ramas y árboles frutales.",
    "duration": "1 día",
    "price": 200,
    "category": "Mantenimiento",
    "available": true
  }'
```

### `PUT /api/services/:sid`

Actualiza solo los campos enviados. Devuelve el servicio actualizado o `404` si no existe.

```bash
curl -X PUT http://localhost:8080/api/services/1796580000000 \
  -H "Content-Type: application/json" \
  -d '{ "available": false }'
```

### `DELETE /api/services/:sid`

Elimina el servicio. Responde `200` con `true` si se eliminó o `404` si no existe.

```bash
curl -X DELETE http://localhost:8080/api/services/1796580000000
```
