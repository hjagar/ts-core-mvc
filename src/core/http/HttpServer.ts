import * as http from "http";
import { HttpContext } from "./HttpContext";
import { MiddlewarePipeline } from "../middleware/MiddlewarePipeline";

export class HttpServer {
  constructor(private pipeline: MiddlewarePipeline) {}

  start(port: number) {
    const server = http.createServer(async (req, res) => {
      const ctx = new HttpContext(req, res);

      try {
        await this.pipeline.execute(ctx);
      } catch (err) {
        res.statusCode = 500;
        res.end("Internal Server Error");
      }
    });

    server.listen(port, () => {
      console.log(`Server running on http://localhost:${port}`);
    });
  }
}