import React, { FC, useMemo, useState, useEffect } from 'react'
import MaterialReactTable from 'material-react-table'
import type { PaginationState, ColumnFiltersState } from '@tanstack/react-table'
import columns from './column'
import { Card, CardHeader, Breadcrumbs, Typography, Grid } from '@mui/material'
import { NavigateNext } from '@mui/icons-material'
import { useGetWarehouse, useRefreshToken, useGetListCompany, useSyncTable } from 'src/hooks'
import { useAppSelector, useAppDispatch } from 'odoo/src/hooks/useStore'
import { filterInteger, filterString, refreshToken, syncDataTable } from 'src/utils'
import { RenderButton } from 'src/components'

const breadcrumbs = [
  <Typography key='3' fontWeight='600'>
    Warehouse
  </Typography>
]

const MainPage: FC<{}> = () => {
  const mutation = useRefreshToken()
  const dispatch = useAppDispatch()
  const syncTable = useSyncTable()

  const authRedux = useAppSelector(state => state.auth?.data)

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [isSync, setIsSync] = useState<boolean>(false)

  const dataTable = useGetWarehouse({
    pageSize: pagination.pageSize,
    page: pagination.pageIndex,
    idOdooWarehouse: filterInteger('id_odoo_warehouse', columnFilters),
    code: filterString('code', columnFilters),
    name: filterString('name', columnFilters),
    vendor: filterString('partner_name', columnFilters),
    sitesCode: filterString('company_name', columnFilters)
  })
  const { data, isError, refetch, isFetching, isLoading } = dataTable
  const { data: dataCompany } = useGetListCompany()

  useEffect(() => {
    if (data) {
      refreshToken(mutation, authRedux.refresh_token, dispatch)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 10 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>

        <Card>
          <Grid container spacing={5} sx={{ p: 2 }}>
            <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <CardHeader title='Warehouse' />
              <RenderButton
                isSync={isSync}
                syncDataTable={() =>
                  syncDataTable({
                    isSyncFalse: () => setIsSync(false),
                    isSyncTrue: () => setIsSync(true),
                    params: 'stock_warehouse',
                    syncTable: syncTable,
                    dispatch: dispatch,
                    refetch: () => refetch()
                  })
                }
              />
            </Grid>
          </Grid>
          <MaterialReactTable
            columns={columns(dataCompany?.data)}
            data={data?.data ?? []} //data is undefined on first render
            initialState={{ showColumnFilters: true, density: 'compact' }}
            manualPagination
            enableSorting={false}
            enableGlobalFilter={false}
            enableHiding={false}
            enableDensityToggle={false}
            enableFullScreenToggle={false}
            enableStickyHeader
            enableStickyFooter
            muiLinearProgressProps={({}) => ({
              color: 'inherit',
              sx: { color: '#b95b8c !important' }
            })}
            muiTableBodyRowProps={() => ({
              sx: {
                backgroundColor: '#FFFFFF'
              }
            })}
            muiTableHeadRowProps={() => ({
              sx: {
                backgroundColor: '#F5F5F7'
              }
            })}
            onColumnFiltersChange={setColumnFilters}
            onPaginationChange={setPagination}
            positionToolbarAlertBanner='bottom'
            rowCount={data?.totalFilter ?? 0}
            state={{
              pagination,
              showProgressBars: isFetching,
              isLoading,
              showAlertBanner: isError
            }}
            muiToolbarAlertBannerProps={
              isError
                ? {
                    color: 'error',
                    children: 'Error loading data, try to sync the data'
                  }
                : undefined
            }
            muiTableContainerProps={{ sx: { maxHeight: '450px' } }}
            muiTableBodyCellProps={{ size: 'small' }}
          />
        </Card>
      </>
    )
  }, [
    isSync,
    dataCompany?.data,
    data?.data,
    data?.totalFilter,
    pagination,
    isFetching,
    isLoading,
    isError,
    syncTable,
    dispatch,
    refetch
  ])

  return RenderMain
}

export default MainPage
