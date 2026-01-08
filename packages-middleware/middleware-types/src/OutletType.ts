import { ApiCallback } from './ApiType';

export type InquireListOutletParamsType = {
  companyCodes?: string[];
  brandId?: number;
  outletName?: string;
  limit: number;
  offset: number;
};

export type InquireListOutletByUserIdParamsType = {
  userBackofficeId: number;
};

export type InquireListOutletByCompanyBrandParamsType = {
  companyCode?: string;
  brandIds?: string;
};

export type InquireListOutletByBrandParamsType = {
  limit: number;
  offset: number;
  outletName: string;
  brandId: number;
  listExcludeOutletId: number[];
  isAccesible: boolean;
};

export type InquireListOutletByQDSParamsType = {
  id: string;
  limit: number;
  offset: number;
};

export type InquireListOutletByOutletCodeParamsType = {
  companyCodes: string[];
  limit: number;
  offset: number;
  outletName: string;
};

export type DeleteOutletParamsType = {
  outletId: number;
};

export type RegisterOutletParamsType = {
  outletId?: number;
  companyCode: string;
  brandId: number;
  outletName: string;
  outletCode: string;
  outletIdInternal: string;
  outletEmail: string;
  outletIdExternal: string;
  outletIdExternalGrab: string;
  merchantName: string;
  isshownGojek: boolean;
  isshownGrab: boolean;
  mondayFrom: string;
  mondayTo: string;
  tuesdayFrom: string;
  tuesdayTo: string;
  wednesdayFrom: string;
  wednesdayTo: string;
  thursdayFrom: string;
  thursdayTo: string;
  fridayFrom: string;
  fridayTo: string;
  saturdayFrom: string;
  saturdayTo: string;
  sundayFrom: string;
  sundayTo: string;
};

export type OutletData = {
  outletId: number;
  outletCode: string;
  outletName: string;
  brandName: string;
};

export type InquireListOutletByUserIdPayload = {
  listOutlet: OutletData[];
  totalRecordsFiltered: number;
  userBackofficeId: number;
  username: string;
};

export type InquireListOutletPayload = {
  listOutlet: OutletData[];
  totalRecords: number;
  totalRecordsFiltered: number;
};

export type InquireListOutletByCompanyBrandPayload = {
  code: string;
  name: string;
};

export type ListOutletByBrandData = {
  brandName: string;
  outletId: number;
  outletIdExternal: string;
  outletName: string;
  brandId: number;
};

export type InquireListOutletByBrandPayload = {
  totalRecordsFiltered: number;
  totalRecords: number;
  data: ListOutletByBrandData[];
};

export type OutletByQDSData = {
  outletCode: string;
  outletName: string;
};

export type ListOutletByQDSPayload = {
  data: OutletByQDSData[];
  totalRecords: number;
  totalRecordsFiltered: number;
};

export type OutletByOutletCodeData = {
  outletCode: string;
  outletName: string;
};

export type ListOutletByOutletCodePayload = {
  data: OutletByOutletCodeData[];
  totalRecords: number;
  totalRecordsFiltered: number;
};

export interface InquireListOutletResponseType extends ApiCallback {
  payload: InquireListOutletPayload;
}

export interface InquireListOutletByUserIdResponseType extends ApiCallback {
  payload: InquireListOutletByUserIdPayload;
}

export interface InquireListOutletByCompanyBrandResponseType
  extends ApiCallback {
  payload: InquireListOutletByCompanyBrandPayload[];
}

export interface InquireListOutletByBrandResponseType extends ApiCallback {
  payload: InquireListOutletByBrandPayload;
}

export interface InquireListOutletByQDSResponseType extends ApiCallback {
  payload: ListOutletByQDSPayload;
}

export interface InquireListOutletByOutletCodeResponseType extends ApiCallback {
  payload: ListOutletByOutletCodePayload;
}

export interface RegisterOutletResponseType extends ApiCallback {
  payload: never;
}

export interface DetailOutletResponseType extends ApiCallback {
  payload: RegisterOutletParamsType;
}

export interface ListMenuItemBranch {
  menuItemId: number;
  menuItemName: string;
  iseffectivePeriod: boolean;
}

export interface ListDetailMenu {
  menuId: number;
  menuName: string;
  listMenuItem: ListMenuItemBranch[] | [];
}

export interface DetailMenuBranch {
  listMenuGojek: ListDetailMenu[] | [];
  listMenuGrab: ListDetailMenu[] | [];
}

export interface DetailMenuBranchResponseType extends ApiCallback {
  payload: DetailMenuBranch;
}
