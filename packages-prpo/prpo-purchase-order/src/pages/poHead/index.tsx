import { FC, useCallback, useEffect, useMemo, useState } from 'react'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'

import moment from 'moment'
import { useRouter } from 'next/router'
import NProgress from 'nprogress'
import MaterialReactTable from 'material-react-table'
import { Card, CircularProgress, Grid, useTheme } from '@mui/material'

import columns from './column'
import { useGetListTableHead, useAddPrHead, useGetMsTerms, useGetMsTaxes, useUpdatePOStatus } from '../../hooks/prHead'
import useReziable from '../../../script'
import { FormAddPrHead as IFormAddPrHead, IListPrHead } from 'src/types'
import * as Utils from '@prpo/utils'
import { FormAddPoHead, FormEditPoHead, ModalSubmit } from 'src/components'
import { useAppDispatch, useAppSelector } from 'prpo/src/hooks/useStore'
import { CoreAuthActions } from '@prpo/auth'

const MainPage: FC<{}> = () => {
  useReziable()
  const theme = useTheme()
  const router = useRouter()
  const mutationAddPrHead = useAddPrHead()
  const mutationUpdatePOStatus = useUpdatePOStatus()
  const dispatch = useAppDispatch()
  const userData = useAppSelector((state: any) => state?.auth?.userData)

  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === 'PO Head')?.payload

  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [sorting, setSorting] = useState<SortingState>([])
  const [reset, setReset] = useState<boolean>(false)
  const [poNumList, setPoNumList] = useState<number[]>([])
  const [rowSelection, setRowSelection] = useState<any>([])
  const [openModalStatus, setOpenModalStatus] = useState<boolean>(false)
  const [isDetail, setIsDetail] = useState<boolean>(false)
  const [dataItem, setDataItem] = useState<IListPrHead | {}>({})
  const [poNumSelect, setPoNumSelect] = useState<any>(0)
  const [exportPdfLoadingBtn, setExportPdfLoadingBtn] = useState<any>(false)
  const [formEditState, setFormEditState] = useState<any>({})
  const [btnSaveAction, setBtnSaveAction] = useState<boolean>(false)

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 100
  })

  const dataTable = useGetListTableHead({
    columnFilters,
    globalFilter,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  const { data: msTerm } = useGetMsTerms()
  const { data: msTaxes } = useGetMsTaxes()

  const masterData = {
    msTerm: msTerm,
    msTaxes: msTaxes
  }

  const toggleModalStatus = useCallback(() => {
    setOpenModalStatus(!openModalStatus)
  }, [openModalStatus])

  const onSubmitFormData = useCallback(
    (val: IFormAddPrHead) => {
      val.updated_by = {
        user_id: userData.user_id,
        username: userData.user_name,
        userfullname: userData.user_fullname,
        useremail: userData.user_email,
        user_role: userData.user_role
      }
      val.req_source = val.req_source?.split(' - ')[0]
      val.site_code = userData.user_whse.default_site_code
      val.warehouse = userData.user_whse.default_whse_code
      val.date = moment(new Date()).format('YYYY-MM-DD')
      try {
        setIsDetail(true)
        mutationAddPrHead.mutate(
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
                    msg: 'Success Add PR Head'
                  })
                )
                refetch()
                setReset(true)
                setIsDetail(false)
              } else {
                setReset(false)
              }
            },
            onError(err) {
              console.log('err>>response>>submit', err)
            }
          }
        )
      } catch (error) {
        console.log('err>>response>>submit', error)
      }
    },
    [dispatch, mutationAddPrHead, reset, refetch]
  )

  const onUpdateFormData = useCallback(
    (val: IFormAddPrHead) => {
      val.updated_by = {
        user_id: userData.user_id,
        username: userData.user_name,
        userfullname: userData.user_fullname,
        useremail: userData.user_email,
        user_role: userData.user_role
      }
      try {
        setBtnSaveAction(true)
        setIsDetail(true)
        mutationAddPrHead.mutate(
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
                    msg: 'Success Update PO'
                  })
                )
                refetch()
                setReset(true)
                setIsDetail(false)
              } else {
                setReset(false)
              }
              setBtnSaveAction(false)
            },
            onError(err) {
              console.log('err>>response>>submit', err)
            }
          }
        )
      } catch (error) {
        console.log('err>>response>>submit', error)
      }
    },
    [dispatch, mutationAddPrHead, reset, refetch, setBtnSaveAction]
  )

  const onActionApprove = useCallback(() => {
    const payload = {
      po_num_list: poNumList,
      updated_by: {
        user_id: userData.user_id,
        username: userData.user_name,
        userfullname: userData.user_fullname,
        useremail: userData.user_email,
        user_role: userData.user_role
      }
    }
    try {
      mutationUpdatePOStatus.mutate(payload, {
        onSuccess(data: any) {
          if (data) {
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Success Update Status PO'
              })
            )
            toggleModalStatus()
            setRowSelection({})
            setColumnFilters([])
            refetch()
          } else {
            setRowSelection({})
            setColumnFilters([])

            toggleModalStatus()
          }
        },
        onError(err) {
          console.log('err>>response>>submit', err)
          toggleModalStatus()
          setColumnFilters([])
          setRowSelection({})
        }
      })
    } catch (error) {
      console.log('err>>response>>submit', error)
    }
  }, [
    dispatch,
    mutationUpdatePOStatus,
    poNumList,
    refetch,
    toggleModalStatus,
    userData.user_email,
    userData.user_fullname,
    userData.user_id,
    userData.user_name,
    userData.user_role
  ])

  const toggleItemDetails = useCallback(
    (row: IListPrHead) => {
      setDataItem(row)
      setIsDetail(true)
      // if (router.query?.po_num !== undefined) {
      //   router.replace(router.pathname)
      // }

      dataparams.formEditState = undefined
      const newDataParams = dataparams

      if (activeTabData?.formEditState) {
        dispatch(CoreAuthActions.authRemoveFormPayload(newDataParams))
      }
    },
    [dataItem, activeTabData]
  )

  const exportPdfAction = useCallback((table: any) => {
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

    if (poDataList?.length) {
      const vendorName = poDataList[0].vendor_name

      const fileName = `PurchaseOrderReport_${userData.user_whse.default_site_code}_${poNumDesc
        .toString()
        .replaceAll(',', '_')}_${dateNow}.zip`

      const fileNamePdf = `${vendorName.toString().replaceAll('*', '')}_${poDataList[0].whse_code}_${
        poDataList[0].po_num_desc
      }.pdf`

      setExportPdfLoadingBtn(true)
      NProgress.start()

      Utils.HttpClient.get(`/api/export/purchaseorder/${poNumSelected.toString()}`, {
        responseType: 'blob'
      })
        .then(response => {
          const url = window.URL.createObjectURL(new Blob([response.data]))
          const link = document.createElement('a')
          link.href = url
          link.setAttribute('download', poNumDesc?.length !== 1 ? fileName : fileNamePdf)
          document.body.appendChild(link)
          link.click()
          NProgress.done()
          setRowSelection({})
          setColumnFilters([])
          setExportPdfLoadingBtn(false)
        })
        .catch(err => {
          NProgress.done()
          setExportPdfLoadingBtn(false)
          console.log('error>>generatePdf', err)
        })
    }
  }, [])

  const renderToolbar = useCallback(
    ({ table }: any) => {
      return (
        <Grid container spacing={1}>
          <Grid item xs={12}>
            <div className='switch-button'>
              {exportPdfLoadingBtn ? (
                <CircularProgress size={23} sx={{ color: 'white' }} />
              ) : (
                <>
                  <input
                    id='status'
                    type='radio'
                    name='switch'
                    onChange={() => {
                      setColumnFilters([])
                      setRowSelection({})
                    }}
                    onClick={() => {
                      if (columnFilters?.length === 0) {
                        let lineIds: number[] = table.getSelectedRowModel().rows.map((row: any) => row.original.po_num)
                        let poStatusOrdered = table
                          .getSelectedRowModel()
                          .rows.filter((row: any) => row.original.po_status_name === 'Ordered')
                          .map((row: any) => row.original)
                        setPoNumList(lineIds)
                        setIsDetail(false)
                        if (poStatusOrdered.length) {
                          setColumnFilters([])
                          setRowSelection({})
                        } else {
                          if (
                            rowSelection.length === 0 ||
                            Object.values(rowSelection).every(value => value === null || '')
                          ) {
                            dispatch(
                              Utils.utilActions.UtilsShowAlert({
                                type: 'error',
                                msg: 'Purchase Orders is not found'
                              })
                            )
                          } else {
                            toggleModalStatus()
                          }
                        }
                      }
                    }}
                  />
                  <input
                    id='export'
                    type='radio'
                    name='switch'
                    onChange={() => {
                      setColumnFilters([
                        {
                          id: '1',
                          value: 'exportPdf'
                        }
                      ])
                      setRowSelection({})
                    }}
                    onClick={() => {
                      if (columnFilters?.length !== 0) {
                        exportPdfAction(table)
                      }
                    }}
                  />
                  <label id='labelAction' htmlFor='status'>
                    Change Status
                  </label>
                  <label id='labelAction' htmlFor='export'>
                    Export PO
                  </label>
                  <span className='highlighter'></span>
                </>
              )}
            </div>
          </Grid>
        </Grid>
      )
    },
    [dispatch, rowSelection, toggleModalStatus, columnFilters, exportPdfAction, exportPdfLoadingBtn]
  )

  const dataparams = {
    page: 'PO Head',
    columnFilters: columnFilters,
    globalFilter: globalFilter,
    pagination: pagination,
    sorting: sorting,
    isDetail: isDetail,
    dataItem: dataItem,
    poNumList: poNumList,
    rowSelection: rowSelection,
    poNumSelect: poNumSelect,
    formEditState: formEditState
  }

  useEffect(() => {
    if (activeTabData?.page !== undefined) {
      setColumnFilters(activeTabData?.columnFilters)
      setSorting(activeTabData?.sorting)
      setPagination(activeTabData?.pagination)
      setIsDetail(activeTabData?.isDetail)
      setDataItem(activeTabData?.dataItem)
      setPoNumList(activeTabData?.poNumList)
      setRowSelection(activeTabData?.rowSelection)
      setPoNumSelect(activeTabData?.poNumSelect)
      setFormEditState(activeTabData?.formEditState)
    }
  }, [
    activeTabData,
    setPoNumList,
    setRowSelection,
    setPoNumSelect,
    setColumnFilters,
    setSorting,
    setPagination,
    setIsDetail,
    setDataItem,
    setFormEditState
  ])

  // useEffect(() => {
  //   if (router.query?.po_num !== undefined) {
  //     const rowSelect = data?.data?.find((e: any) => e?.po_num === Number(router.query?.po_num))
  //     setPoNumSelect(Number(router.query?.po_num))
  //     toggleItemDetails(rowSelect)
  //   }
  // }, [router, toggleItemDetails, data])

  useEffect(() => {
    if (data) {
      const rowSelect = data?.data?.find((e: any) => e?.po_num === Number(activeTabData?.dataItem?.po_num))
      if (rowSelect?.po_status_name !== activeTabData?.dataItem?.po_status_name) {
        setDataItem(rowSelect)
      }
    }
  }, [setDataItem, data])

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        <div id='wrapper' className='wrapper'>
          <Card id='box' className='boxLeft'>
            <MaterialReactTable
              columns={columns(data)}
              data={data?.data ?? []} //data is undefined on first render
              initialState={{ showColumnFilters: false, density: 'compact' }}
              manualFiltering
              manualPagination
              enableStickyHeader
              enableStickyFooter
              enableRowSelection
              getRowId={(row: any) => row.po_num}
              muiSelectAllCheckboxProps={({ table }) => ({
                onChange: () => {
                  if (table.getSelectedRowModel().rows.length === 0) {
                    let object = Object.fromEntries(
                      table
                        .getRowModel()
                        .rows.filter((row: any) => row.original.po_status_name === 'Planned')
                        .map((row: any) => {
                          return { [row.original.po_num]: true }
                        })
                        .flatMap(Object.entries)
                    )
                    let objectExport = Object.fromEntries(
                      table
                        .getRowModel()
                        .rows.map((row: any) => {
                          return { [row.original.po_num]: true }
                        })
                        .flatMap(Object.entries)
                    )
                    if (table.getState().columnFilters.length) {
                      setRowSelection(objectExport)
                    } else {
                      setRowSelection(object)
                    }
                  } else {
                    setRowSelection({})
                  }
                }
              })}
              muiSelectCheckboxProps={({ row, table }) => ({
                disabled: table.getState().columnFilters.length ? false : row.original.po_status_name === 'Ordered',
                sx: {
                  color: table.getState().columnFilters.length
                    ? ''
                    : row.original.po_status_name === 'Ordered'
                    ? '#BDBDBD'
                    : '',
                  cursor: table.getState().columnFilters.length
                    ? ''
                    : row.original.po_status_name === 'Ordered'
                    ? 'default'
                    : '',
                  opacity: table.getState().columnFilters.length
                    ? ''
                    : row.original.po_status_name === 'Ordered'
                    ? '0.7'
                    : '2',
                  '& .PrivateSwitchBase-input': {
                    width: 'auto',
                    height: 'auto',
                    top: 'auto',
                    left: 'auto',
                    opacity: '0.7',
                    visibility: 'hidden',

                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      background: table.getState().columnFilters.length
                        ? ''
                        : row.original.po_status_name === 'Ordered'
                        ? '#BDBDBD'
                        : '',
                      height: '100%',
                      width: '100%',
                      visibility: 'visible'
                    }
                  }
                }
              })}
              enableGlobalFilter={true}
              enableColumnFilters={false}
              enableDensityToggle={false}
              muiTableBodyRowProps={({ row, table }) => ({
                sx: {
                  '&.MuiTableRow-root.Mui-selected': {
                    backgroundColor: table.getState().columnFilters.length
                      ? '#d9dbff'
                      : row.original.po_status_name === 'Ordered' && row.index % 2 === 0
                      ? '#ebebf4'
                      : table.getState().columnFilters.length
                      ? 'white'
                      : row.original.po_status_name === 'Planned'
                      ? '#d9dbff'
                      : 'white'
                  },
                  backgroundColor: row.index % 2 === 0 && theme.palette.mode === 'light' ? '#ebebf4' : '',
                  cursor: 'pointer'
                },
                className: row.original.po_num === poNumSelect ? 'activeRow' : '',
                hover: row.original.po_num === poNumSelect ? false : true,
                onClick: () => {
                  toggleItemDetails(row.original)
                  setPoNumSelect(row.original.po_num)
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
                rowSelection
              }}
              muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
              muiTableBodyCellProps={{ size: 'small' }}
            />
          </Card>
          <div id='handler' className='handler'></div>
          <Card id='box' className='boxRight'>
            {isDetail ? (
              <FormEditPoHead
                data={dataItem}
                masterData={masterData}
                setFormData={(val: IFormAddPrHead) => onUpdateFormData(val)}
                actionBack={(val: boolean) => setIsDetail(val)}
                dataParams={dataparams}
                setForm={(val: any) => setFormEditState(val)}
                btnSaveAction={btnSaveAction}
              />
            ) : (
              <FormAddPoHead isReset={reset} />
            )}
          </Card>
        </div>
        <ModalSubmit openModal={openModalStatus} toggle={toggleModalStatus} actionApprove={onActionApprove} />
        <input type='hidden' id='tempState' value={JSON.stringify(dataparams)} />
      </>
    )
  }, [
    data?.data,
    data?.totalCount,
    isError,
    renderToolbar,
    columnFilters,
    globalFilter,
    isLoading,
    pagination,
    isFetching,
    sorting,
    rowSelection,
    isDetail,
    dataItem,
    masterData,
    reset,
    openModalStatus,
    toggleModalStatus,
    onActionApprove,
    theme.palette.mode,
    poNumSelect,
    toggleItemDetails,
    onUpdateFormData,
    btnSaveAction
  ])

  return RenderMain
}

export default MainPage
