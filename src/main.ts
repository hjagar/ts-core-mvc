import { HttpServer } from "./core/http/HttpServer";
import { MiddlewarePipeline } from "./core/middleware/MiddlewarePipeline";
import { ExceptionHandlerMiddleware } from "./core/middleware/ExceptionHandlerMiddleware";

const pipeline = new MiddlewarePipeline();

// 1. Exception Handler (siempre el primero)
pipeline.use(ExceptionHandlerMiddleware);

// 2. Logger
pipeline.use(async (ctx, next) => {
  console.log(`${ctx.req.method} ${ctx.req.url}`);
  await next();
});

// 3. Simulación de Error (Para Prueba de Concepto)
pipeline.use(async (ctx, next) => {
  if (ctx.req.url === "/error") {
    throw new Error("Ops! Algo salió terriblemente mal en el servidor.");
  }
  await next();
});

// 4. Response Generator
pipeline.use(async (ctx) => {
  ctx.res.statusCode = 200;
  ctx.res.end("Hola desde el pipeline de middleware!");
});

const server = new HttpServer(pipeline);
server.start(3000);