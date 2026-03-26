import { Middleware } from "./middleware/Middleware";
import { MiddlewarePipeline } from "./middleware/MiddlewarePipeline";
import { HttpServer } from "./http/HttpServer";
import { WebApplicationBuilder } from "./WebApplicationBuilder";

/**
 * WebApplication representa el host de la aplicación y el pipeline de procesamiento de solicitudes.
 * Similar a la clase WebApplication en .NET Core.
 */
export class WebApplication {
  private readonly _pipeline: MiddlewarePipeline;
  private _server?: HttpServer;

  constructor() {
    this._pipeline = new MiddlewarePipeline();
  }

  /**
   * Punto de entrada principal para crear el constructor de la aplicación.
   */
  static createBuilder(): WebApplicationBuilder {
    return new WebApplicationBuilder();
  }

  /**
   * Registra un middleware en el pipeline.
   */
  use(middleware: Middleware): void {
    this._pipeline.use(middleware);
  }

  /**
   * Inicia el servidor HTTP.
   * @param port Puerto en el que escuchará el servidor. Por defecto 3000.
   */
  run(port: number = 3000): void {
    this._server = new HttpServer(this._pipeline);
    this._server.start(port);
  }
}
