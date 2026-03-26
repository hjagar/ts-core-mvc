# 03 - Abstracción de WebApplication (Builder Pattern)

En esta etapa, hemos refactorizado la forma en que inicializamos nuestra aplicación para alinearla con el patrón moderno de **ASP.NET Core 6-10**.

## El Problema
Antes de esta refactorización, la configuración del servidor, el pipeline de middlewares y la instancia del servidor HTTP estaban dispersos en `main.ts`. Esto dificultaba la separación de responsabilidades:
- Configuración de servicios (DI).
- Configuración del pipeline (Middlewares).
- Arranque del host (Server).

## La Solución en ASP.NET Core
En .NET moderno, se utiliza el patrón **Builder** para configurar la aplicación antes de ejecutarla:

```csharp
var builder = WebApplication.CreateBuilder(args);
// Configurar servicios...
var app = builder.Build();
// Configurar middlewares...
app.Run();
```

## Nuestra Implementación en TypeScript

Hemos introducido dos clases clave:

### 1. `WebApplicationBuilder`
Su propósito es preparar la configuración. Aunque por ahora es simple, en el futuro será el lugar donde registremos servicios para la Inyección de Dependencias.

```typescript
export class WebApplicationBuilder {
  build(): WebApplication {
    return new WebApplication();
  }
}
```

### 2. `WebApplication`
Es el "Host" de nuestra aplicación. Encapsula tanto el `MiddlewarePipeline` como el `HttpServer`.

```typescript
export class WebApplication {
  static createBuilder(): WebApplicationBuilder {
    return new WebApplicationBuilder();
  }

  use(middleware: Middleware): void {
    this._pipeline.use(middleware);
  }

  run(port: number = 3000): void {
    this._server = new HttpServer(this._pipeline);
    this._server.start(port);
  }
}
```

## Resultado Final (`main.ts`)
Ahora `main.ts` es mucho más limpio y declarativo:

```typescript
const builder = WebApplication.createBuilder();
const app = builder.build();

app.use(ExceptionHandlerMiddleware);
app.use(loggerMiddleware);

app.run(3000);
```

Esta estructura nos permite crecer de forma ordenada. Cuando implementemos **Inyección de Dependencias (Fase 2)**, solo tendremos que añadir la propiedad `services` al `WebApplicationBuilder`.
