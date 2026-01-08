import { FC, useCallback, useEffect, useMemo, useState } from 'react'
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import { LoadingButton } from '@mui/lab'
import { Save } from '@mui/icons-material'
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
import { useGetListTable, useGetListUser, useUpdateMatrix } from '../../hooks/matrix'
import { IListMDMatrix } from 'src/types'
import { DetailMatrix } from 'src/components'
import { isVisible } from '../../../common'
import { useAppSelector, useAppDispatch } from 'prpo/src/hooks/useStore'
import * as Utils from '@prpo/utils'

const MainPage: FC<{}> = () => {
  const theme = useTheme()
  const dispatch = useAppDispatch()
  const mutationUpdate = useUpdateMatrix()
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [showGlobalFilter, setShowGlobalFilter] = useState<boolean>(false)
  const [sorting, setSorting] = useState<SortingState>([])
  const [reqNumSelect, setReqNumSelect] = useState<any>(0)
  const [siteCode, setSiteCode] = useState<string>('')
  const [whseCode, setWhseCode] = useState<string>('')
  const [listWhseCode, setListWhseCode] = useState<string[]>([])
  const [fileUpload, setFileUpload] = useState<any>()
  const [btnSaveAction, setBtnSaveAction] = useState<boolean>(false)
  const [btnModalAction, setBtnModalAction] = useState<boolean>(false)
  const [openModalDownload, setOpenModalDownload] = useState<boolean>(false)
  const [openModalUpload, setOpenModalUpload] = useState<boolean>(false)

  const authRedux = useAppSelector((state: any) => state.auth?.userData)
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === 'Approval Matrix')?.payload
  const fieldData = useAppSelector(
    (state: any) => state?.auth?.userData?.user_auth_object.find((x: any) => x.page_id === 6)?.auth_object_detail
  )

  const defaultItemDetail = {
    site_code: '-',
    product_code: '-',
    whse_code: '-',
    whse_name: '-',
    approval_level: '-',
    amount: '-',
    stage_approval: '-',
    notify_1: null,
    notify_2: null,
    notify_3: null,
    approver_1: null,
    approver_2: null,
    approver_3: null
  }
  const [itemDetail, setItemDetail] = useState<IListMDMatrix>(defaultItemDetail)
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  let listSiteCode: string[] = []
  authRedux?.user_whse?.whse_list?.map((e: any) => {
    if (!listSiteCode.includes(e.site_code)) {
      listSiteCode.push(e.site_code)
    }
  })

  const dataTable = useGetListTable({
    columnFilters,
    globalFilter,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  const dataTableUser = useGetListUser()
  const { data: masterUser } = dataTableUser

  const toggleViewDetails = useCallback(
    (row: IListMDMatrix) => {
      setItemDetail(row)
    },
    [setItemDetail]
  )

  const toggleModalDownload = useCallback(() => {
    setOpenModalDownload(!openModalDownload)
    setSiteCode('')
    setWhseCode('')
  }, [openModalDownload])

  const toggleModalUpload = useCallback(() => {
    setOpenModalUpload(!openModalUpload)
  }, [openModalUpload])

  const onSubmitFormEditData = useCallback(
    (val: any) => {
      try {
        setBtnSaveAction(true)
        let payload: any = {
          site_code: itemDetail.site_code,
          product_code: itemDetail.product_code,
          whse_code: itemDetail.whse_code,
          whse_name: itemDetail.whse_name,
          approval_level: itemDetail.approval_level,
          stage_approval: itemDetail.stage_approval,
          amount: val.amount
        }

        if (val.approver_1 !== null) payload.approver_1 = val.approver_1
        if (val.approver_2 !== null) payload.approver_2 = val.approver_2
        if (val.approver_3 !== null) payload.approver_3 = val.approver_3
        if (val.notify_1 !== null) payload.notify_1 = val.notify_1
        if (val.notify_2 !== null) payload.notify_2 = val.notify_2
        if (val.notify_3 !== null) payload.notify_3 = val.notify_3

        mutationUpdate.mutate(
          { ...payload },
          {
            onSuccess(data: any) {
              if (data) {
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Update Matrix'
                  })
                )
                refetch()
              }
              setBtnSaveAction(false)
            },
            onError(err: any) {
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

  const getListWhse = useCallback((site_code: string) => {
    setSiteCode(site_code)
    setWhseCode('')
    Utils.HttpClient.get(`/api/masterdata/warehouses/${site_code}`)
      .then((response: any) => {
        let listWhse: any = []
        response.data.result?.map((e: any) => {
          listWhse.push(e.whse_code)
        })

        setListWhseCode(listWhse)
        console.log(response.data.result)
      })
      .catch((err: any) => {
        console.log('error>>getPrice', err)
      })
  }, [])

  useEffect(() => {
    if (activeTabData?.page !== undefined) {
      setColumnFilters(activeTabData?.columnFilters)
      setGlobalFilter(activeTabData?.globalFilter)
      setSorting(activeTabData?.sorting)
      setPagination(activeTabData?.pagination)
      setShowGlobalFilter(activeTabData?.globalFilter ? true : false)
      setItemDetail(activeTabData?.itemDetail)
      setReqNumSelect(activeTabData?.reqNumSelect)
    }
  }, [activeTabData, setColumnFilters, setSorting, setPagination, setShowGlobalFilter, setItemDetail, setReqNumSelect])

  const dataparams = {
    page: 'Approval Matrix',
    columnFilters: columnFilters,
    pagination: pagination,
    sorting: sorting,
    globalFilter: globalFilter,
    itemDetail: itemDetail,
    reqNumSelect: reqNumSelect
  }

  const renderToolbar = useCallback(
    ({ _table }: any) => {
      return (
        <Grid container spacing={1}>
          <Grid item xs={12}>
            <Box sx={{ display: 'inline-flex', alignItems: 'center' }}>
              {isVisible(fieldData, 'btn_download_master_approval_matrix') && (
                <Button
                  id='matrix_approval_btn_download'
                  color='primary'
                  variant='contained'
                  sx={{ mr: 2 }}
                  onClick={toggleModalDownload}
                >
                  Download Template
                </Button>
              )}
              {isVisible(fieldData, 'btn_upload_master_approval_matrix') && (
                <Button id='matrix_approval_btn_upload' color='primary' variant='contained' onClick={toggleModalUpload}>
                  {`Upload (.xlsx)`}
                </Button>
              )}
            </Box>
          </Grid>
        </Grid>
      )
    },
    [fieldData, toggleModalDownload, toggleModalUpload]
  )

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        <Card>
          <CardHeader title='Table List Master Data Matrix Approval' />
          {isVisible(fieldData, 'form_master_approval_matrix') && (
            <DetailMatrix
              data={itemDetail}
              user={masterUser || []}
              btnSaveAction={btnSaveAction}
              setFormData={(val: any) => onSubmitFormEditData(val)}
            />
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
              className: row.id === reqNumSelect ? 'activeRow' : '',
              onClick: () => {
                toggleViewDetails(row.original)
                setReqNumSelect(row.id)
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
            onGlobalFilterChange={setGlobalFilter}
            onPaginationChange={setPagination}
            onShowGlobalFilterChange={setShowGlobalFilter}
            onSortingChange={setSorting}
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
                  onChange={(_, values) => values !== null && getListWhse(values)}
                  renderInput={params => (
                    <TextField {...params} size='small' InputLabelProps={{ shrink: true }} label='Site Code' />
                  )}
                />
              </Grid>
              <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'center', gap: 3, mt: 3 }}>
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
                        const fileName = `Matrix_Approval_${siteCode}_${whseCode}_${dateNow}.xlsx`
                        const params = {
                          userId: authRedux.user_id,
                          whse_code: whseCode,
                          site_code: siteCode
                        }
                        Utils.HttpClient.get(`/api/masterdata/approvalmatrix/download`, {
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
                        setBtnModalAction(true)
                        let params = new FormData()
                        params.append('file', fileUpload)
                        Utils.HttpClient.post(`/api/masterdata/approvalmatrix/upload`, params, {
                          headers: { 'Content-Type': 'multipart/form-data' }
                        })
                          .then((response: any) => {
                            if (response) {
                              dispatch(
                                Utils.utilActions.UtilsShowAlert({
                                  type: 'success',
                                  msg: 'Success Update Csv'
                                })
                              )
                            }
                            setBtnModalAction(false)
                            toggleModalUpload()
                          })
                          .catch((err: any) => {
                            setBtnModalAction(false)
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
    toggleViewDetails,
    data,
    data?.result?.totalCount,
    isError,
    itemDetail,
    renderToolbar,
    columnFilters,
    showGlobalFilter,
    globalFilter,
    pagination,
    isFetching,
    sorting,
    theme,
    setReqNumSelect,
    reqNumSelect,
    btnSaveAction,
    btnModalAction,
    openModalDownload,
    toggleModalDownload,
    openModalUpload,
    toggleModalUpload,
    siteCode,
    whseCode,
    listWhseCode,
    fileUpload,
    setBtnModalAction,
    getListWhse
  ])

  return RenderMain
}

export default MainPage
