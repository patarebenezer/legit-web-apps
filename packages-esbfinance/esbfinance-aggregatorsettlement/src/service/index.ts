import * as utils from '@esbfinance/utils';
import { IPropsAddBrand } from '../types';

export const AggregatorSettlementOnrequestGetList = async (params: any) => {
  return await utils.HttpClient.get(`/api/settlement`, { params });
};

export const AggregatorSettlementDetailOnrequestGetList = async (params: any) => {
  return await utils.HttpClient.get(`/api/settlement/details/pagging`, { params });
};

export const uploadAggregator = async (params: IPropsAddBrand) => {
  try {
    let data = new FormData();
    data.append('username', params.username);
    data.append('userfullname', params.userfullname);
    data.append('useremail', params.useremail);
    data.append('dept_code', params.dept_code);
    data.append('file', params.file[0]);

    let aggregatortype = params.aggregatortype === 'OVO' ? '1' : params.aggregatortype === 'GOPAY' ? '2' : '3'

    return await utils.HttpClient.post(
      `/api/settlement/upload/${aggregatortype}`,
      data,
      { headers: { 'Content-Type': 'multipart/form-data' } }
    );
  } catch (error) {
    console.log('error>brandOnrequestAdd', error);
  }
};