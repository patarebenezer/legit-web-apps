import { useQuery } from '@tanstack/react-query';
import { IPropsDetailProduct } from 'src/types';
import * as services from '../service/index';

const useGetDetailProduct = (props: IPropsDetailProduct) => {
  const { productId } = props;

  const data = useQuery(
    ['product-detail', productId],
    async () => {
      return await services.onRequestDetailProduct({ productId });
    },
    {
      enabled: productId !== '-99',
    },
  );
  return data;
};

export default useGetDetailProduct;
