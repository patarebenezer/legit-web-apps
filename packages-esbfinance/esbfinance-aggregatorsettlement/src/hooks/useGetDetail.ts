import { useQuery } from '@tanstack/react-query';
import * as services from '../service/index';
import { IApiResponseDetail } from '../types';
import type {
  ColumnFiltersState,
  PaginationState,
  SortingState,
} from '@tanstack/react-table';

interface IProps {
  uploadFrom: string;
  uploadTo: string;
  aggregatorSelected: number;
  columnFilters: ColumnFiltersState | [];
  globalFilter: string;
  pagination: PaginationState;
  sorting: SortingState | [];
  fileName: string;
}

const useGetListTable = (props: IProps) => {
  const { uploadFrom, uploadTo, aggregatorSelected, columnFilters, globalFilter, pagination, sorting, fileName } = props;
  const data = useQuery<IApiResponseDetail>(
    [
      'aggregator-settlement-table-detail-data',
      uploadFrom,
      uploadTo,
      aggregatorSelected,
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
        trans_DateFrom: uploadFrom,
        trans_DateTo: uploadTo,
        aggregatorType: aggregatorSelected,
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
