import { FC, useCallback, useEffect, useMemo, useState } from 'react'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

import MaterialReactTable from 'material-react-table'
import { Button, Card, CardHeader, Grid, useTheme } from '@mui/material'
import { LoadingButton } from '@mui/lab'
import { Save } from '@mui/icons-material'
import { CoreAuthActions } from '@prpo/auth'

import {
  useGetListItems,
  useGetListPrReq,
  useGetListTable,
  useGetListVendors,
  useGetListWarehouse
} from '../../hooks/poReport'
import { useAppDispatch, useAppSelector } from 'prpo/src/hooks/useStore'

import columns from './column'
import { IListPoReport } from 'src/types'
import { POAdvanceSearch } from 'src/components'

import * as Utils from '@prpo/utils'

import NProgress from 'nprogress'

const MainPage: FC<{}> = () => {
  const theme = useTheme()
  const dispatch = useAppDispatch()
  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === 'PO Report')?.payload

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [btnActivePrint, setBtnActivePrint] = useState<boolean>(true)
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 100
  })

  const [isAdvanceSearch, setIsAdvanceSearch] = useState<boolean>(false)
  const [poNumDesc, setPoNumDesc] = useState<string>('0')
  const [valueSearchItem, setValueSearchItem] = useState<string>('')
  const [valueSearchVendor, setValueSearchVendor] = useState<string>('')
  const [valueItemWarehouse, setValueItemWarehouse] = useState<string>('')
  const [valueItem, setValueItem] = useState<string>('')
  const [poDateFrom, setPoDateFrom] = useState<any>(null)
  const [poDateTo, setPoDateTo] = useState<any>(null)
  const [dueDateFrom, setDueDateFrom] = useState<any>(null)
  const [dueDateTo, setDueDateTo] = useState<any>(null)
  const [whseCode, setWhseCode] = useState<any>('')
  const [itemCode, setItemCode] = useState<any>('')
  const [vendorCode, setVendorCode] = useState<any>('')
  const [reqNum, setReqNum] = useState<any>('')
  const [poNum, setPoNum] = useState<any>('')
  const [poLine, setPoLine] = useState<any>('')
  const [rowSelection, setRowSelection] = useState<any>([])
  const [formEditState, setFormEditState] = useState<any>({})
  const [showGlobalFilter, setShowGlobalFilter] = useState<boolean>(false)

  const dataTable = useGetListTable({
    columnFilters,
    globalFilter,
    pagination,
    sorting,
    poDateFrom,
    poDateTo,
    dueDateFrom,
    dueDateTo,
    whseCode,
    itemCode,
    vendorCode,
    reqNum,
    poNum,
    poLine
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  const { data: listItems } = useGetListItems(
    valueSearchItem,
    valueItemWarehouse ? valueItemWarehouse : userData.user_whse.default_whse_code
  )
  const { data: listWarehouses } = useGetListWarehouse()
  const { data: listVendor } = useGetListVendors(valueSearchVendor)
  const { data: listPrReq } = useGetListPrReq()

  const masterData = {
    masterItem: listItems,
    masterWarehouse: listWarehouses,
    masterVendor: listVendor,
    prReqItemList: listPrReq
  }

  const dataparams = {
    page: 'PO Report',
    columnFilters: columnFilters,
    globalFilter: globalFilter,
    pagination: pagination,
    sorting: sorting,
    isAdvanceSearch: isAdvanceSearch,
    poNumDesc: poNumDesc,
    valueSearchItem: valueSearchItem,
    valueSearchVendor: valueSearchVendor,
    valueItemWarehouse: valueItemWarehouse,
    valueItem: valueItem,
    poDateFrom: poDateFrom,
    poDateTo: poDateTo,
    dueDateFrom: dueDateFrom,
    dueDateTo: dueDateTo,
    whseCode: whseCode,
    itemCode: itemCode,
    vendorCode: vendorCode,
    reqNum: reqNum,
    poNum: poNum,
    poLine: poLine,
    rowSelection: rowSelection,
    formEditState: formEditState
  }

  useEffect(() => {
    if (activeTabData?.page !== undefined) {
      setColumnFilters(activeTabData?.columnFilters)
      setSorting(activeTabData?.sorting)
      setPagination(activeTabData?.pagination)
      setGlobalFilter(activeTabData?.globalFilter)
      setIsAdvanceSearch(activeTabData?.isAdvanceSearch)
      setPoNumDesc(activeTabData?.poNumDesc)
      setValueSearchItem(activeTabData?.valueSearchItem)
      setValueSearchVendor(activeTabData?.valueSearchVendor)
      setValueItemWarehouse(activeTabData?.valueItemWarehouse)
      setValueItem(activeTabData?.valueItem)
      setPoDateFrom(activeTabData?.poDateFrom)
      setPoDateTo(activeTabData?.poDateTo)
      setDueDateFrom(activeTabData?.dueDateFrom)
      setDueDateTo(activeTabData?.dueDateTo)
      setWhseCode(activeTabData?.whseCode)
      setItemCode(activeTabData?.itemCode)
      setVendorCode(activeTabData?.vendorCode)
      setReqNum(activeTabData?.reqNum)
      setPoNum(activeTabData?.poNum)
      setPoLine(activeTabData?.poLine)
      setRowSelection(activeTabData?.rowSelection)
      setFormEditState(activeTabData?.formEditState)
      setShowGlobalFilter(activeTabData?.globalFilter ? true : false)
    }
  }, [
    activeTabData,
    setColumnFilters,
    setSorting,
    setPagination,
    setGlobalFilter,
    setIsAdvanceSearch,
    setPoNumDesc,
    setValueSearchItem,
    setValueSearchVendor,
    setValueItemWarehouse,
    setValueItem,
    setPoDateFrom,
    setPoDateTo,
    setDueDateFrom,
    setDueDateTo,
    setWhseCode,
    setItemCode,
    setVendorCode,
    setReqNum,
    setPoNum,
    setPoLine,
    setRowSelection,
    setFormEditState,
    setShowGlobalFilter
  ])

  const toggleViewDetails = useCallback((row: IListPoReport) => {}, [])

  const onSubmitFormData = useCallback(
    (val: any) => {
      try {
        setPoDateFrom(val.poDateFrom)
        setPoDateTo(val.poDateTo)
        setDueDateFrom(val.dueDateFrom)
        setDueDateTo(val.dueDateTo)
        setWhseCode(val.whseCode)
        setItemCode(val.itemCode)
        setReqNum(val.reqNum)
        setVendorCode(val.vendorCode)
        setPoNum(val.poNum)
        setPoLine(val.poLine)
        // setIsAdvanceSearch(false)

        dataparams.formEditState = undefined
        const newDataParams = dataparams

        if (activeTabData?.formEditState) {
          dispatch(CoreAuthActions.authRemoveFormPayload(newDataParams))
        }
      } catch (error) {
        console.log('err>>response>>submit', error)
      }
    },
    [isAdvanceSearch]
  )

  const exportPdf = useCallback(
    (table: any) => {
      const today = new Date()
      const dd = String(today.getDate()).padStart(2, '0')
      const mm = String(today.getMonth() + 1).padStart(2, '0') //January is 0!
      const yyyy = today.getFullYear()
      const hours = today.getHours()
      const minutes = today.getMinutes()
      const seconds = today.getSeconds()
      const dateNow = yyyy + mm + dd + hours + minutes + seconds

      const poDataList = table.getSelectedRowModel().flatRows.map((row: any) => row.original)
      const poNumSelected = table.getSelectedRowModel().flatRows.map((row: any) => row.original.po_num)
      const poNumDesc = table.getSelectedRowModel().flatRows.map((row: any) => row.original.po_num_desc)
      const vendorName = poDataList[0].vendor_name

      const fileName = `PurchaseOrderReport_${userData.user_whse.default_site_code}_${poNumDesc
        .toString()
        .replaceAll(',', '_')}_${dateNow}.zip`

      const fileNamePdf = `${vendorName.toString().replaceAll('*', '')}_${poDataList[0].whse_code}_${
        poDataList[0].po_num_desc
      }.pdf`

      // console.log('fileNamePdf', fileNamePdf)
      const params = {
        po_line: poLine
      }
      NProgress.start()
      setBtnActivePrint(false)
      Utils.HttpClient.get(`/api/export/purchaseorder/${poNumSelected.toString()}`, {
        params,
        responseType: 'blob'
      })
        .then(response => {
          const url = window.URL.createObjectURL(new Blob([response.data]))
          const link = document.createElement('a')
          link.href = url
          link.setAttribute('download', poNumDesc.length !== 1 ? fileName : fileNamePdf)
          document.body.appendChild(link)
          link.click()
          NProgress.done()
          setBtnActivePrint(true)
          setRowSelection({})
        })
        .catch(err => {
          NProgress.done()
          setBtnActivePrint(true)
          console.log('error>>generatePdf', err)
        })
    },
    [setBtnActivePrint, setRowSelection, poNumDesc, poLine]
  )

  const renderToolbar = useCallback(
    ({ table }: any) => {
      return (
        <Grid container spacing={5} sx={{ p: 2 }}>
          <Grid item xs={12} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Button
              sx={{ mr: 2 }}
              color='primary'
              variant='contained'
              onClick={() => setIsAdvanceSearch(!isAdvanceSearch)}
            >
              Advance Search
            </Button>

            {!btnActivePrint ? (
              <LoadingButton loading loadingPosition='start' startIcon={<Save />} variant='contained'>
                Export PDF
              </LoadingButton>
            ) : (
              <Button
                color='primary'
                variant='contained'
                onClick={() => exportPdf(table)}
                disabled={table.getSelectedRowModel().flatRows.length === 0 || !btnActivePrint}
              >
                Export PDF
              </Button>
            )}
          </Grid>
        </Grid>
      )
    },
    [isAdvanceSearch, btnActivePrint]
  )

  useEffect(() => {
    if (data?.result?.data.length === 0 || activeTabData?.isAdvanceSearch) {
      setIsAdvanceSearch(true)
    } else {
      setIsAdvanceSearch(false)
    }
  }, [data, activeTabData, setIsAdvanceSearch])

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        {isAdvanceSearch && (
          <Card sx={{ mb: 3 }}>
            <CardHeader title='Advance Search' />
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <POAdvanceSearch
                  masterData={masterData}
                  setFormData={(val: any) => onSubmitFormData(val)}
                  searchItem={(val: any) => setValueSearchItem(val)}
                  searchVendor={(val: any) => setValueSearchVendor(val)}
                  setPoNumDesc={(val: any) => setPoNumDesc(val)}
                  warehouseItem={(val: any) => setValueItemWarehouse(val)}
                  itemValue={(val: any) => setValueItem(val)}
                  setForm={(val: any) => setFormEditState(val)}
                />
              </Grid>
            </Grid>
          </Card>
        )}
        <Card sx={{ mb: 3 }}>
          <CardHeader title='Table List PO Report' />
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
                enableColumnFilters={false}
                // manualSorting
                // enableRowNumbers
                // enableFilters={false}
                // enableGlobalFilter={false}
                muiTableBodyRowProps={({ row }) => ({
                  sx: {
                    backgroundColor: row.index % 2 === 0 && theme.palette.mode === 'light' ? '#ebebf4' : '',
                    cursor: 'pointer'
                  },
                  onClick: () => toggleViewDetails(row.original)
                })}
                muiToolbarAlertBannerProps={
                  isError
                    ? {
                        color: 'error',
                        children: 'Error loading data'
                      }
                    : undefined
                }
                muiSearchTextFieldProps={() => ({
                  value: globalFilter,
                  onChange: (e: any) => setGlobalFilter(e.target.value),
                  sx: {
                    '.MuiInputAdornment-root': {
                      display: 'none'
                    }
                  }
                })}
                renderTopToolbarCustomActions={renderToolbar}
                onColumnFiltersChange={setColumnFilters}
                onGlobalFilterChange={setGlobalFilter}
                onShowGlobalFilterChange={setShowGlobalFilter}
                onPaginationChange={setPagination}
                onSortingChange={setSorting}
                enableRowSelection
                onRowSelectionChange={setRowSelection}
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
                  rowSelection,
                  showGlobalFilter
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
    isError,
    renderToolbar,
    columnFilters,
    globalFilter,
    pagination,
    isFetching,
    sorting,
    theme,
    isAdvanceSearch,
    setPoNumDesc,
    poNumDesc,
    setValueSearchItem,
    setValueItemWarehouse,
    setValueSearchVendor,
    masterData,
    setValueItem,
    rowSelection,
    showGlobalFilter
  ])

  return RenderMain
}

export default MainPage
