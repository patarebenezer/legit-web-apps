import { ApiCallback } from './ApiType';

// params type
export type InquireListOrderParamsType = {
  startDate: string;
  endDate: string;
  status: string;
  companyCode: string;
  outletId: number;
  agregator: string;
  search: string;
  limit: number;
  offset: number;
};

export type InquireOrderDetailParamsType = {
  orderId: string;
};

export interface RegisterOrderParamsType extends InquireOrderDetailParamsType { };

// data type
export type OrderData = {
  brandName: string;
  createdDatetime: string;
  createdDatetimeExternal: string;
  customerName: string;
  isalreadySyncWithBackend: boolean;
  orderId: string;
  orderNumberExternal: string;
  outletName: string
  processTime: number;
  status: ORDER_STATUS;
};

export type InquireListOrderPayload = {
  listOrder: OrderData[];
  totalRecords: number;
  totalRecordsFiltered: number;
};

export type OrderVariant = {
  orderItemVariantId: string;
  variantName: string;
  variantPrice: number;
};

export type OrderItem = {
  orderItemId: string;
  menuItemName: string;
  menuItemQuantity: number;
  menuItemPrice: number;
  slashedPrice: number;
  menuItemNotes: string;
  listOrderItemVariant: OrderVariant[];
};

export type OrderHistoryStatus = {
  status: ORDER_STATUS;
  timestamp: string;
};

export type OrderDetailData = {
  outletName: string;
  brandName: string;
  orderNumberExternal: string;
  customerName: string;
  driverName: string;
  pin: string;
  orderChannel: ORDER_CHANNEL;
  totalPrice: number;
  totalGrossPrice: number;
  processTime: number;
  listOrderItem: OrderItem[];
  statuses: OrderHistoryStatus[];
  serviceType?: ORDER_TYPE;
};

// response type
export interface InquireListOrderResponseType extends ApiCallback {
  payload: InquireListOrderPayload;
};

export interface InquireOrderDetailResponseType extends ApiCallback {
  payload: OrderDetailData;
};

export interface RegisterOrderResponseType extends ApiCallback {
  payload: any;
};

// enum
export enum ORDER_STATUS {
  CREATED = 'CREATED',
  PROCESSED_BY_KITCHEN = 'PROCESSED_BY_KITCHEN',
  FOOD_READY = 'FOOD_READY',
  IN_DELIVERY = 'IN_DELIVERY',
  COMPLETED = 'COMPLETED',
  FINISHED = 'FINISHED',
  FAILED = 'FAILED',
  CANCELLED = 'CANCELLED',
  EARLY_CANCELLED = 'EARLY_CANCELLED'
}

export enum ORDER_STATUS_TRANSACTION {
  ALL_STATUS = 'ALL_STATUS',
  FINISHED = 'FINISHED',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
  CANCELLED = 'CANCELLED',
  VOID = 'VOID',
  EARLY_CANCELLED = 'EARLY_CANCELLED',
  IN_DELIVERY = 'IN_DELIVERY',
  FOOD_READY = 'FOOD_READY',
  PROCESSED_BY_KITCHEN = 'PROCESSED_BY_KITCHEN',
  CREATED = 'CREATED'
}

export enum ORDER_CHANNEL {
  GRAB = 'GRAB',
  GOJEK = 'GOJEK',
  SHOPEE = 'SHOPEE',
  CATERING = 'CATERING',
  FOOMA_DELIVERY = 'FOOMA_DELIVERY',
  FOOMA_PICKUP = 'FOOMA_PICKUP',
  FOOMA_TAKEAWAY = 'FOOMA_TAKEAWAY'
}

export enum ORDER_SALES_MODE {
  ALL_SALES_MODE = 'ALL_SALES_MODE',
  GOBIZ ='GOBIZ',
  GRAB = 'GRAB',
  SHOPEE = 'SHOPEE',
  FOOMA = 'FOOMA',
  CATERING = 'CATERING'
}

export enum ORDER_TYPE {
  DELIVERY = 'DELIVERY',
  PICKUP = 'PICKUP'
}