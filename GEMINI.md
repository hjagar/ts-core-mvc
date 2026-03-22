# GEMINI.md - ts-core-mvc

## Project Overview
`ts-core-mvc` is a minimal, custom MVC core library designed to handle HTTP requests using a middleware-based architecture. Built with TypeScript and Node.js, it provides the fundamental building blocks for creating web applications without the overhead of larger frameworks.

### Key Components
- **`HttpServer`**: A thin wrapper around Node.js's native `http` module.
- **`HttpContext`**: Encapsulates the native `IncomingMessage` (request) and `ServerResponse` objects.
- **`MiddlewarePipeline`**: Manages and executes a series of middleware functions in a sequence, supporting the standard `(ctx, next)` pattern.

## Building and Running
The project currently uses `ts-node` for execution and `typescript` for compilation.

### Run with ts-node
To start the server in development mode:
```bash
npx ts-node src/main.ts
```

### Build (TODO)
There are currently no defined build scripts in `package.json`. 
- **TODO**: Add a `"build": "tsc"` script to `package.json`.
- **TODO**: Add a `"start": "node dist/main.js"` script for production execution.

### Testing (TODO)
The test script is currently a placeholder.
- **TODO**: Set up a testing framework like `jest` or `vitest`.

## Development Conventions
- **Language**: TypeScript is used throughout the project.
- **Architecture**: Logic is separated into `core/http` for server/context handling and `core/middleware` for the pipeline logic.
- **Middleware Pattern**: All middleware functions should follow the signature:
  ```typescript
  type Middleware = (ctx: HttpContext, next: () => Promise<void>) => Promise<void>;
  ```
- **Context Handling**: Always use the `HttpContext` provided to the handler or middleware instead of accessing the native `req`/`res` objects directly when possible.

## Project Structure
- `src/main.ts`: Entry point of the application.
- `src/core/http/`: Contains `HttpServer` and `HttpContext`.
- `src/core/middleware/`: Contains `Middleware` definition and `MiddlewarePipeline`.
