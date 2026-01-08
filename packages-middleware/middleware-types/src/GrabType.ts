import { ApiCallback } from './ApiType';

export type GetListPromoGrabParamsType = {
  brandId: number;
  search: string;
  limit: number;
  offset: number;
  isAccesible: boolean;
};

export type DeletePromoGrabParamsType = {
  promoGroupId: string;
};

export type PromoGrabData = {
  outletNames: (string | null)[];
  promoGroupName: string;
  brandName: string;
  menuCount: number;
  createdDate: string;
  outletCount: number;
  brandId: number;
  promoGroupId: string;
  status: PROMO_GRAB_STATUS;
};

export type ListPromoGrabPayload = {
  totalRecordsFiltered: number;
  totalRecords: number;
  data: PromoGrabData[];
};

export enum PROMO_GRAB_STATUS {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  DRAFT = 'DRAFT'
}

export interface GetListPromoGrabResponseType extends ApiCallback {
  payload: ListPromoGrabPayload;
}
