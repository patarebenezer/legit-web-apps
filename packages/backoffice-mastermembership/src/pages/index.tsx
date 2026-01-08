import React, { FC, useCallback, useMemo, useState, useContext } from 'react'
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import columns from './column'
import { Refresh } from '@mui/icons-material'
import { useGetListTable } from '../hooks'
import { Box, Button, Card, CardHeader, IconButton, Tooltip, debounce } from '@mui/material'
import { IListMasterMembership } from 'src/types'
import { useRouter } from 'next/router'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'

const MainPage: FC<{}> = () => {
  //QUERY
  const router = useRouter()
  const ability = useContext(AbilityContext)

  //FETCH LIST MEMBERSHIP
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

  //FUNCTIONS
  const onClickTierListDetail = useCallback(
    (row: IListMasterMembership) => {
      router.push(`/master-membership/detail/${row.id}`)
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
    [cachePagination, debouncedResults]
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
              router.push(`/master-membership/add`)
            }}
            variant='contained'
          >
            Add Tier
          </Button>
        )}
      </Box>
    )
  }, [ability, router, refetch])

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        <Card>
          <CardHeader title='List Membership Tier' />
          <MaterialReactTable
            columns={columns(onClickTierListDetail)}
            data={data?.data ?? []} //data is undefined on first render
            enableRowNumbers
            rowNumberMode='static'
            initialState={{ showColumnFilters: false, density: 'compact' }}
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
            onGlobalFilterChange={handleChangeSearch}
            onPaginationChange={handleChangePagination}
            onSortingChange={setSorting}
            positionToolbarAlertBanner='bottom'
            rowCount={data?.total ?? 0}
            state={{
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
    isLoading,
    data?.data,
    isError,
    renderToolbar,
    data?.total,
    globalFilter,
    pagination,
    isFetching,
    sorting,
    onClickTierListDetail,
    handleChangeSearch,
    handleChangePagination
  ])

  return RenderMain
}

export default MainPage
