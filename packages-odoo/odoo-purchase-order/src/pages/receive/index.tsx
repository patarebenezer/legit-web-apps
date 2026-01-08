import React, { FC, useCallback, useMemo, useState, useEffect } from 'react'
import MaterialReactTable from 'material-react-table'
import type { PaginationState } from '@tanstack/react-table'
import columns from './column'
import { Card, CardHeader, Breadcrumbs, Typography, Grid, Button } from '@mui/material'
import { useAppSelector, useAppDispatch } from 'odoo/src/hooks/useStore'
import { NavigateNext, Sync } from '@mui/icons-material'
import Link from 'next/link'
import { usePOHeadGetList, useRefreshToken, useRetryJournal } from 'src/hooks'
import { useRouter } from 'next/router'
import * as odooAuth from '../../../../odoo-auth/src/index'
import { filterBoolean, filterString, filterDateFrom, filterDateTo, filterInteger, refreshToken } from 'src/utils'
import { IListParamsPOHead } from 'src/types'
import { isEqual } from 'lodash'
import { ModalError } from 'src/components'
import { LoadingButton } from '@mui/lab'
import { utilActions } from '../../../../odoo-utils/src/index'

const breadcrumbs = [
  <Link key='1' passHref href='/purchase-order/receive' color='error'>
    <Typography sx={{ cursor: 'pointer' }} fontWeight={600}>
      PO Receive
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
  const searchRedux: IListParamsPOHead = searchColumn?.find((o: any) => o?.title === 'Purchase Order')

  const [columnFilters, setColumnFilters] = useState<any>([])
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
      mutationRetry.mutate('purchase_order', {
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
      title: 'Purchase Order',
      page: pagination.pageIndex,
      pageSize: pagination.pageSize,
      idOdoo: filterInteger('id_odoo', columnFilters),
      source: filterString('source', columnFilters),
      numberPO: filterString('number_po', columnFilters),
      vendor: filterString('vendor', columnFilters),
      dateOrderFrom: filterDateFrom('date_order', columnFilters),
      dateOrderTo: filterDateTo('date_order', columnFilters),
      sitesCode: filterString('sites_code', columnFilters),
      paymentTerm: filterString('payment_term', columnFilters),
      dateApprovedFrom: filterDateFrom('date_approved', columnFilters),
      dateApprovedTo: filterDateTo('date_approved', columnFilters),
      isSend: filterBoolean('is_send', columnFilters),
      shipTo: filterString('ship_to', columnFilters),
      createdAtFrom: filterDateFrom('created_at', columnFilters),
      createdAtTo: filterDateTo('created_at', columnFilters),
      createdBy: filterString('created_by', columnFilters)
    }
  }, [columnFilters, pagination.pageIndex, pagination.pageSize])

  const dataTable = usePOHeadGetList(filterExisting)
  const { data, isError, isFetching, isLoading } = dataTable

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
          id: 'id_odoo',
          value: searchRedux?.idOdoo
        },
        {
          id: 'source',
          value: searchRedux?.source
        },
        {
          id: 'number_po',
          value: searchRedux?.numberPO
        },
        {
          id: 'ship_to',
          value: searchRedux?.shipTo
        },
        {
          id: 'vendor',
          value: searchRedux?.vendor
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
          id: 'date_approved',
          value: [searchRedux?.dateApprovedFrom, searchRedux?.dateApprovedTo]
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
      dispatch(odooAuth.CoreAuthActions.clearSearchColumn('Purchase Order'))
    }
  }, [showColumnFilters, tempColumnFilters, searchRedux, dispatch, isSetFilter, columnFilters.length])

  useEffect(() => {
    if (searchRedux && !isEqual(columnFilters, tempColumnFilters) && Object.keys(searchRedux).length && isSetFilter) {
      dispatch(odooAuth.CoreAuthActions.clearSearchColumn('Purchase Order'))
    }
  }, [columnFilters, dispatch, tempColumnFilters, searchRedux, isSetFilter])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 10 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>

        <Card>
          <Grid container spacing={5} sx={{ p: 2 }}>
            <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
              <CardHeader title='PO Receive' />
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
            initialState={{ columnVisibility: { id: false, error_message: false }, density: 'compact' }}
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
            muiTableBodyRowProps={({ row }) => ({
              sx: {
                backgroundColor: '#FFFFFF'
              },
              onDoubleClick: () => {
                router.push(`/purchase-order/receive/${row.original.id}`)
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
