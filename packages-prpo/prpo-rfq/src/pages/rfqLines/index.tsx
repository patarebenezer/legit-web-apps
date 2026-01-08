import { FC, useCallback, useMemo, useState, useEffect } from 'react'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import MaterialReactTable from 'material-react-table'
import { Card, CardHeader, Grid, useTheme } from '@mui/material'
import columns from './column'
import columnsVendor from '../rfqVendor/column'
import { useGetListTable, useUploadBulkRfq, useDeleteLine } from '../../hooks/rfqLines'
import useReziable from '../../../script'
import {
  useGetListTable as useGetListTableVendor,
  useGetListVendors,
  useAddVendor,
  useUpdateVendor,
  useDeleteVendor
} from '../../hooks/rfqVendor'
import { useAppSelector, useAppDispatch } from 'prpo/src/hooks/useStore'
import { IListRfqGenerateListLine, FormAddVendorPrice as submitVendor, valueRfq } from 'src/types'
import { RfqLines, FormAddVendorPrice, FormEditVendorPrice, ModalConfirm, ModalUploadAttachment } from 'src/components'
import * as Utils from '@prpo/utils'
import { useRouter } from 'next/router'
import NProgress from 'nprogress'
import { CoreAuthActions } from '@prpo/auth'

const MainPage: FC<{}> = () => {
  useReziable()
  const router = useRouter()
  const theme = useTheme()
  const mutationAddVendor = useAddVendor()
  const mutationUpdateVendor = useUpdateVendor()
  const mutationDeleteVendor = useDeleteVendor()
  const mutationDeleteLine = useDeleteLine()
  const mutationUploadBulk = useUploadBulkRfq()
  const dispatch = useAppDispatch()
  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === `RFQ Line - ${router.query.rfq}`)?.payload
  const payloadTitle = dataMultiTab?.find((o: any) => o?.title === `RFQ Line - ${router.query.rfq}`)

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [sorting, setSorting] = useState<SortingState>([])
  const [globalFilterRFQ, setGlobalFilterRFQ] = useState<string>('')
  const [showGlobalFilterRFQ, setShowGlobalFilterRFQ] = useState<boolean>(false)
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const [columnFiltersVendor, setColumnFiltersVendor] = useState<ColumnFiltersState>([])
  const [sortingVendor, setSortingVendor] = useState<SortingState>([])
  const [showGlobalFilterVendor, setShowGlobalFilterVendor] = useState<boolean>(false)
  const [globalFilterVendor, setGlobalFilterVendor] = useState<string>('')
  const [paginationVendor, setPaginationVendor] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const [rfqLine, setRfqLine] = useState<string>('')
  const [rfqId, setRfqId] = useState<any>(router.query.requisitionId)
  const [compareRfqId, setCompareRfqId] = useState<any>('')
  const [rfqIdTemp, setRfqIdTemp] = useState<any>(0)
  const [dataVendor, setDataVendor] = useState<any>({})
  const [isGenerate, setIsGenerate] = useState<boolean>(true)
  const [reset, setReset] = useState<boolean>(false)
  const [isDetail, setIsDetail] = useState<boolean>(false)
  const [valueSearchVendor, setValueSearchVendor] = useState<string>('')
  const [btnSaveAction, setBtnSaveAction] = useState<boolean>(false)
  const [btnDeleteAction, setBtnDeleteAction] = useState<boolean>(false)
  const [btnSubmitUpload, setBtnSubmitUpload] = useState<boolean>(false)
  const [btnDeleteActionLine, setBtnDeleteActionLine] = useState<boolean>(false)
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)
  const [openModalDeleteLine, setOpenModalDeleteLine] = useState<boolean>(false)
  const [openModalUpload, setOpenModalUpload] = useState<boolean>(false)
  const [valueDeleteId, setValueDeleteId] = useState<number>()
  const [valueDeleteLine, setValueDeleteLine] = useState<valueRfq>()
  const [dataItem, setDataItem] = useState<any>()

  const [reqNumSelect, setReqNumSelect] = useState<any>(0)
  const [vendorSelect, setVendorSelect] = useState<any>(0)
  const [addVendorPrice, setAddVendorPrice] = useState<any>([])
  const [editVendorPrice, setEditVendorPrice] = useState<any>([])
  const [loadNewData, setLoadNewData] = useState<boolean>(true)
  const [valueLinePurchashing, setValueLinePurchashing] = useState<any>('')

  const dataTable = useGetListTable({
    columnFilters,
    globalFilter: globalFilterRFQ,
    pagination,
    sorting,
    rfq_num: router.query.requisitionId === undefined ? 'default' : router.query.requisitionId
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  const dataTableVendor = useGetListTableVendor({
    columnFilters,
    globalFilter: globalFilterVendor,
    pagination: paginationVendor,
    sorting: sortingVendor,
    rfq_num: router.query.requisitionId,
    rfq_line: rfqLine
  })
  const { data: masterVendor } = useGetListVendors(valueSearchVendor)
  const { data: listVendor, isError: errorVendor, isFetching: fetchingVendor, refetch: refetchVendor } = dataTableVendor

  const dataparams = useMemo(() => {
    return {
      page: payloadTitle?.title === `RFQ Line - ${router.query.rfq}` ? `RFQ Line - ${router.query.rfq}` : 'RFQ Line',
      columnFilters: columnFilters,
      globalFilterRFQ: globalFilterRFQ,
      globalFilterVendor: globalFilterVendor,
      pagination: pagination,
      sorting: sorting,
      reqNumSelect: reqNumSelect,
      isDetail: isDetail,
      dataItem: dataItem,
      rfqLine: rfqLine,
      vendorSelect: vendorSelect,
      dataVendor: dataVendor,
      valueSearchVendor: valueSearchVendor,
      addVendorPrice: addVendorPrice,
      editVendorPrice: editVendorPrice,
      loadNewData: loadNewData,
      showGlobalFilterRFQ: showGlobalFilterRFQ,
      showGlobalFilterVendor: showGlobalFilterVendor,
      valueLinePurchashing: valueLinePurchashing
    }
  }, [
    valueLinePurchashing,
    addVendorPrice,
    columnFilters,
    dataItem,
    dataVendor,
    editVendorPrice,
    globalFilterRFQ,
    globalFilterVendor,
    isDetail,
    loadNewData,
    pagination,
    payloadTitle?.title,
    reqNumSelect,
    rfqLine,
    router.query.rfq,
    showGlobalFilterRFQ,
    showGlobalFilterVendor,
    sorting,
    valueSearchVendor,
    vendorSelect
  ])

  const masterData = {
    masterVendor: masterVendor
  }

  const toggleViewDetails = useCallback(
    (row: IListRfqGenerateListLine) => {
      setRfqLine(row.rfq_line.toString())
      setDataVendor(row)
      setIsDetail(false)
      setAddVendorPrice([])
      dataparams.addVendorPrice = undefined
      const newDataParams = dataparams
      if (activeTabData?.editVendorPrice && activeTabData?.addVendorPrice) {
        dispatch(CoreAuthActions.authRemoveFormPayload(newDataParams))
      }
    },
    [activeTabData?.addVendorPrice, activeTabData?.editVendorPrice, dataparams, dispatch]
  )

  const toggleModalDelete = useCallback(() => {
    setOpenModalDelete(!openModalDelete)
  }, [openModalDelete])

  const toggleModalDeleteLine = useCallback(() => {
    setOpenModalDeleteLine(!openModalDeleteLine)
  }, [openModalDeleteLine])

  const toggleModalUpload = useCallback(() => {
    setOpenModalUpload(!openModalUpload)
  }, [openModalUpload])

  const onSubmitFormDataSelectVendor = useCallback(
    (val: any) => {
      try {
        setIsGenerate(false)
      } catch (error) {
        console.log('err>>response>>submit', error)
      }
    },
    [isGenerate]
  )

  const onClickButtonDelete = useCallback(
    (val: number) => {
      setValueDeleteId(val)
      toggleModalDelete()
    },
    [toggleModalDelete]
  )

  const onClickButtonDeleteLine = useCallback(
    (val: valueRfq) => {
      setValueDeleteLine(val)
      toggleModalDeleteLine()
    },
    [toggleModalDeleteLine]
  )

  const toggleItemDetails = useCallback(
    (row: any) => {
      setDataItem(row)
      setIsDetail(true)
      setReset(!reset)
      setAddVendorPrice([])
      setEditVendorPrice([])
      dataparams.editVendorPrice = undefined
      dataparams.addVendorPrice = undefined
      const newDataParams = dataparams
      if (activeTabData.editVendorPrice && activeTabData.addVendorPrice) {
        dispatch(CoreAuthActions.authRemoveFormPayload(newDataParams))
      }
    },
    [activeTabData?.addVendorPrice, activeTabData?.editVendorPrice, dataparams, dispatch, reset]
  )

  const onSubmitFormData = useCallback(
    (val: submitVendor) => {
      if (activeTabData.editVendorPrice && activeTabData.addVendorPrice) {
        dataparams.editVendorPrice = undefined
        dataparams.addVendorPrice = undefined
        const newDataParams = dataparams

        dispatch(CoreAuthActions.authRemoveFormPayload(newDataParams))
      }
      val.site_code = userData?.user_whse.default_site_code
      val.created_by = {
        user_id: userData?.user_id,
        username: userData?.user_name,
        userfullname: userData?.user_fullname,
        useremail: userData?.user_email,
        user_role: userData?.user_role
      }
      try {
        setBtnSaveAction(true)
        mutationAddVendor.mutate(
          {
            ...val
          },
          {
            onSuccess(data: any) {
              if (data) {
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Add Vendor'
                  })
                )
              }
              refetchVendor()
              setReset(!reset)
              setBtnSaveAction(false)
            },
            onError(err: any) {
              console.log('err>>response>>submit', err)
            }
          }
        )
      } catch (error) {
        console.log('err>>response>>submit', error)
      }
    },
    [
      activeTabData?.editVendorPrice,
      activeTabData?.addVendorPrice,
      userData?.user_whse.default_site_code,
      userData?.user_id,
      userData?.user_name,
      userData?.user_fullname,
      userData?.user_email,
      userData?.user_role,
      dataparams,
      dispatch,
      mutationAddVendor,
      refetchVendor,
      reset
    ]
  )

  const onSubmitDeleteLine = useCallback(() => {
    const payload = {
      site_code: valueDeleteLine?.site_code,
      rfq_num: valueDeleteLine?.rfq_num,
      rfq_line: valueDeleteLine?.rfq_line,
      updated_by: {
        user_id: userData.user_id,
        username: userData.user_name,
        userfullname: userData.user_fullname,
        useremail: userData.user_email,
        user_role: userData.user_role
      }
    }
    try {
      setBtnDeleteActionLine(true)
      mutationDeleteLine.mutate(payload, {
        onSuccess(data: any) {
          if (data) {
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Success Delete Line'
              })
            )
            refetch()
            refetchVendor()
            setDataVendor({})
            toggleModalDeleteLine()
            setBtnDeleteActionLine(false)
          } else {
            toggleModalDelete()
            setBtnDeleteActionLine(false)
          }
        },
        onError(err: any) {
          setBtnDeleteActionLine(false)
          toggleModalDelete()
          console.log('err>>response>>submit', err)
        }
      })
    } catch (error) {
      setBtnDeleteActionLine(false)
      toggleModalDeleteLine()
      console.log('err>>response>>submit', error)
    }
  }, [
    dispatch,
    mutationDeleteLine,
    refetch,
    refetchVendor,
    toggleModalDelete,
    toggleModalDeleteLine,
    userData.user_email,
    userData.user_fullname,
    userData.user_id,
    userData.user_name,
    userData.user_role,
    valueDeleteLine?.rfq_line,
    valueDeleteLine?.rfq_num,
    valueDeleteLine?.site_code
  ])

  const onSubmitDeleteVendor = useCallback(() => {
    const payload = {
      id: valueDeleteId,
      updated_by: {
        user_id: userData?.user_id,
        username: userData?.user_name,
        userfullname: userData?.user_fullname,
        useremail: userData?.user_email,
        user_role: userData?.user_role
      }
    }
    if (activeTabData.editVendorPrice && activeTabData.addVendorPrice) {
      dataparams.editVendorPrice = undefined
      dataparams.addVendorPrice = undefined
      const newDataParams = dataparams

      dispatch(CoreAuthActions.authRemoveFormPayload(newDataParams))
    }
    try {
      setBtnDeleteAction(true)
      mutationDeleteVendor.mutate(payload, {
        onSuccess(data: any) {
          if (data) {
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Success Delete Vendor'
              })
            )
            refetch()
            refetchVendor()
            setIsDetail(false)
            toggleModalDelete()
            setBtnDeleteAction(false)
          } else {
            toggleModalDelete()
            setBtnDeleteAction(false)
          }
        },
        onError(err: any) {
          setBtnDeleteAction(false)
          toggleModalDelete()
          console.log('err>>response>>submit', err)
        }
      })
    } catch (error) {
      setBtnDeleteAction(false)
      toggleModalDelete()
      console.log('err>>response>>submit', error)
    }
  }, [
    valueDeleteId,
    userData.user_id,
    userData.user_name,
    userData.user_fullname,
    userData.user_email,
    userData.user_role,
    activeTabData?.editVendorPrice,
    activeTabData?.addVendorPrice,
    dataparams,
    dispatch,
    mutationDeleteVendor,
    refetch,
    refetchVendor,
    toggleModalDelete
  ])

  const onSubmitFormUpdateData = useCallback(
    (val: submitVendor) => {
      val.site_code = userData?.user_whse.default_site_code
      val.created_by = {
        user_id: userData?.user_id,
        username: userData?.user_name,
        userfullname: userData?.user_fullname,
        useremail: userData?.user_email,
        user_role: userData?.user_role
      }
      const payload: any = {
        id: dataItem.id,
        vendor_code: val.vendor_code?.split(' - ')[0],
        vendor_qty: val.vendor_qty,
        vendor_price: val.vendor_price,
        vendor_curr: val.vendor_curr,
        discount: val.discount,
        after_discount: val?.after_discount?.toString().replace(/,/g, ''),
        subtotal_price: val.subtotal_price,
        updated_by: val.created_by
      }
      try {
        setBtnSaveAction(true)
        mutationUpdateVendor.mutate(payload, {
          onSuccess(data: any) {
            if (data) {
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Update Vendor'
                })
              )

              setDataItem(data?.data?.result)
              refetchVendor()
              refetch()
              setValueSearchVendor('')
              setBtnSaveAction(false)
            } else {
              setBtnSaveAction(false)
            }
          },
          onError(err: any) {
            setBtnSaveAction(false)
            console.log('err>>response>>submit', err)
          }
        })
      } catch (error) {
        setBtnSaveAction(false)
        console.log('err>>response>>submit', error)
      }
    },
    [
      userData?.user_whse.default_site_code,
      userData?.user_id,
      userData?.user_name,
      userData?.user_fullname,
      userData?.user_email,
      userData?.user_role,
      dataItem?.id,
      mutationUpdateVendor,
      dispatch,
      refetch,
      refetchVendor
    ]
  )

  const onSubmitFormAttachment = useCallback(
    (val: any) => {
      val.rfq_num = rfqId
      val.requestor = {
        user_id: userData?.user_id,
        username: userData?.user_name,
        userfullname: userData?.user_fullname,
        useremail: userData?.user_email,
        user_role: userData?.user_role
      }
      try {
        setBtnSubmitUpload(true)
        mutationUploadBulk.mutate(
          {
            ...val
          },
          {
            onSuccess(data: any) {
              if (data) {
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Upload Bulk Vendor'
                  })
                )
              }
              refetch()
              toggleModalUpload()
              refetchVendor()
              setBtnSubmitUpload(false)
            },
            onError(err: any) {
              setBtnSubmitUpload(false)
              console.log('err>>response>>submit', err)
            }
          }
        )
      } catch (error) {
        setBtnSubmitUpload(false)
        console.log('err>>response>>submit', error)
      }
    },
    [
      rfqId,
      userData?.user_id,
      userData?.user_name,
      userData?.user_fullname,
      userData?.user_email,
      userData?.user_role,
      mutationUploadBulk,
      refetch,
      toggleModalUpload,
      refetchVendor,
      dispatch
    ]
  )

  const downloadRfq = useCallback(() => {
    NProgress.start()
    const fileName = `Template Bulk - ${router.query.rfq}.xlsx`
    Utils.HttpClient.get(`/api/rfq/DownloadTemplateRFQ/${userData.user_whse.default_site_code}/${rfqId}`, {
      responseType: 'blob'
    })
      .then((response: any) => {
        const url = window.URL.createObjectURL(new Blob([response.data]))
        const link = document.createElement('a')
        link.href = url
        link.setAttribute('download', fileName)
        document.body.appendChild(link)
        link.click()
        NProgress.done()
      })
      .catch((err: any) => {
        NProgress.done()
        console.log('error>>generateExcel', err)
      })
  }, [rfqId, router.query.rfq, userData.user_whse.default_site_code])

  useEffect(() => {
    if (
      rfqId === compareRfqId &&
      activeTabData?.addVendorPrice !== undefined &&
      activeTabData?.editVendorPrice !== undefined &&
      !loadNewData
    ) {
      setColumnFilters(activeTabData?.columnFilters)
      setSorting(activeTabData?.sorting)
      setPagination(activeTabData?.pagination)
      setIsDetail(activeTabData?.isDetail)
      setDataItem(activeTabData?.dataItem)
      setReqNumSelect(activeTabData?.reqNumSelect)
      setVendorSelect(activeTabData?.vendorSelect)
      setDataVendor(activeTabData?.dataVendor)
      setRfqLine(activeTabData?.rfqLine)
      setAddVendorPrice(activeTabData?.addVendorPrice)
      setEditVendorPrice(activeTabData?.editVendorPrice)
      setShowGlobalFilterRFQ(activeTabData?.globalFilterRFQ ? true : false)
      setShowGlobalFilterVendor(activeTabData?.showGlobalFilterVendor ? true : false)
      setGlobalFilterRFQ(activeTabData?.globalFilterRFQ)
      setGlobalFilterVendor(activeTabData?.globalFilterVendor)
      setValueLinePurchashing(activeTabData?.valueLinePurchashing)
    }
    if (loadNewData) {
      setGlobalFilterRFQ('')
      setGlobalFilterVendor('')
      setColumnFilters([])
      setSorting([])
      setPagination({ pageIndex: 0, pageSize: 10 })
      setIsDetail(false)
      setDataItem([])
      setReqNumSelect(0)
      setVendorSelect(0)
      setDataVendor({})
      setRfqLine('')
      setAddVendorPrice({})
      setEditVendorPrice({})
      setShowGlobalFilterRFQ(false)
      setShowGlobalFilterVendor(false)
      setLoadNewData(false)
      setValueLinePurchashing('')
    }
    // refetch()
    // refetchVendor()
  }, [
    setColumnFilters,
    setSorting,
    setPagination,
    setIsDetail,
    setDataItem,
    setReqNumSelect,
    refetch,
    refetchVendor,
    activeTabData?.addVendorPrice,
    activeTabData?.editVendorPrice,
    activeTabData?.columnFilters,
    activeTabData?.sorting,
    activeTabData?.pagination,
    activeTabData?.isDetail,
    activeTabData?.dataItem,
    activeTabData?.reqNumSelect,
    activeTabData?.vendorSelect,
    activeTabData?.dataVendor,
    activeTabData?.rfqLine,
    activeTabData?.valueLinePurchashing,
    reqNumSelect,
    loadNewData,
    activeTabData?.globalFilterRFQ,
    activeTabData?.globalFilterVendor,
    activeTabData,
    rfqId,
    compareRfqId
  ])

  useEffect(() => {
    if (rfqId !== compareRfqId) {
      setCompareRfqId(rfqId)
    }
  }, [compareRfqId, rfqId])

  const RenderMain = useMemo(() => {
    return (
      <>
        {isGenerate && (
          <Card sx={{ mb: 3 }}>
            <Grid container spacing={3} sx={{ mt: 5 }}>
              <Grid item xs={12}>
                <RfqLines
                  dataparams={dataparams}
                  data={data?.rfq_header}
                  setRfqTemp={(val: any) => setRfqId(val)}
                  setRfqId={(val: any) => {
                    setRfqId(val)
                    if (rfqIdTemp !== rfqId) {
                      setRfqIdTemp(val)
                      setLoadNewData(true)
                    } else {
                      setLoadNewData(false)
                    }
                    setRfqLine('')
                  }}
                  setRfqDesc={router.query.rfq ? router.query.rfq : ''}
                  requisitionId={router.query.requisitionId}
                  downloadRfq={downloadRfq}
                  uploadRfq={toggleModalUpload}
                  rfqStatus={valueLinePurchashing}
                />
              </Grid>
            </Grid>
          </Card>
        )}
        <div id='wrapper' className='wrapper'>
          <div id='box' className='boxLeft'>
            <Card sx={{ mb: 3 }}>
              <Grid container spacing={3}>
                <Grid item xs={12} sx={{ marginBottom: -10 }}>
                  <MaterialReactTable
                    columns={columns()}
                    data={data?.rfq_detail ?? []} //data is undefined on first render
                    initialState={{
                      showColumnFilters: false,
                      density: 'compact'
                    }}
                    manualFiltering
                    // manualPagination
                    enableStickyHeader
                    enableStickyFooter
                    enablePagination={false}
                    enableDensityToggle={false}
                    enableColumnFilters={false}
                    muiTableBodyRowProps={({ row }) => ({
                      sx: {
                        backgroundColor: row.index % 2 === 0 && theme.palette.mode === 'light' ? '#ebebf4' : '',
                        cursor: 'pointer'
                      },
                      className: row.original.rfq_line === reqNumSelect ? 'activeRow' : '',
                      hover: row.original.rfq_line === reqNumSelect ? false : true,
                      onClick: () => {
                        toggleViewDetails(row.original)
                        setReqNumSelect(row.original.rfq_line)
                        setVendorSelect(0)
                        setValueLinePurchashing(row.original.str_line_status_purchasing)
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
                    renderTopToolbarCustomActions={() => (
                      <CardHeader title='Table List RFQ Generation' sx={{ p: 1, ml: 2 }} />
                    )}
                    onColumnFiltersChange={setColumnFilters}
                    onShowGlobalFilterChange={setShowGlobalFilterRFQ}
                    onGlobalFilterChange={setGlobalFilterRFQ}
                    muiSearchTextFieldProps={() => ({
                      value: globalFilterRFQ,
                      onChange: (e: any) => setGlobalFilterRFQ(e.target.value),
                      sx: {
                        '.MuiInputAdornment-root': {
                          display: 'none'
                        }
                      }
                    })}
                    onPaginationChange={setPagination}
                    onSortingChange={setSorting}
                    positionToolbarAlertBanner='bottom'
                    rowCount={data?.rfq_detail?.totalCount ?? 0}
                    state={{
                      columnFilters,
                      globalFilter: globalFilterRFQ,
                      isLoading,
                      pagination,
                      showAlertBanner: isError,
                      showProgressBars: isFetching,
                      sorting,
                      showGlobalFilter: showGlobalFilterRFQ
                    }}
                    muiTableContainerProps={{ sx: { maxHeight: '255px', overflow: 'auto' } }}
                    muiTableBodyCellProps={{ size: 'small' }}
                  />
                </Grid>
              </Grid>
            </Card>
            <Card sx={{ mb: 3 }}>
              <Grid container spacing={3}>
                <Grid item xs={12} sx={{ marginBottom: -10 }}>
                  <MaterialReactTable
                    columns={columnsVendor([])}
                    data={listVendor ?? []} //data is undefined on first render
                    initialState={{ showColumnFilters: false, density: 'compact' }}
                    manualFiltering
                    // manualPagination
                    enableStickyHeader
                    enableStickyFooter
                    enablePagination={false}
                    enableColumnFilters={false}
                    enableDensityToggle={false}
                    muiTableBodyRowProps={({ row }) => ({
                      sx: {
                        backgroundColor: row.index % 2 === 0 && theme.palette.mode === 'light' ? '#ebebf4' : '',
                        cursor: 'pointer'
                      },
                      className: row.original.id === vendorSelect ? 'activeRow' : '',
                      hover: row.original.id === vendorSelect ? false : true,
                      onClick: () => {
                        toggleItemDetails(row.original)
                        setVendorSelect(row.original.id)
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
                    renderTopToolbarCustomActions={() => (
                      <CardHeader title='Table List Vendor RFQ' sx={{ p: 1, ml: 2 }} />
                    )}
                    onColumnFiltersChange={setColumnFiltersVendor}
                    onGlobalFilterChange={setGlobalFilterVendor}
                    onShowGlobalFilterChange={setShowGlobalFilterVendor}
                    muiSearchTextFieldProps={() => ({
                      value: globalFilterVendor,
                      onChange: (e: any) => setGlobalFilterVendor(e.target.value),
                      sx: {
                        '.MuiInputAdornment-root': {
                          display: 'none'
                        }
                      }
                    })}
                    onPaginationChange={setPaginationVendor}
                    onSortingChange={setSortingVendor}
                    positionToolbarAlertBanner='bottom'
                    rowCount={data?.result?.totalCount ?? 0}
                    state={{
                      columnFilters: columnFiltersVendor,
                      globalFilter: globalFilterVendor,
                      pagination: paginationVendor,
                      showAlertBanner: errorVendor,
                      showProgressBars: fetchingVendor,
                      sorting: sortingVendor,
                      showGlobalFilter: showGlobalFilterVendor
                    }}
                    muiTableContainerProps={{ sx: { maxHeight: '255px', overflow: 'auto' } }}
                    muiTableBodyCellProps={{ size: 'small' }}
                  />
                </Grid>
              </Grid>
            </Card>
          </div>
          <div id='handler' className='handler'></div>
          <Card id='box' className='boxRight'>
            <div style={{ width: '100%' }}>
              {isDetail ? (
                <FormEditVendorPrice
                  data={dataItem}
                  dataRfq={dataVendor}
                  isReset={reset}
                  masterData={masterData}
                  setFormData={(val: submitVendor) => onSubmitFormUpdateData(val)}
                  setForm={(val: any) => setEditVendorPrice(val)}
                  actionBack={(val: boolean) => {
                    setIsDetail(val)
                    setVendorSelect(0)
                  }}
                  searchVendor={(val: string) => setValueSearchVendor(val)}
                  actionDelete={onClickButtonDelete}
                  btnSaveAction={btnSaveAction}
                  btnDeleteAction={btnDeleteAction}
                  approvalStatus={data?.rfq_header?.rfq_approval_status_desc}
                  rfqStatus={valueLinePurchashing}
                />
              ) : (
                <FormAddVendorPrice
                  btnDeleteAction={btnDeleteActionLine}
                  dataRfq={dataVendor}
                  masterData={masterData}
                  isReset={reset}
                  setFormData={(val: submitVendor) => onSubmitFormData(val)}
                  onClickButtonDeleteLine={(val: valueRfq) => onClickButtonDeleteLine(val)}
                  setForm={(val: any) => setAddVendorPrice(val)}
                  btnSaveAction={btnSaveAction}
                  approvalStatus={data?.rfq_header?.rfq_approval_status_desc}
                  rfqStatus={valueLinePurchashing}
                />
              )}
              <div />
            </div>
          </Card>
        </div>
        <ModalConfirm
          openModal={openModalDelete}
          toggle={toggleModalDelete}
          actionSelect={() => onSubmitDeleteVendor()}
          isTriggerDelete={btnDeleteAction}
          isDeleteVendor
        />
        <ModalConfirm
          openModal={openModalDeleteLine}
          toggle={toggleModalDeleteLine}
          actionSelect={() => onSubmitDeleteLine()}
          isTriggerDelete={btnDeleteActionLine}
          isDeleteLine
        />
        <ModalUploadAttachment
          openModal={openModalUpload}
          toggle={toggleModalUpload}
          btnSendAttachment={btnSubmitUpload}
          setFormData={(val: any) => {
            onSubmitFormAttachment(val)
          }}
        />
        <input type='hidden' id='tempState' value={JSON.stringify(dataparams)} />
      </>
    )
  }, [
    isGenerate,
    dataparams,
    data?.rfq_header,
    data?.rfq_detail,
    data?.result?.totalCount,
    router.query.rfq,
    router.query.requisitionId,
    downloadRfq,
    toggleModalUpload,
    isError,
    columnFilters,
    globalFilterRFQ,
    isLoading,
    pagination,
    isFetching,
    sorting,
    showGlobalFilterRFQ,
    listVendor,
    columnFiltersVendor,
    globalFilterVendor,
    paginationVendor,
    errorVendor,
    fetchingVendor,
    sortingVendor,
    showGlobalFilterVendor,
    isDetail,
    dataItem,
    dataVendor,
    reset,
    masterData,
    onClickButtonDelete,
    btnSaveAction,
    btnDeleteAction,
    valueLinePurchashing,
    btnDeleteActionLine,
    openModalDelete,
    toggleModalDelete,
    openModalDeleteLine,
    toggleModalDeleteLine,
    openModalUpload,
    btnSubmitUpload,
    rfqIdTemp,
    rfqId,
    theme.palette.mode,
    reqNumSelect,
    toggleViewDetails,
    vendorSelect,
    toggleItemDetails,
    onSubmitFormUpdateData,
    onSubmitFormData,
    onClickButtonDeleteLine,
    onSubmitDeleteVendor,
    onSubmitDeleteLine,
    onSubmitFormAttachment
  ])

  return RenderMain
}

export default MainPage
