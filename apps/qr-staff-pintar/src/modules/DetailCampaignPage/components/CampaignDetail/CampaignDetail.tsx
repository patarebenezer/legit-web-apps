//* React
import React, { useMemo } from 'react';

//* Thrid Party Imports
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
dayjs.extend(customParseFormat);
import cx from 'classnames';
import ProgressBar from '@ramonak/react-progress-bar';

//* Components
import { CampaignStatus, TextL, TextM } from '@src/components';

//* Utils
import { CAMPAIGN_STATUS, CAMPAIGN_TYPE } from '@src/constants/campaign';
import { CampaignDetailResponse } from '@src/types/campaign';

type CampaignDetailTypes = {
  data: CampaignDetailResponse;
  actualValue: number;
};

export const CampaignDetail = ({ data, actualValue }: CampaignDetailTypes) => {
  //* Variables
  const isCompleted = actualValue >= data?.campaignTarget ?? false;
  const leftValue = data?.campaignTarget - actualValue;
  const showProgress =
    data?.campaignProgram !== CAMPAIGN_TYPE.NO_PROGRAM &&
    data?.campaignTarget !== 0;

  const isHasVelueTarget =
    (actualValue !== undefined || actualValue !== null) &&
    (data?.campaignTarget !== undefined || data?.campaignTarget !== null);

  const vouchers = data?.vouchers?.map((item) => {
    return {
      id: item?.id,
      name: item?.voucherName
    };
  });

  const missions = data?.missions?.map((item) => {
    return {
      id: item?.id,
      name: item?.missionName
    };
  });

  const programList =
    data?.campaignProgram === CAMPAIGN_TYPE.MISSION ? missions : vouchers;

  const progress = useMemo(() => {
    return (current: number, target: number) => {
      const percentage = (current / target) * 100;
      return Number(percentage);
    };
  }, []);

  return (
    <>
      <div className="cursor-default p-[16px] list-campaign rounded-[16px] justify-between items-center mt-6">
        <CampaignStatus status={data?.status as CAMPAIGN_STATUS} />

        <div className="mt-4 border-b pb-4 border-white-12 mb-4">
          <TextM variant="white/80" className="mb-2">
            Campaign Name
          </TextM>

          <TextL variant="white/100" type="bold" className="mb-4">
            {data?.campaignName || '-'}
          </TextL>
        </div>

        <div className="mb-6">
          <TextM variant="white/80" className="mb-2">
            Scheme Detail
          </TextM>
          <TextM
            variant="white/100"
            type="medium"
            className="mb-3 text-justify"
          >
            {data?.schemaDetail ? (
              <div dangerouslySetInnerHTML={{ __html: data?.schemaDetail }} />
            ) : (
              '-'
            )}
          </TextM>
        </div>

        <div>
          <TextM variant="white/80" className="mb-2">
            Script selling
          </TextM>
          <TextM
            variant="white/100"
            type="medium"
            className="mb-3 text-justify"
          >
            {data?.scriptSelling ? (
              <div dangerouslySetInnerHTML={{ __html: data?.scriptSelling }} />
            ) : (
              '-'
            )}
          </TextM>
        </div>
      </div>

      <div className="cursor-default p-[16px] list-campaign rounded-[16px] justify-between items-center mt-6">
        {data?.campaignProgram !== CAMPAIGN_TYPE.NO_PROGRAM && (
          <div className="mb-6">
            <TextM variant="white/80" className="mb-2">
              From{' '}
              {data?.campaignProgram === CAMPAIGN_TYPE.MISSION
                ? 'Mission'
                : 'Voucher'}
            </TextM>
            <div className="flex flex-row flex-wrap gap-2">
              {programList?.map?.(
                (item: { id: string | number; name: string }) => {
                  return (
                    <div
                      key={item.id}
                      className={cx('px-2 py-1 rounded-2xl bg-white-5 w-fit')}
                    >
                      <TextM
                        variant={
                          data?.campaignProgram === CAMPAIGN_TYPE.MISSION
                            ? 'white/80'
                            : 'electric-violet/400'
                        }
                      >
                        {item.name}
                      </TextM>
                    </div>
                  );
                }
              ) ?? <TextM variant="white/80">-</TextM>}
            </div>
          </div>
        )}

        {showProgress && (
          <div className="mb-6">
            <TextM variant="white/80" className="mb-2">
              {data?.campaignProgram === CAMPAIGN_TYPE.MISSION
                ? 'Participations'
                : 'Usage'}
            </TextM>

            <ProgressBar
              completed={progress(actualValue, data?.campaignTarget)}
              height="8px"
              bgColor="rgba(34, 195, 145, 1)"
              customLabel=" "
              barContainerClassName="bg-white-5 rounded-full my-1"
            />

            {isHasVelueTarget && (
              <div className="flex flex-row justify-between">
                <TextM variant="white/60" type="medium">
                  {Number(actualValue)?.toLocaleString('id-ID')} /{' '}
                  {Number(data?.campaignTarget)?.toLocaleString('id-ID')}
                </TextM>
                <TextM
                  type="bold"
                  variant={
                    isCompleted ? 'scl-green/100' : 'red-monza-tint-shades/300'
                  }
                >
                  {isCompleted
                    ? 'Great job!'
                    : Number(leftValue)?.toLocaleString('id-ID') + ' left!'}
                </TextM>
              </div>
            )}
          </div>
        )}

        <div>
          <TextM variant="white/80" className="mb-2">
            Period
          </TextM>
          <TextM
            variant="white/100"
            type="medium"
            className="marker:max-w-[390px] text-justify flex-container"
          >
            {dayjs(data?.startDate)?.isValid() &&
              dayjs(data?.startDate)?.format('DD MMMM YYYY')}

            {dayjs('1/1/1 ' + data?.startTime).isValid() &&
              ' ' + dayjs('1/1/1 ' + data?.startTime).format('HH:mm') + ' WIB'}

            <span className="break-span"> - </span>

            {dayjs(data?.endDate)?.isValid() &&
              dayjs(data?.endDate)?.format('DD MMMM YYYY')}

            {dayjs('1/1/1 ' + data?.endTime).isValid() &&
              ' ' + dayjs('1/1/1 ' + data?.endTime).format('HH:mm') + ' WIB'}
          </TextM>
        </div>
      </div>
    </>
  );
};
