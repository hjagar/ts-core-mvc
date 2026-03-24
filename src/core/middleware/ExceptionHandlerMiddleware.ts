import { HttpContext } from "../http/HttpContext";
import { Middleware } from "./Middleware";

/**
 * Middleware de Manejo de Excepciones Global.
 * Captura errores en el pipeline y devuelve una respuesta 500 consistente.
 */
export const ExceptionHandlerMiddleware: Middleware = async (
  ctx: HttpContext,
  next: () => Promise<void>
) => {
  try {
    await next();
  } catch (error: any) {
    console.error("Critical Exception caught by ExceptionHandlerMiddleware:");
    console.error(error);

    // Si la cabecera ya se envió, no podemos cambiar el statusCode
    if (!ctx.res.headersSent) {
      ctx.res.statusCode = 500;
      ctx.res.setHeader("Content-Type", "application/json");

      const response = {
        title: "An error occurred while processing your request.",
        status: 500,
        detail: error instanceof Error ? error.message : String(error),
      };

      ctx.res.end(JSON.stringify(response));
    } else {
      // Si la respuesta ya empezó, solo cerramos la conexión si sigue abierta
      if (!ctx.res.writableEnded) {
        ctx.res.end();
      }
    }
  }
};
