import { useState, useCallback, useContext, useMemo } from 'react'
import { Card, Box, Button, Breadcrumbs, Link, Typography, Tooltip, IconButton, debounce } from '@mui/material'
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import { Refresh } from '@mui/icons-material'
import { ACCESS_COLUMNS } from './columns'
import { useGetListBackofficeUser, useGetDropdownBrand, useGetDropdownOutlet } from 'src/hooks'
import { useRouter } from 'next/router'
import { BackofficeUserType } from 'src/types'
import { AbilityContext } from 'wms-backoffice/src/layouts/components/acl/Can'

export default function Role() {
  const router = useRouter()
  const ability = useContext(AbilityContext)
  const QueryListBrand = useGetDropdownBrand()
  const QueryListOutlet = useGetDropdownOutlet({ brandIds: null })

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [sorting, setSorting] = useState<SortingState>([])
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

  const { data, isLoading, isError, isRefetching, refetch } = useGetListBackofficeUser({
    limit: pagination.pageSize,
    orderBy: 'createdAt',
    pageIndex: pagination.pageIndex,
    ...(globalFilter ? { search: globalFilter } : {}),
    ...(columnFilters?.find((e: any) => e?.id === 'name') !== undefined
      ? { userFullName: searchColumn(columnFilters, 'name') }
      : {}),
    ...(columnFilters?.find((e: any) => e?.id === 'roleName') !== undefined
      ? { roleName: searchColumn(columnFilters, 'roleName') }
      : {}),
    ...(columnFilters?.find((e: any) => e?.id === 'mobilePhoneNumber') !== undefined
      ? { mobilePhoneNumber: searchColumn(columnFilters, 'mobilePhoneNumber') }
      : {}),
    ...(columnFilters?.find((e: any) => e?.id === 'dob') !== undefined
      ? { dob: searchColumn(columnFilters, 'dob') }
      : {}),
    ...(columnFilters?.find((e: any) => e?.id === 'gender') !== undefined
      ? { gender: searchColumn(columnFilters, 'gender') }
      : {}),
    ...(columnFilters?.find((e: any) => e?.id === 'warehouseCode') !== undefined
      ? { warehouseCode: searchColumn(columnFilters, 'warehouseCode') }
      : {}),
    ...(columnFilters?.find((e: any) => e?.id === 'outletName') !== undefined
      ? { outletName: searchColumn(columnFilters, 'outletName') }
      : {}),
    sortBy: 'desc'
  })

  const onClickDetail = (row: BackofficeUserType) => {
    router.push(`/users/edit/${row.id}`)
  }

  const onAddNew = () => router.push('/users/add')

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

  return (
    <>
      <Breadcrumbs separator='›' aria-label='breadcrumb'>
        <Link underline='hover' color='inherit' href='/en'>
          Home
        </Link>
        <Link underline='hover' color='inherit' href='/en'>
          User Management
        </Link>
        <Typography color='text.primary'>User</Typography>
      </Breadcrumbs>
      <Card sx={{ marginTop: 5 }}>
        <Box sx={{ my: 5, mx: 5, display: 'flex', justifyContent: 'space-between' }}>
          <span>User</span>
          {ability?.can('MANAGE', router.pathname) && (
            <Button onClick={onAddNew} variant='contained'>
              ADD NEW
            </Button>
          )}
        </Box>
        <MaterialReactTable
          columns={ACCESS_COLUMNS(onClickDetail, QueryListBrand || [], QueryListOutlet || [])}
          data={data?.data?.data || []}
          enableRowNumbers
          rowNumberMode='static'
          initialState={{
            showColumnFilters: false,
            density: 'compact',
            columnVisibility: { action: ability?.can('MANAGE', router.pathname) }
          }}
          manualPagination
          enableStickyHeader
          manualSorting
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
          onSortingChange={setSorting}
          positionToolbarAlertBanner='bottom'
          rowCount={data?.data?.total || 0}
          state={{
            columnFilters,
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
