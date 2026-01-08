import { ApiCallback } from './ApiType';

export type GetListPromoGojekParamsType = {
  brandId: number;
  search: string;
  limit: number;
  offset: number;
};

export type DeletePromoGojekParamsType = {
  promoId: string;
};

export type PromoGojekData = {
  promoId: string;
  promoName: string;
  brandName: string;
  activeStatus: number;
  status: PROMO_GOJEK_STATUS;
  totalBranch: number;
  totalMenuItems: number;
};

export type ListPromoGojekPayload = {
  listPromo: PromoGojekData[];
  totalRecordsFiltered: number;
  totalRecords: number;
};

export enum PROMO_GOJEK_STATUS {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  DRAFT = 'DRAFT'
}

export interface GetListPromoGojekResponseType extends ApiCallback {
  payload: ListPromoGojekPayload;
}
