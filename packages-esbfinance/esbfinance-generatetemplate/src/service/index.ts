import * as utils from '@esbfinance/utils';
import { IPropsAddBrand } from '../types';

export const bankStatementOnrequestGetList = async (params: any) => {
  return await utils.HttpClient.get(`/api/bankstatement`, { params });
};

export const bankStatementDetailOnrequestGetList = async (params: any) => {
  return await utils.HttpClient.get(`/api/BankStatement/details/pagging`, { params });
};

export const generateTemplate = async (params: IPropsAddBrand) => {
  return await utils.HttpClient.post(
    '/api/Settlement/Generate',
    params,
  );
};

