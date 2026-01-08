import { useState, useCallback, useContext, useMemo } from 'react'
import { Card, Box, Button, Breadcrumbs, Link, Typography, Tooltip, IconButton, debounce } from '@mui/material'
import MaterialReactTable from 'material-react-table'
import type { PaginationState, ColumnFiltersState } from '@tanstack/react-table'
import { toString } from 'lodash'
import { Refresh } from '@mui/icons-material'
import { ACCESS_COLUMNS } from './columns'
import { useGetListAccess } from 'src/hooks'
import { useRouter } from 'next/router'
import { IAccess } from 'src/types'
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'

export default function Access() {
  const router = useRouter()
  const ability = useContext(AbilityContext)
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string | undefined>(undefined)
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const searchColumn = useCallback((value: any, value2: any) => {
    let newValue = value?.find((e: any) => e?.id === value2)
    return newValue?.value
  }, [])

  const { data, isLoading, isError, isRefetching, refetch } = useGetListAccess({
    limit: pagination.pageSize,
    pageIndex: pagination.pageIndex,
    orderBy: 'createdAt',
    search: globalFilter,
    ...(columnFilters?.find((e: any) => e?.id === 'code') !== undefined
      ? { code: searchColumn(columnFilters, 'code') }
      : {}),
    ...(columnFilters?.find((e: any) => e?.id === 'name') !== undefined
      ? { name: searchColumn(columnFilters, 'name') }
      : {}),
    ...(columnFilters?.find((e: any) => e?.id === 'isActive') !== undefined
      ? { status: toString(searchColumn(columnFilters, 'isActive')) }
      : {})
  })

  const onClickDetail = (row: IAccess) => {
    router.push(`/access/edit/${row.id}`)
  }

  const debouncedResults = useMemo(() => debounce(fn => fn(), 500), [])

  const handleChangeSearch = useCallback(
    (value: string) => {
      debouncedResults(() => {
        if (!value) {
          setPagination(cachePagination)
        } else {
          setPagination({
            pageIndex: 0,
            pageSize: cachePagination.pageSize
          })
        }
        setGlobalFilter(value)
      })
    },
    [debouncedResults, cachePagination]
  )

  const handleChangeColumnFilter = useCallback(
    (value: any) => {
      debouncedResults(() => {
        setColumnFilters(value)
      })
    },
    [debouncedResults]
  )

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

  const onAddNew = () => router.push('/access/add')

  return (
    <>
      <Breadcrumbs separator='›' aria-label='breadcrumb'>
        <Link underline='hover' color='inherit' href='/en'>
          Home
        </Link>
        <Link underline='hover' color='inherit' href='/en'>
          User Management
        </Link>
        <Typography color='text.primary'>Access</Typography>
      </Breadcrumbs>
      <Card sx={{ marginTop: 5 }}>
        <Box sx={{ my: 5, mx: 5, display: 'flex', justifyContent: 'space-between' }}>
          <span>Access</span>
          {ability?.can('MANAGE', router.pathname) && (
            <Button onClick={onAddNew} variant='contained'>
              ADD NEW
            </Button>
          )}
        </Box>
        <MaterialReactTable
          columns={ACCESS_COLUMNS(onClickDetail)}
          data={data?.data?.data || []}
          enableRowNumbers
          getRowId={row => row.id}
          rowNumberMode='static'
          initialState={{
            showColumnFilters: false,
            density: 'compact',
            columnVisibility: { action: ability?.can('MANAGE', router.pathname) }
          }}
          manualPagination
          manualSorting
          enableStickyHeader
          enableSorting={false}
          enableStickyFooter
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
          muiToolbarAlertBannerProps={
            isError
              ? {
                  color: 'error',
                  children: 'Error loading data'
                }
              : undefined
          }
          renderTopToolbarCustomActions={() => (
            <Tooltip arrow title='Refresh Data'>
              <IconButton onClick={() => refetch()}>
                <Refresh />
              </IconButton>
            </Tooltip>
          )}
          onColumnFiltersChange={handleChangeColumnFilter}
          onGlobalFilterChange={handleChangeSearch}
          onPaginationChange={handleChangePagination}
          positionToolbarAlertBanner='bottom'
          rowCount={data?.data?.total || 0}
          state={{
            globalFilter,
            isLoading,
            pagination,
            showAlertBanner: isError,
            showProgressBars: isRefetching
          }}
          muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
        />
      </Card>
    </>
  )
}
