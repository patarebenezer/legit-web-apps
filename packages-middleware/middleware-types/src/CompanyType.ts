import { ApiCallback } from './ApiType';

export type CompanyData = {
  companyCode: string;
  companyName: string;
};

export interface InquireCompanyResponseType extends ApiCallback {
  payload: CompanyData[];
};
