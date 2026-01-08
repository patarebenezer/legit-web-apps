import { useMutation } from '@tanstack/react-query';
import * as services from '../service/index';
import { IPropsAddVariant } from '../types';

const useAddVariant = () => {
  const data = useMutation(async (payload: IPropsAddVariant) => {
    return await services.variantOnrequestAdd(payload);
  });
  return data;
};

export default useAddVariant;
