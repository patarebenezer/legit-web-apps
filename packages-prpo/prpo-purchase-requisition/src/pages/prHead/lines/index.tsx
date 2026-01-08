import { FC, useCallback, useEffect, useMemo, useState } from 'react'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import MaterialReactTable from 'material-react-table'
import { Box, Card, CircularProgress, Grid, IconButton, Tooltip, useTheme } from '@mui/material'

import moment from 'moment'
import { useRouter } from 'next/router'
import NProgress from 'nprogress'

import {
  useGetListTableLines,
  useAddPrHeadLines,
  useGetUomConversions,
  useGetListItems,
  useUpdateVendor,
  useSubmitPR
} from '../../../hooks/prHead'

import useReziable from '../../../../script'
import { isVisible } from '../../../../common'
import {
  FormAddPrHeadLine,
  FormUpdatePrHeadLine,
  FormSubmitPR,
  FormAddPrMoq,
  MoqResponseList,
  MoqPrLinesList
} from 'src/types'
import columns from './column'
import { useAppDispatch, useAppSelector } from 'prpo/src/hooks/useStore'
import {
  DetailListPr,
  FormAddModalMOQ,
  FormAddPrHeadLines,
  FormEditModalMOQ,
  FormEditPrHeadLines,
  ModalFormAttachment,
  ModalMOQ
} from 'src/components'

type IProps = {
  requisitionID: string
}

import * as Utils from '@prpo/utils'

import { CoreAuthActions } from '@prpo/auth'
import { AddCircle, InfoOutlined, Send, SimCardDownload, UploadFile } from '@mui/icons-material'
import UseUploadBulkPrLines from 'src/hooks/prLines/useUploadBulkPrLines'

import { AnimatePresence, motion } from 'framer-motion'
import {
  useCheckMoqAutoApproval,
  useDeletePrLines,
  useGetListItemByVendor,
  useMutationSubmitAutoApproval
} from 'src/hooks/prLines'

import { sumBy } from 'lodash'

const MainPage: FC<IProps> = props => {
  useReziable()
  const theme = useTheme()
  const router = useRouter()
  const mutationAddPrHeadLines = useAddPrHeadLines()
  const mutationUpdateVendor = useUpdateVendor()
  const mutationSubmitPR = useSubmitPR()
  const mutationUploadBulk = UseUploadBulkPrLines()
  const mutationSubmitApproval = useMutationSubmitAutoApproval()
  const mutationCheckAutoApproval = useCheckMoqAutoApproval()
  const mutationDeletePrLines = useDeletePrLines()

  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const fieldData = useAppSelector(
    (state: any) => state?.auth?.userData?.user_auth_object.find((x: any) => x.page_id === 2)?.auth_object_detail
  )

  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === `PR Line ${router.query.req}`)?.payload

  const dispatch = useAppDispatch()

  const paramUrl = {
    site_code: userData.user_whse.default_site_code ?? 'KNL',
    whse_code: userData.user_whse.default_whse_code ?? 'DJAG'
  }

  // MOQ STATE
  const [openModalMOQ, setOpenModalMOQ] = useState<boolean>(false)
  const [isFormAddMOQ, setIsFormAddMOQ] = useState<boolean>(false)
  const [isFormEditMOQ, setIsFormEditMOQ] = useState<boolean>(false)
  const [isDetailList, setIsDetailList] = useState<boolean>(false)
  const [moqResult, setMoqResult] = useState<any>([])
  const [listAllLines, setListAllLines] = useState<any>([])
  const [moqDataItem, setMoqDataItem] = useState<any>()
  const [valueVendorCode, setValueVendorCode] = useState<string>('')
  const [listMoqFormAdd, setListMoqFormAdd] = useState<any>([])
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false)
  const [currentReqLine, setCurrentReqLine] = useState<number>(0)
  const [nextLineRefetch, setNextLineRefetch] = useState<boolean>(false)
  const [statusMoqCheck, setStatusMoqCheck] = useState<boolean>(false)
  const [nextLineValue, setNextLineValue] = useState<number>(0)
  const [isSubmitMoq, setIsSubmitMoq] = useState<boolean>(false)
  const [dueDateMoqModal, setDueDateMoqModal] = useState<string>('')

  //
  const [openModalUpload, setOpenModalUpload] = useState<boolean>(false)
  const [btnSubmitUpload, setBtnSubmitUpload] = useState<boolean>(false)

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [showGlobalFilter, setShowGlobalFilter] = useState<boolean>(false)
  const [sorting, setSorting] = useState<SortingState>([])
  const [dataList, setDataList] = useState<FormAddPrHeadLine[]>([])
  const [reset, setReset] = useState<boolean>(false)
  const [isDetail, setIsDetail] = useState<boolean>(false)
  const [reqNumSelect, setReqNumSelect] = useState<any>(0)
  const [valueSearchVendor, setValueSearchVendor] = useState<string>('')
  const [valueSearchItem, setValueSearchItem] = useState<string>('')
  const [valueSearchUom, setValueSearchUom] = useState<string>('')
  const [valueSearchWhseCode, setValueSearchWhseCode] = useState<string>(userData.user_whse.default_whse_code ?? '')
  const [dataItem, setDataItem] = useState<FormUpdatePrHeadLine>()
  const [btnSaveAction, setBtnSaveAction] = useState<boolean>(false)
  const [btnSubmitAction, setBtnSubmitAction] = useState<boolean>(false)
  const [btnUpdateAction, setBtnUpdateAction] = useState<boolean>(false)
  const [isLoadingAction, setIsLoadingAction] = useState<boolean>(false)
  const [rowSelection, setRowSelection] = useState<any>([])
  const [formAddState, setFormAddState] = useState<any>({})
  const [formEditState, setFormEditState] = useState<any>({})

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 20
  })

  const dataTable = useGetListTableLines({
    columnFilters,
    globalFilter,
    pagination,
    sorting,
    id: router.query.req_num?.toString()
  })

  const { data, isError, isFetching, isLoading, refetch } = dataTable

  useEffect(() => {
    if (activeTabData?.formAddState !== undefined && activeTabData?.formEditState !== undefined) {
      setColumnFilters(activeTabData?.columnFilters)
      setGlobalFilter(activeTabData?.globalFilter)
      setSorting(activeTabData?.sorting)
      setPagination(activeTabData?.pagination)
      setIsDetail(activeTabData?.isDetail)
      setDataItem(activeTabData?.dataItem)
      setReqNumSelect(activeTabData?.reqNumSelect)
      setValueSearchUom(activeTabData?.valueSearchUom)
      setRowSelection(activeTabData?.rowSelection)
      setFormAddState(activeTabData?.formAddState)
      setFormEditState(activeTabData?.formEditState)
      setShowGlobalFilter(activeTabData?.globalFilter ? true : false)
      setNextLineRefetch(activeTabData?.nextLineRefetch)
    }
    refetch()
  }, [
    activeTabData,
    setGlobalFilter,
    setNextLineRefetch,
    setColumnFilters,
    setSorting,
    setPagination,
    setIsDetail,
    setDataItem,
    setReqNumSelect,
    setValueSearchUom,
    setRowSelection,
    setFormAddState,
    setFormEditState,
    setShowGlobalFilter,
    refetch
  ])

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const dataparams = {
    page: `PR Line ${router.query.req}`,
    columnFilters: columnFilters,
    globalFilter: globalFilter,
    pagination: pagination,
    sorting: sorting,
    reqNumSelect: reqNumSelect,
    isDetail: isDetail,
    dataItem: dataItem,
    valueSearchUom: valueSearchUom,
    rowSelection: rowSelection,
    formEditState: formEditState,
    formAddState: formAddState,
    nextLineRefetch: nextLineRefetch
  }

  const { data: masterUomSearch, isFetching: masterUomIsFetching } = useGetUomConversions(
    valueSearchUom === undefined ? '' : valueSearchUom
  )
  const { data: masterItem } = useGetListItems(
    valueSearchItem !== undefined ? valueSearchItem : '',
    paramUrl,
    valueSearchWhseCode
  )

  const masterData = {
    masterUom: valueSearchUom !== '' ? (masterUomSearch ? masterUomSearch : []) : [],
    masterItem: masterItem
  }

  const uomIsFetching = {
    isFetching: masterUomIsFetching,
    data: masterUomSearch
  }

  const listItemByVendor = useGetListItemByVendor({
    vendorCode: valueVendorCode
  })
  const { data: listItem } = listItemByVendor

  const onSubmitFormData = useCallback(
    (val: FormAddPrHeadLine) => {
      val.created_by = {
        user_id: userData.user_id,
        username: userData.user_name,
        userfullname: userData.user_fullname,
        useremail: userData.user_email,
        user_role: userData.user_role
      }
      val.item = val.item.split(' - ')[0]
      val.req_source = val?.req_source?.split(' - ')[0]
        ? val?.req_source?.split(' - ')[0]
        : router?.query?.req_source?.toString()
      val.requisition = router.query.req_num?.toString()
      val.due_date = val.due_date ? val.due_date : null
      val.whse_code = valueSearchWhseCode
      val.vendor_code = ''
      val.discount = '0'

      setNextLineRefetch(true)

      try {
        if (val.line !== '0') {
          setBtnSaveAction(true)
          if (Number(val.ordered) === 0 || val.ordered === undefined) {
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'error',
                msg: 'Qty Field is Required!!!'
              })
            )
            setBtnSaveAction(false)
          } else if (val.due_date === null) {
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'error',
                msg: 'Due Date Field is Required!!!'
              })
            )
            setBtnSaveAction(false)
          } else if (val.req_source === ' ') {
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'error',
                msg: 'Req Source Field is Required!!!'
              })
            )
            setBtnSaveAction(false)
          } else {
            mutationAddPrHeadLines.mutate(
              {
                ...val
              },
              {
                onSuccess(data: any) {
                  if (data) {
                    // setIsDetail(true)
                    //set notif success and middleware listen this event
                    dispatch(
                      Utils.utilActions.UtilsShowAlert({
                        type: 'success',
                        msg: 'Success Add PR Line'
                      })
                    )
                    refetch()
                    // setIsDetail(false)
                    setReset(!reset)
                    setReqNumSelect(0)
                    setValueSearchUom('')
                    setValueSearchWhseCode(userData.user_whse.default_whse_code)
                    setBtnSaveAction(false)
                    setNextLineRefetch(false)

                    dataparams.formAddState = undefined
                    const newDataParams = dataparams

                    if (activeTabData?.formAddState) {
                      dispatch(CoreAuthActions.authRemoveFormPayload(newDataParams))
                    }
                  }
                  setBtnSaveAction(false)
                },
                onError(err: any) {
                  console.log('err>>response>>submit', err)
                }
              }
            )
          }
        } else {
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Line can`t be Zero (0)'
            })
          )
        }
      } catch (error) {
        console.log('err>>response>>submit', error)
      }
    },
    [
      activeTabData,
      router.query.req_num,
      setDataList,
      setBtnSaveAction,
      setReset,
      dataList,
      reset,
      valueSearchWhseCode,
      setValueSearchUom,
      setReqNumSelect,
      setIsDetail,
      dataparams
    ]
  )

  const onDeleteFormData = useCallback(
    (val: any) => {
      setNextLineRefetch(true)
      setIsLoadingAction(true)
      try {
        mutationDeletePrLines.mutate(
          {
            id: val,
            user: {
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
                // setIsDetail(true)
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Delete PR Line'
                  })
                )
                refetch()
                setIsDetail(false)
                setNextLineRefetch(false)
                setValueSearchWhseCode(userData.user_whse.default_whse_code)
                setIsLoadingAction(false)

                dataparams.formEditState = undefined
                const newDataParams = dataparams

                if (activeTabData?.formEditState) {
                  dispatch(CoreAuthActions.authRemoveFormPayload(newDataParams))
                }
              }
            },
            onError(err: any) {
              console.log('err>>response>>submit', err)
              setIsLoadingAction(false)
            }
          }
        )
      } catch (error) {
        console.log('err>>response>>submit', error)
        setIsLoadingAction(false)
      }
    },
    [
      mutationDeletePrLines,
      userData.user_id,
      userData.user_name,
      userData.user_fullname,
      userData.user_email,
      userData.user_role,
      userData.user_whse.default_whse_code,
      dispatch,
      refetch,
      dataparams,
      activeTabData?.formEditState
    ]
  )

  const onSubmitFormEditData = useCallback(
    (val: any) => {
      const payload: any = {
        id: Number(dataItem?.id),
        req_num: router.query.req_num,
        req_line: Number(val.line),
        item_code: val.item,
        item_desc: val.item_desc,
        site_code: dataItem?.site_code,
        whse_code: val.whse_code,
        req_source: val.req_source.split(' - ')[0],
        req_num_desc: dataItem?.req_num_desc,
        qty: val.ordered,
        uom: val.order_type,
        vendor_code: '',
        due_date: val.due_date,
        remarks: val.remarks,
        vendor_price: 0,
        vendor_curr: 'IDR',
        discount: 0,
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
      setIsLoadingAction(true)

      if (payload.qty === 0) {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Qty must be greater than 0..!'
          })
        )
        setIsLoadingAction(false)
      } else if (payload.req_source === ' ') {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Req Source Field is Required!!!'
          })
        )
        setIsLoadingAction(false)
      } else {
        mutationUpdateVendor.mutate(
          {
            ...payload
          },
          {
            onSuccess(data: any) {
              if (data) {
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Update Vendor'
                  })
                )
                refetch()
                setValueSearchWhseCode(userData.user_whse.default_whse_code)
                setReset(!reset)
                // setReqNumSelect(0)
                setDataItem(payload)
                setIsLoadingAction(false)

                dataparams.formEditState = undefined
                const newDataParams = dataparams

                if (activeTabData?.formEditState) {
                  dispatch(CoreAuthActions.authRemoveFormPayload(newDataParams))
                }
              } else {
                setIsLoadingAction(false)
              }
            },
            onError(err: any) {
              setIsLoadingAction(false)
              console.log('err>>response>>submit', err)
            }
          }
        )
      }
    },
    [setReset, dataItem, valueSearchWhseCode, setDataItem, masterUomSearch, router.query.req, dataparams, activeTabData]
  )

  const toggleItemDetails = useCallback(
    (row: any) => {
      setDataItem(row)
      setValueSearchUom(row.item_code)
      setIsDetail(true)
      setReset(!reset)
      setBtnUpdateAction(false)

      dataparams.formEditState = undefined
      const newDataParams = dataparams

      if (activeTabData?.formEditState) {
        dispatch(CoreAuthActions.authRemoveFormPayload(newDataParams))
      }
    },
    [dataItem, setDataItem, setReset, dataparams, activeTabData]
  )

  const toggleModalUpload = useCallback(() => {
    setOpenModalUpload(!openModalUpload)
  }, [openModalUpload])

  const actionDownload = useCallback(() => {
    const params = {
      site_code: userData.user_whse.default_site_code,
      whse_code: userData.user_whse.default_whse_code,
      req_num: router.query.req_num?.toString(),
      user_id: userData?.user_id
    }

    NProgress.start()
    const fileName = `Template Upload - ${router.query.req}.xlsx`
    Utils.HttpClient.get(
      `/api/requisitions/DownloadTemplatePR/${params.site_code}/${params.req_num}/${params.whse_code}/${params.user_id}`,
      {
        responseType: 'blob'
      }
    )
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
  }, [
    router.query.req,
    router.query.req_num,
    userData?.user_id,
    userData.user_whse.default_site_code,
    userData.user_whse.default_whse_code
  ])

  const onSubmitFormAttachment = useCallback(
    (val: any) => {
      val.req_num = router.query.req_num?.toString()
      val.requestor = {
        user_id: userData?.user_id,
        username: userData?.user_name,
        userfullname: userData?.user_fullname,
        useremail: userData?.user_email,
        user_role: userData?.user_role
      }
      try {
        setBtnSubmitUpload(true)
        setNextLineRefetch(true)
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
                    msg: 'Success Upload Bulk PR Lines'
                  })
                )
              }
              refetch()
              toggleModalUpload()
              setBtnSubmitUpload(false)
              setNextLineRefetch(false)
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
      router.query.req_num,
      userData?.user_id,
      userData?.user_name,
      userData?.user_fullname,
      userData?.user_email,
      userData?.user_role,
      mutationUploadBulk,
      refetch,
      toggleModalUpload,
      dispatch
    ]
  )

  // MOQ MODAL CHECK
  const toggleViewModalMOQ = useCallback(() => {
    setOpenModalMOQ(!openModalMOQ)
    setIsFormAddMOQ(false)
    setIsFormEditMOQ(false)
    setIsDetailList(false)
    setMoqResult([])
    setListMoqFormAdd([])
    setListAllLines([])
    setNextLineRefetch(false)
    setDueDateMoqModal('')
  }, [openModalMOQ])

  // VIEW EDIT
  const toggleViewEditMoq = useCallback(
    (val: any) => {
      setIsFormAddMOQ(false)
      setIsFormEditMOQ(true)
      setMoqDataItem(listMoqFormAdd.find((e: any) => e.req_line === val))
      setIsDetailList(false)
    },
    [listMoqFormAdd]
  )

  // ACTION VIEW LIST LINES BEFORE SUBMIT MOQ
  const toggleViewDetails = useCallback(() => {
    const newMoqResult = moqResult.map((e: any) => {
      return {
        ...e,
        pr_line_details: e.pr_line_details.map((value: any) => {
          return {
            ...value,
            vendor_code: e.vendor_code,
            due_date: moment(value.due_date).format('YYYY-MM-DD'),
            req_source: router.query.req_source,
            subtotal_price: value.qty * value.vendor_price
          }
        })
      }
    })
    const mergeToListLines = Object.values(newMoqResult.map((e: any) => e.pr_line_details)).flat()
    const exsistPrLines = mergeToListLines.filter((e: any) => e.status !== 'createFromMoq')

    const updateReqLines = listMoqFormAdd?.map((e: any, i: any) => {
      return {
        ...e,
        req_line: currentReqLine + i
      }
    })

    const newResult = [...exsistPrLines, ...updateReqLines]

    const result = newResult.map((e: any) => {
      return {
        req_num: e.req_num,
        req_line: e.req_line,
        item_code: e.item_code,
        item_desc: e.item_desc,
        qty: e.qty,
        uom: e.uom,
        vendor_code: e.vendor_code,
        vendor_price: e.vendor_price,
        vendor_curr: 'IDR',
        discount: 0,
        whse_code: e.whse_code,
        due_date: e.due_date,
        req_source: e.req_source,
        remarks: e.remarks ? e.remarks : '',
        subtotal_price: e.subtotal_price,
        status: e.status,
        created_by: {
          user_id: userData.user_id,
          username: userData.user_name,
          userfullname: userData.user_fullname,
          useremail: userData.user_email,
          user_role: userData.user_role
        }
      }
    })

    setListAllLines(result)
    setIsFormEditMOQ(false)
    setIsFormAddMOQ(false)
    setIsDetailList(true)
  }, [
    moqResult,
    listMoqFormAdd,
    router.query.date,
    router.query.req_source,
    currentReqLine,
    userData.user_id,
    userData.user_name,
    userData.user_fullname,
    userData.user_email,
    userData.user_role
  ])

  // NOTIFY VALIDATION
  const onActionValidationAlert = useCallback(
    (lineDetail: MoqPrLinesList, payload: any) => {
      const moqResultByVendor = moqResult?.find((e: any) => e?.vendor_code === payload.vendor_code)

      // ADJUSMENT QTY VALIDATION
      if (
        !lineDetail.adjustment_qty_validation?.check_adjustment_min_max &&
        lineDetail.adjustment_qty_validation?.validation_message !== ''
      ) {
        setStatusMoqCheck(false)
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: `${lineDetail.adjustment_qty_validation?.validation_message}`
          })
        )
      }

      // MULTIPLE QTY VALIDATION
      if (
        !lineDetail.multiple_quantity_validation?.check_multiple_quantity &&
        lineDetail.multiple_quantity_validation?.validation_message !== ''
      ) {
        setStatusMoqCheck(false)
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: `${lineDetail.multiple_quantity_validation?.validation_message}`
          })
        )
      }

      // MOQ QTY VALIDATION
      if (
        !lineDetail.moq_quantity_validation?.check_moq_quantity &&
        lineDetail.moq_quantity_validation?.validation_message !== ''
      ) {
        setStatusMoqCheck(false)
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: `${lineDetail.moq_quantity_validation?.validation_message}`
          })
        )
      }

      // MIN MAX HISTORICAL VALIDATION
      if (
        !lineDetail.min_max_historical_validation?.check_min_max &&
        lineDetail.min_max_historical_validation?.validation_message !== ''
      ) {
        setStatusMoqCheck(false)
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: `${lineDetail.min_max_historical_validation?.validation_message}`
          })
        )
      }

      if (
        lineDetail.adjustment_qty_validation?.check_adjustment_min_max &&
        lineDetail.multiple_quantity_validation?.check_multiple_quantity &&
        lineDetail.moq_quantity_validation?.check_moq_quantity &&
        lineDetail.min_max_historical_validation?.check_min_max
      ) {
        setIsFormAddMOQ(false)
        setStatusMoqCheck(false)
        setIsFormOpen(false)
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'success',
            msg: `Success ${payload.type === 'create' ? 'Add' : 'Update'} PR Line`
          })
        )

        // ACTION CREATE
        if (payload.type === 'create') {
          const newListLines = [...moqResultByVendor?.pr_line_details, payload.new_pr_added]
          const tempArr = [...listMoqFormAdd, payload.new_pr_added]

          const totalQty = sumBy(newListLines, 'qty')
          const totalAmountListLine = sumBy(newListLines, (x: any) => x.qty * x.vendor_price)

          const new_obj = {
            ...moqResultByVendor,
            pr_line_details: newListLines,
            moq_amount_validation: {
              ...moqResultByVendor.moq_amount_validation,
              total_amount: parseFloat(totalAmountListLine.toFixed(2)),
              total_qty: totalQty
            }
          }

          const new_result = moqResult.map((item: any) => (item.vendor_code === payload.vendor_code ? new_obj : item))
          localStorage.setItem('next_line', (payload.req_line + 1).toString())

          setMoqResult(new_result)
          setListMoqFormAdd(tempArr)
          setNextLineValue(payload.req_line + 1)
        }

        // ACTION UPDATE
        if (payload.type === 'update') {
          const updatePrLinesDetail = moqResult.map((e: any) => {
            return {
              ...e,
              pr_line_details:
                e.vendor_code === payload.vendor_code &&
                e.pr_line_details.map((item: any) =>
                  item.req_line == payload.req_line ? payload.new_pr_updated : item
                )
            }
          })
          const newListLines = updatePrLinesDetail.find((e: any) => e.vendor_code === payload.vendor_code)
          const newListFormAdd = listMoqFormAdd.map((item: any) =>
            item.req_line == payload.req_line ? payload.new_pr_updated : item
          )

          const totalQty = sumBy(newListLines.pr_line_details, 'qty')
          const totalAmountListLine = sumBy(newListLines.pr_line_details, (x: any) => x.qty * x.vendor_price)

          const new_obj = updatePrLinesDetail.map((e: any) => {
            return {
              ...e,
              moq_amount_validation: e.vendor_code === payload.vendor_code && {
                ...e.moq_amount_validation,
                total_amount: totalAmountListLine,
                total_qty: totalQty
              }
            }
          })
          setMoqResult(new_obj)
          setListMoqFormAdd(newListFormAdd)
          setIsFormEditMOQ(true)
          setIsFormOpen(true)
        }
      }
    },
    [dispatch, listMoqFormAdd, moqResult]
  )

  // ACTION CHECK AUTO APPROVAL
  const onActionCheckMoqAutoApproval = useCallback(
    (payload: any) => {
      mutationCheckAutoApproval.mutate(
        { ...payload.val },
        {
          onSuccess(data: any) {
            if (data?.data?.result?.group_vendor !== null) {
              const response = data?.data?.result?.group_vendor
              const updateResult = response.map((e: MoqResponseList) => {
                return {
                  ...e,
                  pr_line_details: e.pr_line_details.map((item: MoqPrLinesList) => {
                    return {
                      ...item,
                      adjustment_qty_validation:
                        !item?.adjustment_qty_validation?.check_adjustment_min_max &&
                        item?.adjustment_qty_validation?.validation_message === ''
                          ? {
                              check_adjustment_min_max: true,
                              validation_message: ''
                            }
                          : item?.adjustment_qty_validation
                          ? item?.adjustment_qty_validation
                          : {
                              check_adjustment_min_max: true,
                              validation_message: ''
                            },
                      multiple_quantity_validation:
                        !item?.multiple_quantity_validation?.check_multiple_quantity &&
                        item?.multiple_quantity_validation?.validation_message === ''
                          ? {
                              check_multiple_quantity: true,
                              validation_message: ''
                            }
                          : item?.multiple_quantity_validation
                          ? item?.multiple_quantity_validation
                          : {
                              check_adjustment_min_max: true,
                              validation_message: ''
                            },
                      min_max_historical_validation:
                        !item?.min_max_historical_validation?.check_min_max &&
                        item.min_max_historical_validation?.validation_message === ''
                          ? {
                              check_min_max: true,
                              validation_message: ''
                            }
                          : item?.min_max_historical_validation
                          ? item?.min_max_historical_validation
                          : {
                              check_min_max: true,
                              validation_message: ''
                            },
                      moq_quantity_validation:
                        !item.moq_quantity_validation?.check_moq_quantity &&
                        item.moq_quantity_validation?.validation_message === ''
                          ? {
                              check_moq_quantity: true,
                              validation_message: ''
                            }
                          : item?.moq_quantity_validation
                          ? item?.moq_quantity_validation
                          : {
                              check_moq_quantity: true,
                              validation_message: ''
                            }
                    }
                  })
                }
              })
              const lineDetail: MoqPrLinesList = updateResult[0].pr_line_details.find(
                (e: MoqPrLinesList) => e.req_line === payload.req_line
              )

              if (payload.type === 'create') {
                onActionValidationAlert(lineDetail, payload)
              }

              if (payload.type === 'update') {
                onActionValidationAlert(lineDetail, payload)
              }
            } else {
              setStatusMoqCheck(false)
            }
          },
          onError(err: any) {
            console.log('err>>response>>submit', err)
            setStatusMoqCheck(false)
          }
        }
      )
    },
    [mutationCheckAutoApproval, onActionValidationAlert]
  )

  // ACTION CREATE MOQ
  const onSubmitMoqFormAdd = useCallback(
    (val: FormAddPrMoq) => {
      const exsistingLines = Object.values(moqResult.map((e: any) => e.pr_line_details)).flat()
      const listAllLines = [...exsistingLines, ...listMoqFormAdd]
      const detailLine: any = listAllLines.find(
        (e: any) =>
          e?.item_code === val.item_code &&
          e?.whse_code === val.whse_code &&
          moment(e?.due_date).format('YYYY-MM-DD') === moment(val.due_date).format('YYYY-MM-DD') &&
          e?.uom === val.uom
      )

      const payload = {
        req_line: val.req_line,
        vendor_code: val.vendor_code,
        type: 'create',
        new_pr_added: val,
        val: {
          req_num: val.req_num,
          req_num_desc: router.query.req?.toString()!,
          site_code: userData?.user_whse?.default_site_code!,
          document_date: router.query.date,
          submitAutoApprovals: [
            {
              item_code: val.item_code,
              item_desc: val.item_desc,
              qty: val.qty,
              req_line: val.req_line,
              uom: val.uom,
              whse_code: val.whse_code,
              due_date: val.due_date
            }
          ]
        }
      }

      if (val.qty === 0) {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Qty must be greater than 0..!'
          })
        )
      }

      if (
        detailLine?.item_code === val.item_code &&
        detailLine?.whse_code === val.whse_code &&
        moment(detailLine?.due_date).format('YYYY-MM-DD') === moment(val.due_date).format('YYYY-MM-DD') &&
        detailLine?.uom === val.uom
      ) {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: `${val.item_code} - ${val.item_desc} already exist`
          })
        )
      } else {
        setStatusMoqCheck(true)
        onActionCheckMoqAutoApproval(payload)
      }
    },
    [
      dispatch,
      listMoqFormAdd,
      moqResult,
      onActionCheckMoqAutoApproval,
      router.query.date,
      router.query.req,
      userData?.user_whse?.default_site_code
    ]
  )

  // ACTION UPDATE MOQ
  const onActionUpdateMoqList = useCallback(
    (val: FormAddPrMoq) => {
      const exsistingLines = Object.values(moqResult.map((e: any) => e.pr_line_details)).flat()
      const listAllLines = [...exsistingLines, ...listMoqFormAdd]

      const detailLine: any = listAllLines.find(
        (e: any) =>
          e?.item_code === val.item_code &&
          e?.whse_code === val.whse_code &&
          moment(e?.due_date).format('YYYY-MM-DD') === moment(val.due_date).format('YYYY-MM-DD') &&
          e?.uom === val.uom
      )

      const payload = {
        req_line: val.req_line,
        vendor_code: val.vendor_code,
        type: 'update',
        new_pr_updated: val,
        val: {
          req_num: val.req_num,
          req_num_desc: router.query.req?.toString()!,
          site_code: userData?.user_whse?.default_site_code!,
          document_date: router.query.date,
          submitAutoApprovals: [
            {
              item_code: val.item_code,
              item_desc: val.item_desc,
              qty: val.qty,
              req_line: val.req_line,
              uom: val.uom,
              whse_code: val.whse_code,
              due_date: val.due_date
            }
          ]
        }
      }

      if (val.qty === 0) {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Qty must be greater than 0..!'
          })
        )
      }

      if (val.item_code === moqDataItem?.item_code) {
        setStatusMoqCheck(true)
        onActionCheckMoqAutoApproval(payload)
      } else {
        if (
          detailLine?.item_code === val.item_code &&
          detailLine?.whse_code === val.whse_code &&
          moment(detailLine?.due_date).format('YYYY-MM-DD') === moment(val.due_date).format('YYYY-MM-DD') &&
          detailLine?.uom === val.uom
        ) {
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: `${val.item_code} - ${val.item_desc} already exist`
            })
          )
        } else {
          setStatusMoqCheck(true)
          onActionCheckMoqAutoApproval(payload)
        }
      }
    },
    [
      dispatch,
      listMoqFormAdd,
      moqDataItem?.item_code,
      moqResult,
      onActionCheckMoqAutoApproval,
      router.query.date,
      router.query.req,
      userData?.user_whse?.default_site_code
    ]
  )

  // ACTION DELETE MOQ
  const onActionDeleteMoqList = useCallback(
    (reqLine: any, vendorCode: any) => {
      const nextLine = localStorage.getItem('next_line')
      localStorage.setItem('next_line', (Number(nextLine) - 1).toString())

      const moqResultList = Object.values(moqResult).flat()
      const moqResultByVendor: any = moqResultList?.find((e: any) => e?.vendor_code === vendorCode)
      const newListLines = moqResultByVendor.pr_line_details.filter((e: any) => e.req_line !== reqLine)

      // const totalAmount = moqResultByVendor.moq_amount_validation.total_amount
      const totalQty = sumBy(newListLines, 'qty')
      const totalAmountListLine = sumBy(newListLines, (x: any) => x.qty * x.vendor_price)

      //UPDATE LISTNEWPRLINES
      const newListFormAdd = listMoqFormAdd
        ?.filter((e: any) => e.req_line !== reqLine)
        .map((e: any, i: any) => {
          return {
            ...e,
            req_line: currentReqLine + i
          }
        })

      // NOTIF ACTION DELETE
      let checkExsistPrLines = newListFormAdd.map((e: any) => e.req_line).includes(reqLine)
      if (!checkExsistPrLines) {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'success',
            msg: 'Success Delete PR Line'
          })
        )
      }

      //UPDATE TEMP DATA FOR SUBMIT
      if (isDetailList) {
        const exsistingLines = listAllLines?.filter((e: any) => e.status !== 'createFromMoq')
        const newListAllLines = listAllLines
          ?.filter((e: any) => e.req_line !== reqLine && e.status === 'createFromMoq')
          .map((e: any, i: any) => {
            return {
              ...e,
              req_line: currentReqLine + i
            }
          })
        setListAllLines([...exsistingLines, ...newListAllLines])
      }

      //UPDATE NEW MOQ RESPONSE RESULT
      const new_obj = {
        ...moqResultByVendor,
        pr_line_details: newListLines,
        moq_amount_validation: {
          ...moqResultByVendor.moq_amount_validation,
          total_amount: parseFloat(totalAmountListLine.toFixed(2)),
          total_qty: totalQty
        }
      }

      const new_result = moqResult.map((item: any) => (item.vendor_code == vendorCode ? new_obj : item))
      setMoqResult(new_result)
      setListMoqFormAdd(newListFormAdd)
    },
    [moqResult, listMoqFormAdd, isDetailList, currentReqLine, dispatch, listAllLines]
  )

  // ACTION SUBMIT MOQ
  const onSubmitMoq = useCallback(() => {
    // eslint-disable-next-line unused-imports/no-unused-vars
    const payload = listAllLines.map(({ status, ...rest }: any) => rest)
    setIsSubmitMoq(true)
    mutationSubmitApproval.mutate(payload, {
      onSuccess(data: any) {
        if (data?.data?.is_ok) {
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'success',
              msg: 'Success Approval Submit'
            })
          )
          refetch()
          toggleViewModalMOQ()
          setNextLineRefetch(true)
          setIsSubmitMoq(false)
        } else {
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: data?.data?.message
            })
          )
          setIsSubmitMoq(false)
        }

        setBtnSaveAction(false)
      },
      onError(err: any) {
        console.log('err>>response>>submit', err)
        setIsSubmitMoq(false)
      }
    })
  }, [dispatch, listAllLines, mutationSubmitApproval, refetch, toggleViewModalMOQ])

  const renderToolbar = useCallback(
    ({ table }: any) => {
      return (
        <Grid container spacing={1}>
          <Grid item xs={12}>
            <Box sx={{ display: 'inline-flex', alignItems: 'center' }}>
              {isVisible(fieldData, 'btn_add') && (
                <Tooltip title='Add'>
                  <IconButton
                    disabled={router.query.status === 'Converted'}
                    color='primary'
                    onClick={() => {
                      setIsDetail(false)
                      setDataItem(undefined)
                      if (activeTabData?.formAddState) {
                        dataparams.formAddState = undefined
                        const newDataParams = dataparams

                        setValueSearchUom('')
                        dispatch(CoreAuthActions.authRemoveFormPayload(newDataParams))
                      }
                      setReqNumSelect(0)
                      setNextLineRefetch(!nextLineRefetch)
                    }}
                  >
                    <AddCircle />
                  </IconButton>
                </Tooltip>
              )}
              {isVisible(fieldData, 'btn_submit') && (
                <Tooltip title='Submit PR'>
                  {!btnSubmitAction ? (
                    <IconButton
                      color='primary'
                      disabled={router.query.status === 'Converted'}
                      onClick={() => {
                        setBtnSubmitAction(true)
                        setNextLineRefetch(true)
                        let lineIds: number[] = []
                        table.getSelectedRowModel().flatRows.map((row: any) => {
                          lineIds.push(row.getValue('req_line'))
                        })

                        const payload: FormSubmitPR = {
                          req_num: Number(router.query.req_num),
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
                          if (table.getSelectedRowModel().flatRows?.length !== 0) {
                            mutationSubmitPR.mutate(
                              {
                                ...payload
                              },
                              {
                                onSuccess(data: any) {
                                  if (data?.data?.is_ok) {
                                    const response = data?.data?.auto_approval_result?.group_vendor?.filter(
                                      (e: any) => e.moq_amount_validation.check_moq_amount_status !== 3
                                    )

                                    if (data?.data?.auto_approval_result?.group_vendor !== null) {
                                      const updateResult = response.map((e: MoqResponseList) => {
                                        return {
                                          ...e,
                                          pr_line_details: e.pr_line_details.map((item: MoqPrLinesList) => {
                                            return {
                                              ...item,
                                              adjustment_qty_validation:
                                                !item?.adjustment_qty_validation?.check_adjustment_min_max &&
                                                item?.adjustment_qty_validation?.validation_message === ''
                                                  ? {
                                                      check_adjustment_min_max: true,
                                                      validation_message: ''
                                                    }
                                                  : item?.adjustment_qty_validation
                                                  ? item?.adjustment_qty_validation
                                                  : {
                                                      check_adjustment_min_max: true,
                                                      validation_message: ''
                                                    },
                                              multiple_quantity_validation:
                                                !item?.multiple_quantity_validation?.check_multiple_quantity &&
                                                item?.multiple_quantity_validation?.validation_message === ''
                                                  ? {
                                                      check_multiple_quantity: true,
                                                      validation_message: ''
                                                    }
                                                  : item?.multiple_quantity_validation
                                                  ? item?.multiple_quantity_validation
                                                  : {
                                                      check_adjustment_min_max: true,
                                                      validation_message: ''
                                                    },
                                              min_max_historical_validation:
                                                !item?.min_max_historical_validation?.check_min_max &&
                                                item.min_max_historical_validation?.validation_message === ''
                                                  ? {
                                                      check_min_max: true,
                                                      validation_message: ''
                                                    }
                                                  : item?.min_max_historical_validation
                                                  ? item?.min_max_historical_validation
                                                  : {
                                                      check_min_max: true,
                                                      validation_message: ''
                                                    },
                                              moq_quantity_validation:
                                                !item.moq_quantity_validation?.check_moq_quantity &&
                                                item.moq_quantity_validation?.validation_message === ''
                                                  ? {
                                                      check_moq_quantity: true,
                                                      validation_message: ''
                                                    }
                                                  : item?.moq_quantity_validation
                                                  ? item?.moq_quantity_validation
                                                  : {
                                                      check_moq_quantity: true,
                                                      validation_message: ''
                                                    },
                                              status: 'moqExsisting',
                                              subtotal_price: item.vendor_price * item.qty
                                            }
                                          })
                                        }
                                      })

                                      setDueDateMoqModal(
                                        moment(updateResult[0].pr_line_details[0].due_date).format('YYYY-MM-DD')
                                      )

                                      if (response?.length > 0) {
                                        setMoqResult(updateResult)
                                        setOpenModalMOQ(true)
                                        refetch()
                                        setRowSelection({})
                                      } else {
                                        dispatch(
                                          Utils.utilActions.UtilsShowAlert({
                                            type: 'success',
                                            msg: 'Success Submit PR'
                                          })
                                        )
                                        refetch()
                                        setBtnSubmitAction(false)
                                        setRowSelection({})
                                        setOpenModalMOQ(false)
                                      }
                                    } else {
                                      if (data?.data?.auto_approval_result?.redirect_to_manual_approval?.length >= 0) {
                                        dispatch(
                                          Utils.utilActions.UtilsShowAlert({
                                            type: 'success',
                                            msg: 'Success Submit PR'
                                          })
                                        )
                                        refetch()
                                        setBtnSubmitAction(false)
                                        setRowSelection({})
                                      } else {
                                        dispatch(
                                          Utils.utilActions.UtilsShowAlert({
                                            type: 'error',
                                            msg: 'Something went wrong!!!'
                                          })
                                        )
                                      }
                                    }
                                  } else {
                                    dispatch(
                                      Utils.utilActions.UtilsShowAlert({
                                        type: 'error',
                                        msg: data?.data?.message
                                      })
                                    )
                                    refetch()
                                  }

                                  setIsDetail(false)
                                  setReset(!reset)
                                  setReqNumSelect(0)
                                  setBtnSubmitAction(false)
                                  setNextLineRefetch(false)
                                },
                                onError(err: any) {
                                  console.log('err>>response>>submit', err)
                                }
                              }
                            )
                          } else {
                            setBtnSubmitAction(false)
                            setNextLineRefetch(false)
                          }
                        } catch (error) {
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
              )}
              <Tooltip title='Download Template'>
                <IconButton color='primary' disabled={router.query.status === 'Converted'} onClick={actionDownload}>
                  <SimCardDownload />
                </IconButton>
              </Tooltip>
              <Tooltip title='Upload File'>
                <IconButton color='primary' disabled={router.query.status === 'Converted'} onClick={toggleModalUpload}>
                  <UploadFile />
                </IconButton>
              </Tooltip>
              <Tooltip title='Guidance'>
                <a href='/guidance/SABRE Upload Bulk PR Lines Guidance.pdf' target='_blank' className='guidance_link'>
                  <IconButton color='primary'>
                    <InfoOutlined />
                  </IconButton>
                </a>
              </Tooltip>
            </Box>
          </Grid>
        </Grid>
      )
    },
    [
      nextLineRefetch,
      router.query.status,
      toggleModalUpload,
      actionDownload,
      refetch,
      setIsDetail,
      btnSubmitAction,
      setBtnSubmitAction,
      setValueSearchUom,
      setReqNumSelect,
      setRowSelection,
      router.query.req_num,
      activeTabData,
      dataparams
    ]
  )

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        <div id='wrapper' className='wrapper'>
          <Card id='box' className='boxLeft'>
            <MaterialReactTable
              columns={columns([])}
              data={data ?? []} //data is undefined on first render
              initialState={{ showColumnFilters: false, density: 'compact' }}
              manualFiltering
              manualPagination
              enableStickyHeader
              // enableStickyFooter
              enableRowSelection
              enableGlobalFilter={true}
              enableColumnFilters={false}
              enableDensityToggle={false}
              enablePagination={false}
              muiTableHeadProps={() => ({
                sx: {
                  textTransform: 'none'
                }
              })}
              muiTableBodyRowProps={({ row }) => ({
                sx: {
                  backgroundColor: row.index % 2 === 0 && theme.palette.mode === 'light' ? '#ebebf4' : '',
                  cursor: 'pointer'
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
              onPaginationChange={setPagination}
              onSortingChange={setSorting}
              onRowSelectionChange={setRowSelection}
              onGlobalFilterChange={setGlobalFilter}
              onShowGlobalFilterChange={setShowGlobalFilter}
              muiTablePaginationProps={{
                // rowCount={data?.totalRows ?? 0}
                rowsPerPageOptions: []
              }}
              positionToolbarAlertBanner='bottom'
              rowCount={10}
              state={{
                columnFilters,
                isLoading,
                pagination,
                showAlertBanner: isError,
                showProgressBars: isFetching,
                sorting,
                rowSelection,
                globalFilter,
                showGlobalFilter
              }}
              muiTableContainerProps={{ sx: { maxHeight: '720px' } }}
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
                      masterData={masterData}
                      isReset={reset}
                      requisitionID={props.requisitionID}
                      setFormData={(val: FormAddPrHeadLine) => onSubmitFormEditData(val)}
                      actionBack={(val: boolean) => setIsDetail(val)}
                      searchVendor={(val: string) => setValueSearchVendor(val)}
                      searchItem={(val: string) => setValueSearchItem(val)}
                      searchUom={(val: string) => setValueSearchUom(val)}
                      setActionUpdate={() => setBtnUpdateAction(false)}
                      searchWhseCode={(val: string) => setValueSearchWhseCode(val)}
                      uomIsFetching={uomIsFetching}
                      setForm={(val: any) => setFormEditState(val)}
                      actionDelete={(val: any) => onDeleteFormData(val)}
                      isLoadingAction={isLoadingAction}
                    />
                  ) : (
                    <FormAddPrHeadLines
                      masterData={masterData}
                      isReset={reset}
                      requisitionID={props.requisitionID}
                      setFormData={(val: FormAddPrHeadLine) => onSubmitFormData(val)}
                      searchVendor={(val: string) => setValueSearchVendor(val)}
                      searchItem={(val: string) => setValueSearchItem(val)}
                      searchUom={(val: string) => setValueSearchUom(val)}
                      searchWhseCode={(val: string) => setValueSearchWhseCode(val)}
                      btnSaveAction={btnSaveAction}
                      uomIsFetching={uomIsFetching}
                      setForm={(val: any) => setFormAddState(val)}
                      nextLineRefetch={nextLineRefetch}
                    />
                  )}
                </>
              ) : (
                <Box sx={{ textAlign: 'center', my: 15 }}>
                  <CircularProgress />
                </Box>
              )}
            </div>
          </Card>

          <ModalFormAttachment
            openModal={openModalUpload}
            toggle={toggleModalUpload}
            btnSendAttachment={btnSubmitUpload}
            setFormData={(val: any) => {
              onSubmitFormAttachment(val)
            }}
          />

          {/* MOQ MODAL */}
          <AnimatePresence>
            {openModalMOQ && (
              <motion.div
                className='moqCheckModal'
                initial={{ opacity: 0 }}
                animate={{
                  opacity: 1,
                  transition: {
                    ease: 'linear',
                    duration: 0.8,
                    x: { duration: 1 }
                  }
                }}
                exit={{
                  opacity: 0,
                  transition: {
                    ease: 'linear'
                  }
                }}
                style={{ zIndex: 1100 }}
              >
                <Box
                  padding={5}
                  display={'flex'}
                  gap={5}
                  width={isFormAddMOQ || isFormEditMOQ || isDetailList ? '100%' : '70%'}
                >
                  <ModalMOQ
                    toggle={toggleViewModalMOQ}
                    isFormAdd={() => {
                      setIsFormAddMOQ(!isFormAddMOQ)
                    }}
                    isFormEdit={(val: any) => toggleViewEditMoq(val)}
                    resultMoq={moqResult}
                    listFormAdd={listMoqFormAdd}
                    listAllLines={listAllLines}
                    setNewListAllLines={(val: any) => setListAllLines(val)}
                    setVendorCode={(e: string) => setValueVendorCode(e)}
                    setNewResultMoq={(e: any) => setMoqResult(e)}
                    isFormOpen={isFormOpen}
                    setIsFormOpen={(val: boolean) => setIsFormOpen(val)}
                    requisitionID={props.requisitionID}
                    currentReqLine={(val: any) => setCurrentReqLine(val)}
                    actionDelete={(reqLine: number, vendorCode) => {
                      onActionDeleteMoqList(reqLine, vendorCode)
                      setIsFormEditMOQ(false)
                    }}
                    onActionDetails={() => toggleViewDetails()}
                    isDetail={isDetailList}
                    validationStatus={(val: boolean) => {
                      if (isDetailList && val) {
                        setIsDetailList(false)
                        setIsFormOpen(false)
                      }
                    }}
                  />
                  <AnimatePresence>
                    {isFormAddMOQ && (
                      <FormAddModalMOQ
                        listItem={listItem}
                        setForm={(val: FormAddPrMoq) => onSubmitMoqFormAdd(val)}
                        vendorCode={valueVendorCode}
                        nextLineValue={nextLineValue}
                        moqInChecking={statusMoqCheck}
                        toggle={() => {
                          setIsFormAddMOQ(!isFormAddMOQ)
                          setIsDetailList(false)
                          setNextLineRefetch(true)
                        }}
                        setIsFormOpen={(val: boolean) => setIsFormOpen(val)}
                        due_date={dueDateMoqModal}
                      />
                    )}
                  </AnimatePresence>
                  <AnimatePresence>
                    {isFormEditMOQ && (
                      <FormEditModalMOQ
                        listItem={listItem}
                        setForm={(val: FormAddPrMoq) => onActionUpdateMoqList(val)}
                        vendorCode={valueVendorCode}
                        moqInChecking={statusMoqCheck}
                        toggle={() => {
                          setIsFormEditMOQ(!isFormEditMOQ)
                          setIsDetailList(false)
                          setNextLineRefetch(true)
                        }}
                        setIsFormOpen={(val: boolean) => setIsFormOpen(val)}
                        dataItem={moqDataItem}
                      />
                    )}
                  </AnimatePresence>
                  <AnimatePresence>
                    {isDetailList && (
                      <DetailListPr
                        listItem={listAllLines}
                        toggle={() => {
                          setIsDetailList(false)
                          setIsFormAddMOQ(false)
                          setIsFormEditMOQ(false)
                        }}
                        setIsFormOpen={(val: boolean) => setIsFormOpen(val)}
                        onSubmitAction={() => onSubmitMoq()}
                        isSubmit={isSubmitMoq}
                      />
                    )}
                  </AnimatePresence>
                </Box>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <input type='hidden' id='tempState' value={JSON.stringify(dataparams)} />
      </>
    )
  }, [
    data,
    isError,
    renderToolbar,
    columnFilters,
    isLoading,
    pagination,
    isFetching,
    sorting,
    rowSelection,
    globalFilter,
    showGlobalFilter,
    masterData,
    isDetail,
    dataItem,
    reset,
    props.requisitionID,
    uomIsFetching,
    isLoadingAction,
    btnSaveAction,
    nextLineRefetch,
    openModalUpload,
    toggleModalUpload,
    btnSubmitUpload,
    openModalMOQ,
    isFormAddMOQ,
    isFormEditMOQ,
    isDetailList,
    toggleViewModalMOQ,
    moqResult,
    listMoqFormAdd,
    listAllLines,
    isFormOpen,
    listItem,
    valueVendorCode,
    nextLineValue,
    statusMoqCheck,
    dueDateMoqModal,
    moqDataItem,
    isSubmitMoq,
    dataparams,
    theme.palette.mode,
    reqNumSelect,
    toggleItemDetails,
    onSubmitFormEditData,
    onDeleteFormData,
    onSubmitFormData,
    onSubmitFormAttachment,
    toggleViewEditMoq,
    onActionDeleteMoqList,
    toggleViewDetails,
    onSubmitMoqFormAdd,
    onActionUpdateMoqList,
    onSubmitMoq
  ])

  return RenderMain
}

export default MainPage
