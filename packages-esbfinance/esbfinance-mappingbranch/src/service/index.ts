import * as utils from '@esbfinance/utils';
import { IParamsAddMappingBranch } from '../types';

export const getMappingBranch = async () => {
  return await utils.HttpClient.get(`/api/MsEsbOutletBranch/GetBranchAll`);
};

export const addMappingBranch = async (params: IParamsAddMappingBranch) => {
  return await utils.HttpClient.post(
    '/api/MsEsbOutletBranch/create',
    params,
  );
};

export const editMappingBranch = async (params: IParamsAddMappingBranch) => {
  return await utils.HttpClient.put(
    '/api/MsEsbOutletBranch/update',
    params,
  );
};

