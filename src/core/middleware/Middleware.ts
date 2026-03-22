import { HttpContext } from "../http/HttpContext";

export type Middleware = (
  ctx: HttpContext,
  next: () => Promise<void>
) => Promise<void>;