import { FC, useMemo, useState, useCallback, useContext } from 'react'
import columns from './column'
import { useRouter } from 'next/router'
import { IListPOSVoucher } from '../types'
import MaterialReactTable from 'material-react-table'
import { useGetListTable, EXPORT } from '../hook'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { Refresh } from '@mui/icons-material'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import { Box, Button, Card, Tooltip, IconButton, Typography, Breadcrumbs, Link, debounce } from '@mui/material'
import * as Utils from '@backoffice/utils'

const BreadCrumbs = () => (
  <Breadcrumbs separator='›' aria-label='breadcrumb'>
    <Link underline='hover' color='inherit' href='/en'>
      Home
    </Link>
    <Link underline='hover' color='inherit' href='/en'>
      Loyalty Program
    </Link>
    <Typography color='text.primary'>POS Voucher</Typography>
  </Breadcrumbs>
)

const MainPage: FC<{}> = () => {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const ability = useContext(AbilityContext)
  const mutationExportEVoucher = EXPORT.useVoucherCode()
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
  const { data, isError, isFetching, isLoading, refetch } = useGetListTable({
    columnFilters,
    globalFilter,
    pagination,
    sorting
  })

  const onClickVoucherDetail = useCallback(
    (row: IListPOSVoucher) => {
      router.push(`/pos-voucher/detail/${row?.id}/${row?.status}`)
    },
    [router]
  )

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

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

  const renderToolbar = useCallback(() => {
    return (
      <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
        <Tooltip arrow title='Refresh Data'>
          <IconButton onClick={() => refetch()}>
            <Refresh />
          </IconButton>
        </Tooltip>
        {ability?.can('MANAGE', router.pathname) && (
          <Button
            color='primary'
            onClick={() => {
              router.push(`/pos-voucher/add`)
            }}
            variant='contained'
          >
            Add Voucher
          </Button>
        )}
      </Box>
    )
  }, [ability, router, refetch])

  const onExportFileEVoucher = useCallback(
    (row: IListPOSVoucher) => {
      mutationExportEVoucher.mutate(
        {
          id: row?.id,
          exportType: 'CSV'
        },
        {
          onSuccess(response: any) {
            if (response) {
              const fileName = `pos_voucher_${row?.voucherName}.csv`
              const url = window.URL.createObjectURL(new Blob([response?.data]))
              const link = document.createElement('a')
              link.href = url
              link.setAttribute('download', fileName)
              document.body.appendChild(link)
              link.click()
            } else {
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'error',
                  msg: 'Error Export'
                })
              )
            }
          }
        }
      )
    },
    [dispatch, mutationExportEVoucher]
  )

  const RenderMain = useMemo(() => {
    return (
      <>
        <BreadCrumbs />
        <Card sx={{ marginTop: 5 }}>
          <MaterialReactTable
            columns={columns(
              onClickVoucherDetail,
              onExportFileEVoucher,
              mutationExportEVoucher?.isLoading,
              ability?.can('MANAGE', router.pathname)
            )}
            data={data?.data ?? []} //data is undefined on first render
            initialState={{
              showColumnFilters: false,
              density: 'compact'
            }}
            manualPagination
            manualSorting
            enableStickyHeader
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
            renderTopToolbarCustomActions={renderToolbar}
            // onColumnFiltersChange={setColumnFilters}
            onGlobalFilterChange={handleChangeSearch}
            onPaginationChange={handleChangePagination}
            onSortingChange={setSorting}
            positionToolbarAlertBanner='bottom'
            rowCount={data?.total ?? 0}
            state={{
              columnFilters,
              globalFilter,
              isLoading,
              pagination,
              showAlertBanner: isError,
              showProgressBars: isFetching,
              sorting
            }}
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
          />
        </Card>
      </>
    )
  }, [
    onClickVoucherDetail,
    onExportFileEVoucher,
    mutationExportEVoucher?.isLoading,
    ability,
    router.pathname,
    data?.data,
    data?.total,
    isError,
    renderToolbar,
    handleChangeSearch,
    handleChangePagination,
    columnFilters,
    globalFilter,
    isLoading,
    pagination,
    isFetching,
    sorting
  ])

  return RenderMain
}

export default MainPage
