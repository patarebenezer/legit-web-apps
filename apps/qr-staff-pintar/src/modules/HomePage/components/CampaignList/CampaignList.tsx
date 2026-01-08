//* React
import React from 'react';

//* Icons
import { BiSolidChevronRight, BiUpArrowAlt } from 'react-icons/bi';

//* Third Party Imports
import dayjs from 'dayjs';

//* Components
import {
  Button,
  CampaignStatus,
  LoadingBar,
  TextL,
  TextM,
  ErrorState
} from '@src/components';

//* Utils
import { CAMPAIGN_STATUS } from '@src/constants/campaign';
import { CampaignItem, CampaignListResponse } from '@src/types/campaign';

type CampaignCardProps = {
  isLoadingMore: boolean;
  hasNextPageCampaignList: boolean;
  isError: boolean;
  handleRefresh: () => void;
  onScrollToTop: () => void;
  campaignList: CampaignListResponse;
  onNavigateToDetail: (id: string) => void;
  isLoading: boolean;
};

export const CampaignList = ({
  isLoadingMore,
  hasNextPageCampaignList,
  isError = false,
  handleRefresh,
  onScrollToTop,
  campaignList,
  onNavigateToDetail,
  isLoading
}: CampaignCardProps) => {
  const isViewBackToTopCampaign =
    campaignList?.data?.length > 4 &&
    !hasNextPageCampaignList &&
    !isLoadingMore;

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center my-8">
        <div className="w-96">
          <LoadingBar />
        </div>
      </div>
    );
  }

  if (isError) {
    return <ErrorState onClick={handleRefresh} />;
  }

  if (!campaignList?.data?.length) {
    return (
      <div className="flex flex-col items-center justify-center my-40 gap-y-1">
        <TextL variant="white/100" type="medium">
          There is no campaign available
        </TextL>
        <TextM variant="white/60" type="medium">
          Please try a different search, date and/or status
        </TextM>
      </div>
    );
  }

  return campaignList?.data?.map((item: CampaignItem, index: number) => (
    <div key={index + 1}>
      <div
        onClick={() => onNavigateToDetail(item?.id)}
        className="p-4 list-campaign cursor-pointer rounded-[16px] flex flex-row justify-between items-center mb-4"
      >
        <div>
          <CampaignStatus status={item?.status as CAMPAIGN_STATUS} />
          <TextL variant="white/100" type="bold" className="mb-[10px]">
            {item?.campaignName}
          </TextL>
          <TextM variant="white/80">
            {dayjs(item?.startDate)?.isValid() &&
            dayjs(item?.endDate)?.isValid()
              ? dayjs(item?.startDate)?.format('D MMM YYYY') +
                ' - ' +
                dayjs(item?.endDate)?.format('D MMM YYYY')
              : '-'}
          </TextM>
        </div>

        <div>
          <BiSolidChevronRight size={24} color="white" />
        </div>
      </div>

      {index + 1 === campaignList?.data?.length && (
        <div className="flex flex-col justify-center">
          {isLoadingMore && hasNextPageCampaignList && (
            <TextL
              variant="white/80"
              type="bold"
              className="text-center mt-3 mb-5"
            >
              Loading more campaigns...
            </TextL>
          )}
          {isViewBackToTopCampaign && (
            <Button
              className="bg-white-5 px-2 w-fit mx-auto mt-0 mb-10"
              isFitScreen={false}
              isCenter
              onClick={onScrollToTop}
              rightIcon={<BiUpArrowAlt size={20} color="white" />}
            >
              Back to top
            </Button>
          )}

          <div className="p-20" />
        </div>
      )}
    </div>
  ));
};
