import { FC, useMemo, useState } from 'react'
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import columns from './column'
import { useGetListHistory } from 'src/hooks'
import { useAppSelector } from 'esbfinance/src/hooks/useStore'
import { Grid } from '@mui/material'

const MainPage: FC = () => {
  const dataHeaderStore = useAppSelector((state: any) => state?.disbursement?.dataHeader)
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const dataTable = useGetListHistory({
    columnFilters,
    globalFilter,
    pagination,
    sorting,
    id: dataHeaderStore.id
  })
  const { data, isError, isFetching, isLoading } = dataTable

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <Grid sx={{ marginTop: 3 }}>
        <MaterialReactTable
          columns={columns()}
          data={data ? data.sort((a: any, b: any) => b.id - a.id) : []}
          initialState={{ showColumnFilters: false, density: 'compact' }}
          manualFiltering
          manualPagination
          enableStickyHeader
          enableStickyFooter
          enableRowNumbers
          rowNumberMode={'static'}
          enableFilters={false}
          enablePagination={false}
          muiTableBodyProps={{
            sx: {
              '& tr:nth-of-type(odd)': {
                backgroundColor: '#ebebf4'
              }
            }
          }}
          muiToolbarAlertBannerProps={
            isError
              ? {
                  color: 'error',
                  children: 'Error loading data'
                }
              : undefined
          }
          onColumnFiltersChange={setColumnFilters}
          onGlobalFilterChange={setGlobalFilter}
          onPaginationChange={setPagination}
          onSortingChange={setSorting}
          enableRowSelection={false}
          positionToolbarAlertBanner='bottom'
          rowCount={data?.totalRows ?? 0}
          state={{
            columnFilters,
            globalFilter,
            isLoading,
            pagination,
            showAlertBanner: isError,
            showProgressBars: isFetching,
            sorting
          }}
          muiTableContainerProps={{ sx: { maxHeight: '600px', backgroundColor: 'white' } }}
          muiTableBodyCellProps={{ size: 'small' }}
        />
      </Grid>
    )
  }, [data, isError, columnFilters, globalFilter, isLoading, pagination, isFetching, sorting])

  return RenderMain
}

export default MainPage
