//* React
import React from 'react';

//* Third Party Imports
import cx from 'classnames';

//* Icons
import { MdEmojiFlags } from 'react-icons/md';
import { BiSolidChevronRight } from 'react-icons/bi';

//* Components
import { RoundIndicator, TextL } from '@src/components';

//* Style
import styles from './FloatTaskCard.module.css';

type FloatTaskCardProps = {
  handleRefresh: () => void;
  isLoading: boolean;
  inCompleteTaskCount: number;
  isHidden: boolean;
  setShowModalTask: (show: boolean) => void;
};

export const FloatTaskCard = ({
  handleRefresh,
  isLoading,
  inCompleteTaskCount,
  isHidden,
  setShowModalTask
}: FloatTaskCardProps) => {
  const completedAll = inCompleteTaskCount === 0 && !isLoading;
  const inCompleteTask = inCompleteTaskCount > 0 && !isLoading;

  if (isLoading) return null;

  return (
    <div
      className={cx(
        styles['float-task-card'],
        'z-10 fixed bottom-14 left-0 right-[2px] p-[1px] bg-scl-primary-100 rounded-lg flex items-center touch-none',
        !isHidden ? '' : 'hidden'
      )}
    >
      <div
        className="z-20 p-3 bg-scl-primary-100 rounded-lg flex flex-row items-center justify-between cursor-pointer w-full touch-none"
        onClick={() => {
          handleRefresh();
          setShowModalTask(true);
        }}
      >
        <div className="flex flex-row items-center gap-x-2 relative">
          <MdEmojiFlags
            size={24}
            color="white"
            className={cx(
              !completedAll ? '' : 'rounded-full p-1 bg-scl-green-100'
            )}
          />

          <TextL variant="white/100">
            {!!inCompleteTaskCount && inCompleteTaskCount}
            {inCompleteTask
              ? ' incomplete tasks available'
              : completedAll
              ? 'Your tasks are all completed!'
              : 'No task yet, come back later!'}
            {inCompleteTask && (
              <span className="absolute -top-2 -right-2">
                <RoundIndicator />
              </span>
            )}
          </TextL>
        </div>
        <BiSolidChevronRight size={24} color="white" />
      </div>
    </div>
  );
};
