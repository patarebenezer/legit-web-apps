import { FC, useCallback, useEffect, useMemo, useState } from 'react'

import MaterialReactTable from 'material-react-table'
import { Button, Card, CardHeader, Grid, useTheme } from '@mui/material'
import { LoadingButton } from '@mui/lab'
import { Save } from '@mui/icons-material'

import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

import columns from './column'
import { IListPrReport } from 'src/types'
import { PRAdvanceSearch } from 'src/components'
import { useGetListTable, useGetListWarehouse } from '../../hooks/prReport'
import * as Utils from '@prpo/utils'
import { CoreAuthActions } from '@prpo/auth'
import NProgress from 'nprogress'
import { useAppDispatch, useAppSelector } from 'prpo/src/hooks/useStore'

// import moment from 'moment'

const MainPage: FC<{}> = () => {
  const theme = useTheme()
  const dispatch = useAppDispatch()
  const userData = useAppSelector((state: any) => state?.auth?.userData)

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [showGlobalFilter, setShowGlobalFilter] = useState<boolean>(false)
  const [sorting, setSorting] = useState<SortingState>([])
  const [formEditState, setFormEditState] = useState<any>({})
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const today = new Date()
  const dd = String(today.getDate()).padStart(2, '0')
  const mm = String(today.getMonth() + 1).padStart(2, '0') //January is 0!
  const yyyy = today.getFullYear()
  const dateNow = yyyy + '-' + mm + '-' + dd

  const [statusHead, setStatusHead] = useState<string>('')
  const [statusLinePurchasing, setStatusLinePurchasing] = useState<string>('')
  const [statusLineUser, setStatusLineUser] = useState<string>('')
  const [releaseFrom, setReleaseFrom] = useState<string>('')
  const [releaseTo, setReleaseTo] = useState<string>('')
  const [dueDateTo, setDueDateTo] = useState<string>('')
  const [dueDateFrom, setDueDateFrom] = useState<string>('')
  const [whseCode, setWhseCode] = useState<string>('')
  const [reqNumDesc, setReqNumDesc] = useState<string>('')
  const [btnExportAction, setBtnExportAction] = useState<boolean>(false)

  const [isAdvanceSearch, setIsAdvanceSearch] = useState<boolean>(false)

  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === 'PR Report')?.payload

  useEffect(() => {
    if (activeTabData?.page !== undefined) {
      setColumnFilters(activeTabData?.columnFilters)
      setSorting(activeTabData?.sorting)
      setPagination(activeTabData?.pagination)
      setGlobalFilter(activeTabData?.globalFilter)
      setStatusHead(activeTabData?.statusHead)
      setStatusLinePurchasing(activeTabData?.statusLinesPurchasing)
      setStatusLineUser(activeTabData?.statusLinesUser)
      setReleaseFrom(activeTabData?.releaseFrom)
      setReleaseTo(activeTabData?.releaseTo)
      setDueDateTo(activeTabData?.dueDateTo)
      setDueDateFrom(activeTabData?.dueDateFrom)
      setWhseCode(activeTabData?.whseCode)
      setReqNumDesc(activeTabData?.reqNumDesc)
      setIsAdvanceSearch(activeTabData?.isAdvanceSearch)
      setShowGlobalFilter(activeTabData?.globalFilter ? true : false)
      setFormEditState(activeTabData?.formEditState)
    }
  }, [
    activeTabData,
    setColumnFilters,
    setSorting,
    setPagination,
    setGlobalFilter,
    setShowGlobalFilter,
    setStatusHead,
    setStatusLinePurchasing,
    setStatusLineUser,
    setReleaseFrom,
    setReleaseTo,
    setDueDateTo,
    setDueDateFrom,
    setWhseCode,
    setReqNumDesc,
    setIsAdvanceSearch,
    setFormEditState
  ])

  const dataparams = {
    page: 'PR Report',
    columnFilters: columnFilters,
    globalFilter: globalFilter,
    pagination: pagination,
    sorting: sorting,
    statusHead: statusHead,
    statusLinePurchasing: statusLinePurchasing,
    statusLineUser: statusLineUser,
    releaseFrom: releaseFrom,
    releaseTo: releaseTo,
    dueDateTo: dueDateTo,
    dueDateFrom: dueDateFrom,
    whseCode: whseCode,
    reqNumDesc: reqNumDesc,
    isAdvanceSearch: isAdvanceSearch,
    formEditState: formEditState
  }

  const dataTable = useGetListTable({
    columnFilters,
    globalFilter,
    pagination,
    sorting,
    statusHead: statusHead,
    statusLinePurchasing: statusLinePurchasing,
    statusLineUser: statusLineUser,
    releaseFrom: releaseFrom,
    releaseTo: releaseTo,
    dueDateTo: dueDateTo,
    dueDateFrom: dueDateFrom,
    whseCode: whseCode,
    reqNumDesc: reqNumDesc
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  const { data: listWarehouse } = useGetListWarehouse()

  const masterData = {
    masterWarehouse: listWarehouse
  }

  const toggleViewDetails = useCallback((row: IListPrReport) => {}, [])

  const onSubmitFormData = useCallback(
    (val: any) => {
      try {
        setStatusHead(val?.statusHead?.toString() ? val?.statusHead?.toString() : '')
        setStatusLinePurchasing(val?.statusLinesPurchasing?.toString() ? val?.statusLinesPurchasing?.toString() : '')
        setStatusLineUser(val?.statusLinesUser?.toString() ? val?.statusLinesUser?.toString() : '')
        setReleaseFrom(val?.releaseFrom ? val?.releaseFrom : '')
        setReleaseTo(val?.releaseTo ? val?.releaseTo : '')
        setDueDateTo(val?.dueDateTo ? val?.dueDateTo : '')
        setDueDateFrom(val?.dueDateFrom ? val?.dueDateFrom : '')
        setWhseCode(val?.whseCode ? val?.whseCode : '')
        setReqNumDesc(val?.reqNumDesc ? val?.reqNumDesc : '')
        setIsAdvanceSearch(false)

        dataparams.formEditState = undefined
        const newDataParams = dataparams

        if (activeTabData?.formEditState) {
          dispatch(CoreAuthActions.authRemoveFormPayload(newDataParams))
        }
      } catch (error) {
        console.log('err>>response>>submit', error)
      }
    },
    [
      setIsAdvanceSearch,
      setStatusHead,
      setStatusLinePurchasing,
      setStatusLineUser,
      setReleaseFrom,
      setReleaseTo,
      setDueDateTo,
      setDueDateFrom,
      setWhseCode,
      setReqNumDesc,
      isAdvanceSearch,
      statusHead,
      statusLinePurchasing,
      statusLineUser,
      releaseFrom,
      releaseTo,
      dueDateTo,
      dueDateFrom,
      whseCode,
      reqNumDesc,
      activeTabData
    ]
  )

  const exportExcel = useCallback(
    (globalFilter: any, pagination: any) => {
      const today = new Date()
      const dd = String(today.getDate()).padStart(2, '0')
      const mm = String(today.getMonth() + 1).padStart(2, '0') //January is 0!
      const yyyy = today.getFullYear()
      const hours = today.getHours()
      const minutes = today.getMinutes()
      const seconds = today.getSeconds()
      const dateNow = yyyy + mm + dd + hours + minutes + seconds

      setBtnExportAction(true)
      NProgress.start()
      const fileName = `PR_Report_${dateNow}.xlsx`

      const params = {
        PageSize: pagination.pageSize,
        Paged: true,
        PageNumber: pagination.pageIndex + 1,
        QuerySearch: globalFilter,
        status_head: statusHead,
        status_lines_user: statusLineUser,
        status_lines_purchasing: statusLinePurchasing,
        release_from: releaseFrom,
        release_to: releaseTo,
        due_dateFrom: dueDateFrom,
        due_dateTo: dueDateTo,
        warehouse_code: whseCode,
        req_num_desc: reqNumDesc,
        site_code: userData?.user_whse?.default_site_code
      }
      Utils.HttpClient.get(`/api/reporting/requisitions/export`, { params, responseType: 'blob' })
        .then(response => {
          const url = window.URL.createObjectURL(new Blob([response.data]))
          const link = document.createElement('a')
          link.href = url
          link.setAttribute('download', fileName)
          document.body.appendChild(link)
          link.click()
          NProgress.done()
          setBtnExportAction(false)
        })
        .catch(err => {
          NProgress.done()
          setBtnExportAction(false)
          console.log('error>>generateExcel', err)
        })
    },
    [
      statusHead,
      statusLinePurchasing,
      statusLineUser,
      releaseFrom,
      releaseTo,
      dueDateTo,
      dueDateFrom,
      whseCode,
      reqNumDesc,
      setBtnExportAction
    ]
  )

  // console.log('statusHeadTemp', statusHeadTemp)

  const renderToolbar = useCallback(() => {
    return (
      <Grid container spacing={5} sx={{ p: 2 }}>
        <Grid item xs={12} sx={{ alignItems: 'center' }}>
          <Button
            sx={{ mr: 2 }}
            color='primary'
            variant='contained'
            onClick={() => setIsAdvanceSearch(!isAdvanceSearch)}
          >
            Advance Search
          </Button>
          {!btnExportAction ? (
            <Button color='primary' variant='contained' onClick={() => exportExcel(globalFilter, pagination)}>
              Export
            </Button>
          ) : (
            <LoadingButton loading loadingPosition='start' startIcon={<Save />} variant='contained'>
              Export
            </LoadingButton>
          )}
        </Grid>
      </Grid>
    )
  }, [isAdvanceSearch, globalFilter, pagination, btnExportAction])

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        {isAdvanceSearch && (
          <Card sx={{ mb: 3 }}>
            <CardHeader title='Advance Search' />
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <PRAdvanceSearch
                  setFormData={(val: any) => onSubmitFormData(val)}
                  masterData={masterData}
                  setForm={(val: any) => setFormEditState(val)}
                />
              </Grid>
            </Grid>
          </Card>
        )}
        <Card sx={{ mb: 3 }}>
          <CardHeader title='Table List PR Report' />
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <MaterialReactTable
                columns={columns(toggleViewDetails, data?.result)}
                data={data?.result?.data ?? []} //data is undefined on first render
                initialState={{ showColumnFilters: false, density: 'compact' }}
                manualFiltering
                manualPagination
                enableStickyHeader
                enableStickyFooter
                enableGlobalFilter={true}
                enableColumnFilters={false}
                enableDensityToggle={false}
                muiTableHeadProps={() => ({
                  sx: {
                    textTransform: 'none'
                  }
                })}
                muiTableBodyRowProps={({ row }) => ({
                  sx: {
                    backgroundColor: row.index % 2 === 0 && theme.palette.mode === 'light' ? '#ebebf4' : '',
                    cursor: 'pointer'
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
                onColumnFiltersChange={setColumnFilters}
                onGlobalFilterChange={setGlobalFilter}
                onPaginationChange={setPagination}
                onSortingChange={setSorting}
                onShowGlobalFilterChange={setShowGlobalFilter}
                muiSearchTextFieldProps={() => ({
                  value: globalFilter,
                  onChange: (e: any) => setGlobalFilter(e.target.value),
                  sx: {
                    '.MuiInputAdornment-root': {
                      display: 'none'
                    }
                  }
                })}
                enableRowSelection={false}
                positionToolbarAlertBanner='bottom'
                rowCount={data?.result?.totalCount ?? 0}
                state={{
                  columnFilters,
                  globalFilter,
                  isLoading,
                  pagination,
                  showAlertBanner: isError,
                  showProgressBars: isFetching,
                  sorting,
                  showGlobalFilter: showGlobalFilter
                }}
                muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
                muiTableBodyCellProps={{ size: 'small' }}
              />
            </Grid>
          </Grid>
        </Card>
        <input type='hidden' id='tempState' value={JSON.stringify(dataparams)} />
      </>
    )
  }, [
    isLoading,
    toggleViewDetails,
    data,
    data?.result?.totalCount,
    setShowGlobalFilter,
    showGlobalFilter,
    isError,
    renderToolbar,
    columnFilters,
    globalFilter,
    pagination,
    isFetching,
    sorting,
    theme,
    isAdvanceSearch,
    masterData,
    btnExportAction,
    formEditState
  ])

  return RenderMain
}

export default MainPage
