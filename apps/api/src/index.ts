import { createHTTPServer } from '@trpc/server/adapters/standalone';
import { productRouter } from './trpc';
import cors from 'cors';

const server = createHTTPServer({
  router: productRouter,
  middleware: cors(),
  onError: ({ path, type, ctx, error, input }) => {
    console.error('error occurred in tRPC procedure', {
      path,
      type,
      ctx,
      error,
      input,
    });
  },
});

const PORT = 5678;

server.listen(PORT, () => {
  console.log(
    `tRPC server is running on http://localhost:${PORT}`,
  );
});
