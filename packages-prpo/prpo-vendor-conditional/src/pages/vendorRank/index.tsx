import { FC, useCallback, useEffect, useMemo, useState } from 'react'
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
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
import { LoadingButton } from '@mui/lab'
import { Save } from '@mui/icons-material'
import { useGetListTable, useUpdateVendorRank, useDeleteVendorRank } from '../../hooks/vendorRank'
import columns from './column'
import { IListMDItem } from 'src/types'
import { DetailVendorRank } from 'src/components'
import { useAppSelector, useAppDispatch } from 'prpo/src/hooks/useStore'
import { CoreAuthActions } from '@prpo/auth'
import * as Utils from '@prpo/utils'

const MainPage: FC<{}> = () => {
  const theme = useTheme()
  const dispatch = useAppDispatch()
  const mutationUpdate = useUpdateVendorRank()
  const mutationDelete = useDeleteVendorRank()
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [showGlobalFilter, setShowGlobalFilter] = useState<boolean>(false)
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [sorting, setSorting] = useState<SortingState>([])
  const [itemDetail, setItemDetail] = useState<any>({})
  const [openModalDownload, setOpenModalDownload] = useState<boolean>(false)
  const [openModalUpload, setOpenModalUpload] = useState<boolean>(false)
  const [highlightSelect, setHighlightSelect] = useState<number | null>(null)
  const [btnUpdateAction, setBtnUpdateAction] = useState<boolean>(false)
  const [siteCode, setSiteCode] = useState<string>('')
  const [whseCode, setWhseCode] = useState<string>('')
  const [listWhseCode, setListWhseCode] = useState<string[]>([])
  const [fileUpload, setFileUpload] = useState<any>()
  const [btnModalAction, setBtnModalAction] = useState<boolean>(false)
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 50
  })

  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === 'Vendor Rank')?.payload

  let listSiteCode: string[] = []
  userData?.user_whse?.whse_list?.map((e: any) => {
    if (!listSiteCode.includes(e.site_code)) {
      listSiteCode.push(e.site_code)
    }
  })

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
    setGlobalFilter,
    setItemDetail,
    setHighlightSelect
  ])

  const dataparams = {
    page: 'Vendor Rank',
    columnFilters: columnFilters,
    globalFilter: globalFilter,
    pagination: pagination,
    sorting: sorting,
    highlightSelect: highlightSelect,
    itemDetail: itemDetail
  }

  const dataTable = useGetListTable({
    columnFilters,
    globalFilter,
    pagination,
    sorting
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  const toggleViewDetails = useCallback(
    (row: IListMDItem) => {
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
        setBtnUpdateAction(true)
        let payload: any = itemDetail

        payload.max_qty_adj = val.max_qty_adj !== '-' && val.max_qty_adj !== '' ? val.max_qty_adj : 0
        payload.min_qty_adj = val.min_qty_adj !== '-' && val.min_qty_adj !== '' ? val.min_qty_adj : 0
        payload.vendor_rank = val.vendor_rank
        payload.updated_by = {
          user_id: userData.user_id,
          username: userData.user_name,
          userfullname: userData.user_fullname,
          useremail: userData.user_email,
          user_role: userData.user_role
        }

        mutationUpdate.mutate(
          { ...payload },
          {
            onSuccess(data: any) {
              if (data) {
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Update Vendor Rank'
                  })
                )
                setItemDetail(data.data.result)
                refetch()
              }
              setBtnUpdateAction(false)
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
    [itemDetail, setItemDetail]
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
                    msg: 'Success Delete Vendor Rank'
                  })
                )
                refetch()
                setItemDetail({})
              }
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
    [itemDetail]
  )

  const renderToolbar = useCallback(
    ({ _table }: any) => {
      return (
        <Grid container spacing={1}>
          <Grid item xs={12}>
            <Box sx={{ display: 'inline-flex', alignItems: 'center' }}>
              <Button
                id='master_item_btn_download'
                color='primary'
                variant='contained'
                sx={{ mr: 2 }}
                onClick={toggleModalDownload}
              >
                Download CSV
              </Button>
              <Button id='master_item_btn_upload' color='primary' variant='contained' onClick={toggleModalUpload}>
                Upload CSV
              </Button>
            </Box>
          </Grid>
        </Grid>
      )
    },
    [toggleModalDownload, toggleModalUpload]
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
    if (globalFilter) {
      dataparams.globalFilter = ''
      const newDataParams = dataparams
      dispatch(CoreAuthActions.authRemoveFormPayload(newDataParams))
    }
  }, [globalFilter])

  const RenderMain = useMemo(() => {
    return (
      //disable manualSorting be blm bisa provide
      <>
        <Card>
          <CardHeader title='Data Item Vendor Rank' />
          <DetailVendorRank
            data={itemDetail}
            btnAction={btnUpdateAction}
            setFormData={(val: any) => onSubmitFormEditData(val)}
            onDeleteData={(val: any) => onDeleteData(val)}
          />
          <MaterialReactTable
            columns={columns()}
            data={data?.result?.data ?? []} //data is undefined on first render
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualFiltering
            manualPagination
            enableStickyHeader
            enableStickyFooter
            // enableFilters={false}
            enableGlobalFilter={false}
            enableColumnFilters={true}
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
              className: row.original.id === highlightSelect ? 'activeRow' : '',
              hover: row.original.id === highlightSelect ? false : true,
              onClick: () => {
                toggleViewDetails(row.original)
                setHighlightSelect(row.original.id)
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
                        const fileName = `Vendor_Rank_${siteCode}_${whseCode}_${dateNow}.xlsx`
                        const params = {
                          userId: userData.user_id,
                          whse_code: whseCode,
                          site_code: siteCode
                        }
                        Utils.HttpClient.get(`/api/VendorRank/download`, {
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
                  id='field_upload_vendor_rank'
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
                        Utils.HttpClient.post(`/api/VendorRank/upload`, params, {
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
    showGlobalFilter,
    toggleViewDetails,
    renderToolbar,
    data,
    data?.result?.totalCount,
    isError,
    itemDetail,
    columnFilters,
    globalFilter,
    pagination,
    isFetching,
    sorting,
    theme,
    setHighlightSelect,
    highlightSelect,
    btnUpdateAction,
    btnModalAction,
    openModalDownload,
    toggleModalDownload,
    openModalUpload,
    toggleModalUpload,
    siteCode,
    whseCode,
    fileUpload,
    setBtnModalAction,
    listWhseCode
  ])

  return RenderMain
}

export default MainPage
