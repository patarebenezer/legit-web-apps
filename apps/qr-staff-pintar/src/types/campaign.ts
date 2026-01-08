import { ApiCallback } from './api';
import { CAMPAIGN_STATUS, CAMPAIGN_TYPE } from '@src/constants/campaign';

export type CampaignParamsType = {
  search: string;
  orderBy: string;
  sortBy: string;
  pageSize: number;
  pageIndex: number;
  date: string;
  qr: string;
  status: string;
};

export type ActualValueMissionParamsType = {
  listMissionIds: string[];
  startDate: string;
  endDate: string;
};

export type ActualValueVoucherParamsType = {
  listVoucherIds: string[];
  startDate: string;
  endDate: string;
};

export type DetailCampaignParamsType = {
  id: string;
  deviceId: string;
  outletQr: string;
  date: string;
  outletId: number;
};

export type SubmitCampaignParamsType = {
  outletQr: string;
  campaignId: string;
  staffName: string;
  staffEmail: string;
  deviceId: string;
};

export type CampaignItem = {
  id: string;
  campaignName: string;
  startDate: string;
  endDate: string;
  status: CAMPAIGN_STATUS;
};

export interface CampaignListResponse extends ApiCallback {
  brands: string[];
  outlet: {
    outletId: number;
    outletName: string;
  };
  data: CampaignItem[];
  total: number;
  pageIndex: number;
  numberOfPages: number;
}

export interface CampaignDetailResponse {
  id: string;
  campaignName: string;
  campaignProgram: CAMPAIGN_TYPE;
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
  shift1: boolean;
  shift2: boolean;
  schemaDetail: string;
  scriptSelling: string;
  vouchers:
    | {
        id: number;
        voucherName: string;
        voucherId: string;
      }[]
    | null;
  missions:
    | {
        id: number;
        missionName: string;
        missionId: string;
      }[]
    | null;
  currentValueForCampaign: number;
  campaignTarget: number;
  outlets: {
    id: string;
    outletId: number;
    outletName: string;
    outletCode: string;
  }[];
  brands: {
    id: string;
    brandId: number;
    brandName: string;
  }[];
  campaignDays: {
    id: string;
    dayName: string;
    dayId: number;
  }[];
  referenceIds: string[];
  references: string[];
  isAlreadyRead: boolean;
  isActive: boolean;
  isDraft: boolean;
  status: string;
  submitDateTime: string | null;
  isDisableButton: boolean;
}

export type ActualValueResponse = {
  data: number;
};
