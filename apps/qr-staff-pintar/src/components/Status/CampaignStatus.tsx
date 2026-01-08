//* React
import React, { memo } from 'react';

//* Constants
import { CAMPAIGN_STATUS } from '@src/constants/campaign';

//* Components
import { TextM } from '@src/components';

//* Third Party Import
import cx from 'classnames';

function CampaignStatus({ status }: { status: string | CAMPAIGN_STATUS }) {
  const isRunning = status === CAMPAIGN_STATUS.RUNNING;
  return (
    <div
      className={cx(
        'animate-pulse px-4 py-1 rounded-[20px] max-w-fit mb-[10px]',
        isRunning ? `status-${status}` : `status-${status}`
      )}
    >
      <TextM variant={isRunning ? 'scl-green/100' : 'radical-red/600'}>
        {status}
      </TextM>
    </div>
  );
}

export default memo(CampaignStatus);
