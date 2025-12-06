import { initTRPC } from '@trpc/server';
import z from 'zod';

export const { router, procedure } = initTRPC.create();

export const productRouter = router({
  getById: procedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input }) => {
      return {
        id: input.id,
        name: 'Product 1',
        price: 100,
      };
    }),

  updateById: procedure
    .input(
      z.object({
        id: z.string(),
        name: z.string(),
        price: z.number(),
      }),
    )
    .mutation(({ input }) => {
      // update product in database
    }),
});

export type ProductRouter = typeof productRouter;
