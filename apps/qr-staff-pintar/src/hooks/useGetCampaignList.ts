import {
  UseInfiniteQueryOptions,
  useInfiniteQuery
} from '@tanstack/react-query';
import { QUERY_KEY } from '@src/api/query';
import { getListCampaignApi } from '@src/api/implementation';
import { CampaignListResponse, CampaignParamsType } from '@src/types/campaign';

interface IProps {
  filterCampaignList: CampaignParamsType;
  debouncedSearch: string;
  qrcode: string;
  isReady: boolean;
}

const useGetCampaignList = (props: IProps) => {
  const { filterCampaignList, debouncedSearch, qrcode, isReady } = props;

  const campaignListQueryOpt: UseInfiniteQueryOptions<CampaignListResponse> = {
    queryKey: [
      QUERY_KEY.CAMPAIGN_LIST,
      filterCampaignList?.orderBy,
      filterCampaignList?.sortBy,
      filterCampaignList?.pageSize,
      filterCampaignList?.date,
      filterCampaignList?.qr,
      filterCampaignList?.status,
      debouncedSearch
    ],
    queryFn: async ({ pageParam = 0 }) =>
      getListCampaignApi({
        ...filterCampaignList,
        qr: qrcode,
        pageIndex: pageParam
      }),
    getNextPageParam: (lastPage) =>
      lastPage?.pageIndex + 1 < lastPage?.numberOfPages
        ? lastPage?.pageIndex + 1
        : undefined,
    retry: false,
    enabled: isReady && !!qrcode
  };

  return useInfiniteQuery<CampaignListResponse>(campaignListQueryOpt);
};

export default useGetCampaignList;
