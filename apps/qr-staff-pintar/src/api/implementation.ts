import {
  ActualValueMissionParamsType,
  ActualValueResponse,
  ActualValueVoucherParamsType,
  CampaignDetailResponse,
  CampaignListResponse,
  CampaignParamsType,
  DetailCampaignParamsType,
  SubmitCampaignParamsType
} from '@src/types/campaign';
import { TaskListResponse, TaskParamsType } from '@src/types/task';
import { ENDPOINT } from './endpoint';
import { httpClient } from './httpClient';

export const getListCampaignApi = async (
  params: CampaignParamsType
): Promise<CampaignListResponse> => {
  return await httpClient.post(ENDPOINT.LIST_CAMPAIGN, params);
};

export const geDetailCampaignApi = async (
  params: DetailCampaignParamsType
): Promise<CampaignDetailResponse> => {
  return await httpClient.post(ENDPOINT.DETAIL_CAMPAIGN, params);
};

export const getActualValueMissionApi = async (
  params: ActualValueMissionParamsType,
  outletId: number
): Promise<ActualValueResponse> => {
  return await httpClient.post(
    `${ENDPOINT.MISSION_USED}/${outletId}/getTheNumberOfParticipation`,
    params
  );
};

export const getActualValueVoucherApi = async (
  params: ActualValueVoucherParamsType,
  outletId: number
): Promise<ActualValueResponse> => {
  return await httpClient.post(
    `${ENDPOINT.VOUCHER_USED}/${outletId}/getTheNumberOfVouchersUsed`,
    params
  );
};

export const submitTrackingApi = async (
  params: SubmitCampaignParamsType
): Promise<never> => {
  return await httpClient.post(ENDPOINT.SUBMIT_READ_CAMPAIGN, params);
};

export const getListTaskApiInProgress = async (
  params: TaskParamsType,
  outletId: number
): Promise<TaskListResponse> => {
  return await httpClient.post(
    `${ENDPOINT.LIST_TASK}/${outletId}/inProgress?pageSize=${params.pageSize}&pageIndex=${params.pageIndex}`
  );
};

export const getListTaskApiCompleted = async (
  params: TaskParamsType,
  outletId: number
): Promise<TaskListResponse> => {
  return await httpClient.post(
    `${ENDPOINT.LIST_TASK}/${outletId}/completed?pageSize=${params.pageSize}&pageIndex=${params.pageIndex}`
  );
};
