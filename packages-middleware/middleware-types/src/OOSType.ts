import { ApiCallback } from './ApiType';

export type InquireOOSOutletParamsType = {
  outletId: number;
};

export type UpdateOOSOutletParamsType = {
  mapAvailabilityMenuItem: Record<number, boolean>;
  mapAvailabilityVariant: Record<number, boolean>;
  outletId: number;
  categoryOos: string;
  remarkOos: string;
};

export type OOSVariant = {
  variantId: number;
  variantCategoryName: string;
  variantName: string;
  variantPrice: number;
  defaultVariantPrice?: number;
  variantAvailability: boolean;
  categoryOos: string;
  remarkOos: string;
};

export type OOSVariantCategory = {
  variantCategoryId: number;
  variantCategoryName: string;
  listVariant: OOSVariant[];
};

export type OOSMenuItem = {
  menuItemId: number;
  menuItemName: string;
  menuItemPrice: number;
  menuItemImage: string;
  menuItemDesc: string;
  menuItemAvailability: boolean;
  defaultMenuItemPrice?: number;
  categoryOos: string;
  remarkOos: string;
  listVariantCategory: OOSVariantCategory[];
};

export type InquireOOSOutletPayload = {
  outletId: number;
  outletName: string;
  listAvailabilityOutletMenuItem: OOSMenuItem[];
  oosCategory: string[];
};

export interface InquireOOSOutletResponseType extends ApiCallback {
  payload: InquireOOSOutletPayload;
};

export interface UpdateOOSOutletResponseType extends ApiCallback {
  payload: any;
};