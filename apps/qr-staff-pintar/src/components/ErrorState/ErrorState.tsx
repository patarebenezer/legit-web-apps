import React, { memo } from 'react';
import { Button, TextL } from '@src/components';

type ErrorStateProps = {
  onClick: () => void;
};

const ErrorState = ({ onClick }: ErrorStateProps) => {
  return (
    <div className="flex flex-col items-center justify-center h-96">
      <div className="flex flex-col items-center justify-center gap-y-1 mb-4">
        <TextL type="bold" variant="white/100" className="text-center px-6">
          Apparently, the service is temporarily unavailable
        </TextL>
        <TextL variant="white/60" className="text-center px-6">
          Due to heavy traffic, our service is experiencing some issues. Please
          try again later
        </TextL>
      </div>
      <Button
        isFitScreen={false}
        size="large"
        onClick={onClick}
        className="px-9"
      >
        Try again
      </Button>
    </div>
  );
};

export default memo(ErrorState);
