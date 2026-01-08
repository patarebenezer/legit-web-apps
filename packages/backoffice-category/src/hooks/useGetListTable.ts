import { useQuery } from '@tanstack/react-query';
import * as services from '../service/index';
import { IApiResponse } from '../types';
import type {
  ColumnFiltersState,
  PaginationState,
  SortingState,
} from '@tanstack/react-table';
import { toString, head } from 'lodash';

interface IProps {
  columnFilters: ColumnFiltersState | [];
  globalFilter: string;
  pagination: PaginationState;
  sorting: SortingState | [];
}

const useGetListTable = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting } = props;

  const data = useQuery<IApiResponse>(
    [
      'table-data',
      columnFilters,
      globalFilter,
      pagination.pageIndex,
      pagination.pageSize,
      sorting,
    ],
    async () => {
      const filter = {
        categoryId:
          Number(
            head(columnFilters.filter((x) => x.id === 'categoryId'))?.value,
          ) ?? null,
        categoryGeneral:
          toString(
            head(columnFilters.filter((x) => x.id === 'categoryGeneral'))
              ?.value,
          ) ?? '',
        status:
          toString(
            head(columnFilters.filter((x) => x.id === 'isActive'))?.value,
          ) ?? '',
        search: globalFilter,
        limit: pagination.pageSize,
        page: pagination.pageIndex,
      };

      const { data: axiosData } = await services.categoryOnrequestGetList(
        filter,
      );
      return axiosData;
    },
    { keepPreviousData: true },
  );
  return data;
};

export default useGetListTable;
