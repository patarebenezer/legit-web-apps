import { useMutation } from '@tanstack/react-query';
import * as services from '../service/index';
import { IPropsUpdateBussinessHours } from '../types';

const useUpdateBussinessHours = () => {
  const data = useMutation(async (payload: IPropsUpdateBussinessHours) => {
    return await services.outletOnrequestUpdateBussinessHours(payload);
  });
  return data;
};

export default useUpdateBussinessHours;
