//* React
import React from 'react';

//* Icons
import { BiSolidChevronDown } from 'react-icons/bi';

//* Third Party Imports
import dayjs from 'dayjs';
import cx from 'classnames';

//* Styles
import styles from './FilterHeader.module.css';

//* Components
import { TextM } from '@src/components';

//* Utils
import { CampaignParamsType } from '@src/types/campaign';

type FilterHeaderProps = {
  filterCampaignList: CampaignParamsType;
  setShowModalCalendar: (show: boolean) => void;
  setShowModalFilter: (show: boolean) => void;
  isLoading: boolean;
};

export const FilterHeader = ({
  filterCampaignList,
  setShowModalCalendar,
  setShowModalFilter,
  isLoading
}: FilterHeaderProps) => {
  return (
    <div className="mt-6 flex flex-row gap-4 mb-[24px]">
      <div
        onClick={() => {
          if (!isLoading) {
            setShowModalCalendar(true);
          }
        }}
        className={cx(
          'flex flex-row items-center content-center py-2 px-4 rounded-xl max-w-fit gap-2',
          styles['filter-date']
        )}
      >
        <TextM variant="scl-green/100" type="medium">
          {dayjs(filterCampaignList?.date)?.isValid() &&
            dayjs(filterCampaignList?.date)?.format('DD MMM YYYY')}
        </TextM>
        <BiSolidChevronDown color="gray" />
      </div>
      <div
        onClick={() => {
          if (!isLoading) {
            setShowModalFilter(true);
          }
        }}
        className={cx(
          styles['filter-status'],
          'flex flex-row items-center content-center py-2 px-4 rounded-xl max-w-fit gap-2',
          filterCampaignList?.status !== '' && 'active'
        )}
      >
        <TextM variant="white/80" type="medium">
          {filterCampaignList?.status || 'All Status'}
        </TextM>
        <BiSolidChevronDown color="gray" />
      </div>
    </div>
  );
};
