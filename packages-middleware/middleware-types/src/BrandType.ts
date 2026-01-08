import { ApiCallback } from './ApiType';

// params request
export type InquireBrandCompanyParamsType = {
  companyCode: string;
};

// data type
export type BrandCompanyData = {
  brandId: number;
  brandCode: string;
  brandName: string;
  companyCode: string;
};

export type BrandData = {
  brandId: number;
  brandName: string;
};

export type InquireBrandPayload = {
  listBrand: BrandData[];
  totalRecords: number;
  totalRecordsFiltered: number;
};

// response type
export interface InquireBrandCompanyResponseType extends ApiCallback {
  payload: BrandCompanyData[];
}

export interface InquireBrandResponseType extends ApiCallback {
  payload: InquireBrandPayload;
}