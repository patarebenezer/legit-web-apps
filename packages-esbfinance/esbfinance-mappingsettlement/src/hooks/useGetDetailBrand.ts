import { useQuery } from '@tanstack/react-query';
import * as services from '../service/index';
import { IApiResponse } from '../types';
import type {
  ColumnFiltersState,
  PaginationState,
  SortingState,
} from '@tanstack/react-table';

interface IProps {
  columnFilters: ColumnFiltersState | [];
  globalFilter: string;
  pagination: PaginationState;
  sorting: SortingState | [];
  fileName: string;
}

const useGetListTable = (props: IProps) => {
  const { columnFilters, globalFilter, pagination, sorting, fileName } = props;
  const data = useQuery<IApiResponse>(
    [
      'aggregator-settlement-table-detail-data',
      columnFilters,
      globalFilter,
      pagination.pageIndex,
      pagination.pageSize,
      sorting,
    ],
    async () => {
      const filter = {
        // group:
        //   toString(
        //     head(columnFilters.filter((x) => x.id === 'brandGroup'))?.value,
        //   ) ?? '',
        // status:
        //   toString(
        //     head(columnFilters.filter((x) => x.id === 'isActive'))?.value,
        //   ) ?? '',
        trans_DateFrom: '2022-10-01',
        trans_DateTo: '2022-10-06',
        aggregatorType: 1,
        storeName: 'Karet',
        fileName: fileName,
        status: true,
        search: globalFilter,
        MaxRows: pagination.pageSize,
        CurrentPage: pagination.pageIndex + 1,
      };

      const { data: axiosData } = await services.AggregatorSettlementDetailOnrequestGetList(filter);
      return axiosData.result;
    },
    { keepPreviousData: true },
  );
  return data;
};

export default useGetListTable;
