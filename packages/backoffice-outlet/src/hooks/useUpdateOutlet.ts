import { useMutation } from '@tanstack/react-query';
import * as services from '../service/index';
import { IPropsUpdateOutlet } from '../types';

const useUpdateOutlet = () => {
  const data = useMutation(async (payload: IPropsUpdateOutlet) => {
    return await services.outletOnrequestUpdate(payload);
  });
  return data;
};

export default useUpdateOutlet;
