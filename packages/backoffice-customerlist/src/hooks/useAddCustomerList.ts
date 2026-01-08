import { useMutation } from '@tanstack/react-query';
import * as services from '../service/index';
import { IPropsAddCustomerList } from '../types';

const useAddCustomerList = () => {
  const data = useMutation(async (payload: IPropsAddCustomerList) => {
    return await services.customerListOnrequestAdd(payload);
  });
  return data;
};

export default useAddCustomerList;
