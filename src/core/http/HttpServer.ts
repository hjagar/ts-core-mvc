import * as http from "http";
import { HttpContext } from "./HttpContext";

export class HttpServer {
  constructor(private handler: (ctx: HttpContext) => void) {}

  start(port: number) {
    const server = http.createServer((req,res) => {
      const ctx = new HttpContext(req, res);
      this.handler(ctx);
    });

    server.listen(port, () => {
      console.log(`Server running on http://localhost:${port}`);
    });
  }
}