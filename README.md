# Pre-entrega 2

## Descripción

API REST de gestión de servicios de jardinería, hecha con Express. Permite listar, buscar, agregar, editar y eliminar servicios.

## Instalación

Necesitás tener Node instalado.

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
├── managers/ServiceManager.js # Lógica de los servicios
└── routes/services.router.js  # Endpoints de /api/services
```

## Recurso `services`

Los servicios se guardan en memoria dentro de `ServiceManager` (se reinician al reiniciar el servidor). Cada servicio tiene:

- `id`: número único (number), generado automáticamente.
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
curl http://localhost:8080/api/services/2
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
curl -X PUT http://localhost:8080/api/services/3 \
  -H "Content-Type: application/json" \
  -d '{ "available": true }'
```

### `DELETE /api/services/:sid`

Elimina el servicio. Responde `200` si se eliminó o `404` si no existe.

```bash
curl -X DELETE http://localhost:8080/api/services/3
```
