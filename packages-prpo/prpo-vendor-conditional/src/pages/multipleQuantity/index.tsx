import { FC, useCallback, useEffect, useMemo, useState } from 'react'

import moment from 'moment'
import {
  Autocomplete,
  Box,
  Button,
  Card,
  Dialog,
  DialogContent,
  Grid,
  TextField,
  Typography,
  debounce,
  useTheme
} from '@mui/material'
import MaterialReactTable, {
  MRT_ColumnFiltersState,
  MRT_PaginationState as PaginationState,
  MRT_SortingState
} from 'material-react-table'

import * as Utils from '@prpo/utils'
import { CoreAuthActions } from '@prpo/auth'
import { LoadingButton } from '@mui/lab'
import { Save } from '@mui/icons-material'
import columns from './column'
import { isVisible } from '../../../common'
import useReziable from '../../../script'

import { FormAddMultipleQuantity, FormEditMultipleQuantity } from 'src/components'

import {
  useActionDelete,
  useActionUpdateMultiply,
  useGetListItem,
  useGetListVendor,
  useActionAddMultiply,
  useGetListTable
} from 'src/hooks/multipleQuantity'
import { useAppDispatch, useAppSelector } from 'prpo/src/hooks/useStore'

import {
  FormAddMultipleQuantity as FormAddType,
  FormEditMultipleQuantity as FormEditType,
  IListMultipleQuantity
} from 'src/types'

const MainPage: FC<{}> = () => {
  useReziable()
  const theme = useTheme()
  const dispatch = useAppDispatch()

  const mutationDelete = useActionDelete()
  const mutationAddMultiply = useActionAddMultiply()
  const mutationUpdateMultiply = useActionUpdateMultiply()

  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === 'Multiple Quantity')?.payload
  const fieldData = useAppSelector(
    (state: any) => state?.auth?.userData?.user_auth_object.find((x: any) => x.page_id === 8)?.auth_object_detail
  )

  const [rowSelected, setRowSelected] = useState<number>(0)
  const [isDetail, setIsDetail] = useState<boolean>(false)
  const [valueItemSearch, setValueItemSearch] = useState<string>('')
  const [valueVendorCode, setValueVendorCode] = useState<string>('')
  const [dataItem, setDataItem] = useState<IListMultipleQuantity>()
  const [isLoadingAction, setIsLoadingAction] = useState<boolean>(false)

  const [formAddReset, setFormAddReset] = useState<boolean>(false)
  const [formAddTempMultitab, setFormAddTempMultitab] = useState<FormAddType>()
  const [formEditTempMultitab, setFormEditTempMultitab] = useState<FormEditType>()

  const [columnFilters, setColumnFilters] = useState<MRT_ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [showGlobalFilter, setShowGlobalFilter] = useState<boolean>(false)
  const [sorting, setSorting] = useState<MRT_SortingState>([])
  const [openModalDownload, setOpenModalDownload] = useState<boolean>(false)
  const [openModalUpload, setOpenModalUpload] = useState<boolean>(false)
  const [siteCode, setSiteCode] = useState<string>('')
  // const [whseCode, setWhseCode] = useState<string>('')
  // const [listWhseCode, setListWhseCode] = useState<string[]>([])
  const [fileUpload, setFileUpload] = useState<any>()
  const [btnModalAction, setBtnModalAction] = useState<boolean>(false)

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const getListMultipy = useGetListTable({
    columnFilters,
    globalFilter,
    pagination,
    sorting
  })

  const { data, isError, isFetching, isLoading, refetch } = getListMultipy

  const getListVendor = useGetListVendor()
  const { data: listVendor } = getListVendor

  const getListItem = useGetListItem({
    itemSearch: valueItemSearch,
    vendorCode: valueVendorCode
  })
  const { data: listItem } = getListItem

  const debouncedResults = useMemo(() => debounce(fn => fn(), 500), [])

  useEffect(() => {
    if (activeTabData?.page !== undefined && activeTabData?.formAddState !== undefined) {
      setRowSelected(activeTabData?.rowSelected)
      setColumnFilters(activeTabData?.columnFilters)
      setGlobalFilter(activeTabData?.globalFilter)
      setSorting(activeTabData?.sorting)
      setPagination(activeTabData?.pagination)
      setCachePagination(activeTabData?.cachePagination)
      setValueItemSearch(activeTabData?.valueItemSearch)
      setIsDetail(activeTabData?.isDetail)
      setDataItem(activeTabData?.dataItem)
      setShowGlobalFilter(activeTabData?.globalFilter ? true : false)
      setFormAddTempMultitab(activeTabData?.formAddState)
      setFormEditTempMultitab(activeTabData?.formEditState)
      setValueVendorCode(activeTabData?.valueVendorCode)
    }
  }, [
    activeTabData?.cachePagination,
    activeTabData?.columnFilters,
    activeTabData?.dataItem,
    activeTabData?.formAddState,
    activeTabData?.formEditState,
    activeTabData?.globalFilter,
    activeTabData?.isDetail,
    activeTabData?.page,
    activeTabData?.pagination,
    activeTabData?.rowSelected,
    activeTabData?.sorting,
    activeTabData?.valueItemSearch,
    activeTabData?.valueVendorCode
  ])

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const dataparams = {
    page: 'Multiple Quantity',
    columnFilters: columnFilters,
    pagination: pagination,
    cachePagination: cachePagination,
    sorting: sorting,
    rowSelected: rowSelected,
    isDetail: isDetail,
    dataItem: dataItem,
    globalFilter: globalFilter,
    valueItemSearch: valueItemSearch,
    formAddState: formAddTempMultitab,
    formEditState: formEditTempMultitab,
    valueVendorCode: valueVendorCode
  }

  let listSiteCode: string[] = []
  userData?.user_whse?.whse_list?.map((e: any) => {
    if (!listSiteCode.includes(e.site_code)) {
      listSiteCode.push(e.site_code)
    }
  })

  const onSubmitFormAddData = useCallback(
    (val: FormAddType) => {
      setIsLoadingAction(true)
      setFormAddReset(false)
      const payload = {
        ...val,
        startdate: moment(val.startdate).format(),
        enddate: moment(val.enddate).format(),
        user: {
          user_id: userData.user_id,
          username: userData.user_name,
          userfullname: userData.user_fullname,
          useremail: userData.user_email,
          user_role: userData.user_role
        }
      }

      try {
        mutationAddMultiply.mutate(payload, {
          onSuccess(data: any) {
            if (data) {
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Add Multiply Quantity'
                })
              )
              refetch()
              setFormAddReset(true)
              setIsLoadingAction(false)
              setValueItemSearch('')
              setValueVendorCode('')
              setDataItem(undefined)

              dataparams.formAddState = undefined
              const newDataParams = dataparams

              if (activeTabData?.formAddState) {
                dispatch(CoreAuthActions.authRemoveFormPayload(newDataParams))
              }
            } else {
              setIsDetail(false)
              setIsLoadingAction(false)
            }
          },
          onError(err: any) {
            console.log('err>>response>>submit', err)
            setIsDetail(false)
            setIsLoadingAction(false)
          }
        })
      } catch (error) {
        console.log('err>>response>>submit', error)
        setIsLoadingAction(false)
      }
    },
    [
      activeTabData?.formAddState,
      dataparams,
      dispatch,
      mutationAddMultiply,
      refetch,
      userData.user_email,
      userData.user_fullname,
      userData.user_id,
      userData.user_name,
      userData.user_role
    ]
  )

  const onSubmitFormEditData = useCallback(
    (val: FormEditType) => {
      setIsLoadingAction(true)
      try {
        const payload = {
          ...val,
          id: rowSelected,
          startdate: moment(val.startdate).format(),
          enddate: moment(val.enddate).format(),
          user: {
            user_id: userData.user_id,
            username: userData.user_name,
            userfullname: userData.user_fullname,
            useremail: userData.user_email,
            user_role: userData.user_role
          }
        }
        mutationUpdateMultiply.mutate(payload, {
          onSuccess(data: any) {
            if (data) {
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Update Multiply Quantity'
                })
              )
              refetch()
              setDataItem(data?.data?.result)
              setIsLoadingAction(false)
            } else {
              setIsLoadingAction(false)
            }
          },
          onError(err: any) {
            console.log('err>>response>>submit', err)
            setIsDetail(false)
            setIsLoadingAction(false)
          }
        })
      } catch (error) {
        console.log('err>>response>>submit', error)
        setIsLoadingAction(false)
      }
    },
    [
      dispatch,
      mutationUpdateMultiply,
      refetch,
      rowSelected,
      userData.user_email,
      userData.user_fullname,
      userData.user_id,
      userData.user_name,
      userData.user_role
    ]
  )

  const onActionDelete = useCallback(() => {
    try {
      setIsLoadingAction(true)

      const payload = {
        id: rowSelected,
        user: {
          user_id: userData.user_id,
          username: userData.user_name,
          userfullname: userData.user_fullname,
          useremail: userData.user_email,
          user_role: userData.user_role
        }
      }

      mutationDelete.mutate(payload, {
        onSuccess(data: any) {
          if (data) {
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Success Delete Multiply Quantity'
              })
            )
            refetch()
            setIsDetail(false)
            setIsLoadingAction(false)
            setValueItemSearch('')
            setValueVendorCode('')
            setDataItem(undefined)
          }
        },
        onError(err: any) {
          console.log('err>>response>>submit', err)
          setIsDetail(false)
          setIsLoadingAction(false)
        }
      })
    } catch (error) {
      console.log('err>>response>>submit', error)
    }
  }, [
    dispatch,
    mutationDelete,
    refetch,
    rowSelected,
    userData.user_email,
    userData.user_fullname,
    userData.user_id,
    userData.user_name,
    userData.user_role
  ])

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

  const handleChangeSearch = useCallback(
    (value: string) => {
      debouncedResults(() => {
        if (!value) {
          setPagination(cachePagination)
        } else {
          setPagination({
            pageIndex: 0,
            pageSize: cachePagination.pageSize
          })
        }
        setGlobalFilter(value)
      })
    },
    [debouncedResults, cachePagination]
  )

  const toggleViewDetails = useCallback(
    (row: IListMultipleQuantity) => {
      setDataItem(row)
      setIsDetail(true)
      setValueItemSearch(row.item_code)
      setValueVendorCode(row.vendor_code)

      dataparams.formEditState = undefined
      const newDataParams = dataparams

      if (activeTabData?.formEditState) {
        dispatch(CoreAuthActions.authRemoveFormPayload(newDataParams))
      }
    },
    [activeTabData?.formEditState, dataparams, dispatch]
  )

  const toggleModalDownload = useCallback(() => {
    setOpenModalDownload(!openModalDownload)
    setSiteCode('')
  }, [openModalDownload])

  const toggleModalUpload = useCallback(() => {
    setOpenModalUpload(!openModalUpload)
  }, [openModalUpload])

  const renderToolbar = useCallback(() => {
    return (
      <Box sx={{ display: 'inline-flex', alignItems: 'center' }}>
        <Button
          id='mq_add'
          color='primary'
          onClick={() => {
            setIsDetail(false)
            setFormAddReset(false)
            setRowSelected(0)
            setDataItem(undefined)
            setValueItemSearch('')
            dataparams.formAddState = undefined
            const newDataParams = dataparams

            if (activeTabData?.formAddState) {
              setFormAddReset(true)
              dispatch(CoreAuthActions.authRemoveFormPayload(newDataParams))
            }
          }}
          variant='contained'
        >
          Add
        </Button>
        {isVisible(fieldData, 'btn_download_multiple_quantity') && (
          <Button id='mq_btn_download' color='primary' variant='contained' sx={{ mx: 2 }} onClick={toggleModalDownload}>
            Download
          </Button>
        )}
        {isVisible(fieldData, 'btn_download_multiple_quantity') && (
          <Button id='mq_btn_upload' color='primary' variant='contained' onClick={toggleModalUpload}>
            {`Upload`}
          </Button>
        )}
      </Box>
    )
  }, [activeTabData?.formAddState, dataparams, dispatch, fieldData, toggleModalDownload, toggleModalUpload])

  // const getListWhse = useCallback((site_code: string) => {
  //   setSiteCode(site_code)
  //   setWhseCode('')
  //   Utils.HttpClient.get(`/api/masterdata/warehouses/${site_code}`)
  //     .then((response: any) => {
  //       let listWhse: any = []
  //       response.data.result?.map((e: any) => {
  //         listWhse.push(e.whse_code)
  //       })

  //       setListWhseCode(listWhse)
  //       console.log(response.data.result)
  //     })
  //     .catch((err: any) => {
  //       console.log('error>>getPrice', err)
  //     })
  // }, [])

  const RenderMain = useMemo(() => {
    return (
      <>
        <div id='wrapper' className='wrapper'>
          <Card id='box' className='boxLeft'>
            <MaterialReactTable
              columns={columns(data?.result)}
              data={data?.result?.data ?? []} //data is undefined on first render
              initialState={{
                showColumnFilters: false,
                density: 'compact'
              }}
              manualFiltering
              manualPagination
              enableStickyHeader
              enableStickyFooter
              enableGlobalFilter={true}
              enableColumnFilters={false}
              enableDensityToggle={false}
              enableHiding={false}
              muiTableBodyRowProps={({ row }) => ({
                sx: {
                  backgroundColor: row.index % 2 === 0 && theme.palette.mode === 'light' ? '#ebebf4' : '',
                  cursor: 'pointer'
                },
                className: row.original.id === rowSelected ? 'activeRow' : '',
                hover: row.original.id === rowSelected ? false : true,
                onClick: () => {
                  toggleViewDetails(row.original)
                  setRowSelected(row.original.id)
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
              onGlobalFilterChange={handleChangeSearch}
              onShowGlobalFilterChange={setShowGlobalFilter}
              onPaginationChange={handleChangePagination}
              onSortingChange={setSorting}
              enableRowSelection={false}
              positionToolbarAlertBanner='bottom'
              rowCount={data?.result?.totalCount ?? 0}
              state={{
                columnFilters,
                isLoading,
                pagination,
                showAlertBanner: isError,
                showProgressBars: isFetching,
                sorting,
                globalFilter,
                showGlobalFilter
              }}
              muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
              muiTableBodyCellProps={{ size: 'small' }}
            />
          </Card>
          <div id='handler' className='handler'></div>
          <Card id='box' className='boxRight'>
            {isDetail ? (
              <FormEditMultipleQuantity
                setFormData={(val: any) => onSubmitFormEditData(val)}
                listVendor={listVendor}
                listItem={listItem}
                dataItem={dataItem}
                actionDelete={onActionDelete}
                isLoadingAction={isLoadingAction}
                setFormTemp={(val: FormEditType) => setFormEditTempMultitab(val)}
              />
            ) : (
              <FormAddMultipleQuantity
                setFormData={(val: any) => onSubmitFormAddData(val)}
                listVendor={listVendor}
                listItem={listItem}
                searchItem={(val: string) => setValueItemSearch(val)}
                isReset={formAddReset}
                isLoadingAction={isLoadingAction}
                setFormTemp={(val: FormAddType) => setFormAddTempMultitab(val)}
                vendorCode={(val: string) => setValueVendorCode(val)}
              />
            )}
          </Card>
        </div>
        <Dialog
          open={openModalDownload}
          onClose={toggleModalDownload}
          aria-labelledby='alert-dialog-slide-title'
          fullWidth
        >
          <Grid>
            <DialogContent>
              <Grid item xs={12} sx={{ textAlign: 'center', mb: 3 }}>
                <Typography variant='h6'>Download Template</Typography>
              </Grid>
              <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'center', gap: 3, mt: 3 }}>
                <Autocomplete
                  sx={{ width: 250 }}
                  disableClearable
                  id='dropdown_sitecode'
                  options={listSiteCode || []}
                  onChange={(_, values) => values !== null && setSiteCode(values)}
                  renderInput={params => (
                    <TextField {...params} size='small' InputLabelProps={{ shrink: true }} label='Site Code' />
                  )}
                />
              </Grid>
              {/* <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'center', gap: 3, mt: 3 }}>
                <Autocomplete
                  sx={{ width: 250 }}
                  disableClearable
                  id='dropdown_whsecode'
                  value={whseCode}
                  options={listWhseCode || []}
                  disabled={siteCode == ''}
                  onChange={(e: any) => {
                    setWhseCode(e.target.textContent)
                  }}
                  renderInput={params => (
                    <TextField {...params} size='small' InputLabelProps={{ shrink: true }} label='Warehouse' />
                  )}
                />
              </Grid> */}
              <Grid item xs={12} sx={{ display: 'flex', marginTop: 10, justifyContent: 'center', gap: 3 }}>
                <>
                  {!btnModalAction ? (
                    <Button
                      type='button'
                      variant='contained'
                      size='medium'
                      onClick={() => {
                        const today = new Date()
                        const dd = String(today.getDate()).padStart(2, '0')
                        const mm = String(today.getMonth() + 1).padStart(2, '0')
                        const yyyy = today.getFullYear()
                        const hours = today.getHours()
                        const minutes = today.getMinutes()
                        const seconds = today.getSeconds()
                        const dateNow = yyyy + mm + dd + hours + minutes + seconds

                        setBtnModalAction(true)
                        const fileName = `Multiple_Quantity_${siteCode}_${dateNow}.xlsx`
                        const params = {
                          userId: userData.user_id,
                          site_code: siteCode
                        }
                        Utils.HttpClient.get(`/api/multiplyquantity/download`, {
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
                            toggleModalDownload()
                            setBtnModalAction(false)
                          })
                          .catch((err: any) => {
                            setBtnModalAction(false)
                            console.log('error>>downloadCsv', err)
                          })
                      }}
                    >
                      Download
                    </Button>
                  ) : (
                    <LoadingButton loading loadingPosition='start' startIcon={<Save />} variant='contained'>
                      Download
                    </LoadingButton>
                  )}
                  <Button type='button' color='error' variant='contained' size='medium' onClick={toggleModalDownload}>
                    Cancel
                  </Button>
                </>
              </Grid>
            </DialogContent>
          </Grid>
        </Dialog>
        <Dialog open={openModalUpload} onClose={toggleModalUpload} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <Grid>
            <DialogContent>
              <Grid item xs={12} sx={{ textAlign: 'center', mb: 3 }}>
                <Typography variant='h6'>{`Upload (.xlsx)`}</Typography>
              </Grid>
              <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'center', gap: 3, mt: 3 }}>
                <TextField
                  id='field_upload_multiple_qty'
                  type='file'
                  size='small'
                  fullWidth
                  onChange={(e: any) => setFileUpload(e.target.files[0])}
                />
              </Grid>
              <Grid item xs={12} sx={{ display: 'flex', marginTop: 10, justifyContent: 'center', gap: 3 }}>
                <>
                  {!btnModalAction ? (
                    <Button
                      type='button'
                      variant='contained'
                      size='medium'
                      onClick={() => {
                        setBtnModalAction(true)
                        let params = new FormData()
                        params.append('file', fileUpload)
                        params.append('user.user_id', userData.user_id)
                        params.append('user.username', userData.user_name)
                        params.append('user.userfullname', userData.user_fullname)
                        params.append('user.useremail', userData.user_email)
                        params.append('user.user_role', userData.user_role)
                        Utils.HttpClient.post(`/api/multiplyquantity/upload`, params, {
                          headers: { 'Content-Type': 'multipart/form-data' }
                        })
                          .then((response: any) => {
                            if (response) {
                              dispatch(
                                Utils.utilActions.UtilsShowAlert({
                                  type: 'success',
                                  msg: 'Success Update Multiple Quantity'
                                })
                              )
                            }
                            setBtnModalAction(false)
                            toggleModalUpload()
                          })
                          .catch((err: any) => {
                            setBtnModalAction(false)
                            console.log('error>>update xlsx', err)
                          })
                      }}
                    >
                      Upload
                    </Button>
                  ) : (
                    <LoadingButton loading loadingPosition='start' startIcon={<Save />} variant='contained'>
                      Upload
                    </LoadingButton>
                  )}
                  <Button type='button' color='error' variant='contained' size='medium' onClick={toggleModalUpload}>
                    Cancel
                  </Button>
                </>
              </Grid>
            </DialogContent>
          </Grid>
        </Dialog>
        <input type='hidden' id='tempState' value={JSON.stringify(dataparams)} />
      </>
    )
  }, [
    data?.result,
    isError,
    renderToolbar,
    handleChangeSearch,
    handleChangePagination,
    columnFilters,
    isLoading,
    pagination,
    isFetching,
    sorting,
    globalFilter,
    showGlobalFilter,
    isDetail,
    listVendor,
    listItem,
    dataItem,
    onActionDelete,
    isLoadingAction,
    formAddReset,
    dataparams,
    theme.palette.mode,
    rowSelected,
    toggleViewDetails,
    onSubmitFormEditData,
    onSubmitFormAddData
  ])

  return RenderMain
}

export default MainPage
