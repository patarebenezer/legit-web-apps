import { useMutation } from '@tanstack/react-query';
import * as services from '../service/index';
import { IPropsAddVariant } from '../types';

type IProps = {
  productId: string;
};

const useAddVariant = (props: IProps) => {
  const { productId } = props;

  const data = useMutation(async (payload: IPropsAddVariant) => {
    return await services.variantOnrequestAdd(
      productId,
      Number(payload?.variantCatId),
    );
  });
  return data;
};

export default useAddVariant;
