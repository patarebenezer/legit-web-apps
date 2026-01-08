import React, { useMemo, useState } from 'react'
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import columns from './columnProduct'
import LinearProgress from '@mui/material/LinearProgress'
import { useGetListTableProduct } from '../hooks/index'
import { Card, CardHeader, Box } from '@mui/material'

type IProps = {
  outletID: number
}

export function EditProduct(props: IProps) {
  const { outletID } = props
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const {
    data: listProduct,
    isError,
    isFetching,
    isLoading
  } = useGetListTableProduct({
    outletId: outletID
  })

  const RenderMain = useMemo(() => {
    if (isLoading) {
      return (
        <Box sx={{ width: '100%' }}>
          <LinearProgress />
        </Box>
      )
    } else {
      return (
        <Card>
          <CardHeader title='List Product Outlet' />
          <MaterialReactTable
            columns={columns()}
            data={listProduct?.data?.data ?? []}
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualFiltering
            manualPagination
            manualSorting
            muiToolbarAlertBannerProps={
              isError
                ? {
                    color: 'error',
                    children: 'Error loading data'
                  }
                : undefined
            }
            muiTableBodyRowProps={({ row }) => ({
              sx: {
                backgroundColor: '#FFFFFF',
                cursor: 'pointer'
              }
            })}
            // renderTopToolbarCustomActions={renderToolbar}
            onColumnFiltersChange={setColumnFilters}
            onGlobalFilterChange={setGlobalFilter}
            onPaginationChange={setPagination}
            onSortingChange={setSorting}
            enableRowSelection={false}
            enablePagination={false}
            enableSorting={false}
            enableColumnFilters={false}
            enableTopToolbar={false}
            positionToolbarAlertBanner='bottom'
            state={{
              columnFilters,
              globalFilter,
              isLoading,
              pagination,
              showAlertBanner: isError,
              showProgressBars: isFetching,
              sorting
            }}
          />
        </Card>
      )
    }
  }, [isLoading, listProduct?.data, isError, columnFilters, globalFilter, pagination, isFetching, sorting])

  return RenderMain
}

export default EditProduct
