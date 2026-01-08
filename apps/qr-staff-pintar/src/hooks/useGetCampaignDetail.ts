import { UseQueryOptions, useQuery } from '@tanstack/react-query';
import { QUERY_KEY } from '@src/api/query';
import { geDetailCampaignApi } from '@src/api/implementation';
import {
  CampaignDetailResponse,
  DetailCampaignParamsType
} from '@src/types/campaign';

const useGetCampaignDetail = (params: DetailCampaignParamsType) => {
  const { outletQr, outletId, deviceId, date, id } = params;
  const campaignDetailQueryOpt: UseQueryOptions<CampaignDetailResponse> = {
    queryKey: [
      QUERY_KEY.TASK_LIST_IN_PROGRESS,
      outletQr,
      outletId,
      deviceId,
      date,
      id
    ],
    queryFn: async () => geDetailCampaignApi(params),
    retry: false,
    enabled: !!outletQr && !!outletId && !!deviceId && !!date && !!id
  };

  return useQuery<CampaignDetailResponse>(campaignDetailQueryOpt);
};

export default useGetCampaignDetail;
