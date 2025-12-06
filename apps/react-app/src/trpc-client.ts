import type { ProductRouter } from '@org/api';
import {
  createTRPCClient,
  httpBatchStreamLink,
} from '@trpc/client';
import { createTRPCOptionsProxy } from '@trpc/tanstack-react-query';
import { queryClient } from './query-client';

const productTrpcClient = createTRPCClient<ProductRouter>({
  links: [
    httpBatchStreamLink({
      url: 'http://localhost:5678',
    }),
  ],
});

export const productTrpc = createTRPCOptionsProxy<
  ProductRouter,
  { keyPrefix: true }
>({
  client: productTrpcClient,
  queryClient,
  keyPrefix: 'product',
});
