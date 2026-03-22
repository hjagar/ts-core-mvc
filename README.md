# ts-core-mvc

A minimal and lightweight MVC core library built with TypeScript and Node.js. This project provides a foundational structure for building web applications using a middleware-based architecture.

[Español](#español) | [English](#english)

---

## English

### Overview
`ts-core-mvc` is designed for developers who want a thin abstraction over Node.js's native HTTP module. It focuses on a clean middleware pipeline and a structured context for handling requests and responses.

### Key Features
- **Middleware Pipeline**: An asynchronous pipeline that supports the standard `(ctx, next)` pattern.
- **HttpContext**: A unified object containing native `req` and `res`, simplifying data passing between middlewares.
- **Lightweight**: Zero external dependencies (only devDependencies like TypeScript and ts-node).

### Getting Started

#### Prerequisites
- Node.js (v16+)
- npm

#### Installation
```bash
npm install
```

#### Running the Server
To start the server in development mode:
```bash
npx ts-node src/main.ts
```

### Basic Example
```typescript
import { HttpServer } from "./core/http/HttpServer";

const server = new HttpServer((ctx) => {
    ctx.res.statusCode = 200;
    ctx.res.end("Hello, World!");
});

server.start(3000);
```

---

## Español

### Descripción General
`ts-core-mvc` es una biblioteca núcleo MVC mínima y ligera construida con TypeScript y Node.js. Proporciona una estructura fundamental para construir aplicaciones web utilizando una arquitectura basada en middleware.

### Características Principales
- **Pipeline de Middleware**: Un flujo asíncrono que soporta el patrón estándar `(ctx, next)`.
- **HttpContext**: Un objeto unificado que contiene los objetos nativos `req` y `res`, simplificando el paso de datos entre middlewares.
- **Ligero**: Sin dependencias externas (solo devDependencies como TypeScript y ts-node).

### Primeros Pasos

#### Requisitos Previos
- Node.js (v16+)
- npm

#### Instalación
```bash
npm install
```

#### Ejecutar el Servidor
Para iniciar el servidor en modo de desarrollo:
```bash
npx ts-node src/main.ts
```

### Ejemplo Básico
```typescript
import { HttpServer } from "./core/http/HttpServer";

const server = new HttpServer((ctx) => {
    ctx.res.statusCode = 200;
    ctx.res.end("¡Hola, Mundo!");
});

server.start(3000);
```

---

## Project Structure / Estructura del Proyecto

- `src/main.ts`: Entry point / Punto de entrada.
- `src/core/http/`: Server and Context logic / Lógica del servidor y contexto.
- `src/core/middleware/`: Pipeline and Middleware definitions / Definiciones de pipeline y middleware.

## License / Licencia
ISC
