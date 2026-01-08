import { FC, useCallback, useMemo, useState, useEffect } from 'react'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import MaterialReactTable from 'material-react-table'
import {
  Box,
  Button,
  Card,
  CircularProgress,
  Dialog,
  DialogContent,
  Grid,
  IconButton,
  Tooltip,
  Typography,
  useTheme
} from '@mui/material'
import NProgress from 'nprogress'
import columns from './column'
import { ModalNotes, FormAddPrHeadLines, FormEditPrHeadLines, ModalUploadAttachment } from 'src/components'
import { FormAddPrHeadLine, FormUpdatePrHeadLine, FormSubmitPRPurchase } from 'src/types'
import { SimCardDownload, PriceChange, Send, DoDisturbTwoTone, Save } from '@mui/icons-material'

import {
  useUpdateVendor,
  useGetListTableDetailVendor,
  useDisapprovePR,
  useSubmitPR,
  useRecalculatePR,
  useUploadAttachment,
  useGetDetailAttachment,
  useUpdateDetailAttachment
} from '../../hooks/detailApproval'
import { useAppSelector, useAppDispatch } from 'prpo/src/hooks/useStore'
import { CoreAuthActions } from '@prpo/auth'
import * as Utils from '@prpo/utils'
import useReziable from '../../../script'
import moment from 'moment'
import { useRouter } from 'next/router'
import { HelpOutline } from '@mui/icons-material'

type IProps = {
  requisitionId: string
}

const MainPage: FC<IProps> = props => {
  useReziable()
  const theme = useTheme()
  const router = useRouter()
  // const { requisitionId } = props
  const mutationUpdateVendor = useUpdateVendor()
  const mutationSubmitPR = useSubmitPR()
  const mutationRecalculatePR = useRecalculatePR()
  const mutationDisapprovePR = useDisapprovePR()
  const mutationUploadAttachment = useUploadAttachment()
  const mutationUpdateAttachment = useUpdateDetailAttachment()
  const dispatch = useAppDispatch()
  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === `Inbox Detail ${router?.query.req}`)?.payload

  const userMenu = useAppSelector((state: any) => state.auth?.userData?.user_menu)
  const nameMenuParent = userMenu?.find((o: any) => o.menu_id === 16)?.sub_menu
  const nameMenuChild = nameMenuParent?.find((o: any) => o.menu_id === 23)?.menu_name

  const stateFormAdd = activeTabData?.dataParams?.find((e: any) => e?.name === 'form add')
  const stateFormEdit = activeTabData?.dataParams?.find((e: any) => e?.name === 'form edit')

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [showGlobalFilter, setShowGlobalFilter] = useState<boolean>(false)
  const [sorting, setSorting] = useState<SortingState>([])
  const [isDetail, setIsDetail] = useState<boolean>(false)
  const [id, setId] = useState<number>(0)
  const [valueSearchVendor, setValueSearchVendor] = useState<string>('')
  const [valueSearchItem, setValueSearchItem] = useState<string>('')
  const [valueSearchItemCode, setValueSearchItemCode] = useState<string>('')
  const [valueSearchUom, setValueSearchUom] = useState<string>('')
  const [valueSearchWhseCode, setValueSearchWhseCode] = useState<string>(userData.user_whse.default_whse_code ?? '')
  const [reset, setReset] = useState<boolean>(false)
  const [dataItem, setDataItem] = useState<FormUpdatePrHeadLine>()
  const [openModalAdd, setOpenModalAdd] = useState<boolean>(false)
  const [openModalNotes, setOpenModalNotes] = useState<boolean>(false)
  const [selectedLines, setSelectedLines] = useState<number[]>([])
  const [btnSaveAction, setBtnSaveAction] = useState<boolean>(false)
  const [btnLoading, setBtnLoading] = useState<boolean>(false)
  const [btnSubmitAttachment, setBtnSubmitAttachment] = useState<boolean>(false)
  const [rowSelection, setRowSelection] = useState<any>([])
  const [openModalAttachment, setOpenModalAttachment] = useState<boolean>(false)
  const [hasAttachment, setHasAttachment] = useState<boolean>(false)
  const [updateAttachment, setUpdateAttachment] = useState<boolean>(false)
  const [formAddState, setFormAddState] = useState<any>({})
  const [formEditState, setFormEditState] = useState<FormUpdatePrHeadLine>()
  const [loadingSaveBtn, setLoadingSaveBtn] = useState<boolean>(false)

  const [isGetVendorPrice, setIsGetVendorPrice] = useState<boolean>(false)

  const toggleModalAdd = useCallback(() => {
    setOpenModalAdd(!openModalAdd)
  }, [openModalAdd])

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 100
  })
  const [reqNumSelect, setReqNumSelect] = useState<any>(0)

  const dataTable = useGetListTableDetailVendor({
    requisitionId: router?.query.requisitionId,
    columnFilters,
    globalFilter,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  const { data: allData, refetch: refetchAttachment, isLoading: attachmentLoading } = useGetDetailAttachment(id)

  const masterData = {
    masterUom: [],
    masterItem: []
  }

  useEffect(() => {
    if (activeTabData?.isDetail !== undefined) {
      setColumnFilters(activeTabData?.columnFilters)
      setGlobalFilter(activeTabData?.globalFilter)
      setSorting(activeTabData?.sorting)
      setPagination(activeTabData?.pagination)
      setIsDetail(activeTabData?.isDetail)
      setValueSearchItem(activeTabData?.valueSearchItem)
      setValueSearchItemCode(activeTabData?.valueSearchItemCode)
      setValueSearchUom(activeTabData?.valueSearchUom)
      setDataItem(activeTabData?.dataItem)
      setSelectedLines(activeTabData?.selectedLines)
      setRowSelection(activeTabData?.rowSelection)
      setReqNumSelect(activeTabData?.reqNumSelect)
      setFormAddState(activeTabData?.formAddState)
      setFormEditState(activeTabData?.formEditState)
      setShowGlobalFilter(activeTabData?.globalFilter ? true : false)
    }
  }, [
    activeTabData,
    stateFormAdd,
    stateFormEdit,
    setColumnFilters,
    setGlobalFilter,
    setShowGlobalFilter,
    setSorting,
    setPagination,
    setIsDetail,
    setValueSearchItem,
    setValueSearchItemCode,
    setValueSearchUom,
    setDataItem,
    setSelectedLines,
    setRowSelection,
    setReqNumSelect,
    setFormAddState,
    setFormEditState
  ])

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const dataparams = {
    page: `Inbox Detail ${router?.query.req}`,
    columnFilters: columnFilters,
    globalFilter: globalFilter,
    pagination: pagination,
    sorting: sorting,
    isDetail: isDetail,
    valueSearchItem: valueSearchItem,
    valueSearchItemCode: valueSearchItemCode,
    valueSearchUom: valueSearchUom,
    dataItem: dataItem,
    selectedLines: selectedLines,
    rowSelection: rowSelection,
    reqNumSelect: reqNumSelect,
    formEditState: formEditState,
    formAddState: formAddState
  }

  const toggleViewNotes = useCallback(
    (row: any) => {
      setOpenModalNotes(!openModalNotes)
      !openModalNotes && setDataItem(row)
    },
    [openModalNotes, setDataItem]
  )

  const toggleModalAttachment = useCallback(() => {
    setOpenModalAttachment(!openModalAttachment)
    setId(0)
  }, [openModalAttachment])

  const toggleModalTableAttachment = useCallback(
    (row: any) => {
      setOpenModalAttachment(!openModalAttachment)
      setId(row.id)
      setHasAttachment(row.attachment)
    },
    [openModalAttachment]
  )

  const onSubmitFormData = useCallback(
    (val: any) => {
      setBtnSubmitAttachment(true)
      val.id = id
      val.requestor = {
        user_id: userData.user_id,
        username: userData.user_name,
        userfullname: userData.user_fullname,
        useremail: userData.user_email,
        user_role: userData.user_role
      }
      if (val.arrayId) {
        mutationUpdateAttachment.mutate(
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
                    msg: 'Success Update Attachment'
                  })
                )
                setBtnSubmitAttachment(false)
                setOpenModalAttachment(false)
                refetchAttachment()
                setId(0)
                setUpdateAttachment(true)
                refetch()
              } else {
                setBtnSubmitAttachment(false)
                setOpenModalAttachment(false)
                setId(0)
                refetchAttachment()
              }
            },
            onError(err: any) {
              setBtnSubmitAttachment(false)
              setOpenModalAttachment(false)
              setId(0)
              refetchAttachment()
              console.log('err>>response>>submit', err)
            }
          }
        )
      } else {
        mutationUploadAttachment.mutate(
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
                    msg: 'Success Add Attachment'
                  })
                )
                setBtnSubmitAttachment(false)
                setOpenModalAttachment(false)
                refetch()
                setId(0)
                refetchAttachment()
              } else {
                setBtnSubmitAttachment(false)
                setOpenModalAttachment(false)
                setId(0)
                refetchAttachment()
              }
            },
            onError(err) {
              setBtnSubmitAttachment(false)
              setOpenModalAttachment(false)
              refetchAttachment()
              setId(0)
              console.log('err>>response>>submit', err)
            }
          }
        )
      }
    },
    [
      dispatch,
      id,
      mutationUpdateAttachment,
      mutationUploadAttachment,
      refetch,
      userData.user_email,
      userData.user_fullname,
      userData.user_id,
      userData.user_name,
      userData.user_role
    ]
  )

  const onSetMultitabRfqGenerate = useCallback(() => {
    const url = `/rfq/generate/${dataItem?.req_num}?req=${dataItem?.req_num_desc}`

    let tempTab: any[] = []
    let obj = dataMultiTab?.map((o: any) => o)
    let objExist = dataMultiTab?.find((o: any) => o?.title === nameMenuChild)

    let maxId = Math.max.apply(
      Math,
      dataMultiTab.map((o: any) => o.id)
    )

    obj.map((val: any) =>
      tempTab.push({
        id: val.id,
        title: val.title,
        active: val.title !== nameMenuChild ? false : true,
        link: val.title === nameMenuChild ? url : val.link,
        payload: obj.title === val.title ? {} : val.payload
      })
    )

    const payloadMultitab = [
      ...tempTab,
      {
        id: maxId + 1,
        title: nameMenuChild,
        link: url,
        active: true,
        payload: {}
      }
    ]

    dispatch(CoreAuthActions.authSetMultiTab(objExist === undefined ? payloadMultitab : tempTab))
    router.push(url)
  }, [dataItem?.req_num, dataItem?.req_num_desc, dataMultiTab, dispatch, nameMenuChild, router])

  const mutationUpdateAction = useCallback(
    (val: any, action: any) => {
      const loadingState: any = document.getElementsByClassName('loadingScreen')[0]

      const payload: any = {
        id: Number(dataItem?.id),
        req_num: Number(router?.query.requisitionId),
        req_line: Number(val.line),
        item_code: dataItem?.item_code,
        whse_code: val.whse_code.whse_code,
        site_code: dataItem?.site_code,
        req_num_desc: dataItem?.req_num_desc,
        req_source: val?.req_source.split(' - ')[0],
        due_date: val.due_date ? val.due_date : null,
        item_desc: val.item_desc,
        qty: Number(val.ordered),
        uom: val.order_type,
        vendor_code: val.vendor_code,
        vendor_price: Number(val.original_price_general?.replace(/,/g, '')),
        subtotal_price: Number(val.subtotal_price),
        vendor_curr: 'IDR',
        discount: val.discount,
        remarks: dataItem?.remarks,
        is_inventory: dataItem?.is_inventory,
        line_status_purchasing: dataItem?.line_status_purchasing,
        line_status_user: dataItem?.line_status_user,
        str_line_status_purchasing: dataItem?.str_line_status_purchasing,
        str_line_status_user: dataItem?.str_line_status_user,
        expire_date: dataItem?.expire_date,
        status: dataItem?.status,
        created_by: dataItem?.created_by,
        created_date: dataItem?.created_date,
        updated_by: {
          user_id: userData.user_id,
          username: userData.user_name,
          userfullname: userData.user_fullname,
          useremail: userData.user_email,
          user_role: userData.user_role
        }
      }

      if (
        dataItem?.whse_code !== val.whse_code.whse_code ||
        dataItem?.due_date.split('T')?.[0] !== val.due_date ||
        dataItem?.qty !== Number(val.ordered) ||
        dataItem?.uom !== val.order_type ||
        dataItem?.req_source !== val?.req_source.split(' - ')[0] ||
        dataItem?.vendor_code !== val.vendor_code ||
        dataItem?.discount !== val.discount ||
        dataItem?.vendor_price !== Number(val.original_price_general?.replace(/,/g, ''))
      ) {
        setBtnSaveAction(true)
        const loadingState: any = document.getElementsByClassName('loadingScreen')[0]
        loadingState.style.display = 'flex'

        if (Number(val.ordered) === 0) {
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Qty must be greater than 0..!'
            })
          )
          loadingState.style.display = 'none'
          setLoadingSaveBtn(false)
        } else {
          mutationUpdateVendor.mutate(
            {
              ...payload
            },
            {
              onSuccess(data: any) {
                if (data == undefined) {
                  loadingState.style.display = 'none'
                  if (action === 'manual_save') {
                    setLoadingSaveBtn(false)
                  }
                }

                if (data) {
                  if (action === 'manual_save') {
                    dispatch(
                      Utils.utilActions.UtilsShowAlert({
                        type: 'success',
                        msg: 'Success Update Vendor!!!'
                      })
                    )
                    setDataItem(data?.data?.result[0])
                    setLoadingSaveBtn(false)
                  }

                  if (action === 'rfq_generate_action') {
                    onSetMultitabRfqGenerate()
                  }

                  refetch()
                  setValueSearchWhseCode(userData.user_whse.default_whse_code)
                  loadingState.style.display = 'none'
                }
                setReset(!reset)
                setBtnSaveAction(false)
              },
              onError(err: any) {
                console.log('err>>response>>submit', err)
                loadingState.style.display = 'none'
                setLoadingSaveBtn(false)
              }
            }
          )
        }
      } else {
        if (action === 'rfq_generate_action') {
          loadingState.style.display = 'none'
          onSetMultitabRfqGenerate()
        } else {
          if (dataparams.formEditState !== undefined) {
            dataparams.formEditState = undefined
            const newDataParams = dataparams
            if (activeTabData?.formEditState) {
              dispatch(CoreAuthActions.authRemoveFormPayload(newDataParams))
            }
          }
          setLoadingSaveBtn(false)
        }
      }
    },
    [
      activeTabData?.formEditState,
      dataItem?.created_by,
      dataItem?.created_date,
      dataItem?.discount,
      dataItem?.due_date,
      dataItem?.expire_date,
      dataItem?.id,
      dataItem?.is_inventory,
      dataItem?.item_code,
      dataItem?.line_status_purchasing,
      dataItem?.line_status_user,
      dataItem?.qty,
      dataItem?.remarks,
      dataItem?.req_num_desc,
      dataItem?.req_source,
      dataItem?.site_code,
      dataItem?.status,
      dataItem?.str_line_status_purchasing,
      dataItem?.str_line_status_user,
      dataItem?.uom,
      dataItem?.vendor_code,
      dataItem?.vendor_price,
      dataItem?.whse_code,
      dataparams,
      dispatch,
      mutationUpdateVendor,
      onSetMultitabRfqGenerate,
      refetch,
      reset,
      router?.query.requisitionId,
      userData.user_email,
      userData.user_fullname,
      userData.user_id,
      userData.user_name,
      userData.user_role,
      userData.user_whse.default_whse_code
    ]
  )

  const onSubmitFormEditData = useCallback(
    (val: any) => {
      mutationUpdateAction(val, 'auto_save')
    },
    [mutationUpdateAction]
  )

  const onActionBtnSave = useCallback(
    (val: any) => {
      setLoadingSaveBtn(true)
      mutationUpdateAction(val, 'manual_save')
    },
    [mutationUpdateAction]
  )

  const onActionBtnRfqGenerate = useCallback(
    (val: any) => {
      mutationUpdateAction(val, 'rfq_generate_action')
    },

    [mutationUpdateAction]
  )

  const onSubmitFormEditNotes = useCallback(
    (val: any) => {
      val.updated_by = {
        user_id: userData.user_id,
        username: userData.user_name,
        userfullname: userData.user_fullname,
        useremail: userData.user_email,
        user_role: userData.user_role
      }
      mutationUpdateVendor.mutate(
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
                  msg: 'Success Update Notes'
                })
              )
              refetch()
              setValueSearchWhseCode(userData.user_whse.default_whse_code)
              setOpenModalNotes(false)
            }
            setReset(!reset)
          },
          onError(err: any) {
            console.log('err>>response>>submit', err)
          }
        }
      )
    },
    [setReset, dataItem, setBtnSaveAction, setOpenModalNotes]
  )

  const onResetFormEditPayload = useCallback(
    (row: any) => {
      dataparams.formEditState = undefined
      const newDataparams = dataparams

      let tempTab: any = []
      const initPayload = dataMultiTab.find((e: any) => e.title === `Inbox Detail ${row}`)
      const payloadSet = {
        id: initPayload.id,
        title: initPayload.title,
        active: initPayload.active,
        link: initPayload.link,
        payload: newDataparams
      }

      dataMultiTab.map((val: any) =>
        tempTab.push({
          id: val.id,
          title: val.title,
          active: val.title !== `Inbox Detail ${row}` ? false : true,
          link: val.link,
          payload: val.title == `Inbox Detail ${row}` ? payloadSet : val.payload
        })
      )
      dispatch(CoreAuthActions.authSetMultiTab(tempTab))
    },
    [dataparams]
  )

  const toggleItemDetails = useCallback(
    (row: any) => {
      if (reqNumSelect !== row.req_line) {
        const buttonSave: any = document.getElementById('btn_update')
        buttonSave?.click()
        onResetFormEditPayload(row.req_num_desc)
      }
      setTimeout(() => {
        const isRequired = document.querySelector('.Mui-error')
        if (isRequired == null) {
          setDataItem(row)
          setIsDetail(true)
          setReset(!reset)
          setValueSearchUom(row.item_code)
        }
      }, 50)
    },
    [reqNumSelect, onResetFormEditPayload, reset]
  )

  const renderToolbar = useCallback(
    ({ table }: any) => {
      return (
        <Box sx={{ display: 'inline-flex' }}>
          <Tooltip title='Save'>
            <IconButton color='primary' onClick={() => onActionBtnSave(formEditState)} disabled={isGetVendorPrice}>
              {loadingSaveBtn ? <CircularProgress size={23} color='primary' /> : <Save />}
            </IconButton>
          </Tooltip>
          <Tooltip title='Submit'>
            {!btnLoading ? (
              <IconButton
                color='primary'
                onClick={() => {
                  let lineIds: number[] = []
                  table.getSelectedRowModel().flatRows.map((row: any) => {
                    lineIds.push(row.getValue('req_line'))
                  })

                  const payload: FormSubmitPRPurchase = {
                    req_num: Number(router?.query.requisitionId),
                    updated_by: {
                      user_id: userData.user_id,
                      username: userData.user_name,
                      userfullname: userData.user_fullname,
                      useremail: userData.user_email,
                      user_role: userData.user_role
                    },
                    site_code: userData.user_whse.default_site_code,
                    update_date: moment(new Date()).format('YYYY-MM-DDTHH:mm:ss.179Z'),
                    lineIds: []
                  }
                  payload.lineIds = lineIds

                  try {
                    setBtnLoading(true)
                    mutationSubmitPR.mutate(
                      {
                        ...payload
                      },
                      {
                        onSuccess(data: any) {
                          if (data?.data?.is_ok) {
                            dispatch(
                              Utils.utilActions.UtilsShowAlert({
                                type: 'success',
                                msg: 'Success Submit PR'
                              })
                            )
                            refetch()
                            setRowSelection({})
                          } else {
                            dispatch(
                              Utils.utilActions.UtilsShowAlert({
                                type: 'error',
                                msg: `${data?.data?.message}`
                              })
                            )
                          }
                          setIsDetail(false)
                          setReset(!reset)
                          setBtnLoading(false)
                        },
                        onError(err: any) {
                          setBtnLoading(false)
                          console.log('err>>response>>submit', err)
                        }
                      }
                    )
                  } catch (error) {
                    setBtnLoading(false)
                    console.log('err>>response>>submit', error)
                  }
                }}
              >
                <Send />
              </IconButton>
            ) : (
              <IconButton>
                <CircularProgress size={23} color='secondary' />
              </IconButton>
            )}
          </Tooltip>
          <Tooltip title='Recalculate'>
            <IconButton
              color='primary'
              onClick={() => {
                let payload: any = []
                table.getSelectedRowModel().flatRows.map((row: any) => {
                  payload.push({
                    req_num: Number(router?.query.requisitionId),
                    req_line: row.getValue('req_line')
                  })
                })

                try {
                  mutationRecalculatePR.mutate(payload, {
                    onSuccess(data: any) {
                      if (data) {
                        dispatch(
                          Utils.utilActions.UtilsShowAlert({
                            type: 'success',
                            msg: 'Success Recalculate PR'
                          })
                        )
                        refetch()
                      }
                      setIsDetail(false)
                      setReset(!reset)
                      setRowSelection({})
                    },
                    onError(err: any) {
                      console.log('err>>response>>submit', err)
                    }
                  })
                } catch (error) {
                  console.log('err>>response>>submit', error)
                }
              }}
            >
              <PriceChange />
            </IconButton>
          </Tooltip>
          <Tooltip title='Export'>
            <IconButton
              color='primary'
              onClick={() => {
                const today = new Date()
                const dd = String(today.getDate()).padStart(2, '0')
                const mm = String(today.getMonth() + 1).padStart(2, '0') //January is 0!
                const yyyy = today.getFullYear()
                const hours = today.getHours()
                const minutes = today.getMinutes()
                const seconds = today.getSeconds()
                const dateNow = yyyy + mm + dd + hours + minutes + seconds

                NProgress.start()
                const fileName = `PR_Report_${dateNow}.xlsx`
                const params = {
                  status_head: '',
                  status_lines_user: 3,
                  status_lines_purchasing: 1,
                  release_from: '',
                  release_to: '',
                  due_dateFrom: '',
                  due_dateTo: '',
                  req_num_desc: router?.query?.req,
                  user_id: userData?.user_id,
                  user_name: userData?.user_name,
                  user_role: userData?.user_role
                }
                Utils.HttpClient.get(`/api/reporting/requisitions/export`, {
                  params,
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
                    // setBtnExportAction(false)
                  })
                  .catch((err: any) => {
                    NProgress.done()
                    // setBtnExportAction(false)
                    console.log('error>>generateExcel', err)
                  })
              }}
            >
              <SimCardDownload />
            </IconButton>
          </Tooltip>
          <Tooltip title='Disapprove'>
            <IconButton
              color='error'
              onClick={() => {
                let lineIds: number[] = []
                table.getSelectedRowModel().flatRows.map((row: any) => {
                  lineIds.push(row.getValue('req_line'))
                })
                setSelectedLines(lineIds)
                setOpenModalAdd(true)
              }}
            >
              <DoDisturbTwoTone />
            </IconButton>
          </Tooltip>
        </Box>
      )
    },
    [
      isGetVendorPrice,
      loadingSaveBtn,
      onActionBtnSave,
      data?.result?.data.length,
      setOpenModalAdd,
      openModalAdd,
      setSelectedLines,
      setBtnLoading,
      btnLoading,
      setRowSelection,
      router,
      formEditState
    ]
  )

  useEffect(() => {
    if (openModalAttachment === true) {
      refetchAttachment()
    } else if (openModalAttachment === false) {
      setUpdateAttachment(false)
    }
  }, [openModalAttachment])

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        <div id='wrapper' className='wrapper'>
          <Card id='box' className='boxLeft'>
            <MaterialReactTable
              columns={columns(toggleViewNotes, toggleModalTableAttachment, data)}
              data={data?.data ?? []} //data is undefined on first render
              initialState={{
                columnVisibility: { id: false },
                showColumnFilters: false,
                density: 'compact'
              }}
              manualFiltering
              manualPagination
              enableStickyHeader
              enableStickyFooter
              enableDensityToggle={false}
              enableColumnFilters={false}
              muiTableBodyRowProps={({ row }) => ({
                sx: {
                  backgroundColor: row.index % 2 === 0 && theme.palette.mode === 'light' ? '#ebebf4' : '',
                  cursor: row.original.req_line === reqNumSelect ? 'not-allowed' : 'pointer'
                },
                className: row.original.req_line === reqNumSelect ? 'activeRow' : '',
                hover: row.original.req_line === reqNumSelect ? false : true,
                onClick: () => {
                  toggleItemDetails(row.original)
                  setReqNumSelect(row.original.req_line)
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
              enableRowSelection
              onRowSelectionChange={setRowSelection}
              positionToolbarAlertBanner='bottom'
              rowCount={data?.totalCount ?? 0}
              state={{
                columnFilters,
                globalFilter,
                isLoading,
                pagination,
                showAlertBanner: isError,
                showProgressBars: isFetching,
                sorting,
                rowSelection,
                showGlobalFilter: showGlobalFilter
              }}
              muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
              muiTableBodyCellProps={{ size: 'small' }}
            />
          </Card>
          <div id='handler' className='handler'></div>
          <Card id='box' className='boxRight'>
            <div style={{ width: '100%' }}>
              {masterData.masterItem && masterData.masterUom ? (
                <>
                  {isDetail ? (
                    <FormEditPrHeadLines
                      data={dataItem}
                      isReset={reset}
                      masterData={masterData}
                      setFormData={(val: FormAddPrHeadLine) => onSubmitFormEditData(val)}
                      actionBack={(val: boolean) => setIsDetail(val)}
                      searchItem={(val: string) => setValueSearchItem(val)}
                      searchItemValue={(val: string) => setValueSearchItemCode(val)}
                      btnSaveAction={btnSaveAction}
                      setForm={(val: any) => setFormEditState(val)}
                      onRfqGenerateAction={() => {
                        onActionBtnRfqGenerate(formEditState)
                      }}
                      isGetVendorPrice={(val: boolean) => setIsGetVendorPrice(val)}
                    />
                  ) : (
                    <FormAddPrHeadLines
                      masterData={masterData}
                      isReset={reset}
                      requisitionID={props.requisitionId}
                      setFormData={() => {}}
                      searchItem={(val: string) => setValueSearchItem(val)}
                      searchVendor={(val: string) => setValueSearchVendor(val)}
                      searchItemValue={(val: string) => setValueSearchItemCode(val)}
                      searchUom={(val: string) => setValueSearchUom(val)}
                      searchWhseCode={(val: string) => setValueSearchWhseCode(val)}
                    />
                  )}
                </>
              ) : (
                <Box sx={{ textAlign: 'center', my: 25 }}>
                  <CircularProgress />
                </Box>
              )}
            </div>
          </Card>
          <ModalNotes
            setFormData={(val: FormAddPrHeadLine) => onSubmitFormEditNotes(val)}
            openModal={openModalNotes}
            toggle={toggleViewNotes}
            row={dataItem}
          />
          <ModalUploadAttachment
            updateAttachment={updateAttachment}
            hasAttachment={hasAttachment}
            isLoading={attachmentLoading}
            listDataAttachment={allData ?? []}
            openModal={openModalAttachment}
            toggle={toggleModalAttachment}
            btnSendAttachment={btnSubmitAttachment}
            setFormData={(val: any) => {
              onSubmitFormData(val)
            }}
          />
          <Dialog open={openModalAdd} onClose={toggleModalAdd} aria-labelledby='alert-dialog-slide-title' fullWidth>
            <Grid>
              <DialogContent>
                <Grid item xs={12} sx={{ textAlign: 'center', mt: 5 }}>
                  <HelpOutline color='primary' sx={{ fontSize: 70 }} />
                  <Typography variant='h6' sx={{ mt: 3 }}>
                    Are you sure to Disapprove?
                  </Typography>
                </Grid>
                <Grid
                  item
                  xs={12}
                  sx={{
                    display: 'flex',
                    marginTop: 10,
                    justifyContent: 'center',
                    gap: 3
                  }}
                >
                  <>
                    <Button
                      type='submit'
                      color='primary'
                      variant='contained'
                      size='medium'
                      onClick={() => {
                        const payload: FormSubmitPRPurchase = {
                          req_num: Number(router?.query.requisitionId),
                          updated_by: {
                            user_id: userData.user_id,
                            username: userData.user_name,
                            userfullname: userData.user_fullname,
                            useremail: userData.user_email,
                            user_role: userData.user_role
                          },
                          site_code: userData.user_whse.default_site_code,
                          update_date: moment(new Date()).format('YYYY-MM-DDTHH:mm:ss.179Z'),
                          lineIds: []
                        }
                        payload.lineIds = selectedLines
                        try {
                          mutationDisapprovePR.mutate(
                            {
                              ...payload
                            },
                            {
                              onSuccess(data: any) {
                                if (data) {
                                  dispatch(
                                    Utils.utilActions.UtilsShowAlert({
                                      type: 'success',
                                      msg: 'Success Disapprove PR'
                                    })
                                  )
                                  refetch()
                                }
                                setOpenModalAdd(false)
                                setReset(!reset)
                              },
                              onError(err: any) {
                                console.log('err>>response>>submit', err)
                              }
                            }
                          )
                        } catch (error) {
                          console.log('err>>response>>submit', error)
                        }
                      }}
                    >
                      Yes
                    </Button>
                    <Button type='submit' color='error' variant='contained' size='medium' onClick={toggleModalAdd}>
                      No
                    </Button>
                  </>
                </Grid>
              </DialogContent>
            </Grid>
          </Dialog>
        </div>
        <input type='hidden' id='tempState' value={JSON.stringify(dataparams)} />
      </>
    )
  }, [
    formEditState,
    toggleViewNotes,
    toggleModalTableAttachment,
    data,
    isError,
    renderToolbar,
    columnFilters,
    globalFilter,
    setShowGlobalFilter,
    showGlobalFilter,
    isLoading,
    pagination,
    isFetching,
    sorting,
    rowSelection,
    masterData,
    isDetail,
    dataItem,
    reset,
    props.requisitionId,
    btnSaveAction,
    openModalNotes,
    hasAttachment,
    attachmentLoading,
    allData,
    openModalAttachment,
    toggleModalAttachment,
    btnSubmitAttachment,
    openModalAdd,
    toggleModalAdd,
    theme.palette.mode,
    reqNumSelect,
    toggleItemDetails,
    onSubmitFormEditData,
    onSubmitFormEditNotes,
    onSubmitFormData,
    userData.user_id,
    userData.user_name,
    userData.user_fullname,
    userData.user_email,
    userData.user_role,
    selectedLines,
    mutationDisapprovePR,
    dispatch,
    refetch,
    router
  ])

  return RenderMain
}

export default MainPage
