import MaterialReactTable from 'material-react-table';
import React, { useEffect, useState } from 'react';
import CustomHeader from 'src/TableWrapper/header';
import Pagination from 'src/TableWrapper/pagination';
import { TablesType } from '@middleware/types';

const TableWrapper = (props: TablesType.TableWrapperProps) => {
  const {
    column,
    data,
    enablePinning,
    pinningKey,
    enableSorting,
    defaultSorting,
    onChangeSorting,
    viewCustomHeader,
    customHeader,
    right,
    rightAction,
    rightComponent,
    enablePagination,
    totalData,
    limit,
    offset,
    onChangePagination,
    hidePageSize,
    isLoading,
    maxHeight,
    renderEmptyData,
    enableTableHead,
    enableRowOrdering,
    rowDragAndDropProps
  } = props;
  const [sorting, setSorting] = useState<TablesType.SortingState[]>(
    defaultSorting || []
  );

  let height: number;

  if (maxHeight) {
    height = maxHeight;
  }

  useEffect(() => {
    if (onChangeSorting) {
      onChangeSorting(sorting);
    }
  }, [sorting, onChangeSorting]);

  return (
    <MaterialReactTable
      columns={column}
      data={data}
      muiTableBodyRowProps={() => ({ sx: { bgcolor: '#FFF' } })}
      muiTableContainerProps={() => ({ sx: { maxHeight: height } })}
      enableColumnActions={false}
      enablePagination={false}
      enableStickyHeader
      //freeze column
      enablePinning={enablePinning}
      initialState={{ columnPinning: { left: pinningKey } }}
      //sorting
      enableSorting={enableSorting}
      manualSorting={enableSorting}
      enableMultiSort={false}
      enableSortingRemoval={false}
      onSortingChange={setSorting}
      //customHeader
      enableTableHead={enableTableHead}
      renderTopToolbar={() => (
        <CustomHeader
          viewCustomHeader={viewCustomHeader}
          customHeader={customHeader}
          right={right}
          rightAction={rightAction}
          rightComponent={rightComponent}
        />
      )}
      //customPagination
      renderBottomToolbar={() => (
        <Pagination
          enablePagination={enablePagination}
          totalData={totalData}
          limit={limit}
          offset={offset}
          onChangePagination={onChangePagination}
          hidePageSize={hidePageSize}
        />
      )}
      state={{
        sorting,
        isLoading: isLoading
      }}
      //empty data
      renderEmptyRowsFallback={() => renderEmptyData}
      //row ordering DnD
      enableRowOrdering={enableRowOrdering}
      muiTableBodyRowDragHandleProps={rowDragAndDropProps}
    />
  );
};

export default TableWrapper;

TableWrapper.defaultProps = {
  viewCustomHeader: false,
  enablePagination: false,
  totalData: 0,
  limit: 10,
  offset: 0,
  onChangePagination: () => ({}),
  hidePageSize: false,
  enableSorting: false,
  isLoading: false,
  enablePinning: false,
  pinningKey: [],
  maxHeight: 620,
  enableTableHead: true,
  enableRowOrdering: false
};
