import { useMutation } from '@tanstack/react-query';
import * as services from '../service/index';
import { IParamsAddMappingBranch } from '../types';

const useAutoMatching = () => {
  const data = useMutation(async (payload: IParamsAddMappingBranch) => {
    return await services.addMappingBranch(payload);
  });
  return data;
};

export default useAutoMatching;
