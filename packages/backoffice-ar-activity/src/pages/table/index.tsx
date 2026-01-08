import { useCallback, useMemo, useState, useContext } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
//MUI
import columns from './column'
import MaterialReactTable from 'material-react-table'
import { Refresh, Add, NavigateNext } from '@mui/icons-material'
import { Box, Button, Card, IconButton, Tooltip, CardHeader, debounce, Typography, Breadcrumbs } from '@mui/material'
//TYPES
import { IListArActivity } from 'src/types'
import type { PaginationState } from '@tanstack/react-table'
//HOOKS
import { useGetListTable } from 'src/hooks'
//COMPONENTS
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      CMS
    </Typography>
  </Link>,
  <Typography key='4' fontWeight='500'>
    AR Activity
  </Typography>
]

const ListArActivity = () => {
  //QUERY
  const router = useRouter()
  const ability = useContext(AbilityContext)

  //STATE
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  //QUERY GET LIST TABLE
  const { data, isError, isFetching, isLoading, refetch } = useGetListTable({
    globalFilter,
    pagination
  })

  //FUNCTIONS
  const onClickActivityDetail = useCallback(
    (row: IListArActivity) => {
      router.push(`ar-activity/detail/${row.arActivityId}`)
    },
    [router]
  )

  const onClivkManualTrigger = useCallback(
    (row: IListArActivity) => {
      router.push(`ar-activity/manual-trigger/${row.arActivityId}`)
    },
    [router]
  )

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

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

  //TOP TOOLBAR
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
            startIcon={<Add />}
            color='primary'
            onClick={() => {
              router.push(`/ar-activity/add`)
            }}
            variant='contained'
          >
            New Activity
          </Button>
        )}
      </Box>
    )
  }, [ability, router, refetch])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 5 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card>
          <CardHeader title='AR Activity' />
          <MaterialReactTable
            columns={columns(onClickActivityDetail, onClivkManualTrigger, ability?.can('MANAGE', router.pathname))}
            data={data?.data ?? []} //data is undefined on first render
            enableRowNumbers
            rowNumberMode='static'
            initialState={{
              showColumnFilters: false,
              density: 'compact',
              columnVisibility: { action: ability?.can('MANAGE', router.pathname) }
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
            onGlobalFilterChange={handleChangeSearch}
            onPaginationChange={handleChangePagination}
            positionToolbarAlertBanner='bottom'
            rowCount={data?.total ?? 0}
            state={{
              globalFilter,
              isLoading,
              pagination,
              showAlertBanner: isError,
              showProgressBars: isFetching
            }}
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
          />
        </Card>
      </>
    )
  }, [
    onClickActivityDetail,
    onClivkManualTrigger,
    ability,
    router.pathname,
    data?.data,
    data?.total,
    isError,
    renderToolbar,
    handleChangeSearch,
    handleChangePagination,
    globalFilter,
    isLoading,
    pagination,
    isFetching
  ])

  return RenderMain
}

export default ListArActivity
