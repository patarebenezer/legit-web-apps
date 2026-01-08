//* React
import React, { useEffect, useMemo, useRef, useState } from 'react';

//* Third Party Imports
import { InfiniteData, QueryObserverResult } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { Tab, TabList, TabPanel, Tabs } from 'react-tabs';
import cx from 'classnames';
import ProgressBar from '@ramonak/react-progress-bar';
import PullToRefresh from 'react-simple-pull-to-refresh';
import { useInView } from 'react-intersection-observer';

//* Icons
import { IoRepeat } from 'react-icons/io5';
import { MdOutlineTimer, MdEmojiFlags } from 'react-icons/md';
import { BiUpArrowAlt } from 'react-icons/bi';

//* Types
import { TaskItem, TaskListResponse } from '@src/types/task';

//* Components
import {
  Button,
  ErrorState,
  BottomModal,
  LoadingBar,
  RoundIndicator,
  TextLL,
  TextL,
  TextM
} from '@src/components';

type ModalTaskProps = {
  taskListInprogress: TaskListResponse;
  taskListCompleted: TaskListResponse;
  showModalTask: boolean;
  isError: boolean;
  onDismissModalTask: () => void;
  handleRefreshInprogress: () => Promise<
    QueryObserverResult<InfiniteData<TaskListResponse>, unknown>
  >;
  handleRefreshCompleted: () => Promise<
    QueryObserverResult<InfiniteData<TaskListResponse>, unknown>
  >;
  isLoading: boolean;
  fetchNextPageInProgressTaskList: () => Promise<
    QueryObserverResult<InfiniteData<TaskListResponse>, unknown>
  >;
  hasNextPageInProgressTaskList: boolean;
  isFetchingNextPageInProgressTaskList: boolean;
  fetchNextPageCompletedTaskList: () => Promise<
    QueryObserverResult<InfiniteData<TaskListResponse>, unknown>
  >;
  hasNextPageCompletedTaskList: boolean;
  isFetchingNextPageCompletedTaskList: boolean;
};

export const ModalTask = ({
  taskListInprogress,
  taskListCompleted,
  showModalTask,
  isError = false,
  onDismissModalTask,
  handleRefreshInprogress,
  handleRefreshCompleted,
  isLoading,
  fetchNextPageInProgressTaskList,
  hasNextPageInProgressTaskList,
  isFetchingNextPageInProgressTaskList,
  fetchNextPageCompletedTaskList,
  hasNextPageCompletedTaskList,
  isFetchingNextPageCompletedTaskList
}: ModalTaskProps) => {
  //* Ref
  const toTop = useRef(null);

  //* State
  const { ref: bottomOfListRef, inView: isViewBottomOfList } = useInView();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isRefreshPullTask, setIsRefreshPullTask] = useState(false);

  const inProgressLength = taskListInprogress?.data?.length ?? 0;
  const completedLength = taskListCompleted?.data?.length ?? 0;

  const isCanFetchMoreInProgress =
    taskListInprogress.pageIndex + 1 < taskListInprogress.numberOfPages;

  const isCanFetchMoreCompleted =
    taskListCompleted.pageIndex + 1 < taskListCompleted.numberOfPages;

  const isLoadingMoreInProgress =
    isFetchingNextPageInProgressTaskList && selectedIndex === 0;

  const isLoadingMoreCompleted =
    isFetchingNextPageCompletedTaskList && selectedIndex === 1;

  const isViewBackToTopInProgress =
    inProgressLength > 4 &&
    !isCanFetchMoreInProgress &&
    !isLoadingMoreInProgress;

  const isViewBackToTopCompleted =
    completedLength > 4 && !isCanFetchMoreCompleted && !isLoadingMoreCompleted;

  const scrollToTop = () => {
    (toTop.current as any)?.scrollIntoView({ behavior: 'smooth' });
  };

  //* Infinite Scroll
  useEffect(() => {
    if (
      isViewBottomOfList &&
      selectedIndex === 0 &&
      hasNextPageInProgressTaskList
    ) {
      fetchNextPageInProgressTaskList();
    }
  }, [
    fetchNextPageInProgressTaskList,
    isViewBottomOfList,
    selectedIndex,
    hasNextPageInProgressTaskList
  ]);

  useEffect(() => {
    if (
      isViewBottomOfList &&
      selectedIndex === 1 &&
      hasNextPageCompletedTaskList
    ) {
      fetchNextPageCompletedTaskList();
    }
  }, [
    fetchNextPageCompletedTaskList,
    isViewBottomOfList,
    selectedIndex,
    hasNextPageCompletedTaskList
  ]);

  useEffect(() => {
    const fetchData = async () => {
      if (!isLoading && showModalTask) {
        try {
          if (selectedIndex === 0) {
            await handleRefreshInprogress();
          } else if (selectedIndex === 1) {
            await handleRefreshCompleted();
          }
        } catch (error) {}
      }
    };
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedIndex]);

  const progress = useMemo(() => {
    return (current: number, target: number) => {
      const percentage = (current / target) * 100;
      return percentage;
    };
  }, []);

  const TaskCard = ({
    item,
    length,
    isCompleted = false,
    isLast = false
  }: {
    item: TaskItem;
    length: number;
    isCompleted?: boolean;
    isLast: boolean;
  }) =>
    useMemo(() => {
      const isEnded = dayjs(item?.endDate).diff(dayjs()) < 0 ?? false;

      const completedDoneAt =
        isCompleted && !!item?.doneAt && dayjs(item?.doneAt)?.isValid();

      const inProgressEndDate =
        !isCompleted &&
        !isEnded &&
        !item?.doneAt &&
        !!item?.endDate &&
        dayjs(item?.endDate)?.isValid();

      const showEnded = isEnded && !item?.doneAt;
      const showInprogress =
        !item?.doneAt && !!item?.endDate && dayjs(item?.endDate).isValid();
      const showDoneAt = !!item?.doneAt && dayjs(item?.doneAt)?.isValid();

      const leftValue = item?.totalTarget - item?.currentValue;

      return (
        <div
          className={cx(
            'p-4 list-campaign rounded-xl mx-7',
            isLast && length <= 3 ? 'mb-36' : 'mb-4'
          )}
        >
          <div className="flex flex-row justify-between items-center mb-4">
            <div className="flex flex-row gap-x-1 items-center bg-white-5 rounded-3xl  px-3 py-[2px] w-fit">
              <MdOutlineTimer color="white" />

              {isCompleted && isEnded && !item?.doneAt ? (
                <TextM variant="white/100">Ended</TextM>
              ) : null}

              <div className="flex gap-x-1">
                {completedDoneAt ? (
                  <TextM variant="white/100">Done at </TextM>
                ) : inProgressEndDate ? (
                  <TextM variant="white/100">Ends </TextM>
                ) : null}

                <TextM variant="white/100" type="bold">
                  {showEnded
                    ? ''
                    : showInprogress
                    ? dayjs(item?.endDate)?.format('D MMM YYYY')
                    : showDoneAt
                    ? dayjs(item?.doneAt)?.format('D MMM YYYY')
                    : '-'}
                </TextM>
              </div>
            </div>

            {isEnded && (
              <MdEmojiFlags
                size={24}
                color="white"
                className="rounded-full p-1 bg-scl-green-100"
              />
            )}
          </div>

          <div className="flex flex-col gap-y-2">
            <TextL variant="white/100" type="medium">
              {item?.taskName}
            </TextL>
            {!!item?.repeat && (
              <div className="flex items-center">
                <IoRepeat size={14} color="white" />
                <TextM variant="white/80" className="ml-1">
                  {item?.repeat}
                </TextM>
              </div>
            )}

            <TextM variant="white/80">
              {item?.kpiType === 'FREQUENCY' ? (
                <>from total transactions (qty)</>
              ) : (
                <>from total sales (Rp)</>
              )}
            </TextM>
          </div>

          <ProgressBar
            completed={progress(item?.currentValue, item?.totalTarget)}
            height="8px"
            bgColor="rgba(34, 195, 145, 1)"
            customLabel=" "
            barContainerClassName="bg-white-5 rounded-full my-1"
            // animateOnRender={showModalTask && !!list.length}
          />

          {item?.currentValue !== undefined &&
          item?.totalTarget !== undefined ? (
            <div className="flex flex-row justify-between">
              <TextM variant="white/60" type="medium">
                {Number(item?.currentValue)?.toLocaleString('id-ID')} /{' '}
                {Number(item?.totalTarget)?.toLocaleString('id-ID')}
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
          ) : null}

          {isCompleted && (
            <div className="mt-3 bg-white-5 px-4 py-2 rounded-md">
              <TextL variant="white/100">
                Thank you for being such a valuable part for the company!
              </TextL>
            </div>
          )}
        </div>
      );
    }, [item, isCompleted, isLast, length]);

  const EmptyTaskText = ({ inProgress = false }: { inProgress?: boolean }) => {
    if (isLoading) return null;

    return (
      <div className="flex flex-col items-center justify-center h-96">
        <div className="flex flex-col items-center justify-center gap-y-1 mb-4">
          <TextL type="bold" variant="white/100" className="text-center px-6">
            {inProgress
              ? 'Kudos, Your tasks are all completed!'
              : 'No tasks completed so far. Time to get moving!'}
          </TextL>
          <TextL variant="white/60" className="text-center px-6">
            {inProgress
              ? 'See you on next tasks!'
              : 'View the progress of your tasks in the "In Progress" section.'}
          </TextL>
        </div>
        {inProgress && (
          <Button
            isFitScreen={false}
            size="small"
            onClick={() => setSelectedIndex(1)}
          >
            See Completed Tasks
          </Button>
        )}
      </div>
    );
  };

  return (
    <BottomModal
      open={showModalTask}
      onDismiss={onDismissModalTask}
      isFullScreen
      header={
        <TextLL type="bold" variant="white/100">
          Tasks
        </TextLL>
      }
    >
      <div className="flex flex-col flex-1">
        <div className="bg-fooma-primary w-full h-8 absolute z-50" />
        <Tabs
          selectedIndex={selectedIndex}
          onSelect={(index) => setSelectedIndex(index)}
        >
          <TabList className="flex flex-row gap-x-9 left-7 absolute bg-fooma-primary z-50 ">
            <Tab
              onClick={() => setSelectedIndex(0)}
              className="relative cursor-pointer"
            >
              {!!inProgressLength && (
                <span className="absolute flex h-2 w-2 -right-3">
                  <RoundIndicator />
                </span>
              )}
              <TextM
                type="medium"
                variant={selectedIndex === 0 ? 'dandelion/500' : 'white/100'}
              >
                IN PROGRESS
              </TextM>
            </Tab>
            <Tab
              onClick={() => setSelectedIndex(1)}
              className="relative cursor-pointer"
            >
              {!!completedLength && (
                <span className="absolute flex h-2 w-2 -right-3">
                  <RoundIndicator />
                </span>
              )}
              <TextM
                type="medium"
                variant={selectedIndex === 1 ? 'dandelion/500' : 'white/100'}
              >
                COMPLETED
              </TextM>
            </Tab>
          </TabList>

          <TabPanel>
            {(isLoading && !isRefreshPullTask && !isLoadingMoreInProgress) ||
            (isLoading && !inProgressLength) ? (
              <div className="flex flex-col items-center justify-center my-8">
                <div className="w-96">
                  <LoadingBar />
                </div>
              </div>
            ) : isError ? (
              <ErrorState onClick={handleRefreshInprogress} />
            ) : (
              <>
                <PullToRefresh
                  onRefresh={async () => {
                    setIsRefreshPullTask(true);
                    await handleRefreshInprogress();
                    setIsRefreshPullTask(false);
                  }}
                  className={
                    isViewBottomOfList && isViewBackToTopInProgress
                      ? ''
                      : 'mt-12'
                  }
                >
                  <div
                    ref={toTop}
                    className={
                      isViewBottomOfList && isViewBackToTopInProgress
                        ? 'pt-12'
                        : ''
                    }
                  >
                    {!!inProgressLength ? (
                      taskListInprogress?.data?.map((item, index) => (
                        <TaskCard
                          key={index}
                          item={item}
                          length={inProgressLength}
                          isLast={inProgressLength === index + 1}
                        />
                      ))
                    ) : (
                      <EmptyTaskText inProgress />
                    )}
                  </div>
                </PullToRefresh>
                <div
                  ref={bottomOfListRef}
                  className="flex flex-col justify-center"
                >
                  {isLoadingMoreInProgress && (
                    <TextL
                      variant="white/80"
                      type="bold"
                      className="text-center mt-3 mb-10"
                    >
                      Loading more task...
                    </TextL>
                  )}
                  {isViewBackToTopInProgress && (
                    <Button
                      className="bg-white-5 px-2 w-fit mx-auto mt-0 mb-10"
                      isFitScreen={false}
                      isCenter
                      onClick={scrollToTop}
                      rightIcon={<BiUpArrowAlt size={20} color="white" />}
                    >
                      Back to top
                    </Button>
                  )}
                </div>
              </>
            )}
          </TabPanel>

          <TabPanel>
            {(isLoading && !isRefreshPullTask && !isLoadingMoreCompleted) ||
            (isLoading && !completedLength) ? (
              <div className="flex flex-col items-center justify-center my-8">
                <div className="w-96">
                  <LoadingBar />
                </div>
              </div>
            ) : isError ? (
              <ErrorState onClick={handleRefreshCompleted} />
            ) : (
              <>
                <PullToRefresh
                  onRefresh={async () => {
                    setIsRefreshPullTask(true);
                    await handleRefreshCompleted();
                    setIsRefreshPullTask(false);
                  }}
                  className={
                    isViewBottomOfList && isViewBackToTopCompleted
                      ? ''
                      : 'mt-12'
                  }
                >
                  <div ref={toTop}>
                    {!!completedLength ? (
                      taskListCompleted?.data?.map((item, index) => (
                        <TaskCard
                          key={index}
                          item={item}
                          length={completedLength}
                          isCompleted
                          isLast={completedLength === index + 1}
                        />
                      ))
                    ) : (
                      <EmptyTaskText />
                    )}
                  </div>
                </PullToRefresh>
                <div
                  ref={bottomOfListRef}
                  className="flex flex-col justify-center"
                >
                  {isLoadingMoreCompleted && (
                    <TextL
                      variant="white/80"
                      type="bold"
                      className="text-center mt-3 mb-10"
                    >
                      Loading more task...
                    </TextL>
                  )}
                  {isViewBackToTopCompleted && (
                    <Button
                      className="bg-white-5 px-2 w-fit mx-auto mt-0 mb-10"
                      isFitScreen={false}
                      isCenter
                      onClick={scrollToTop}
                      rightIcon={<BiUpArrowAlt size={20} color="white" />}
                    >
                      Back to top
                    </Button>
                  )}
                </div>
              </>
            )}
          </TabPanel>
        </Tabs>
      </div>
    </BottomModal>
  );
};
