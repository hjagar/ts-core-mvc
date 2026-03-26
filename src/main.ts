import { WebApplication } from "./core/WebApplication";
import { ExceptionHandlerMiddleware } from "./core/middleware/ExceptionHandlerMiddleware";

// Paso 1: Configurar el constructor de la aplicación
const builder = WebApplication.createBuilder();

// Aquí añadiríamos servicios al contenedor en el futuro:
// builder.services.addSingleton(...);

// Paso 2: Construir la aplicación
const app = builder.build();

// Paso 3: Configurar el pipeline de middleware
// 1. Exception Handler (siempre el primero)
app.use(ExceptionHandlerMiddleware);

// 2. Logger
app.use(async (ctx, next) => {
  console.log(`${ctx.req.method} ${ctx.req.url}`);
  await next();
});

// 3. Simulación de Error (Para Prueba de Concepto)
app.use(async (ctx, next) => {
  if (ctx.req.url === "/error") {
    throw new Error("Ops! Algo salió terriblemente mal en el servidor.");
  }
  await next();
});

// 4. Response Generator
app.use(async (ctx) => {
  ctx.res.statusCode = 200;
  ctx.res.end("Hola desde el pipeline de middleware (usando WebApplication)!");
});

// Paso 4: Iniciar la aplicación
app.run(3000);
