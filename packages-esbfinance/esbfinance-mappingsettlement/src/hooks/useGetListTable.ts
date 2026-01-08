import { useQuery } from '@tanstack/react-query';
import * as services from '../service/index';
import { IApiResponse } from '../types';
import { toString, head } from 'lodash';

import type {
  ColumnFiltersState,
  PaginationState,
  SortingState,
} from '@tanstack/react-table';

interface IProps {
  uploadFrom: string;
  uploadTo: string;
  aggregatorSelected: number;
  mappingStatus?: any;
  columnFilters: ColumnFiltersState | [];
  globalFilter: string;
  pagination: PaginationState;
  sorting: SortingState | [];
}

const useGetListTable = (props: IProps) => {
  const { uploadFrom, uploadTo, aggregatorSelected, mappingStatus, columnFilters, globalFilter, pagination, sorting } = props;

  const data = useQuery<IApiResponse>(
    [
      'mapping-settlement-table-data',
      uploadFrom,
      uploadTo,
      aggregatorSelected,
      mappingStatus,
      columnFilters,
      globalFilter,
      pagination.pageIndex,
      pagination.pageSize,
      sorting,
    ],
    async () => {
      const filterMapping = toString(head(columnFilters.filter((x) => x.id === 'mapping_status_name'))?.value);
      const filter = {
        search: globalFilter,
        branchName: toString(head(columnFilters.filter((x) => x.id === 'branch'))?.value) ?? '',
        brandName: toString(head(columnFilters.filter((x) => x.id === 'brand'))?.value) ?? '',
        mappingStatus: head(columnFilters.filter((x) => x.id === 'mapping_status_name'))?.value === 3 ? 0  : filterMapping != '' ? Number(filterMapping) :  mappingStatus,
        aggregatorType: aggregatorSelected,
        trans_DateFrom: uploadFrom,
        trans_DateTo: uploadTo,
        MaxRows: pagination.pageSize,
        CurrentPage: pagination.pageIndex + 1,
      };

      const { data: axiosData } = await services.getMappingSettlementOnrequestGetList(filter);
      return axiosData.result;
    },
    { keepPreviousData: true },
  );
  return data;
};

export default useGetListTable;
