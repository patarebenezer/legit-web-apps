import { ApiCallback } from './ApiType';
import { ORDER_SALES_MODE, ORDER_STATUS_TRANSACTION } from './OrdersType';

export type ReportOutletActivityParamsType = {
  companyCode: string;
  brandIds: number[];
  search: string;
  sort: string;
  isAccesible: boolean;
  limit: number;
  offset: number;
};

export type ReportOutletSummaryParamsType = {
  companyCode: string;
  brandIds: number[];
  outletName: string;
};

export type ReportOOSParamsType = {
  companyCode: string;
  brandIds: number[];
  outletCodes: string[];
  startDate: string;
  endDate: string;
  limit: number;
  offset: number;
};

export type ReportOOSDetailParamsType = {
  companyCode: string;
  brandIds: string;
  outletCodes: string;
  startDate: string;
  endDate: string;
  limit: number;
  offset: number;
};

export type ReportTransactionParamsType = {
  companyCode: string;
  brandIds?: string;
  outletCodes?: string;
  status?: string;
  salesModes?: string;
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
  limit: number;
  offset: number;
};

export type ReportRatingParamsType = {
  company_code: string;
  platform_code: string[];
  brand_code: string[];
  outlet_code: string[];
  start_date: string;
  end_date: string;
};

export type ReportOutletActivityData = {
  brandId: number;
  brandName: string;
  outletId: number;
  outletName: string;
  menuOos: number;
  variantOos: number;
  gojekReceivedOrder: number;
  gojekTotalOrder: number;
  gojekCancelledOrder: number;
  gojekFailedOrder: number;
  grabReceivedOrder: number;
  grabTotalOrder: number;
  grabCancelledOrder: number;
  grabFailedOrder: number;
  avgProcessing: number;
};

export type ReportOutletActivityPayload = {
  data: ReportOutletActivityData[];
  totalRecords: number;
  totalRecordsFiltered: number;
};

export type ReportOutletSummaryData = {
  totalGrossSales: number;
  totalOrder: number;
  totalOosMenu: number;
  totalOosVariant: number;
  totalCancelledOrder: number;
  totalFailedOrder: number;
  totalNetSales: number;
};

export type ReportOOSData = {
  outletName: string;
  brandName: string;
  date: string;
  oosMenu: number;
  oosVariant: number;
};

export type ReportOOSDetailData = {
  oosDate: string;
  oosTime: string;
  oosBy?: string;
  brand: string;
  outlet: string;
  type?: string;
  name: string;
  activeDate?: string;
  activeTime?: string;
  activeBy?: string;
  category?: string;
  remark?: string;
};

export type ReportTransactionData = {
  timestamp: string;
  companyCode: string;
  companyName: string;
  brand: string;
  orderId: string;
  orderIdExternal: string;
  outletName: string;
  totalAmount: number;
  discount: number;
  netSales: number;
  paymentMethod?: string;
  cashier?: string;
  customerName?: string;
  orderNumber?: string;
  channel: ORDER_SALES_MODE;
  status: ORDER_STATUS_TRANSACTION;
  mobileNumber?: string;
};

export type ReportRatingData = {
  company_name: string;
  brand_name: string;
  outlet_name: string;
  outlet_code: string;
  platform_name: string;
  rating_date: string;
  customer_name: string;
  rating_score: number;
  rating_description: string;
  menu?: string;
  intent_label?: string;
  sentiment_label?: string;
  language?: string;
};

export type ReportRatingPayload = {
  report_data: ReportRatingData[];
};

export interface ReportOutletActivityResponseType extends ApiCallback {
  payload: ReportOutletActivityPayload;
}

export interface ReportOutletSummaryResponseType extends ApiCallback {
  payload: ReportOutletSummaryData;
}
export interface ReportOOSResponseType {
  data: ReportOOSData[];
  totalRecords: number;
  totalRecordsFiltered: number;
}

export interface ReportOOSDetailResponseType {
  data: ReportOOSDetailData[];
  totalRecords: number;
  totalRecordsFiltered: number;
}

export interface ReportTransactionResponseType {
  totalRecords: number;
  totalRecordsFiltered: number;
  data?: ReportTransactionData[];
  totalTransaction: number;
  successOriginal?: number;
  successNet?: number;
  successNumber?: number;
  lossOriginal?: number;
  lossNet?: number;
  lossNumber?: number;
}

export interface ReportRatingResponseType extends ApiCallback {
  payload: ReportRatingPayload;
}
