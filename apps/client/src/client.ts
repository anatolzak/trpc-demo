import type { ProductRouter } from '@org/api';
import {
  createTRPCClient,
  httpBatchStreamLink,
  retryLink,
} from '@trpc/client';

const productClient = createTRPCClient<ProductRouter>({
  links: [
    retryLink({
      retry(opts) {
        if (
          opts.error.data &&
          opts.error.data.code !== 'INTERNAL_SERVER_ERROR'
        ) {
          // Don't retry on non-500s
          return false;
        }
        if (opts.op.type !== 'query') {
          // Only retry queries
          return false;
        }
        // Retry up to 3 times
        return opts.attempts <= 3;
      },
      // Double every attempt, with max of 30 seconds (starting at 1 second)
      retryDelayMs: (attemptIndex) =>
        Math.min(1000 * 2 ** attemptIndex, 30000),
    }),
    httpBatchStreamLink({
      url: 'http://localhost:5678',
    }),
  ],
});

(async () => {
  const product = await productClient.getById.query({
    id: '123',
  });
  console.log('Product ID:', product.id);
  console.log('Product Name:', product.name);
  console.log('Product Price:', product.price);
})();
