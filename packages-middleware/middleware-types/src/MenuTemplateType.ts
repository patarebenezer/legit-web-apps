import { ApiCallback } from './ApiType';

export type GetListMenuTemplateParamsType = {
  brandId: number;
  search: string;
  limit: number;
  offset: number;
};

export type RegisterMenuTemplateParamsType = {
  menuTemplateId?: string;
  menuTemplateName: string;
  brandId: number;
  outletIds: number[];
  listMenuId: number[];
};

export type GetMappingMenuTemplateParamsType = {
  menuTemplateId: string;
};

export type GetPricingMenuTemplateParamsType = {
  menuTemplateId: string;
};

export type UpdatePricingMenuTemplateParamsType = {
  mapAvailabilityMenuItem: Record<number, number>;
  mapAvailabilityVariant: Record<number, number>;
  menuTemplateId: string;
};

export type MenuTemplateData = {
  menuTemplateId: string;
  brandName: string;
  menuTemplateName: string;
  outletCount: number;
};

export type ListMenuTemplatePayload = {
  totalRecordsFiltered: number;
  totalRecords: number;
  listMenuTemplate: MenuTemplateData[];
};

export type MappingMenuTemplatePayload = {
  menuTemplateId: string;
  menuTemplateName: string;
  brandId: number;
  outletId: number[];
  menuId: number[];
};

export type VariantData = {
  variantId: number;
  variantCategoryName: string;
  variantName: string;
  variantPrice: number;
  defaultVariantPrice: number;
  variantAvailability: boolean;
  categoryOos: string | null;
  remarkOos: string | null;
};

export type VariantCategoryData = {
  variantCategoryId: number;
  variantCategoryName: string;
  listVariant: VariantData[];
};

export type MenuItemData = {
  menuItemId: number;
  menuItemName: string;
  menuItemPrice: number;
  menuItemImage: string;
  menuItemDesc: string;
  menuItemAvailability: boolean;
  defaultMenuItemPrice: number;
  categoryOos: string | null;
  remarkOos: string | null;
  listVariantCategory: VariantCategoryData[];
};

export type PricingMenuTemplatePayload = {
  menuTemplateId: string;
  menuTemplateName: string;
  listAvailabilityOutletMenuItem: MenuItemData[];
  outletId: number;
};

export interface GetListMenuTemplateResponseType extends ApiCallback {
  payload: ListMenuTemplatePayload;
}

export interface RegisterMenuTemplateResponseType extends ApiCallback {
  payload: never;
}

export interface GetMappingMenuTemplateResponseType extends ApiCallback {
  payload: MappingMenuTemplatePayload;
}

export interface GetPricingMenuTemplateResponseType extends ApiCallback {
  payload: PricingMenuTemplatePayload;
}

export interface UpdatePricingMenuTemplateResponseType extends ApiCallback {
  payload: never;
}
