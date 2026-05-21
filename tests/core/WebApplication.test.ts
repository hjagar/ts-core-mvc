import { describe, it, expect, vi, beforeEach } from 'vitest';
import { WebApplication } from '../../src/core/WebApplication';
import { WebApplicationBuilder } from '../../src/core/WebApplicationBuilder';

// Mocks para rastrear las llamadas
const mockConstructor = vi.fn();
const mockStart = vi.fn();

// Mockeamos HttpServer usando una clase real para evitar problemas de constructor en ES/TS
vi.mock('../../src/core/http/HttpServer', () => {
  return {
    HttpServer: class {
      constructor(pipeline: any) {
        mockConstructor(pipeline);
      }
      start(port: number) {
        mockStart(port);
      }
    }
  };
});

describe('WebApplication y WebApplicationBuilder', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('WebApplicationBuilder.build() deberia retornar una instancia de WebApplication', () => {
    const builder = new WebApplicationBuilder();
    const app = builder.build();
    expect(app).toBeInstanceOf(WebApplication);
  });

  it('WebApplication.createBuilder() deberia retornar una instancia de WebApplicationBuilder', () => {
    const builder = WebApplication.createBuilder();
    expect(builder).toBeInstanceOf(WebApplicationBuilder);
  });

  it('WebApplication.run() deberia instanciar HttpServer y llamar a start con el puerto correcto', () => {
    const app = new WebApplication();
    const port = 4000;

    app.run(port);

    // Verificamos que se haya instanciado HttpServer llamando a su constructor
    expect(mockConstructor).toHaveBeenCalled();
    
    // Verificamos que se haya llamado a start con el puerto correcto
    expect(mockStart).toHaveBeenCalledWith(port);
  });

  it('WebApplication.use() deberia registrar el middleware en el pipeline', async () => {
    const app = new WebApplication();
    const mockMiddleware = vi.fn(async (ctx, next) => {
      await next();
    });

    app.use(mockMiddleware);
    app.run(3000);

    // Obtenemos el pipeline que se le pasó al constructor de HttpServer en la primera llamada
    const pipelinePassed = mockConstructor.mock.calls[0][0];
    
    // El pipeline tiene un método execute, lo corremos con un mockCtx y esperamos
    const mockCtx = { req: {}, res: {} } as any;
    await pipelinePassed.execute(mockCtx);

    expect(mockMiddleware).toHaveBeenCalled();
  });
});
