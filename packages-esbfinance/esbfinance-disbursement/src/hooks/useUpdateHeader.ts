import { useMutation } from '@tanstack/react-query';
import * as services from '../service/index';
import { IFormValuesHeader } from '../types';

const useUpdateHeader = () => {
  const data = useMutation(async (payload: IFormValuesHeader) => {
    return await services.updateHeader(payload);
  });
  return data;
};

export default useUpdateHeader;
