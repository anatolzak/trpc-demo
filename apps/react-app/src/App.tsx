import {
  useMutation,
  useQuery,
} from '@tanstack/react-query';
import React from 'react';
import { productTrpc } from './trpc-client';
import { queryClient } from './query-client';

export const App: React.FC = () => {
  const { data: product } = useQuery(
    productTrpc.getById.queryOptions({ id: '123' }),
  );

  const { mutate: updateProduct } = useMutation(
    productTrpc.updateById.mutationOptions({
      async onSuccess(data, variables) {
        await queryClient.invalidateQueries(
          productTrpc.getById.queryFilter({
            id: variables.id,
          }),
        );
      },
    }),
  );

  return (
    <div>
      <h1>Product</h1>
      <p>ID: {product?.id}</p>
      <p>Name: {product?.name}</p>
      <p>Price: {product?.price}</p>
    </div>
  );
};
