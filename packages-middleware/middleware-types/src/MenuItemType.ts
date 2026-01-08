import { ApiCallback } from './ApiType';

export type ListMenuItemParamsType = {
  search: string;
  brandId: number;
  limit: number;
  offset: number;
  order?: string;
};

export type RegisterMenuItemParamsType = {
  menuItemId?: number;
  menuItemName: string;
  menuItemInternalName: string;
  menuItemIdInternal: string;
  menuItemImage: string;
  menuItemPrice: number;
  brandId: number;
  menuItemSequence: number;
  isshownGojek: boolean;
  isshownGrab: boolean;
  isshownKds: boolean;
  avgProcessingTime1: number;
  avgProcessingTime2: number;
  avgProcessingTime3: number;
  menuItemDesc: string;
  menuItemWeight: number;
  cookingGroupId?: number;
  listVariantCategory: VariantCategoryType[];
  schedule: MenuItemSchedule;
};

export type ListMenuItemESBParamsType = {
  companyCode: string;
  search: string;
  limit: number;
  offset: number;
};

export type DetailMenuItemESBParamsType = {
  companyCode: string;
  mmId: string;
};

export type DetailMenuItemParamsType = {
  menuItemId: string;
};

export type VariantCategoryType = {
  variantCategoryId?: string;
  variantCategoryInternalName?: string;
  variantCategoryIdInternal: string;
  variantCategoryName: string;
  rulesSelectionMinQuantity: number;
  rulesSelectionMaxQuantity: number;
  rulesSelectionMinQuantityInternal: number;
  variantCategorySequence: number;
  isMenuItemPackage: boolean;
  listVariant: VariantItemType[];
};

export type VariantItemType = {
  variantId?: number;
  variantName: string;
  variantPrice: number;
  variantIdInternal: string;
  variantSequence: number;
};

export type MenuItemData = {
  activeStartDatetime?: string;
  brandName: string;
  seqNum?: number;
  menuItemName: string;
  activeEndDatetime?: string;
  menuItemIdInternal: string;
  menuItemId: number;
  menuItemInternalName: string;
  originalMenuItemName: string;
};

export enum MENU_ITEM_PERIOD {
  SPECIFIC_TIME = 'SPECIFIC_TIME',
  SPECIFIC_DAY = 'SPECIFIC_DAY',
  ALL_DAYS = 'ALL_DAYS'
}

export enum MENU_ITEM_DAY {
  MON = 'MON',
  TUE = 'TUE',
  WED = 'WED',
  THU = 'THU',
  FRI = 'FRI',
  SAT = 'SAT',
  SUN = 'SUN'
}

export enum MENU_ITEM_DAY_LABEL {
  MON = 'Monday',
  TUE = 'Tuesday',
  WED = 'Wednesday',
  THU = 'Thursday',
  FRI = 'Friday',
  SAT = 'Saturday',
  SUN = 'Sunday'
}

export type MenuItemSpecificTime = {
  value: MENU_ITEM_DAY;
  label: MENU_ITEM_DAY_LABEL;
  startTime: string;
  endTime: string;
  seq?: number;
};

export type MenuItemSchedule = {
  isPermanentMenu: boolean;
  effectiveStartDate: string;
  effectiveEndDate: string | null;
  effectivePeriod: MENU_ITEM_PERIOD;
  effectiveDays: MENU_ITEM_DAY[];
  effectiveTimes: {
    mon: MenuItemSpecificTime[];
    tue: MenuItemSpecificTime[];
    wed: MenuItemSpecificTime[];
    thu: MenuItemSpecificTime[];
    fri: MenuItemSpecificTime[];
    sat: MenuItemSpecificTime[];
    sun: MenuItemSpecificTime[];
  };
};

export type ListMenuItemPayload = {
  totalRecordsFiltered: number;
  totalRecords: number;
  listMenuItem: MenuItemData[];
};

export type MenuItemESBData = {
  menuItemDesc: string;
  menuItemName: string;
  mmId: string;
  menuItemImageUrl: string;
  menuItemCode: string;
  menuItemId: string;
};

export type ListMenuItemESBPayload = {
  totalRecordsFiltered: number;
  totalRecords: number;
  data: MenuItemESBData[];
};

export type VariantItemESB = {
  variantIdInternal: string;
  variantName: string;
  variantPrice: number;
  variantSequence: number;
};

export type VariantCategoryESB = {
  variantCategoryIdInternal: string;
  variantCategoryName: string;
  rulesSelectionMinQuantity: number;
  variantCategorySequence: number;
  rulesSelectionMaxQuantity: number;
  listVariant: VariantItemESB[];
};

export type DetailMenuItemESBPayload = {
  menuItemDesc: string;
  menuItemName: string;
  menuItemImage: string;
  menuItemIdInternal: string;
  listVariantCategory: VariantCategoryESB[];
};

export type DetailVariant = {
  variantId: number;
  variantName: string;
  variantPrice: number;
  variantIdInternal: string;
  variantSequence: number;
};

export type DetailVariantCategory = {
  variantCategoryId: string;
  variantCategoryInternalName: string;
  variantCategoryIdInternal: string;
  variantCategoryName: string;
  rulesSelectionMinQuantity: number;
  rulesSelectionMaxQuantity: number;
  rulesSelectionMinQuantityInternal: number;
  variantCategorySequence: number | null;
  isMenuItemPackage: boolean;
  listVariant: DetailVariant[];
};

export type DetailMenuItemData = {
  menuItemId: number;
  brandId: number;
  brandName: string;
  menuItemName: string;
  menuItemDesc: string;
  menuItemPrice: number;
  menuItemImage: string;
  menuItemIdInternal: string;
  catIdBi: string;
  activeStartDatetime: string | null;
  activeEndDatetime: string | null;
  listVariantCategory: DetailVariantCategory[];
  isshownGojek: boolean;
  isshownGrab: boolean;
  menuItemSequence: number | null;
  menuItemInternalName: string;
  menuItemWeight: number;
  isshownKds: boolean;
  avgProcessingTime1: number;
  avgProcessingTime2: number;
  avgProcessingTime3: number;
  cookingGroupId: string;
  schedule: MenuItemSchedule;
};

export interface ListMenuItemResponseType extends ApiCallback {
  payload: ListMenuItemPayload;
}

export interface RegisterMenuItemResponseType extends ApiCallback {
  payload: any;
}

export interface ListMenuItemESBResponseType extends ApiCallback {
  payload: ListMenuItemESBPayload;
}

export interface DetailMenuItemESBResponseType extends ApiCallback {
  payload: DetailMenuItemESBPayload;
}

export interface SynchMenuISMResponseType extends ApiCallback {
  payload: any;
}

export interface SynchMenuSKBResponseType extends ApiCallback {
  payload: any;
}

export interface DetailMenuItemResponseType extends ApiCallback {
  payload: DetailMenuItemData[];
}
