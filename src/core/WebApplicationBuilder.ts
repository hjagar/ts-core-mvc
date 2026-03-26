import { WebApplication } from "./WebApplication";

export class WebApplicationBuilder {
  /**
   * En el futuro (Fase 2), aquí gestionaremos la Inyección de Dependencias (IServiceCollection).
   */
  constructor() {}

  /**
   * Construye la instancia de WebApplication.
   */
  build(): WebApplication {
    return new WebApplication();
  }
}
