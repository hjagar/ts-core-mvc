# 01 - Pipeline de Middleware

El **Middleware Pipeline** es el corazón del procesamiento de solicitudes en arquitecturas modernas como ASP.NET Core y, ahora, en nuestro proyecto `ts-core-mvc`.

## ¿Qué es un Middleware?

Un middleware es una pieza de código (un "componente") que se ensambla en el pipeline de la aplicación para manejar solicitudes y respuestas. Cada componente:
1.  Elige si pasar la solicitud al siguiente componente en el pipeline.
2.  Puede realizar trabajo antes y después de que el siguiente componente sea invocado.

## El Patrón `(ctx, next)`

En nuestra implementación, un middleware tiene la siguiente firma:
```typescript
type Middleware = (ctx: HttpContext, next: () => Promise<void>) => Promise<void>;
```

- **`ctx` (HttpContext)**: Contiene toda la información de la solicitud actual (req/res). Es el equivalente al `HttpContext` de .NET.
- **`next`**: Es una función asíncrona que, al ser llamada, cede el control al siguiente middleware en la cadena.

## La Arquitectura "Cebolla" (Onion Model)

El pipeline funciona de forma recursiva. Cuando un middleware llama a `await next()`, se "pausa" su ejecución, se ejecuta el resto del pipeline, y cuando este termina, el control vuelve al middleware original para realizar tareas de post-procesamiento.

### Visualización del flujo:
1.  **Middleware 1 (Inicio)** -> `console.log("Inicio Req")`
2.  **Middleware 1** llama a `next()`
3.      **Middleware 2 (Inicio)** -> `ctx.res.end("Hola")`
4.      **Middleware 2** termina (no tiene `next` o no lo llama)
5.  **Middleware 1 (Fin)** -> `console.log("Fin Req")`

## Comparación con ASP.NET Core (.NET 10)

En .NET, el concepto central es el **`RequestDelegate`**:
- **.NET**: `public delegate Task RequestDelegate(HttpContext context);`
- **Nuestro TS**: `(ctx: HttpContext, next: () => Promise<void>) => Promise<void>`

### Equivalencias:
- **`IApplicationBuilder`**: Nuestra clase `MiddlewarePipeline` cumple el rol de registrar middlewares (método `use`).
- **`Use` extension method**: En .NET usamos `app.Use(...)`. En nuestro proyecto usamos `pipeline.use(...)`.
- **Minimal APIs**: La forma en que configuramos el pipeline en `main.ts` se asemeja a las Minimal APIs de .NET 10, donde la configuración es fluida y directa.

## Implementación Técnica: La función `dispatch`

Para lograr este comportamiento en TypeScript sin usar librerías externas, utilizamos una función recursiva llamada `dispatch`:

```typescript
const dispatch = async (i: number): Promise<void> => {
  const middleware = this.middlewares[i];
  if (!middleware) return;
  // Pasamos el contexto y una función que llama al middleware i + 1
  await middleware(ctx, () => dispatch(i + 1));
};
```

Esta implementación asegura que cada middleware tenga su propio "encapsulamiento" y que el orden de registro sea respetado estrictamente.
