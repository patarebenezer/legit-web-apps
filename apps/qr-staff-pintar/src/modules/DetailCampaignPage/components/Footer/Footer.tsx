//* React
import React from 'react';

//* Thrid Party Imports
import dayjs from 'dayjs';

//* Components
import { Button, TextM } from '@src/components';

//* Types
import { CampaignDetailResponse } from '@src/types/campaign';

type FooterProps = {
  disabledSubmit: boolean;
  setShowBottomSheet: (value: boolean) => void;
  data: CampaignDetailResponse;
  notAvailableYet: boolean;
};

export const Footer = ({
  disabledSubmit = false,
  setShowBottomSheet,
  data,
  notAvailableYet
}: FooterProps) => {
  return (
    <div className="py-7 mb-12">
      <Button
        isDisable={disabledSubmit}
        onClick={() => setShowBottomSheet(true)}
      >
        I Have Read the Campaign
      </Button>

      {data?.isAlreadyRead && !notAvailableYet && (
        <TextM variant="scl-green/100" className="text-center mt-2">
          Confirmed at{' '}
          {data?.submitDateTime && dayjs(data?.submitDateTime)?.isValid()
            ? dayjs(data?.submitDateTime)?.format('DD MMM YYYY')
            : '-'}
        </TextM>
      )}

      {notAvailableYet && !data?.isAlreadyRead && (
        <TextM variant="white/100" className="text-center mt-2">
          The campaign is not available yet
        </TextM>
      )}

      <div className="h-8" />
    </div>
  );
};
