import { FC, useCallback, useEffect, useMemo, useState } from 'react'
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import { isVisible } from '../../../common'
import {
  Autocomplete,
  Box,
  Button,
  Card,
  CardHeader,
  Dialog,
  DialogContent,
  Grid,
  TextField,
  Typography,
  useTheme
} from '@mui/material'
import columns from './column'
import {
  useGetListTable,
  useCreateVendor,
  useUpdateVendor,
  useDeleteVendor,
  useGetMsTerms,
  useGetMsTaxes
} from '../../hooks/vendor'
import { IListMDVendor } from 'src/types'
import { FormAddVendor, FormEditVendor } from 'src/components'
import { useAppSelector, useAppDispatch } from 'prpo/src/hooks/useStore'
import { CoreAuthActions } from '@prpo/auth'
import * as Utils from '@prpo/utils'
import { ExpandLess, ExpandMore } from '@mui/icons-material'
import { LoadingButton } from '@mui/lab'
import { Save } from '@mui/icons-material'

const MainPage: FC<{}> = () => {
  const theme = useTheme()
  const dispatch = useAppDispatch()
  const mutationCreate = useCreateVendor()
  const mutationUpdate = useUpdateVendor()
  const mutationDelete = useDeleteVendor()
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [showGlobalFilter, setShowGlobalFilter] = useState<boolean>(false)
  const [sorting, setSorting] = useState<SortingState>([])
  const [highlightSelect, setHighlightSelect] = useState<any>('')
  const [openModalDownload, setOpenModalDownload] = useState<boolean>(false)
  const [openModalUpload, setOpenModalUpload] = useState<boolean>(false)
  const [showForm, setShowForm] = useState<boolean>(true)
  const [siteCode, setSiteCode] = useState<string>('')
  const [fileUpload, setFileUpload] = useState<any>()
  const [btnAction, setBtnAction] = useState<boolean>(false)
  const [btnModalAction, setBtnModalAction] = useState<boolean>(false)
  const [formAddReset, setFormAddReset] = useState<boolean>(false)
  const [itemDetail, setItemDetail] = useState<IListMDVendor>({})
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 50
  })

  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === 'Vendor')?.payload
  const fieldData = useAppSelector(
    (state: any) => state?.auth?.userData?.user_auth_object.find((x: any) => x.page_id === 4)?.auth_object_detail
  )

  const { data: msTerm } = useGetMsTerms()
  const { data: msTaxes } = useGetMsTaxes()

  let listSiteCode: string[] = []
  userData?.user_whse?.whse_list?.map((e: any) => {
    if (!listSiteCode.includes(e.site_code)) {
      listSiteCode.push(e.site_code)
    }
  })

  const masterData = {
    msTerm: msTerm,
    msTaxes: msTaxes
  }

  const toggleModalDownload = useCallback(() => {
    setOpenModalDownload(!openModalDownload)
  }, [openModalDownload])

  const toggleModalUpload = useCallback(() => {
    setOpenModalUpload(!openModalUpload)
  }, [openModalUpload])

  const toggleShowForm = useCallback(() => {
    setShowForm(!showForm)
  }, [showForm])

  const onSubmitFormAddData = useCallback(
    (val: any) => {
      try {
        setBtnAction(true)
        setFormAddReset(false)
        val.created_by = {
          user_id: userData.user_id,
          username: userData.user_name,
          userfullname: userData.user_fullname,
          useremail: userData.user_email,
          user_role: userData.user_role
        }
        mutationCreate.mutate(
          { ...val },
          {
            onSuccess(data: any) {
              if (data) {
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Create Vendor'
                  })
                )
                refetch()
              }
              setBtnAction(false)
              setFormAddReset(true)
            },
            onError(err: any) {
              setBtnAction(false)
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'error',
                  msg: 'Failed Create'
                })
              )
              console.log('err>>response>>submit', err)
            }
          }
        )
      } catch (error) {
        console.log('err>>response>>submit', error)
      }
    },
    [itemDetail]
  )

  const onSubmitFormEditData = useCallback(
    (val: any) => {
      try {
        setBtnAction(true)
        val.updated_by = {
          user_id: userData.user_id,
          username: userData.user_name,
          userfullname: userData.user_fullname,
          useremail: userData.user_email,
          user_role: userData.user_role
        }
        mutationUpdate.mutate(
          { ...val },
          {
            onSuccess(data: any) {
              if (data) {
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Update Vendor'
                  })
                )
                refetch()
              }
              setBtnAction(false)
            },
            onError(err: any) {
              setBtnAction(false)
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'error',
                  msg: 'Failed Update'
                })
              )
              console.log('err>>response>>submit', err)
            }
          }
        )
      } catch (error) {
        console.log('err>>response>>submit', error)
      }
    },
    [itemDetail]
  )

  const onDeleteData = useCallback(
    (val: any) => {
      try {
        mutationDelete.mutate(
          { ...val },
          {
            onSuccess(data: any) {
              if (data) {
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Delete Vendor'
                  })
                )
                setItemDetail({})
                refetch()
              }
            },
            onError(err: any) {
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'error',
                  msg: 'Failed Delete'
                })
              )
              console.log('err>>response>>submit', err)
            }
          }
        )
      } catch (error) {
        console.log('err>>response>>submit', error)
      }
    },
    [setItemDetail]
  )

  useEffect(() => {
    if (activeTabData?.page !== undefined) {
      setColumnFilters(activeTabData?.columnFilters)
      setGlobalFilter(activeTabData?.globalFilter)
      setSorting(activeTabData?.sorting)
      setPagination(activeTabData?.pagination)
      setItemDetail(activeTabData?.itemDetail)
      setHighlightSelect(activeTabData?.highlightSelect)
      setShowGlobalFilter(activeTabData?.globalFilter ? true : false)
    }
  }, [
    activeTabData,
    setColumnFilters,
    setShowGlobalFilter,
    setSorting,
    setPagination,
    setHighlightSelect,
    setGlobalFilter,
    setItemDetail
  ])

  const dataparams = {
    page: 'Vendor',
    columnFilters: columnFilters,
    globalFilter: globalFilter,
    pagination: pagination,
    sorting: sorting,
    itemDetail: itemDetail,
    highlightSelect: highlightSelect
  }

  const dataTable = useGetListTable({
    columnFilters,
    globalFilter,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  const toggleViewDetails = useCallback(
    (row: IListMDVendor) => {
      setItemDetail(row)
    },
    [setItemDetail]
  )

  useEffect(() => {
    if (globalFilter) {
      dataparams.globalFilter = ''
      const newDataParams = dataparams
      dispatch(CoreAuthActions.authRemoveFormPayload(newDataParams))
    }
  }, [globalFilter])

  const renderToolbar = useCallback(({ _table }: any) => {
    return (
      <Grid container spacing={1}>
        <Grid item xs={12}>
          <Box sx={{ display: 'inline-flex', alignItems: 'center' }}>
            {isVisible(fieldData, 'btn_add_master_vendor') && (
              <Button
                color='primary'
                onClick={() => {
                  setItemDetail({})
                  setFormAddReset(false)
                  setHighlightSelect('')
                }}
                variant='contained'
              >
                Add
              </Button>
            )}
            {isVisible(fieldData, 'btn_download_master_vendor') && (
              <Button
                id='matrix_approval_btn_download'
                color='primary'
                variant='contained'
                sx={{ mx: 2 }}
                onClick={toggleModalDownload}
              >
                Download Template
              </Button>
            )}
            {isVisible(fieldData, 'btn_upload_master_vendor') && (
              <Button id='matrix_approval_btn_upload' color='primary' variant='contained' onClick={toggleModalUpload}>
                {`Upload (.xlsx)`}
              </Button>
            )}
          </Box>
        </Grid>
      </Grid>
    )
  }, [])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Card>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <CardHeader title={itemDetail.id ? 'Update Data Vendor' : 'Add Data Vendor'} />
            <Box sx={{ mr: 4, cursor: 'pointer' }} onClick={toggleShowForm}>
              {showForm ? <ExpandLess /> : <ExpandMore />}
            </Box>
          </div>
          {showForm && (
            <>
              {itemDetail.id ? (
                <FormEditVendor
                  data={itemDetail}
                  masterData={masterData}
                  listSiteCode={listSiteCode}
                  btnAction={btnAction}
                  setFormData={(val: any) => onSubmitFormEditData(val)}
                  onDeleteData={(val: any) => onDeleteData(val)}
                />
              ) : (
                <FormAddVendor
                  isReset={formAddReset}
                  masterData={masterData}
                  listSiteCode={listSiteCode}
                  data={itemDetail}
                  btnAction={btnAction}
                  setFormData={(val: any) => onSubmitFormAddData(val)}
                />
              )}
            </>
          )}
          <MaterialReactTable
            columns={columns(toggleViewDetails, data?.result)}
            data={data?.result?.data ?? []} //data is undefined on first render
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualFiltering
            manualPagination
            enableStickyHeader
            enableStickyFooter
            enableColumnFilters={false}
            muiTableBodyRowProps={({ row }) => ({
              sx: {
                backgroundColor: row.index % 2 === 0 && theme.palette.mode === 'light' ? '#ebebf4' : '',
                cursor: 'pointer'
              },
              className: row.original.id === highlightSelect ? 'activeRow' : '',
              hover: row.original.id === highlightSelect ? false : true,
              onClick: () => {
                toggleViewDetails(row.original)
                setHighlightSelect(row.original.id)
                setShowForm(true)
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
            onPaginationChange={setPagination}
            onSortingChange={setSorting}
            enableRowSelection={false}
            positionToolbarAlertBanner='bottom'
            rowCount={data?.result?.totalCount ?? 0}
            state={{
              columnFilters,
              globalFilter: activeTabData?.globalFilter ? activeTabData?.globalFilter : globalFilter,
              isLoading,
              pagination,
              showAlertBanner: isError,
              showProgressBars: isFetching,
              sorting,
              showGlobalFilter
            }}
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
            muiTableBodyCellProps={{ size: 'small' }}
          />
        </Card>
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
                        const fileName = `Master_Vendor_${siteCode}_${dateNow}.xlsx`
                        const params = { site_code: siteCode }
                        Utils.HttpClient.get(`/api/masterdata/mastervendor/download`, { params, responseType: 'blob' })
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
                  id='field_upload_matrix_approval'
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
                        let params = new FormData()
                        params.append('file', fileUpload)
                        params.append('user.user_id', userData.user_id)
                        params.append('user.username', userData.user_name)
                        params.append('user.userfullname', userData.user_fullname)
                        params.append('user.useremail', userData.user_email)
                        params.append('user.user_role', userData.user_role)
                        setBtnModalAction(true)
                        Utils.HttpClient.post(`/api/masterdata/mastervendor/upload`, params, {
                          headers: { 'Content-Type': 'multipart/form-data' }
                        })
                          .then((_response: any) => {
                            dispatch(
                              Utils.utilActions.UtilsShowAlert({
                                type: 'success',
                                msg: 'Success Update Master Vendor'
                              })
                            )
                            toggleModalUpload()
                            setBtnModalAction(false)
                          })
                          .catch((err: any) => {
                            console.log('error>>downloadCsv', err)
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
    isLoading,
    itemDetail,
    toggleViewDetails,
    toggleShowForm,
    showForm,
    showGlobalFilter,
    data,
    data?.result?.totalCount,
    isError,
    itemDetail,
    renderToolbar,
    columnFilters,
    globalFilter,
    pagination,
    isFetching,
    sorting,
    theme,
    setHighlightSelect,
    highlightSelect,
    btnAction,
    formAddReset,
    masterData,
    btnModalAction,
    setBtnModalAction
  ])

  return RenderMain
}

export default MainPage
