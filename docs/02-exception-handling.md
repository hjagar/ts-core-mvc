# 02 - Manejo Global de Excepciones

En esta sección exploramos cómo capturar errores de manera centralizada en el pipeline de procesamiento de solicitudes, inspirándonos en el middleware `UseExceptionHandler` de ASP.NET Core.

## El Problema
En una aplicación web, cualquier componente (middleware, controlador, servicio) puede lanzar una excepción. Si no se captura:
1. El proceso del servidor podría detenerse (especialmente en Node.js si es un error no controlado).
2. El cliente recibe una conexión cerrada abruptamente o una respuesta inconsistente.
3. Se fuga información sensible (stack traces) al cliente si no se filtra.

## La Solución: Middleware de Excepción Global
Siguiendo el patrón de **Middleware en Cebolla (Onion Architecture)**, colocamos un middleware al principio de la tubería que envuelve la ejecución de todos los demás en un bloque `try/catch`.

### Implementación en TypeScript
```typescript
export const ExceptionHandlerMiddleware: Middleware = async (ctx, next) => {
  try {
    await next();
  } catch (error) {
    // Manejo centralizado
    ctx.res.statusCode = 500;
    ctx.res.end(JSON.stringify({ error: "Internal Server Error" }));
  }
};
```

## Comparativa con ASP.NET Core
En .NET 10, configuraríamos esto en el `Program.cs`:

```csharp
var app = builder.Build();

if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Error");
}
```

Nuestra implementación en `ts-core-mvc` hace exactamente lo mismo: actúa como una red de seguridad que captura cualquier excepción que "suba" por el pipeline.

## Por qué debe ser el Primero
El orden de los middlewares es crítico. El `ExceptionHandler` debe ser el primero (o de los primeros) porque:
1. **Cobertura Total**: Solo puede capturar errores de los middlewares que se ejecutan "dentro" de él (es decir, los que vienen después en la cadena).
2. **Respuesta Segura**: Al estar al principio, garantiza que incluso si el logger o el ruteo fallan, el cliente reciba un HTTP 500 elegante.

## Pruebas de Funcionamiento
Hemos añadido un middleware temporal que lanza un error:
- **URL**: `/error` -> Lanza `new Error("Ops!...")`.
- **Resultado**: El `ExceptionHandler` lo captura, loguea en consola y devuelve un JSON con estado 500.
