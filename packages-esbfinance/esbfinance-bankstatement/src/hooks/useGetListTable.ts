import { useQuery } from '@tanstack/react-query';
import * as services from '../service/index';
import { IApiResponse } from '../types';
import type {
  ColumnFiltersState,
  PaginationState,
  SortingState,
} from '@tanstack/react-table';

interface IProps {
  uploadFrom: string;
  uploadTo: string;
  columnFilters: ColumnFiltersState | [];
  globalFilter: string;
  pagination: PaginationState;
  sorting: SortingState | [];
}

const useGetListTable = (props: IProps) => {
  const { uploadFrom, uploadTo, columnFilters, globalFilter, pagination, sorting } = props;

  const data = useQuery<IApiResponse>(
    [
      'bank-statement-table-data',
      uploadFrom,
      uploadTo,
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
        uploadFrom: uploadFrom,
        uploadTo: uploadTo,
        status: true,
        // fileName: 'Laporan',
      };

      const { data: axiosData } = await services.bankStatementOnrequestGetList(filter);
      return axiosData.result;
    },
    { keepPreviousData: true },
  );
  return data;
};

export default useGetListTable;
