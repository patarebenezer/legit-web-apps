import { useMutation } from '@tanstack/react-query';
import * as services from '../service/index';
import { IPropsUpdateProduct } from '../types';

type IProps = {
  productId: string;
};

const useUpdateBrand = (props: IProps) => {
  const { productId } = props;

  const data = useMutation(async (payload: IPropsUpdateProduct) => {
    return await services.productOnrequestUpdate(payload, productId);
  });
  return data;
};

export default useUpdateBrand;
