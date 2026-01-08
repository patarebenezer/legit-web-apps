import { useMutation } from '@tanstack/react-query';
import * as services from '../service/index';
import { IPropsUpdateVariant } from '../types';

type IProps = {
  variantId: number;
};

const useUpdateVariant = (props: IProps) => {
  const { variantId } = props;

  const data = useMutation(async (payload: IPropsUpdateVariant) => {
    return await services.variantOnrequestUpdate(payload, variantId);
  });
  return data;
};

export default useUpdateVariant;
