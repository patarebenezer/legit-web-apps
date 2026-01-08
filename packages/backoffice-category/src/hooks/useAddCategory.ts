import { useMutation } from '@tanstack/react-query';
import * as services from '../service/index';
import { IPropsAddCategory } from '../types';

const useAddBrand = () => {
  const data = useMutation(async (newTodo: IPropsAddCategory) => {
    return await services.categorybrandOnrequestAdd(newTodo);
  });
  return data;
};

export default useAddBrand;
