import {
  UseInfiniteQueryOptions,
  useInfiniteQuery
} from '@tanstack/react-query';
import { QUERY_KEY } from '@src/api/query';
import { getListTaskApiInProgress } from '@src/api/implementation';
import { TaskListResponse, TaskParamsType } from '@src/types/task';

interface IProps {
  defaultParamTaskList: TaskParamsType;
  outletId: number;
  isLoadingCampaignList: boolean;
}

const useGetInProgressTaskList = (props: IProps) => {
  const { defaultParamTaskList, outletId, isLoadingCampaignList } = props;

  const taskListQueryOpt: UseInfiniteQueryOptions<TaskListResponse> = {
    queryKey: [
      QUERY_KEY.TASK_LIST_IN_PROGRESS,
      defaultParamTaskList?.pageIndex,
      defaultParamTaskList?.pageSize
    ],
    queryFn: async ({ pageParam = 0 }) =>
      getListTaskApiInProgress(
        {
          ...defaultParamTaskList,
          pageIndex: pageParam
        },
        outletId
      ),
    getNextPageParam: (lastPage) =>
      lastPage?.pageIndex + 1 < lastPage?.numberOfPages
        ? lastPage?.pageIndex + 1
        : undefined,
    retry: false,
    enabled: !!outletId && !isLoadingCampaignList
  };

  return useInfiniteQuery<TaskListResponse>(taskListQueryOpt);
};

export default useGetInProgressTaskList;
