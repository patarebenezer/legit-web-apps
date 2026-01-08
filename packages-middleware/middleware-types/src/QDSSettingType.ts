import { ApiCallback } from './ApiType';

export type GetListBannerQDSParamsType = {
  bannerName: string;
  limit: number;
  offset: number;
};

export type RegisterBannerQDSParamsType = {
  bannerName: string;
  startDate: string;
  endDate: string;
  videoUrl: string;
  outletCode: string[];
};

export type UpdateBannerQDSParamsType = {
  id: string;
  bannerName: string;
  startDate: string;
  endDate: string;
  videoUrl: string;
  outletCode: string[];
};

export type GetDetailBannerQDDSParamsType = {
  id: string;
};

export type DeleteBannerQDSParamsType = {
  id: string;
};

export type BannerQDSData = {
  id: string;
  bannerName: string;
  outletName: string;
  outletCount: number;
  startDate: string;
};

export type ListBannerQDSPayload = {
  data: BannerQDSData[];
  totalRecords: number;
  totalRecordsFiltered: number;
};

export type DetailBannerQDSPayload = {
  id: string;
  bannerName: string;
  videoUrl: string;
  outletCode: string[];
  startDate: string;
  endDate: string;
};

export interface GetListBannerQDSResponseType extends ApiCallback {
  payload: ListBannerQDSPayload;
}

export interface RegisterBannerQDSResponseType extends ApiCallback {
  payload: never;
}

export interface GetDetailBannerQDSResponseType extends ApiCallback {
  payload: DetailBannerQDSPayload;
}

export interface UpdateBannerQDSResponseType extends ApiCallback {
  payload: never;
}
export interface DeleteBannerQDSResponseType extends ApiCallback {
  payload: never;
}
