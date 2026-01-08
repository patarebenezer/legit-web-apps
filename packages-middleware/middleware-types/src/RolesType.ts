import { ApiCallback } from './ApiType';

export type InquireRolesParamsType = {
  q: string;
  limit: number;
  offset: number;
  orderBy: string;
};

export type InquireListRoleAccessParamsType = {
  q: string;
  limit: number;
  offset: number;
  orderBy: string;
};

export type RegisterRoleParamsType = {
  name: string;
  accessModules: RoleDetailAccesModule[];
};

export type UpdateRoleParamsType = {
  id: string;
  name: string;
  accessModules: RoleDetailAccesModule[];
};

export type InquireRoleDetailParamsType = {
  id: string;
};

export type RoleData = {
  id: string;
  name: string;
};

export type InquireRolesPayload = {
  data: RoleData[];
  totalRecords: number;
  totalRecordsFiltered: number;
};

export type RoleAccessData = {
  type: ROLE_ACCES_TYPE;
  id: string;
  name: string;
  viewable: boolean;
  manageable: boolean;
  code: ROLE_ACCESS_CODE;
  orderNumber: number;
};

export type RoleAccessDataGroup = {
  type: ROLE_ACCES_TYPE;
  name: string;
  moduleAccesses: RoleAccessData[]
};

export enum ROLE_ACCES_TYPE {
  ITEM = 'ITEM',
  GROUP = 'GROUP'
}

export enum ROLE_ACCESS_CODE {
  HOME = 'HOME',
  MENU_TEMPLATE = 'MENU_TEMPLATE',
  MENU_CATEGORY = 'MENU_CATEGORY',
  MENU_ITEM = 'MENU_ITEM',
  LIST_ORDER = 'LIST_ORDER',
  ORDER_NOTIFICATION = 'ORDER_NOTIFICATION',
  AUTO_REFRESH_PAGE_ORDER = 'AUTO_REFRESH_PAGE_ORDER',
  GOFOOD_PROMO = 'GOFOOD_PROMO',
  GRAB_PROMO = 'GRAB_PROMO',
  OOS_MANAGEMENT = 'OOS_MANAGEMENT',
  OUTLET_MANAGEMENT = 'OUTLET_MANAGEMENT',
  ROLE = 'ROLE',
  USER = 'USER',
  REPORT_OOS = 'REPORT_OOS',
  REPORT_TRANSACTION = 'REPORT_TRANSACTION',
  REPORT_RATING = 'REPORT_RATING',
  CDS = 'CDS',
  QDS = 'QDS',
  EMPLOYEE_SCHEDULE = 'EMPLOYEE_SCHEDULE',
  EMPLOYEE_REGISTER = 'EMPLOYEE_REGISTER',
  GOFOOD_RATING = 'GOFOOD_RATING',
  GRAB_RATING = 'GRAB_RATING',
  SHOPEEFOOD_RATING = 'SHOPEEFOOD_RATING',
  BRAND_OUTLET_RATING = 'BRAND_OUTLET_RATING',
  FOOD_PROCESSING_RATING = 'FOOD_PROCESSING_RATING',
  MENU_PERFORMANCE = 'MENU_PERFORMANCE',
  SENTIMENT_ANALYSIS = 'SENTIMENT_ANALYSIS'
}

export type InquireListRoleAccessPayload = {
  data: (RoleAccessData | RoleAccessDataGroup)[];
  totalRecords: number;
  totalRecordsFiltered: number;
};

export type RoleDetailAccesModule = {
  id: string;
  view: boolean;
  manage?: boolean;
};

export type InquireRoleDetailPayload = {
  id: string;
  name: string;
  accessModules: RoleDetailAccesModule[];
};

export interface InquireRolesResponseType extends ApiCallback {
  payload: InquireRolesPayload;
};

export interface InquireListRoleAccessResponseType extends ApiCallback {
  payload: InquireListRoleAccessPayload;
};

export interface RegisterRoleResponseType extends ApiCallback {
  payload: any;
};

export interface UpdateRoleResponseType extends ApiCallback {
  payload: any;
};

export interface InquireRoleDetailResponseType extends ApiCallback {
  payload: InquireRoleDetailPayload;
}