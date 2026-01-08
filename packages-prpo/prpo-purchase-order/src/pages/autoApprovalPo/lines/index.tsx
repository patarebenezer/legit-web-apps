import { FC, useMemo, useState } from 'react'

import MaterialReactTable from 'material-react-table'
import type { SortingState, ColumnFiltersState, PaginationState } from '@tanstack/react-table'
import { Card, useTheme } from '@mui/material'

import { useGetListTableLines } from '../../../hooks/poAutoApproval'
import columns from './column'
import { useRouter } from 'next/router'
// import { useAppDispatch } from 'prpo/src/hooks/useStore'
// import * as Utils from '@prpo/utils'

const MainPage: FC<{}> = () => {
  const theme = useTheme()
  const router = useRouter()

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [showGlobalFilter, setShowGlobalFilter] = useState<boolean>(false)
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 100
  })

  const dataTable = useGetListTableLines({
    id: router.query.po_num?.toString(),
    columnFilters,
    globalFilter,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading } = dataTable

  const dataparams = useMemo(() => {
    return {
      page: `PO Lines AutoApproval ${router.query.po_num_desc}`,
      sorting: sorting,
      columnFilters,
      globalFilter,
      pagination
    }
  }, [router.query.po_num_desc, sorting, columnFilters, globalFilter, pagination])

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        <Card>
          <MaterialReactTable
            columns={columns()}
            data={data?.result?.data ?? []} //data is undefined on first render
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualFiltering
            manualPagination
            enableStickyHeader
            enableStickyFooter
            enableColumnFilters={false}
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
            muiSearchTextFieldProps={() => ({
              value: globalFilter,
              onChange: (e: any) => setGlobalFilter(e.target.value),
              sx: {
                '.MuiInputAdornment-root': {
                  display: 'none'
                }
              }
            })}
            onColumnFiltersChange={setColumnFilters}
            onGlobalFilterChange={setGlobalFilter}
            onPaginationChange={setPagination}
            onSortingChange={setSorting}
            onShowGlobalFilterChange={setShowGlobalFilter}
            enableRowSelection={false}
            positionToolbarAlertBanner='bottom'
            rowCount={data?.result?.totalCount ?? 0}
            state={{
              columnFilters,
              globalFilter,
              isLoading,
              pagination,
              showAlertBanner: isError,
              showProgressBars: isFetching,
              showGlobalFilter: showGlobalFilter,
              sorting
            }}
            muiTableContainerProps={{ sx: { maxHeight: '400px' } }}
            muiTableBodyCellProps={{ size: 'small' }}
          />
        </Card>
        <input type='hidden' id='tempState' value={JSON.stringify(dataparams)} />
      </>
    )
  }, [
    isLoading,
    data,
    isError,
    isFetching,
    sorting,
    theme,
    dataparams,
    columnFilters,
    globalFilter,
    pagination,
    showGlobalFilter,
    setShowGlobalFilter
  ])

  return RenderMain
}

export default MainPage
