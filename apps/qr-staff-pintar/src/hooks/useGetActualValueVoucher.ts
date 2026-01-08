import { UseQueryOptions, useQuery } from '@tanstack/react-query';
import { QUERY_KEY } from '@src/api/query';
import { getActualValueVoucherApi } from '@src/api/implementation';
import {
  ActualValueVoucherParamsType,
  ActualValueResponse
} from '@src/types/campaign';

const useGetActualValueVoucher = (
  params: ActualValueVoucherParamsType,
  campaignid: string,
  outletId: number,
  canFetchActualValue: boolean,
  isVoucher: boolean
) => {
  const campaignDetailQueryOpt: UseQueryOptions<ActualValueResponse> = {
    queryKey: [
      QUERY_KEY.ACTUAL_VALUE_VOUCHER,
      campaignid,
      params.listVoucherIds
    ],
    queryFn: async () => getActualValueVoucherApi(params, outletId),
    retry: false,
    enabled: canFetchActualValue && isVoucher
  };

  return useQuery<ActualValueResponse>(campaignDetailQueryOpt);
};

export default useGetActualValueVoucher;
