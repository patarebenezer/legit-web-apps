import { ApiCallback } from './ApiType';

export type GetListMenuCategoryParamsType = {
  q: string;
  brandIds: string;
  orderBy: string;
  limit: number;
  offset: number;
};

export type RegisterMenuCategoryParamsType = {
  name: string;
  code: string;
  brandId: number;
  position: number;
  menuItemIds: number[];
};

export type UpdateMenuCategoryParamsType = {
  id: number;
  name: string;
  code: string;
  brandId: number;
  position: number;
  menuItemIds: number[];
};

export type GetDetailMenuCategoryParamsType = {
  menuCategoryId: string;
};

export type MenuCategoryData = {
  id: number;
  name: string;
  code: string;
  brandName: string;
  totalItem: number;
};

export type ListMenuCategoryPayload = {
  totalRecords: number;
  totalRecordsFiltered: number;
  data: MenuCategoryData[] | null;
};

export type DetailMenuCategoryPayload = {
  id: number;
  name: string;
  code: string;
  brandId: number;
  position: number;
  menuItemIds: number[];
};

export interface GetListMenuCategoryResponseType extends ApiCallback {
  payload: ListMenuCategoryPayload;
}

export interface RegisterMenuCategoryResponseType extends ApiCallback {
  payload: never;
}

export interface GetDetailMenuCategoryResponseType extends ApiCallback {
  payload: DetailMenuCategoryPayload;
}

export interface UpdateMenuCategoryResponseType extends ApiCallback {
  payload: never;
}
