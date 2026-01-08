import React, { FC, useCallback, useMemo, useState, useEffect } from 'react'
import MaterialReactTable from 'material-react-table'
import type { PaginationState, ColumnFiltersState } from '@tanstack/react-table'
import columns from './column'
import { Card, CardHeader, Breadcrumbs, Typography, Grid, Button } from '@mui/material'
import { useAppSelector, useAppDispatch } from 'odoo/src/hooks/useStore'
import { NavigateNext, Sync } from '@mui/icons-material'
import Link from 'next/link'
import { useSOHeadGetList, useRefreshToken, useRetryJournal } from 'src/hooks'
import { useRouter } from 'next/router'
import * as odooAuth from '../../../../odoo-auth/src/index'
import { filterString, filterBoolean, filterDateFrom, filterDateTo, filterInteger, refreshToken } from 'src/utils'
import { IListParamsSOHeader } from 'src/types'
import { isEqual } from 'lodash'
import { ModalError } from 'src/components'
import { LoadingButton } from '@mui/lab'
import { utilActions } from '../../../../odoo-utils/src/index'

const breadcrumbs = [
  <Link key='1' passHref href='/sales-order/delivery' color='error'>
    <Typography sx={{ cursor: 'pointer' }} fontWeight='600'>
      SO Delivery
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
  const searchRedux: IListParamsSOHeader = searchColumn?.find((o: any) => o?.title === 'Sales Order')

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
      mutationRetry.mutate('sales_order', {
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

  const existingFilter = useMemo(() => {
    return {
      title: 'Sales Order',
      page: pagination.pageIndex,
      pageSize: pagination.pageSize,
      idOdoo: filterInteger('id_odoo', columnFilters),
      numberSO: filterString('number_so', columnFilters),
      shipFrom: filterString('ship_from', columnFilters),
      createDateFrom: filterDateFrom('create_date', columnFilters),
      createDateTo: filterDateTo('create_date', columnFilters),
      vendor: filterString('vendor', columnFilters),
      paymentTerm: filterString('payment_term', columnFilters),
      dateOrderFrom: filterDateFrom('date_order', columnFilters),
      dateOrderTo: filterDateTo('date_order', columnFilters),
      sitesCode: filterString('sites_code', columnFilters),
      isSend: filterBoolean('is_send', columnFilters),
      createdAtFrom: filterDateFrom('created_at', columnFilters),
      createdAtTo: filterDateTo('created_at', columnFilters),
      createdBy: filterString('created_by', columnFilters)
    }
  }, [columnFilters, pagination.pageIndex, pagination.pageSize])

  const dataTable = useSOHeadGetList(existingFilter)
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
          id: 'ship_from',
          value: searchRedux?.shipFrom
        },
        {
          id: 'create_date',
          value: [searchRedux?.createDateFrom, searchRedux?.createDateTo]
        },
        {
          id: 'vendor',
          value: searchRedux?.vendor
        },
        {
          id: 'payment_term',
          value: searchRedux?.paymentTerm
        },
        {
          id: 'date_order',
          value: [searchRedux?.dateOrderFrom, searchRedux?.dateOrderTo]
        },
        {
          id: 'sites_code',
          value: searchRedux?.sitesCode
        },
        {
          id: 'payment_term',
          value: searchRedux?.paymentTerm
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
      setColumnFilters(filterFromRedux)
      setTempColumnFilters(filterFromRedux)
    }
  }, [isSetFilter, searchRedux])

  useEffect(() => {
    if (columnFilters.length && !showColumnFilters && isSetFilter) {
      setColumnFilters([])
      dispatch(odooAuth.CoreAuthActions.clearSearchColumn('Sales Order'))
    }
  }, [showColumnFilters, tempColumnFilters, searchRedux, dispatch, isSetFilter, columnFilters.length])

  useEffect(() => {
    if (searchRedux && !isEqual(columnFilters, tempColumnFilters) && Object.keys(searchRedux).length && isSetFilter) {
      dispatch(odooAuth.CoreAuthActions.clearSearchColumn('Sales Order'))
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
              <CardHeader title='SO Delivery' />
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
                router.push(`/sales-order/delivery/${row.original.id}`)
                setIsSetFilter(false)
                dispatch(odooAuth.CoreAuthActions.searchColumn(existingFilter))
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
    existingFilter,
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
