import { useQuery } from '@tanstack/react-query';
import * as services from '../service/index';

import type {
  ColumnFiltersState,
  PaginationState,
  SortingState,
} from '@tanstack/react-table';

interface IProps {
  columnFilters?: ColumnFiltersState | [];
  globalFilter?: string;
  pagination?: PaginationState;
  sorting?: SortingState | [];
}

const useGetListTable = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting } = props;

  // const data = useQuery<IApiResponse>(
  const data = useQuery<any>(
    [
      'mapping-branch-table-data',
      columnFilters,
      globalFilter,
      pagination?.pageIndex,
      pagination?.pageSize,
      sorting,
    ],
    async () => {

      const { data: axiosData } = await services.getMappingBranch();
      return axiosData.result;
    },
    { keepPreviousData: true },
  );
  return data;
};

export default useGetListTable;
