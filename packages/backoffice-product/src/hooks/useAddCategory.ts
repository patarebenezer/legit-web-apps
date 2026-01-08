import { useMutation } from '@tanstack/react-query';
import * as services from '../service/index';
import { IPropsAddCategory } from '../types';

const useAddCategory = () => {
  const data = useMutation(async (payload: IPropsAddCategory) => {
    return await services.categoryOnrequestAdd(payload);
  });
  return data;
};

export default useAddCategory;
