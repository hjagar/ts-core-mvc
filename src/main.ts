import { HttpServer } from "./core/http/HttpServer";
import { MiddlewarePipeline } from "./core/middleware/MiddlewarePipeline";

const pipeline = new MiddlewarePipeline();

// Middleware 1 (logger)
pipeline.use(async (ctx, next) => {
  console.log(`${ctx.req.method} ${ctx.req.url}`);
  await next();
});

// Middleware 2 (response)
pipeline.use(async (ctx) => {
  ctx.res.statusCode = 200;
  ctx.res.end("Hola desde middleware");
});

const server = new HttpServer(pipeline);
server.start(3000);