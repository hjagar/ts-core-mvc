# GEMINI.md - ts-core-mvc

## Project Overview
`ts-core-mvc` is an **academic project** designed to recreate the architecture of **ASP.NET Core MVC (based on .NET 10)** using TypeScript and Node.js. The primary goal is to understand and reproduce the internal workings of a modern web framework, starting with its core middleware pipeline and progressing towards controllers, routing, and dependency injection.

This project is a collaborative learning journey. For every feature implemented, we will create detailed documentation in the `docs/` folder to explain the underlying concepts and how they map to the ASP.NET architecture.

### Key Components
- **`HttpServer`**: A thin wrapper around Node.js's native `http` module.
- **`HttpContext`**: Encapsulates the native `IncomingMessage` (request) and `ServerResponse` objects, mimicking the `HttpContext` in .NET.
- **`MiddlewarePipeline`**: Manages and executes a series of middleware functions, equivalent to the `RequestDelegate` and `ApplicationBuilder` patterns in ASP.NET.

## Building and Running
The project currently uses `ts-node` for execution and `typescript` for compilation.

### Run with ts-node
To start the server in development mode:
```bash
npx ts-node src/main.ts
```

### Build (TODO)
- **TODO**: Add a `"build": "tsc"` script to `package.json`.
- **TODO**: Add a `"start": "node dist/main.js"` script for production execution.

### Testing (TODO)
- **TODO**: Set up a testing framework like `jest` or `vitest` to ensure architectural integrity.

## Development & Learning Workflow
1.  **Feature Implementation**: We implement a feature (e.g., Routing, Controllers).
2.  **Educational Documentation**: For each feature, we create a Markdown file in `docs/` explaining:
    - The problem the feature solves.
    - How ASP.NET Core MVC handles it.
    - How our TypeScript implementation mirrors that behavior.
3.  **Refinement**: We refactor code to align more closely with idiomatic TypeScript while maintaining the architectural spirit of .NET.

## Development Conventions
- **Language**: TypeScript with strict typing.
- **Architecture**: Heavily inspired by the ASP.NET Middleware pattern.
- **Middleware Pattern**: 
  ```typescript
  type Middleware = (ctx: HttpContext, next: () => Promise<void>) => Promise<void>;
  ```
- **Context Handling**: Always use `HttpContext`. Direct access to native Node objects should be abstracted.

## Project Structure
- `src/main.ts`: Entry point (Startup/Program equivalent).
- `src/core/http/`: Core HTTP abstractions.
- `src/core/middleware/`: Middleware orchestration.
- `docs/`: Educational documentation and architectural guides.
