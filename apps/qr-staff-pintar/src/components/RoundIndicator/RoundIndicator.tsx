import React, { memo } from 'react';

function RoundIndicator() {
  return (
    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-monza-alpha-channel-100"></span>
  );
}

export default memo(RoundIndicator);
