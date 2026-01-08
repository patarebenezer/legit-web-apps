import { ApiCallback } from './ApiType';

export type GetListBrandRatingParamsType = {
  companyCode: string;
  platformCode: string;
  limit: number;
  offset: number;
  q: string;
};

export type GetBrandPieChartParamsType = {
  platform_code: string;
  company_code: string;
  brand_code: string;
};

export type GetListOutletRatingParamsType = {
  companyCode: string;
  platformCode: string;
  brandCode: string;
  limit: number;
  offset: number;
  q: string;
};

export type DownloadCommentDataParamsType = {
  platform_code: string;
  company_code: string;
  brand_code: string;
  outlet_code?: string;
  start_date?: string;
  end_date?: string;
  fileType: string;
};

export type GetCommentDataParamsType = {
  platform_code: string;
  company_code: string;
  brand_code: string;
  outlet_code?: string;
  start_date?: string;
  end_date?: string;
};

export type GetLinePlotDataParamsType = {
  platform_code: string;
  company_code: string;
  brand_code: string;
  outlet_code?: string;
  start_date?: string;
  end_date?: string;
};

export type GetHeaderDataParamsType = {
  platform_code: string;
  company_code: string;
  brand_code: string;
  outlet_code: string;
};

export enum PLATFORM_CODE {
  GJK = 'GJK',
  GRB = 'GRB',
  SHP = 'SHP'
}

export type ListBrandRatingData = {
  brandCode: string;
  brandName: string;
  brandLogo?: string;
  totalOutlet: number;
  ratingHeader?: number;
  totalHeader?: number;
  ratingComment?: number;
  totalComment?: number;
};

export type SchedulePayload = {
  schedule: {
    id: string;
    started_at: string;
  }[];
};

export type BrandPieChartPayload = {
  piechart_data: { x: string; y: number }[];
};

export type ListOutletRatingData = {
  latestUpdated: string;
  outletCode: string;
  outeltName: string;
  ratingHeader?: number;
  totalHeader?: number;
  ratingComment?: number;
  totalComment?: number;
};

export type HeaderData = {
  id: string;
  schedule_id: string;
  platform_code: string;
  company_code: string;
  brand_code: string;
  outlet_code: string;
  header_rating: number;
  header_total: number;
  created_at: string;
};

export type HeaderDataPayload = {
  header_data: HeaderData[];
};

export type CommentData = {
  id: string;
  schedule_id: string;
  platform_code: string;
  platform_name: string;
  company_code: string;
  company_name: string;
  brand_code: string;
  brand_name: string;
  outlet_code: string;
  outlet_name: string;
  review_name: string;
  review_user: string;
  review_rating: number;
  review_comment: string;
  review_order: string;
  review_timestamp: string;
  created_at: string;
  language: string;
  sentiment_label: string;
  intent_label: string;
};

export type CommentDataPayload = {
  comment_data: CommentData[];
};

export type LinePlotData = {
  x: string;
  y: number;
};

export type LinePlotPayload = {
  lineplot_data: LinePlotData[];
};
export interface GetListBrandRatingResponseType {
  totalRecords: number;
  totalRecordsFiltered: number;
  data: ListBrandRatingData[];
}

export interface GetSchedulePlatformRatingResponseType extends ApiCallback {
  payload: SchedulePayload;
}

export interface GetBrandPieChartResponseType extends ApiCallback {
  payload: BrandPieChartPayload;
}

export interface GetListOutletRatingResponseType {
  totalRecords: number;
  totalRecordsFiltered: number;
  data: ListOutletRatingData[];
}

export interface GetHeaderDataResponseType extends ApiCallback {
  payload: HeaderDataPayload;
}

export interface GetCommentDataResponseType extends ApiCallback {
  payload: CommentDataPayload;
}
export interface GetLinePlotDataResponseType extends ApiCallback {
  payload: LinePlotPayload;
}
