import React, { FC, useEffect, useMemo, useState } from 'react'
import MaterialReactTable from 'material-react-table'
import type { PaginationState } from '@tanstack/react-table'
import { Card, CardHeader, Breadcrumbs, Typography } from '@mui/material'
import { useAppSelector, useAppDispatch } from 'odoo/src/hooks/useStore'
import columns from './column'
import { NavigateNext } from '@mui/icons-material'
import Link from 'next/link'
import { useRefreshToken, usePOClosedGetList, useGetListCompany } from 'src/hooks'
import { filterString, refreshToken } from 'src/utils'

const breadcrumbs = [
  <Link key='1' passHref href='/purchase-order/closed' color='error'>
    <Typography fontWeight='600'>PO Closed</Typography>
  </Link>
]

const MainPage: FC<{}> = () => {
  const mutation = useRefreshToken()
  const dispatch = useAppDispatch()

  const authRedux = useAppSelector(state => state.auth?.data)

  const [columnFilters, setColumnFilters] = useState<any>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const dataTable = usePOClosedGetList({
    pageSize: pagination.pageSize,
    page: pagination.pageIndex,
    numberPO: filterString('name', columnFilters),
    sitesCode: filterString('company', columnFilters)
  })
  const { data, isError, isFetching, isLoading } = dataTable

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
        <Breadcrumbs sx={{ mb: 5 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>

        <Card>
          <CardHeader title='PO Closed' />
          <MaterialReactTable
            columns={columns(dataCompany?.data)}
            data={data?.data ?? []} //data is undefined on first render
            initialState={{ showColumnFilters: true, density: 'compact' }}
            manualPagination
            enableSorting={false}
            enableHiding={false}
            enableGlobalFilter={false}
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
              isLoading
            }}
            muiToolbarAlertBannerProps={
              isError
                ? {
                    color: 'error',
                    children: 'Error loading data'
                  }
                : undefined
            }
            muiTableContainerProps={{ sx: { maxHeight: '450px' } }}
            muiTableBodyCellProps={{ size: 'small' }}
          />
        </Card>
      </>
    )
  }, [data?.data, data?.totalFilter, dataCompany, isError, isFetching, isLoading, pagination])

  return RenderMain
}

export default MainPage
