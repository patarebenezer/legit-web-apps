import { useMutation } from '@tanstack/react-query';
import * as services from '../service/index';
import { IPropsManualMatching } from '../types';

const useManualMatching = () => {
  const data = useMutation(async (payload: IPropsManualMatching) => {
    return await services.manualMatching(payload);
  });
  return data;
};

export default useManualMatching;
