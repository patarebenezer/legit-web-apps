export const API_VERSION = {
  V1: '/api/outlet/v1',
  general: '/api/v1/'
};

export const ENDPOINT = {
  LIST_CAMPAIGN: `${API_VERSION.V1}/outlet-campaign/campaign/inquireListCampaign`,
  DETAIL_CAMPAIGN: `${API_VERSION.V1}/outlet-campaign/campaign/show`,
  SUBMIT_READ_CAMPAIGN: `${API_VERSION.V1}/outlet-campaign/tracking-qr/campaign/staff`,
  LIST_TASK: `${API_VERSION.V1}/outlet-campaign/pwa/task/outlet`,
  VOUCHER_USED: `${API_VERSION.general}/pwa/voucher/outlet`,
  MISSION_USED: `${API_VERSION.general}/pwa/mission/outlet`
};
