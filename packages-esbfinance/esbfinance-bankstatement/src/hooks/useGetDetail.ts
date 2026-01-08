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
  const { uploadFrom, uploadTo, columnFilters, aggregatorSelected, globalFilter, pagination, sorting, fileName } = props;
  const data = useQuery<IApiResponseDetail>(
    [
      'bank-statement-table-detail-data',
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
        search: globalFilter,
        MaxRows: pagination.pageSize,
        CurrentPage: pagination.pageIndex + 1,
        aggregatorType: aggregatorSelected,
        isMapped: false,
        isPending: false,
        fileName: fileName,
        trans_DateFrom: uploadFrom,
        trans_DateTo: uploadTo,
      };

      const { data: axiosData } = await services.bankStatementDetailOnrequestGetList(filter);
      return axiosData.result;
    },
    { keepPreviousData: true },
  );
  return data;
};

export default useGetListTable;
