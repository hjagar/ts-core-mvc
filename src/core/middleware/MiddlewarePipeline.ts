import { Middleware } from "./Middleware";
import { HttpContext } from "../http/HttpContext";

export class MiddlewarePipeline {
  private middlewares: Middleware[] = [];

  use(middleware: Middleware) {
    this.middlewares.push(middleware);
  }

  async execute(ctx: HttpContext) {
    let index = -1;

    const dispatch = async (i: number): Promise<void> => {
      if (i <= index) throw new Error("next() llamado múltiples veces");
      index = i;

      const middleware = this.middlewares[i];
      if (!middleware) return;

      await middleware(ctx, () => dispatch(i + 1));
    };

    await dispatch(0);
  }
}