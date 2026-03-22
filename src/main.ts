import { HttpServer } from "./core/http/HttpServer";

const server = new HttpServer((ctx) => {
    ctx.res.statusCode = 200;
    ctx.res.end("Hello, World!");
});

server.start(3000);