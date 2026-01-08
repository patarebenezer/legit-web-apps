import React, { FC, useCallback, useMemo, useState, useEffect } from 'react'
import MaterialReactTable from 'material-react-table'
import type { PaginationState, ColumnFiltersState } from '@tanstack/react-table'
import columns from './column'
import { Card, CardHeader, Breadcrumbs, Typography, Grid, Button } from '@mui/material'
import { useAppSelector, useAppDispatch } from 'odoo/src/hooks/useStore'
import { NavigateNext, Sync } from '@mui/icons-material'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { useSOReturHeadGetList, useRefreshToken, useRetryJournal } from 'src/hooks'
import { filterString, filterBoolean, filterDateFrom, filterDateTo, refreshToken } from 'src/utils'
import * as odooAuth from '../../../../odoo-auth/src/index'
import { IListParamsSOReturHead } from 'src/types'
import { isEqual } from 'lodash'
import { ModalError } from 'src/components'
import { LoadingButton } from '@mui/lab'
import { utilActions } from '../../../../odoo-utils/src/index'

const breadcrumbs = [
  <Link key='1' passHref href='/sales-order/return' color='error'>
    <Typography sx={{ cursor: 'pointer' }} fontWeight={600}>
      SO Return
    </Typography>
  </Link>
]

const MainPage: FC<{}> = () => {
  const mutation = useRefreshToken()
  const dispatch = useAppDispatch()
  const router = useRouter()
  const mutationRetry = useRetryJournal()

  const authRedux = useAppSelector(state => state.auth?.data)
  const searchColumn = useAppSelector(state => state?.auth?.searchColumn)
  const searchRedux: IListParamsSOReturHead = searchColumn?.find((o: any) => o?.title === 'SO Return')

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [tempColumnFilters, setTempColumnFilters] = useState<any>([])
  const [showColumnFilters, setShowColumnFilters] = useState<boolean>(true)
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [isSetFilter, setIsSetFilter] = useState<boolean>(true)
  const [openModal, setOpenModal] = useState<boolean>(false)
  const [errorMessage, setErrorMessage] = useState<string>('')
  const [isRetry, setIsRetry] = useState<boolean>(false)

  const HandleClickError = useCallback((val: string) => {
    setOpenModal(true)
    setErrorMessage(val)
  }, [])

  const handleRetry = useCallback(() => {
    try {
      setIsRetry(true)
      mutationRetry.mutate('sales_order_return', {
        onSuccess(data) {
          if (data) {
            setIsRetry(false)
            dispatch(
              utilActions.UtilsShowAlert({
                type: 'success',
                msg: data.message
              })
            )
          }
        },
        onError(err) {
          dispatch(
            utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Retry Failed'
            })
          )
        }
      })
    } catch (err) {
      console.log(err)
    }
  }, [dispatch, mutationRetry])

  const filterExisting = useMemo(() => {
    return {
      title: 'SO Return',
      page: pagination.pageIndex,
      pageSize: pagination.pageSize,
      numberSO: filterString('number_so', columnFilters),
      isSend: filterBoolean('is_send', columnFilters),
      createdAtFrom: filterDateFrom('created_at', columnFilters),
      createdAtTo: filterDateTo('created_at', columnFilters),
      createdBy: filterString('created_by', columnFilters)
    }
  }, [columnFilters, pagination.pageIndex, pagination.pageSize])

  const dataTable = useSOReturHeadGetList(filterExisting)
  const { data, isError, refetch, isFetching, isLoading } = dataTable

  useEffect(() => {
    if (data) {
      refreshToken(mutation, authRedux.refresh_token, dispatch)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data])

  useEffect(() => {
    if (searchRedux && Object.keys(searchRedux).length && isSetFilter) {
      const filterFromRedux = [
        {
          id: 'number_so',
          value: searchRedux?.numberSO
        },
        {
          id: 'is_send',
          value: searchRedux?.isSend
        },
        {
          id: 'created_at',
          value: [searchRedux?.createdAtFrom, searchRedux?.createdAtTo]
        },
        {
          id: 'created_by',
          value: searchRedux?.createdBy
        }
      ]
      setPagination({
        pageIndex: searchRedux.page,
        pageSize: searchRedux.pageSize
      })
      setColumnFilters(filterFromRedux)
      setTempColumnFilters(filterFromRedux)
    }
  }, [isSetFilter, searchRedux])

  useEffect(() => {
    if (columnFilters.length && !showColumnFilters && isSetFilter) {
      setColumnFilters([])
      dispatch(odooAuth.CoreAuthActions.clearSearchColumn('SO Return'))
    }
  }, [showColumnFilters, tempColumnFilters, searchRedux, dispatch, isSetFilter, columnFilters.length])

  useEffect(() => {
    if (searchRedux && !isEqual(columnFilters, tempColumnFilters) && Object.keys(searchRedux).length && isSetFilter) {
      dispatch(odooAuth.CoreAuthActions.clearSearchColumn('SO Return'))
    }
  }, [columnFilters, dispatch, tempColumnFilters, searchRedux, isSetFilter])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 5 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>

        <Card>
          <Grid container spacing={5} sx={{ p: 2 }}>
            <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
              <CardHeader title='SO Return' />
              {isRetry ? (
                <LoadingButton loading loadingPosition='start' startIcon={<Sync />} variant='contained'>
                  Retry
                </LoadingButton>
              ) : (
                <Button
                  startIcon={<Sync />}
                  sx={{ mr: 2, backgroundColor: '#b95b8c', color: '#fff', ':hover': { backgroundColor: '#a02866' } }}
                  color='inherit'
                  variant='contained'
                  onClick={handleRetry}
                >
                  Retry
                </Button>
              )}
            </Grid>
          </Grid>
          <MaterialReactTable
            columns={columns(searchRedux, HandleClickError)}
            data={data?.data ? data?.data : []} //data is undefined on first render
            initialState={{
              columnVisibility: { id: false, error_message: false },
              showColumnFilters: true,
              density: 'compact'
            }}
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
            muiTableBodyRowProps={({ row }) => ({
              sx: {
                backgroundColor: '#FFFFFF'
              },
              onDoubleClick: () => {
                router.push(`/sales-order/return/${row.original.id}`)
                setIsSetFilter(false)
                dispatch(odooAuth.CoreAuthActions.searchColumn(filterExisting))
              }
            })}
            muiTableHeadRowProps={() => ({
              sx: {
                backgroundColor: '#F5F5F7'
              }
            })}
            onColumnFiltersChange={setColumnFilters}
            onPaginationChange={setPagination}
            onShowColumnFiltersChange={setShowColumnFilters}
            positionToolbarAlertBanner='bottom'
            rowCount={data?.totalFilter ?? 0}
            state={{
              pagination,
              showProgressBars: isFetching,
              isLoading,
              showColumnFilters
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
        <ModalError openModal={openModal} toggle={() => setOpenModal(false)} errorMessage={errorMessage} />
      </>
    )
  }, [
    isRetry,
    handleRetry,
    searchRedux,
    HandleClickError,
    filterExisting,
    data?.data,
    data?.totalFilter,
    pagination,
    isFetching,
    isLoading,
    showColumnFilters,
    isError,
    openModal,
    errorMessage,
    router,
    dispatch
  ])

  return RenderMain
}

export default MainPage
