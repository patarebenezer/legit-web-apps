import React, { FC, useCallback, useMemo, useState, useEffect } from 'react'
import MaterialReactTable from 'material-react-table'
import type { PaginationState } from '@tanstack/react-table'
import columns from './column'
import { Card, CardHeader, Breadcrumbs, Typography, Button, Grid, Box } from '@mui/material'
import { useAppSelector, useAppDispatch } from 'odoo/src/hooks/useStore'
import { NavigateNext, Sync } from '@mui/icons-material'
import Link from 'next/link'
import { useGetJournal, useJournalAutoSalesPosHeadGetList, useRefreshToken, useRetryJournal } from 'src/hooks'
import { useRouter } from 'next/router'
import { filterBoolean, filterString, filterDateTo, filterDateFrom, filterInteger, refreshToken } from 'src/utils'
import * as odooAuth from '../../../../odoo-auth/src/index'
import { IListParamsHeaderJournal, dataResponseJournal } from 'src/types'
import { isEqual, uniqBy } from 'lodash'
import { ModalError, ModalUpload } from 'src/components'
import { LoadingButton } from '@mui/lab'
import { utilActions } from '../../../../odoo-utils/src/index'

const breadcrumbs = [
  <Link key='1' passHref href='/journal/invoice-bills' color='error'>
    <Typography fontWeight='600'>Invoice/Bills</Typography>
  </Link>
]

const MainPage: FC<{}> = () => {
  const router = useRouter()
  const mutation = useRefreshToken()
  const dispatch = useAppDispatch()
  const mutationRetry = useRetryJournal()

  const authRedux = useAppSelector(state => state.auth?.data)
  const searchColumn = useAppSelector(state => state?.auth?.searchColumn)
  const searchRedux: IListParamsHeaderJournal = searchColumn?.find((o: any) => o?.title === 'Invoice Bills')

  const [columnFilters, setColumnFilters] = useState<any>([])
  const [tempColumnFilters, setTempColumnFilters] = useState<any>([])
  const [showColumnFilters, setShowColumnFilters] = useState<boolean>(true)
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [isSetFilter, setIsSetFilter] = useState<boolean>(true)
  const [ddl, setDdl] = useState<dataResponseJournal[]>([])
  const [openModal, setOpenModal] = useState<boolean>(false)
  const [openModalUpload, setOpenModalUpload] = useState<boolean>(false)
  const [errorMessage, setErrorMessage] = useState<string>('')
  const [isRetry, setIsRetry] = useState<boolean>(false)

  const HandleClickError = useCallback((val: string) => {
    setOpenModal(true)
    setErrorMessage(val)
  }, [])

  const handleRetry = useCallback(() => {
    try {
      setIsRetry(true)
      mutationRetry.mutate('journal_invoice', {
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
      title: 'Invoice Bills',
      page: pagination.pageIndex,
      pageSize: pagination.pageSize,
      idOdoo: filterInteger('id_odoo', columnFilters),
      source: filterString('source', columnFilters),
      dateTrxFrom: filterDateFrom('date_trx', columnFilters),
      dateTrxTo: filterDateTo('date_trx', columnFilters),
      number: filterString('number', columnFilters),
      vendor: filterString('vendor', columnFilters),
      sitesCode: filterString('sites_code', columnFilters),
      isSend: filterBoolean('is_send', columnFilters),
      createdAtFrom: filterDateFrom('created_at', columnFilters),
      createdAtTo: filterDateTo('created_at', columnFilters),
      createdBy: filterString('created_by', columnFilters)
    }
  }, [columnFilters, pagination.pageIndex, pagination.pageSize])

  const dataTable = useJournalAutoSalesPosHeadGetList(filterExisting)
  const dataJournalDropdown = useGetJournal({})

  const { data, isError, isFetching, isLoading } = dataTable
  const { data: dataJournal } = dataJournalDropdown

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
          id: 'date_trx',
          value: [searchRedux?.dateTrxFrom, searchRedux?.dateTrxTo]
        },
        {
          id: 'number',
          value: searchRedux?.number
        },
        {
          id: 'vendor',
          value: searchRedux?.vendor
        },
        {
          id: 'sites_code',
          value: searchRedux?.sitesCode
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
      dispatch(odooAuth.CoreAuthActions.clearSearchColumn('Invoice Bills'))
    }
  }, [showColumnFilters, tempColumnFilters, dispatch, isSetFilter, columnFilters.length])

  useEffect(() => {
    if (searchRedux && !isEqual(columnFilters, tempColumnFilters) && Object.keys(searchRedux).length && isSetFilter) {
      dispatch(odooAuth.CoreAuthActions.clearSearchColumn('Invoice Bills'))
    }
  }, [columnFilters, dispatch, tempColumnFilters, searchRedux, isSetFilter])

  useEffect(() => {
    const option = uniqBy(dataJournal?.data, 'name')
    setDdl(option)
  }, [dataJournal?.data])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 10 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card>
          <Grid container spacing={5} sx={{ p: 2 }}>
            <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
              <CardHeader title='Invoice/Bills' />
              <Box display={'flex'} justifyContent={'center'} alignItems={'center'}>
                {isRetry ? (
                  <LoadingButton
                    sx={{ mr: 2 }}
                    loading
                    loadingPosition='start'
                    startIcon={<Sync />}
                    variant='contained'
                  >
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
                <Button
                  sx={{ backgroundColor: '#b95b8c', color: '#fff', ':hover': { backgroundColor: '#a02866' }, mr: 5 }}
                  color='inherit'
                  variant='contained'
                  onClick={() => {
                    setOpenModalUpload(true)
                  }}
                >
                  Bulk Upload
                </Button>
              </Box>
            </Grid>
          </Grid>
          <MaterialReactTable
            columns={columns(searchRedux, HandleClickError, ddl)}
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
                router.push(`/journal/invoice-bills/${row.original.id}`)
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
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
            muiTableBodyCellProps={{ size: 'small' }}
          />
          <ModalUpload
            openModal={openModalUpload}
            title='bulk_journal_invoice'
            toggle={(event: any, reason: any) => {
              reason && reason == 'backdropClick' ? () => {} : setOpenModalUpload(!openModalUpload)
            }}
            fileName='Invoice_Bills'
          />
          <ModalError openModal={openModal} toggle={() => setOpenModal(false)} errorMessage={errorMessage} />
        </Card>
      </>
    )
  }, [
    isRetry,
    handleRetry,
    searchRedux,
    HandleClickError,
    ddl,
    data?.data,
    data?.totalFilter,
    pagination,
    isFetching,
    isLoading,
    showColumnFilters,
    isError,
    openModalUpload,
    openModal,
    errorMessage,
    router,
    dispatch,
    filterExisting
  ])

  return RenderMain
}

export default MainPage
