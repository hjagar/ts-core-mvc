import { describe, it, expect, vi } from 'vitest';
import { MiddlewarePipeline } from '../../../src/core/middleware/MiddlewarePipeline';
import { HttpContext } from '../../../src/core/http/HttpContext';

describe('MiddlewarePipeline', () => {
  it('should execute middlewares in order', async () => {
    const pipeline = new MiddlewarePipeline();
    const executionOrder: number[] = [];

    // Middleware 1
    pipeline.use(async (ctx, next) => {
      executionOrder.push(1);
      await next();
      executionOrder.push(6);
    });

    // Middleware 2
    pipeline.use(async (ctx, next) => {
      executionOrder.push(2);
      await next();
      executionOrder.push(5);
    });

    // Middleware 3
    pipeline.use(async (ctx) => {
      executionOrder.push(3);
      executionOrder.push(4);
    });

    // Simulación de HttpContext (puedes usar un objeto simple como mock)
    const mockCtx = {
      req: {},
      res: {}
    } as HttpContext;

    await pipeline.execute(mockCtx);

    expect(executionOrder).toEqual([1, 2, 3, 4, 5, 6]);
  });
});
