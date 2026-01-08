import { useMutation } from '@tanstack/react-query';
import * as services from '../service/index';
import { IPropsUpdateCategory } from '../types';

const useUpdateBrand = () => {
  const data = useMutation(async (payload: IPropsUpdateCategory) => {
    return await services.categoryOnrequestUpdate(payload);
  });
  return data;
};

export default useUpdateBrand;
