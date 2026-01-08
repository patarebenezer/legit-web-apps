import { useMutation } from '@tanstack/react-query';
import * as services from '../service/index';
import { IProsUpdateBrand } from '../types';

const useUpdateBrand = () => {
  const data = useMutation(async (payload: IProsUpdateBrand) => {
    return await services.branchOnrequestUpdateBrand(payload);
  });
  return data;
};

export default useUpdateBrand;
