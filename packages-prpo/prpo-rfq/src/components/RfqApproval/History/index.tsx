import { useCallback, useMemo, useState } from 'react'
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import { Box, CardHeader, CircularProgress, useTheme } from '@mui/material'

import columns from './column'
import ModalNotesHistory from '../ModalHistoryNotes'

interface IProps {
  dataLineDetail: any
  rfqNumSelected: string
  isFetching: boolean
  isError?: boolean
  isLoading?: boolean
}

export function RfqHistory(props: IProps) {
  const { dataLineDetail, rfqNumSelected, isFetching, isError, isLoading } = props
  const theme = useTheme()

  const [rowSelected, setRowSelected] = useState<any>({})
  const [openModalNotesHistory, setOpenModalNotesHistory] = useState<boolean>(false)

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const toogleViewNotes = useCallback(
    (row: any) => {
      setRowSelected(row)
      setOpenModalNotesHistory(!openModalNotesHistory)
    },
    [openModalNotesHistory]
  )

  const renderMain = useMemo(() => {
    return (
      <>
        <CardHeader title={` History Approval ${rfqNumSelected}`} />
        {isFetching ? (
          <Box sx={{ display: 'flex', p: 10, justifyContent: 'center' }}>
            <CircularProgress disableShrink />
          </Box>
        ) : (
          <>
            <MaterialReactTable
              columns={columns(toogleViewNotes, [])}
              data={dataLineDetail?.rfq_history || []}
              initialState={{ showColumnFilters: false, density: 'compact' }}
              manualFiltering
              manualPagination
              enableStickyHeader
              enableStickyFooter
              enablePagination={false}
              getRowId={(row: any) => row.id}
              enableGlobalFilter={false}
              enableColumnFilters={false}
              enableDensityToggle={false}
              muiTableBodyRowProps={({ row }) => ({
                sx: {
                  backgroundColor: row.index % 2 === 0 && theme.palette.mode === 'light' ? '#ebebf4' : '',
                  cursor: 'pointer'
                }
              })}
              muiToolbarAlertBannerProps={
                isError
                  ? {
                      color: 'error',
                      children: 'Error loading data'
                    }
                  : undefined
              }
              // renderTopToolbarCustomActions={renderToolbar}
              onColumnFiltersChange={setColumnFilters}
              onGlobalFilterChange={setGlobalFilter}
              onPaginationChange={setPagination}
              onSortingChange={setSorting}
              // onRowSelectionChange={setRowSelection}
              positionToolbarAlertBanner='bottom'
              // rowCount={data?.totalCount ?? 0}
              state={{
                columnFilters,
                globalFilter,
                isLoading,
                pagination,
                showAlertBanner: isError,
                showProgressBars: isFetching,
                sorting
              }}
              muiTableContainerProps={{ sx: { maxHeight: '250px' } }}
              muiTableBodyCellProps={{ size: 'small' }}
            />
          </>
        )}
        <ModalNotesHistory openModal={openModalNotesHistory} toggle={toogleViewNotes} row={rowSelected} />
      </>
    )
  }, [
    rfqNumSelected,
    isFetching,
    toogleViewNotes,
    dataLineDetail?.rfq_history,
    isError,
    columnFilters,
    globalFilter,
    isLoading,
    pagination,
    sorting,
    openModalNotesHistory,
    rowSelected,
    theme.palette.mode
  ])

  return renderMain
}

export default RfqHistory
