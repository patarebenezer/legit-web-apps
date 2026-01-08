import { useMutation } from '@tanstack/react-query';
import * as services from '../service/index';
import { IPropsAddBrand } from '../types';

const useAddBrand = () => {
  const data = useMutation(async (payload: IPropsAddBrand) => {
    return await services.uploadBankStatement(payload);
  });
  return data;
};

export default useAddBrand;
