# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Stack

NestJS 12 + TypeORM (Postgres) + Passport JWT. Package manager: **yarn**. Native ESM (`"type": "module"`, `module: nodenext`), tested with **Vitest**, linted with **oxlint** (not ESLint/Jest).

## Commands

```bash
yarn install
docker-compose up -d          # Postgres 18 on :5432, data in ./postgres; reads DB_PASSWORD/DB_NAME/APP_NAME from .env
yarn start:dev                # watch mode
yarn build                    # nest build -> dist/
yarn lint                     # oxlint --type-aware src/ test/
yarn format                   # prettier
yarn test                     # vitest run, picks up **/*.spec.ts
yarn test path/to/file.spec.ts        # single file
yarn test -t "test name"              # single test by name
yarn test:e2e                 # **/*.e2e-spec.ts (needs DB + .env)
```

Copy `.env.example` -> `.env` before running. `APP_ENV=dev` matters (see below).

## Conventions that bite

- **ESM import paths must end in `.js`** even for `.ts` sources (`import { X } from './x.js'`). Missing extension = runtime failure.
- **Entity relations use string targets** (`@ManyToOne('User', ...)`) plus `import { type X }` to avoid circular ESM imports between entities. The string must match the entity **class name** exactly.
- Global `ValidationPipe({ whitelist: true, forbidNonWhitelisted: true })` in `src/main.ts`: unknown body/query fields -> 400. Every accepted field needs a class-validator decorator on the DTO.
- Global route prefix `api` -> all routes are `/api/...`.
- OpenAPI via `@nestjs/swagger` (no CLI plugin): every DTO field needs `@ApiProperty`/`@ApiPropertyOptional`, every handler `@ApiOperation` + response decorators. Response schema classes live in `<module>/docs/`; shared helpers (`ApiTextResponse`, `ApiPaginatedResponse`, `ApiBadRequest`...) in `src/common/docs/`. Auth decorators (`@IsAuthenticated`, `@IsRegistered`, `@IsProjectOwner`) already add `ApiBearerAuth` + 401. Use `PartialType` from `@nestjs/swagger`, not `@nestjs/mapped-types`. UI at `/api/docs`, spec at `/api/docs-json`.
- Barrel `index.ts` files in `dto/`, `decorators/`, `helpers/`; export new files through them.
- User-facing error messages are partly Spanish, partly English.
- **No comments in generated code.** Do not add comments (inline `//`, block `/* */`, or JSDoc) to any code you write.

## Architecture

Modules (`src/`): `auth`, `projects`, `tasks` (WIP), `seeder`, `common`. Wired in `src/app.module.ts`.

**DB config**: `TypeOrmModule.forRoot` in `app.module.ts`. `autoLoadEntities` and `synchronize` are both enabled only when `APP_ENV == 'dev'` — schema is auto-synced from entities in dev; there are **no migrations**. Each feature module registers its entities via `TypeOrmModule.forFeature`.

**Auth flow** (`src/auth/`):
- `JwtStrategy` reads Bearer token, loads `User` by `id` from payload, rejects inactive users; result lands on `req.user`.
- `@IsAuthenticated()` = `AuthGuard()` + `UserGuard`. `@GetUser()` param decorator returns `req.user`.
- `AuthModule` exports `TypeOrmModule`, `PassportModule`, `JwtModule`, `JwtStrategy`, `AuthService` — feature modules import `AuthModule` to use guards and the `User` repo.
- Passwords via `AuthEncryptationService` (bcrypt, sync), implementing abstract `AuthEncryptionService`. Responses shaped by `UserResource.authUser()` (never return raw `User`, it contains the hash).
- JWT expires in 2h; secret `JWT_SECRET`.

**Resource ownership pattern** (`src/projects/`):
- `@IsProjectOwner()` = `AuthGuard()` + `ProjectOwnerGuard`. Guard loads project by `:id` route param via `ProjectsService.findOne`, compares `project.owner.id` to `req.user.id`, then stashes it on `req.project`.
- `@CurrentProject()` param decorator reads `req.project`, so handlers don't refetch. `Project.owner` is `eager: true`, which the guard relies on.
- List endpoints use `@IsAuthenticated()` and filter `where: { owner: { id: user.id } }`.

**Common** (`src/common/`):
- `PaginationDto` (`page`, `limit`, defaults 1/10); feature query DTOs extend it. `paginate()` helper returns `PaginatedResponse<T>` `{ data, total, lastPage, currentPage }`.
- `DatabaseHelpers.handleExeptions()` (sic) maps PG `23505` unique violation -> 400, else 500. Provided by `CommonModule`; wrap repo writes in try/catch and call it.

**Seeder**: `GET /api/seeder` (unauthenticated, refuses unless `APP_ENV=dev`) wipes projects + users and registers the user from `SEEDER_NAME/EMAIL/PASSWORD`. When adding entities with FKs, update `SeederService.clearDatabase()` delete order.

## Testing state

No unit specs exist yet. `test/app.e2e-spec.ts` is unmodified Nest scaffold (expects `GET /` -> "Hello World!", which no longer exists) and will fail.
