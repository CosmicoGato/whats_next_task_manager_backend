<p align="center">
  <a href="https://nestjs.com/" target="_blank"><img src="https://nestjs.com/img/logo-small.svg" width="100" alt="Nest Logo" /></a>
</p>

<h1 align="center">What's Next · Task Manager — Backend</h1>

<p align="center">
  API REST para gestionar proyectos y tareas, construida con NestJS, TypeORM y PostgreSQL.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/NestJS-12-E0234E?logo=nestjs&logoColor=white" alt="NestJS" />
  <img src="https://img.shields.io/badge/PostgreSQL-18-4169E1?logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/TypeORM-1.x-FE0803" alt="TypeORM" />
  <img src="https://img.shields.io/badge/Node.js-%E2%89%A520.19-339933?logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Yarn-1.x-2C8EBB?logo=yarn&logoColor=white" alt="Yarn" />
</p>

---

## Contenido

- [Stack](#stack)
- [Requisitos](#requisitos)
- [Levantar en desarrollo](#levantar-en-desarrollo)
- [Variables de entorno](#variables-de-entorno)
- [Scripts](#scripts)
- [Endpoints](#endpoints)
- [Solución de problemas](#solución-de-problemas)

## Stack

| Capa          | Tecnología                                   |
| ------------- | -------------------------------------------- |
| Framework     | NestJS 12 (ESM nativo)                       |
| Base de datos | PostgreSQL 18 (Docker)                       |
| ORM           | TypeORM                                      |
| Auth          | Passport JWT + bcrypt                        |
| Validación    | class-validator / class-transformer          |
| Tests         | Vitest                                       |
| Linter        | oxlint                                       |

## Requisitos

- **Node.js** `^20.19`, `^22.13` o `>=24.11` (requerido por TypeORM)
- **Yarn** 1.x — `npm i -g yarn`
- **Docker** + **Docker Compose**

> No es necesario instalar el Nest CLI de forma global: viene como dependencia de desarrollo y los scripts de `yarn` lo usan directamente.

## Levantar en desarrollo

### 1. Clonar e instalar dependencias

```bash
git clone <url-del-repositorio>
cd whats_next_task_manager_backend
yarn install
```

### 2. Configurar variables de entorno

```bash
cp .env.example .env
```

Llenar el `.env`. Ejemplo funcional para desarrollo local:

```env
APP_ENV=dev
APP_NAME=whats-next-db
APP_PORT=3000
APP_TIMEZONE=America/Guatemala

DB_HOST=localhost
DB_PORT=5432
DB_NAME=whats_next
DB_USERNAME=postgres
DB_PASSWORD=postgres

SEEDER_NAME=Administrator
SEEDER_EMAIL=correo@correo.com
SEEDER_PASSWORD=Admin123

JWT_SECRET=cambia-este-secreto
```

> [!IMPORTANT]
> - `APP_ENV=dev` es obligatorio en desarrollo: activa la sincronización automática del esquema (no hay migraciones) y habilita el seeder.
> - `DB_USERNAME` debe ser `postgres`: el contenedor usa el usuario por defecto de la imagen.
> - `APP_NAME` no puede quedar vacío: se usa como nombre del contenedor de Docker.

### 3. Levantar la base de datos

```bash
docker-compose up -d
```

Levanta PostgreSQL 18 en `localhost:5432`, con los datos persistidos en `./postgres`.

### 4. Levantar el backend

```bash
yarn start:dev
```

La API queda disponible en `http://localhost:3000/api` (o el puerto definido en `APP_PORT`). Al arrancar, TypeORM crea las tablas automáticamente.

### 5. (Opcional) Ejecutar el seeder

```bash
curl http://localhost:3000/api/seeder
```

Limpia proyectos y usuarios, y crea un usuario con las credenciales `SEEDER_*` del `.env`. Solo funciona con `APP_ENV=dev`.

### 6. Probar el login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"correo@correo.com","password":"Admin123"}'
```

Usar el token devuelto como `Authorization: Bearer <token>` en las rutas protegidas. El token expira en 2 horas.

## Variables de entorno

| Variable          | Descripción                                               |
| ----------------- | --------------------------------------------------------- |
| `APP_ENV`         | Entorno. `dev` habilita sync de esquema y seeder          |
| `APP_NAME`        | Nombre del contenedor de PostgreSQL                       |
| `APP_PORT`        | Puerto de la API (default `3000`)                         |
| `APP_TIMEZONE`    | Zona horaria IANA para `DateService` (default `UTC`)      |
| `DB_HOST`         | Host de PostgreSQL                                        |
| `DB_PORT`         | Puerto de PostgreSQL (default `5432`)                     |
| `DB_NAME`         | Nombre de la base de datos (se crea al levantar Docker)   |
| `DB_USERNAME`     | Usuario de PostgreSQL (`postgres`)                        |
| `DB_PASSWORD`     | Contraseña de PostgreSQL                                  |
| `SEEDER_NAME`     | Nombre del usuario creado por el seeder                   |
| `SEEDER_EMAIL`    | Email del usuario creado por el seeder                    |
| `SEEDER_PASSWORD` | Contraseña del usuario creado por el seeder               |
| `JWT_SECRET`      | Secreto para firmar los JWT                               |

## Scripts

| Comando           | Descripción                                    |
| ----------------- | ---------------------------------------------- |
| `yarn start:dev`  | Servidor en modo watch                         |
| `yarn start:debug`| Servidor en modo watch con debugger            |
| `yarn build`      | Compila a `dist/`                              |
| `yarn start:prod` | Ejecuta la build compilada                     |
| `yarn lint`       | Linter (oxlint)                                |
| `yarn format`     | Formatea con Prettier                          |
| `yarn test`       | Tests unitarios (Vitest)                       |
| `yarn test:e2e`   | Tests e2e (requiere BD y `.env`)               |

## Endpoints

La documentación OpenAPI 3 se genera con `@nestjs/swagger` a partir de los controllers y DTOs. Con el backend levantado:

| Recurso           | URL                                         |
| ----------------- | ------------------------------------------- |
| Swagger UI        | `http://localhost:<APP_PORT>/api/docs`      |
| Spec JSON         | `http://localhost:<APP_PORT>/api/docs-json` |
| Spec YAML         | `http://localhost:<APP_PORT>/api/docs-yaml` |

Los endpoints protegidos usan `Authorization: Bearer <token>`; en Swagger UI usar el botón **Authorize** con el `token` devuelto por `POST /api/auth/login`.

| Grupo    | Endpoints |
| -------- | --------- |
| Auth     | `POST register`, `POST login`, `GET check-status`, `POST confirm-user`, `POST new-token`, `POST new-password-token`, `POST recover-password` |
| Projects | `POST /`, `GET /`, `GET /:id`, `PATCH /:id`, `DELETE /:id`, `POST /addTask/:id`, `GET /getTasks/:id` |
| Tasks    | `GET /:id`, `PATCH /:id`, `DELETE /:id`, `POST /changeStatus/:id` |
| Seeder   | `GET /` (solo `APP_ENV=dev`) |

## Solución de problemas

| Problema | Solución |
| -------- | -------- |
| `password authentication failed for user` | Revisar que `DB_USERNAME=postgres` y que `DB_PASSWORD` coincida con el usado al crear el contenedor. Si cambiaste la contraseña después, borrar `./postgres` y volver a levantar Docker. |
| `database "..." does not exist` | `DB_NAME` solo se crea la primera vez. Borrar `./postgres` y ejecutar `docker-compose up -d` de nuevo. |
| Puerto `5432` en uso | Detener el PostgreSQL local o cambiar el mapeo de puertos en `docker-compose.yml` y `DB_PORT`. |
| Las tablas no se crean | Verificar `APP_ENV=dev` en el `.env`. |
| `400` por campos desconocidos | La validación global rechaza cualquier campo no definido en el DTO. |
