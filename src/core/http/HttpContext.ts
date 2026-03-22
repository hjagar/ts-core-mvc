import * as http from "http";

export class HttpContext {
  constructor(public req: http.IncomingMessage, public res: http.ServerResponse) {}
}