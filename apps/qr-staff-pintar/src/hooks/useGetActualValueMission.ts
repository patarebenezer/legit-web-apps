import { UseQueryOptions, useQuery } from '@tanstack/react-query';
import { QUERY_KEY } from '@src/api/query';
import { getActualValueMissionApi } from '@src/api/implementation';
import {
  ActualValueResponse,
  ActualValueMissionParamsType
} from '@src/types/campaign';

const useGetActualValueMission = (
  params: ActualValueMissionParamsType,
  campaignid: string,
  outletId: number,
  canFetchActualValue: boolean,
  isMission: boolean
) => {
  const campaignDetailQueryOpt: UseQueryOptions<ActualValueResponse> = {
    queryKey: [
      QUERY_KEY.ACTUAL_VALUE_MISSION,
      campaignid,
      params.listMissionIds
    ],
    queryFn: async () => getActualValueMissionApi(params, outletId),
    retry: false,
    enabled: canFetchActualValue && isMission
  };

  return useQuery<ActualValueResponse>(campaignDetailQueryOpt);
};

export default useGetActualValueMission;
