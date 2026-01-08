import { useMutation } from '@tanstack/react-query';
import * as services from '../service/index';
import { IPropsAddProduct } from '../types';

const useAddProduct = () => {
  const data = useMutation(async (payload: IPropsAddProduct) => {
    return await services.productOnrequestAdd(payload);
  });
  return data;
};

export default useAddProduct;
