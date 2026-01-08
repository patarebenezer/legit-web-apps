import { useMutation } from '@tanstack/react-query';
import * as services from '../service/index';
import { IPropsUpdateCustomerList } from '../types';

type IProps = {
  id: string;
};

const useUpdateCustomerList = (props: IProps) => {
  const { id } = props;

  const data = useMutation(async (payload: IPropsUpdateCustomerList) => {
    return await services.customerListOnrequestUpdate(payload, id);
  });
  return data;
};

export default useUpdateCustomerList;
