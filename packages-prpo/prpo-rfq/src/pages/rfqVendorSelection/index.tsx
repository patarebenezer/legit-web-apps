import { FC, useCallback, useMemo, useState, useEffect } from 'react'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import MaterialReactTable from 'material-react-table'
import {
  Box,
  Button,
  Card,
  CardHeader,
  Grid,
  TextField,
  useTheme,
  CircularProgress,
  BoxProps,
  styled,
  TypographyProps
} from '@mui/material'
import { isVisible } from '../../../common'
import { LoadingButton } from '@mui/lab'
import { Save } from '@mui/icons-material'
import columns from './column'
import columnsVendorPricing from './vendorPricing/column'
import { useGetListTable } from '../../hooks/rfqItemProcess'

import {
  useGetListTableVendorPricing,
  useRfqApproval,
  userVendorSelect,
  useUpdateReason,
  useVendorSelectList,
  useGetListApprover,
  useGetListPic,
  useUpdateRfqApproval
} from 'src/hooks/rfqVendorSelection'
import * as Utils from '@prpo/utils'
import { useAppSelector, useAppDispatch } from 'prpo/src/hooks/useStore'
import { useRouter } from 'next/router'
import { ModalConfirm, ModalFormApproval } from 'src/components'

import NProgress from 'nprogress'

const BoxWrapper = styled(Box)<BoxProps>(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  [theme.breakpoints.down('md')]: {
    flexDirection: 'column',
    justifyContent: 'normal',
    alignItems: 'normal'
  }
}))

const TypographyApprovalStatus = styled('h4')<TypographyProps>(({ theme }) => ({
  marginRight: '20px',
  fontWeight: 500,
  [theme.breakpoints.down('md')]: {
    marginLeft: '20px',
    marginTop: '-10px'
  }
}))

type IProps = {
  rfqId: string
}

const MainPage: FC<IProps> = props => {
  const { rfqId } = props

  const theme = useTheme()
  const router = useRouter()
  const dispatch = useAppDispatch()

  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const fieldData = useAppSelector(
    (state: any) => state?.auth?.userData?.user_auth_object.find((x: any) => x.page_id === 3)?.auth_object_detail
  )
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find(
    (o: any) => o?.title === `RFQ Vendor Selection - ${router.query.rfq}`
  )?.payload

  const mutationRfqApproval = useRfqApproval()
  const mutationVendorSelect = userVendorSelect()
  const mutationVendorSelectList = useVendorSelectList()
  const mutationRfqUpdateReason = useUpdateReason()
  const mutationRfqUpdateApproval = useUpdateRfqApproval()

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [showGlobalFilter, setShowGlobalFilter] = useState<boolean>(false)
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const [columnFiltersVendorPricing, setColumnFiltersVendorPricing] = useState<ColumnFiltersState>([])
  const [globalFilterVendorPricing, setGlobalFilterVendorPricing] = useState<string>('')
  const [showGlobalFilterVendorPricing, setShowGlobalFilterVendorPricing] = useState<boolean>(false)
  const [sortingVendorSelection, setSortingVendorSelection] = useState<SortingState>([])
  const [paginationVendorPricing, setPaginationVendorPricing] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const [openModalConfirm, setOpenModalConfirm] = useState<boolean>(false)
  const [openModalApproval, setOpenModalApproval] = useState<boolean>(false)
  const [itemVendor, setItemVendor] = useState<any>({})
  const [btnActivePrint, setBtnActivePrint] = useState<boolean>(false)
  const [reqNumSelect, setReqNumSelect] = useState<any>(0)
  const [rfqLine, setRfqLine] = useState<string>('0')
  const [btnSaveAction, setBtnSaveAction] = useState<boolean>(false)
  const [btnSaveLoading, setBtnSaveloading] = useState<boolean>(false)
  const [btnSendApproval, setBtnSendApproval] = useState<boolean>(false)
  const [isReset, setIsReset] = useState<boolean>(false)
  const [reason, setReason] = useState<any>('')
  const [listType, setListType] = useState<any>([])
  const [allowRefetch, setAllowRefetch] = useState<boolean>(true)

  const dataparams = useMemo(() => {
    return {
      page: `RFQ Vendor Selection - ${router.query.rfq}`,
      parentRfqTitle: `RFQ Line - ${router.query.rfq}`,
      globalFilter: globalFilter,
      pagination: pagination,
      globalFilterVendorPricing: globalFilterVendorPricing,
      paginationVendorPricing: paginationVendorPricing,
      reqNumSelect: reqNumSelect,
      rfqLine: rfqLine,
      reason: reason,
      itemVendor: itemVendor,
      btnSaveAction: btnSaveAction
    }
  }, [
    btnSaveAction,
    globalFilter,
    globalFilterVendorPricing,
    itemVendor,
    pagination,
    paginationVendorPricing,
    reason,
    reqNumSelect,
    rfqLine,
    router.query.rfq
  ])

  const toggleModalConfirm = useCallback(() => {
    setOpenModalConfirm(!openModalConfirm)
  }, [openModalConfirm])

  const toggleModalApproval = useCallback(() => {
    Utils.HttpClient.get(
      `/api/rfq/RFQApprovalLoadSelection?rfq_num=${router.query.rfqId}&site_code=${userData.user_whse.default_site_code}`
    )
      .then(response => {
        setListType(response.data.result.dropdown_data)
        setOpenModalApproval(!openModalApproval)
        setIsReset(!isReset)
      })
      .catch(err => {
        NProgress.done()
        console.log('error', err)
      })
  }, [router.query.rfqId, userData.user_whse.default_site_code, openModalApproval, isReset])

  const dataTable = useGetListTable({
    site_code: userData.user_whse.default_site_code,
    req_num: Number(router.query.rfqId),
    columnFilters,
    globalFilter,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable
  const { data: listApprover, refetch: listApproverRefetch } = useGetListApprover()
  const { data: listDataPic, refetch: listPicRefetch } = useGetListPic()

  const dataTableVendorPricing = useGetListTableVendorPricing({
    site_code: userData.user_whse.default_site_code,
    rfq_num: Number(router.query.rfqId),
    rfq_line: Number(rfqLine),
    columnFilters: columnFiltersVendorPricing,
    globalFilter: globalFilterVendorPricing,
    pagination: paginationVendorPricing,
    sorting: sortingVendorSelection
  })
  const { data: listVendorPricing, refetch: refetchVendorPricing } = dataTableVendorPricing

  const toggleVendorSelection = useCallback(
    (row: any) => {
      toggleModalConfirm()
      setItemVendor(row)
    },
    [itemVendor, toggleModalConfirm]
  )

  const onSubmitFormData = useCallback(
    (val: any) => {
      let obj = listDataPic.find((o: any) => o.pic_name === val.requestor_pic)
      val.rfq_num = router.query.rfqId
      val.requestor_pic = obj.pic_name
      val.requestor_email = obj.pic_email
      val.requestor = {
        user_id: userData.user_id,
        username: userData.user_name,
        userfullname: userData.user_fullname,
        useremail: userData.user_email,
        user_role: userData.user_role
      }
      try {
        setBtnSendApproval(true)
        if (val.rfq_form !== '' && val.rfq_form.includes('Load')) {
          mutationRfqUpdateApproval.mutate(
            {
              ...val
            },
            {
              onSuccess(data: any) {
                if (data) {
                  dispatch(
                    Utils.utilActions.UtilsShowAlert({
                      type: 'success',
                      msg: 'Success Update RFQ Approval'
                    })
                  )
                  refetch()
                  setBtnSendApproval(false)
                  setOpenModalApproval(false)
                  setIsReset(false)
                } else {
                  refetch()
                  setBtnSendApproval(false)
                }
              },
              onError(err: any) {
                if (err.message === '"undefined" is not valid JSON') {
                  dispatch(
                    Utils.utilActions.UtilsShowAlert({
                      type: 'error',
                      msg: 'Error upload file..!'
                    })
                  )
                }
                refetch()
                setBtnSendApproval(false)
                console.log('err>>response>>submit', err)
              }
            }
          )
        } else {
          mutationRfqApproval.mutate(
            {
              ...val
            },
            {
              onSuccess(data: any) {
                if (data) {
                  dispatch(
                    Utils.utilActions.UtilsShowAlert({
                      type: 'success',
                      msg: 'Success Create RFQ Approval'
                    })
                  )
                  refetch()
                  setBtnSendApproval(false)
                  setOpenModalApproval(false)
                  setIsReset(false)
                } else {
                  refetch()
                  setBtnSendApproval(false)
                }
              },
              onError(err: any) {
                refetch()
                setBtnSendApproval(false)
                console.log('err>>response>>submit', err)
              }
            }
          )
        }
      } catch (error) {
        setBtnSendApproval(false)
        console.log('err>>response>>submit', error)
      }
    },
    [
      router.query.rfqId,
      userData.user_id,
      userData.user_name,
      userData.user_fullname,
      userData.user_email,
      userData.user_role,
      mutationRfqUpdateApproval,
      dispatch,
      refetch,
      mutationRfqApproval
    ]
  )

  const actionSelect = useCallback(() => {
    try {
      mutationVendorSelectList.mutate(
        {
          site_code: userData.user_whse.default_site_code,
          rfq_num: itemVendor.rfq_num,
          rfq_vendor_id_list: [itemVendor.id],
          updated_by: {
            user_id: userData.user_id,
            username: userData.user_name,
            userfullname: userData.user_fullname,
            useremail: userData.user_email,
            user_role: userData.user_role
          }
        },
        {
          onSuccess(data: any) {
            if (data) {
              //set notif success and middleware listen this event
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Select Vendor'
                })
              )
              setOpenModalConfirm(!openModalConfirm)
              setRfqLine('0')
              setReqNumSelect(0)
              refetch()
            }
          },
          onError(err) {
            console.log('err>>response>>submit', err)
          }
        }
      )

      // setIsLoadingModalUser(true)
    } catch (error) {
      console.log('err>>response>>submit', error)
    }
  }, [mutationVendorSelect, refetch, openModalConfirm, setReqNumSelect])

  const toggleViewDetails = useCallback(
    (row: any) => {
      setRfqLine(row.rfq_line)
      refetchVendorPricing()
    },
    [rfqLine, refetchVendorPricing]
  )

  const findBestAction = useCallback(() => {
    Utils.HttpClient.get(`/api/rfq/vendor/findbest/${userData.user_whse.default_site_code}/${router.query.rfqId}`)
      .then((response: any) => {
        if (response?.data?.result?.length !== 0) {
          mutationVendorSelectList.mutate(
            {
              site_code: userData.user_whse.default_site_code,
              rfq_num: Number(router.query.rfqId),
              rfq_vendor_id_list: response?.data?.result?.map((e: any) => e?.id),
              updated_by: {
                user_id: userData.user_id,
                username: userData.user_name,
                userfullname: userData.user_fullname,
                useremail: userData.user_email,
                user_role: userData.user_role
              }
            },
            {
              onSuccess(data: any) {
                if (data) {
                  //set notif success and middleware listen this event
                  dispatch(
                    Utils.utilActions.UtilsShowAlert({
                      type: 'success',
                      msg: 'Success Find Best Vendor'
                    })
                  )
                  refetch()
                  setRfqLine('0')
                  setReqNumSelect(0)
                  // setDataVendorPricing([])
                }
              },
              onError(err) {
                console.log('err>>response>>submit', err)
              }
            }
          )
        }
      })
      .catch((err: any) => {
        console.log('error>>getVendorPricing', err)
      })
  }, [rfqLine, setReqNumSelect])

  const exportPdf = useCallback(() => {
    const today = new Date()
    const dd = String(today.getDate()).padStart(2, '0')
    const mm = String(today.getMonth() + 1).padStart(2, '0') //January is 0!
    const yyyy = today.getFullYear()
    const hours = today.getHours()
    const minutes = today.getMinutes()
    const seconds = today.getSeconds()
    const dateNow = yyyy + mm + dd + hours + minutes + seconds

    const fileName = `RFQReport_${userData.user_whse.default_site_code}_${router.query.rfq}_${dateNow}.pdf`
    NProgress.start()
    setBtnActivePrint(true)
    Utils.HttpClient.get(`/api/export/rfq/${userData.user_whse.default_site_code}/${router.query.rfqId}`, {
      responseType: 'blob'
    })
      .then(response => {
        const url = window.URL.createObjectURL(new Blob([response.data]))
        const link = document.createElement('a')
        link.href = url
        link.setAttribute('download', fileName)
        document.body.appendChild(link)
        link.click()
        NProgress.done()
        setBtnActivePrint(false)
      })
      .catch(err => {
        setBtnActivePrint(false)
        NProgress.done()
        console.log('error>>generatePDF', err)
      })
  }, [rfqLine, setBtnActivePrint])

  const renderToolbar = useCallback(() => {
    return (
      <Box sx={{ display: 'block', minWidth: '70%' }}>
        {data?.result?.rfq_header?.rfq_num === Number(router.query.rfqId) ? (
          <Grid container spacing={3} sx={{ p: 1 }}>
            <Grid item xs={12} md={3} sx={{ alignItems: 'center' }}>
              <TextField
                id='rfq_vendor_selection_rfq_num'
                label='RFQ Num'
                type='text'
                size='small'
                value={router.query.rfq}
                disabled
                color='primary'
                sx={{ mr: 3, mb: 3 }}
              />
            </Grid>
            {data?.result?.rfq_header?.rfq_approval_status_desc !== '' &&
            data?.result?.rfq_header?.rfq_approval_status_desc !== 'Rejected' ? (
              <Grid item xs={12} md={9} sx={{ alignItems: 'center' }}>
                {isVisible(fieldData, 'rfq_vendor_selection_print') && (
                  <>
                    {!btnActivePrint ? (
                      <Button
                        id='rfq_vendor_selection_print'
                        color='primary'
                        variant='contained'
                        sx={{ mr: 3 }}
                        onClick={() => exportPdf()}
                        disabled={btnActivePrint}
                      >
                        Print
                      </Button>
                    ) : (
                      <LoadingButton
                        sx={{ mr: 3 }}
                        loading
                        loadingPosition='start'
                        startIcon={<Save />}
                        variant='contained'
                      >
                        Print
                      </LoadingButton>
                    )}
                  </>
                )}
              </Grid>
            ) : (
              <Grid item xs={12} md={9} sx={{ alignItems: 'center', textAlign: 'right' }}>
                {isVisible(fieldData, 'rfq_vendor_selection_find_best') && (
                  <Button
                    id='rfq_vendor_selection_find_best'
                    color='primary'
                    variant='contained'
                    sx={{ mr: 3 }}
                    onClick={findBestAction}
                  >
                    Find Best
                  </Button>
                )}
                {isVisible(fieldData, 'rfq_vendor_selection_print') && (
                  <>
                    {!btnActivePrint ? (
                      <Button
                        id='rfq_vendor_selection_print'
                        color='primary'
                        variant='contained'
                        sx={{ mr: 3 }}
                        onClick={() => exportPdf()}
                        disabled={btnActivePrint}
                      >
                        Print
                      </Button>
                    ) : (
                      <LoadingButton
                        sx={{ mr: 3 }}
                        loading
                        loadingPosition='start'
                        startIcon={<Save />}
                        variant='contained'
                      >
                        Print
                      </LoadingButton>
                    )}
                  </>
                )}
                {isVisible(fieldData, 'rfq_vendor_selection_edit') && (
                  <>
                    {btnSaveAction ? (
                      <>
                        {btnSaveLoading ? (
                          <LoadingButton loading loadingPosition='start' startIcon={<Save />} variant='contained'>
                            Save
                          </LoadingButton>
                        ) : (
                          <Button
                            id='rfq_vendor_selection_save'
                            color='primary'
                            variant='contained'
                            sx={{ mr: 3 }}
                            onClick={() => {
                              setBtnSaveloading(true)
                              const payload = {
                                site_code: userData.user_whse.default_site_code,
                                rfq_num: Number(router.query.rfqId),
                                updated_by: {
                                  user_id: userData.user_id,
                                  username: userData.user_name,
                                  userfullname: userData.user_fullname,
                                  useremail: userData.user_email,
                                  user_role: userData.user_role
                                },
                                rfq_stat: '',
                                rfq_description: '',
                                due_date: null,
                                rfq_reason: reason
                              }
                              try {
                                mutationRfqUpdateReason.mutate(
                                  {
                                    ...payload
                                  },
                                  {
                                    onSuccess(data: any) {
                                      if (data) {
                                        dispatch(
                                          Utils.utilActions.UtilsShowAlert({
                                            type: 'success',
                                            msg: 'Success Update Reason'
                                          })
                                        )
                                        refetch()
                                        setBtnSaveloading(false)
                                        setBtnSaveAction(false)
                                      }
                                    },
                                    onError(err: any) {
                                      setBtnSaveloading(false)
                                      setBtnSaveAction(true)
                                      console.log('err>>response>>submit', err)
                                    }
                                  }
                                )
                              } catch (error) {
                                setBtnSaveloading(false)
                                setBtnSaveAction(true)
                                console.log('err>>response>>submit', error)
                              }
                              // console.log('payload', payload)
                            }}
                            // onClick={() => exportPdf()}
                            // disabled={btnActivePrint}
                          >
                            Save
                          </Button>
                        )}
                      </>
                    ) : (
                      <Button
                        id='rfq_vendor_selection_edit'
                        color='primary'
                        variant='contained'
                        sx={{ mr: isVisible(fieldData, 'rfq_vendor_selection_send_approval') ? 3 : 0 }}
                        onClick={() => {
                          setBtnSaveAction(!btnSaveAction)
                        }}
                        // onClick={() => exportPdf()}
                        // disabled={btnActivePrint}
                      >
                        Edit
                      </Button>
                    )}
                  </>
                )}
                {isVisible(fieldData, 'rfq_vendor_selection_send_approval') && (
                  <Button
                    id='rfq_vendor_selection_send_approval'
                    color='primary'
                    disabled={data?.result?.rfq_header?.is_rfq_approval}
                    variant='contained'
                    onClick={toggleModalApproval}
                  >
                    Send Approval
                  </Button>
                )}
              </Grid>
            )}
          </Grid>
        ) : (
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', p: 10 }}>
            <CircularProgress disableShrink />
          </Box>
        )}

        <Grid container spacing={3} sx={{ p: 1 }}>
          <Grid item xs={12} md={12} sx={{ alignItems: 'center' }}>
            {data?.result?.rfq_header?.rfq_num === Number(router.query.rfqId) &&
            data?.result?.rfq_header?.rfq_reason !== undefined ? (
              <TextField
                id='rfq_vendor_selection_reason'
                className='form-control'
                label='Reason'
                placeholder='Write the reason'
                value={reason ? reason : ''}
                disabled={btnSaveAction === false}
                color='primary'
                fullWidth
                multiline
                rows={2}
                onChange={(e: any) => setReason(e.target.value)}
              />
            ) : (
              ''
            )}
          </Grid>
        </Grid>
      </Box>
    )
  }, [
    router.query.rfq,
    router.query.rfqId,
    data?.result?.rfq_header?.rfq_num,
    data?.result?.rfq_header?.rfq_approval_status_desc,
    data?.result?.rfq_header?.is_rfq_approval,
    data?.result?.rfq_header?.rfq_reason,
    fieldData,
    btnActivePrint,
    findBestAction,
    btnSaveAction,
    btnSaveLoading,
    toggleModalApproval,
    reason,
    exportPdf,
    userData.user_whse.default_site_code,
    userData.user_id,
    userData.user_name,
    userData.user_fullname,
    userData.user_email,
    userData.user_role,
    mutationRfqUpdateReason,
    dispatch,
    refetch
  ])

  useEffect(() => {
    if (allowRefetch) {
      refetch()
      setAllowRefetch(false)
    }
  }, [allowRefetch, refetch, router])

  useEffect(() => {
    setAllowRefetch(true)
  }, [router.query.rfq])

  useEffect(() => {
    if (activeTabData?.page !== undefined) {
      setReason(activeTabData?.reason)
    } else if (data?.result?.rfq_header?.rfq_num === Number(router.query.rfqId)) {
      setReason(data?.result?.rfq_header.rfq_reason)
    }
  }, [
    activeTabData?.page,
    activeTabData?.reason,
    data?.result?.rfq_header?.rfq_num,
    data?.result?.rfq_header.rfq_reason,
    router.query.rfqId
  ])

  useEffect(() => {
    if (activeTabData?.page !== undefined) {
      setGlobalFilter(activeTabData?.globalFilter)
      setPagination(activeTabData?.pagination)
      setGlobalFilterVendorPricing(activeTabData?.globalFilterVendorPricing)
      setPaginationVendorPricing(activeTabData?.paginationVendorPricing)
      setReqNumSelect(activeTabData?.reqNumSelect)
      setRfqLine(activeTabData?.rfqLine)
      setBtnSaveAction(activeTabData?.btnSaveAction)
      setItemVendor(activeTabData?.itemVendor)
      setShowGlobalFilter(activeTabData?.globalFilter ? true : false)
      setShowGlobalFilterVendorPricing(activeTabData?.globalFilterVendorPricing ? true : false)
    }
  }, [
    activeTabData,
    activeTabData?.btnSaveAction,
    activeTabData?.globalFilter,
    activeTabData?.globalFilterVendorPricing,
    activeTabData?.itemVendor,
    activeTabData?.page,
    activeTabData?.pagination,
    activeTabData?.paginationVendorPricing,
    activeTabData?.reason,
    activeTabData?.reqNumSelect,
    activeTabData?.rfqLine
  ])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Card sx={{ mb: 3 }}>
          <BoxWrapper>
            <CardHeader title='RFQ Item to Process' />
            {isLoading ? (
              ''
            ) : (
              <>
                {data?.result?.rfq_header?.rfq_num === Number(router.query.rfqId) &&
                  data?.result?.rfq_header?.rfq_approval_status_desc !== '' && (
                    <TypographyApprovalStatus>
                      RFQ Approval Status:{' '}
                      <span style={{ fontWeight: '600' }}>{data?.result?.rfq_header?.rfq_approval_status_desc}</span>
                    </TypographyApprovalStatus>
                  )}
              </>
            )}
          </BoxWrapper>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <MaterialReactTable
                columns={columns(toggleViewDetails, data?.result)}
                data={
                  data?.result?.rfq_header?.rfq_num === Number(router.query.rfqId) ? data?.result?.rfq_detail?.data : []
                }
                initialState={{ showColumnFilters: false, density: 'compact' }}
                manualFiltering
                manualPagination
                enableStickyHeader
                enableStickyFooter
                // enablePagination={false}
                // manualSorting
                // enableRowNumbers
                // enableFilters={false}
                // enableGlobalFilter={false}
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
                onPaginationChange={setPagination}
                onSortingChange={setSorting}
                // enableRowSelection
                positionToolbarAlertBanner='bottom'
                rowCount={data?.result?.rfq_detail?.totalCount ?? 0}
                state={{
                  columnFilters,
                  globalFilter,
                  isLoading,
                  pagination,
                  showAlertBanner: isError,
                  showProgressBars: isFetching,
                  sorting,
                  showGlobalFilter
                }}
                muiTableContainerProps={{ sx: { maxHeight: '255px' } }}
                muiTableBodyCellProps={{ size: 'small' }}
              />
            </Grid>
          </Grid>
        </Card>
        <Card sx={{ mb: 3 }}>
          <CardHeader title='Vendor Pricing' />
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <MaterialReactTable
                columns={columnsVendorPricing(data?.result)}
                data={listVendorPricing?.result?.data ?? []} //data is undefined on first render
                initialState={{ showColumnFilters: false, density: 'compact' }}
                manualFiltering
                manualPagination
                // manualSorting
                // enableRowNumbers
                enableStickyHeader
                enableStickyFooter
                // enableFilters={false}
                // enableGlobalFilter={false}
                enableColumnFilters={false}
                muiTableBodyRowProps={({ row }) => ({
                  sx: {
                    backgroundColor: row.index % 2 === 0 && theme.palette.mode === 'light' ? '#ebebf4' : '',
                    cursor: 'pointer'
                  },
                  onClick: () => toggleVendorSelection(row.original)
                })}
                muiToolbarAlertBannerProps={
                  isError
                    ? {
                        color: 'error',
                        children: 'Error loading data'
                      }
                    : undefined
                }
                // renderTopToolbarCustomActions={renderToolbar}
                onColumnFiltersChange={setColumnFiltersVendorPricing}
                onGlobalFilterChange={setGlobalFilterVendorPricing}
                onShowGlobalFilterChange={setShowGlobalFilterVendorPricing}
                muiSearchTextFieldProps={() => ({
                  value: globalFilterVendorPricing,
                  onChange: (e: any) => setGlobalFilterVendorPricing(e.target.value),
                  sx: {
                    '.MuiInputAdornment-root': {
                      display: 'none'
                    }
                  }
                })}
                onPaginationChange={setPaginationVendorPricing}
                onSortingChange={setSortingVendorSelection}
                enableRowSelection={false}
                positionToolbarAlertBanner='bottom'
                rowCount={listVendorPricing?.result?.totalCount ?? 0}
                state={{
                  columnFilters: columnFiltersVendorPricing,
                  globalFilter: globalFilterVendorPricing,
                  isLoading,
                  pagination: paginationVendorPricing,
                  showAlertBanner: isError,
                  showProgressBars: isFetching,
                  sorting: sortingVendorSelection,
                  showGlobalFilter: showGlobalFilterVendorPricing
                }}
                muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
                muiTableBodyCellProps={{ size: 'small' }}
              />
            </Grid>
          </Grid>
        </Card>
        <ModalConfirm
          openModal={openModalConfirm}
          toggle={toggleModalConfirm}
          actionSelect={actionSelect}
          itemSelect={itemVendor}
        />
        <ModalFormApproval
          isReset={isReset}
          openModal={openModalApproval}
          listDataApprover={listApprover ?? []}
          listType={listType ?? []}
          listDataPic={listDataPic ?? []}
          toggle={toggleModalApproval}
          actionSelect={actionSelect}
          itemSelect={itemVendor}
          setFormData={(val: any) => {
            onSubmitFormData(val)
          }}
          btnSendApproval={btnSendApproval}
        />
        <input type='hidden' id='tempState' value={JSON.stringify(dataparams)} />
      </>
    )
  }, [
    isLoading,
    data?.result,
    router.query.rfqId,
    toggleViewDetails,
    isError,
    renderToolbar,
    columnFilters,
    globalFilter,
    pagination,
    isFetching,
    sorting,
    showGlobalFilter,
    listVendorPricing?.result?.data,
    listVendorPricing?.result?.totalCount,
    columnFiltersVendorPricing,
    globalFilterVendorPricing,
    paginationVendorPricing,
    sortingVendorSelection,
    showGlobalFilterVendorPricing,
    openModalConfirm,
    toggleModalConfirm,
    actionSelect,
    itemVendor,
    isReset,
    openModalApproval,
    listApprover,
    listType,
    listDataPic,
    toggleModalApproval,
    btnSendApproval,
    dataparams,
    theme.palette.mode,
    reqNumSelect,
    toggleVendorSelection,
    onSubmitFormData
  ])

  return RenderMain
}

export default MainPage
