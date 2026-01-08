import { FC, useMemo, useState, useCallback, useContext } from 'react'
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import columns from './column'
import { useDeleteContent, useGetListTable } from '../hook'
import { Box, Button, Card, Tooltip, IconButton, Breadcrumbs, Typography, Link, Grid, debounce } from '@mui/material'
import { Refresh } from '@mui/icons-material'
import { useRouter } from 'next/router'
import { IListContent } from '../types'
import { ModalDelete } from 'src/components'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'

const MainPage: FC<{}> = () => {
  const router = useRouter()
  const mutationDelete = useDeleteContent()
  const dispatch = useAppDispatch()
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [sorting, setSorting] = useState<SortingState>([])
  const [contentSelected, setContentSelected] = useState<string>('')
  const ability = useContext(AbilityContext)

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)
  const toggleModalDelete = useCallback(() => {
    setOpenModalDelete(!openModalDelete)
  }, [openModalDelete])

  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const toggleModalDeleteContent = useCallback(
    (data: IListContent) => {
      setContentSelected(data?.contentId)
      toggleModalDelete()
    },
    [toggleModalDelete]
  )

  const dataTable = useGetListTable({
    columnFilters,
    globalFilter,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  const onClickCoinDetail = useCallback(
    (row: IListContent) => {
      router.push(`/content/detail/${row.contentId}/${row.status}`)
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
              router.push(`/content/add`)
            }}
            variant='contained'
          >
            Add Content
          </Button>
        )}
      </Box>
    )
  }, [refetch, router, ability])

  const onDeleteData = useCallback(() => {
    try {
      mutationDelete.mutate(
        {
          contentId: contentSelected
        },
        {
          onSuccess(data) {
            if (data) {
              toggleModalDelete()
              refetch()
              //set notif success and middleware listen this event
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Delete Content'
                })
              )
            }
          },
          onError(err) {
            console.log('err>>response>>submit', err)
          }
        }
      )
    } catch (error) {
      console.log('err>>response>>submit', error)
    }
  }, [dispatch, mutationDelete, toggleModalDelete, contentSelected, refetch])

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        <Breadcrumbs separator='›' aria-label='breadcrumb'>
          <Link underline='hover' color='inherit' href='/en'>
            Home
          </Link>
          <Link underline='hover' color='inherit' href='/en'>
            CMS
          </Link>
          <Typography color='text.primary'>Content</Typography>
        </Breadcrumbs>
        <Card sx={{ marginTop: 5 }}>
          <MaterialReactTable
            columns={columns(onClickCoinDetail, toggleModalDeleteContent, ability?.can('MANAGE', router.pathname))}
            data={data?.data ?? []} //data is undefined on first render
            enableRowNumbers
            rowNumberMode='static'
            initialState={{
              showColumnFilters: false,
              density: 'compact'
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
          <Grid item xs={12} md={6}>
            <ModalDelete openModal={openModalDelete} toggle={toggleModalDelete} deleteData={onDeleteData} />
          </Grid>
        </Card>
      </>
    )
  }, [
    isLoading,
    data?.data,
    data?.total,
    isError,
    toggleModalDelete,
    globalFilter,
    ability,
    router,
    pagination,
    isFetching,
    onDeleteData,
    openModalDelete,
    sorting,
    renderToolbar,
    onClickCoinDetail,
    handleChangeSearch,
    handleChangePagination,
    toggleModalDeleteContent
  ])

  return RenderMain
}

export default MainPage
