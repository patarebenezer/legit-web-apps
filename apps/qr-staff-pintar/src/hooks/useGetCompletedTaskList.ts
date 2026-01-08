import {
  UseInfiniteQueryOptions,
  useInfiniteQuery
} from '@tanstack/react-query';
import { QUERY_KEY } from '@src/api/query';
import { getListTaskApiCompleted } from '@src/api/implementation';
import { TaskListResponse, TaskParamsType } from '@src/types/task';

interface IProps {
  defaultParamTaskList: TaskParamsType;
  outletId: number;
  showModalTask: boolean;
  isLoadingCampaignList: boolean;
}

const useGetCompletedTaskList = (props: IProps) => {
  const {
    defaultParamTaskList,
    outletId,
    showModalTask,
    isLoadingCampaignList
  } = props;

  const taskListQueryOpt: UseInfiniteQueryOptions<TaskListResponse> = {
    queryKey: [
      QUERY_KEY.TASK_LIST_COMPLETED,
      defaultParamTaskList?.pageIndex,
      defaultParamTaskList?.pageSize
    ],
    queryFn: async ({ pageParam = 0 }) =>
      getListTaskApiCompleted(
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
    enabled: !!outletId && showModalTask && !isLoadingCampaignList
  };

  return useInfiniteQuery<TaskListResponse>(taskListQueryOpt);
};

export default useGetCompletedTaskList;
