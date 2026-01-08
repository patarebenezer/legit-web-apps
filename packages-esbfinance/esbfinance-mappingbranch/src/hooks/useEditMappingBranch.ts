import { useMutation } from '@tanstack/react-query';
import * as services from '../service/index';
import { IParamsAddMappingBranch } from '../types';

const useEditMappingBranch = () => {
  const data = useMutation(async (payload: IParamsAddMappingBranch) => {
    return await services.editMappingBranch(payload);
  });
  return data;
};

export default useEditMappingBranch;
