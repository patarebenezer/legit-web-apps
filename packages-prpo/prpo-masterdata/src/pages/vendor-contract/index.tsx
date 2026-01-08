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
import debounce from 'lodash/debounce'
import columns from './column'
import {
  useGetVendorContract,
  useCreateVendorContract,
  useUpdateVendorContract,
  useDeleteVendorContract
} from '../../hooks/vendor-contract'
import { useGetListAll as useGetListItem } from '../../hooks/item'
import { useGetListTable as useGetListVendor } from '../../hooks/vendor'
import { IListMDVendorContract } from 'src/types'
import { FormAddVendorContract, FormEditVendorContract } from 'src/components'
import { useAppDispatch, useAppSelector } from 'prpo/src/hooks/useStore'
import * as Utils from '@prpo/utils'
import { LoadingButton } from '@mui/lab'
import { Save } from '@mui/icons-material'

const MainPage: FC<{}> = () => {
  const theme = useTheme()
  const dispatch = useAppDispatch()
  const mutationCreate = useCreateVendorContract()
  const mutationUpdate = useUpdateVendorContract()
  const mutationDelete = useDeleteVendorContract()
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [showGlobalFilter, setShowGlobalFilter] = useState<boolean>(false)
  const [sorting, setSorting] = useState<SortingState>([])
  const [highlightSelect, setHighlightSelect] = useState<any>('')
  const [searchVendor, setSearchVendor] = useState<string>('')
  const [searchItem, setSearchItem] = useState<string>('')
  const [siteCode, setSiteCode] = useState<string>('')
  const [fileUpload, setFileUpload] = useState<any>()
  const [btnAction, setBtnAction] = useState<boolean>(false)
  const [btnModalAction, setBtnModalAction] = useState<boolean>(false)
  const [formAddReset, setFormAddReset] = useState<boolean>(false)
  const [openModalDownload, setOpenModalDownload] = useState<boolean>(false)
  const [openModalUpload, setOpenModalUpload] = useState<boolean>(false)

  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === 'Vendor Contract')?.payload
  const fieldData = useAppSelector(
    (state: any) => state?.auth?.userData?.user_auth_object.find((x: any) => x.page_id === 5)?.auth_object_detail
  )

  let listSiteCode: string[] = []
  userData?.user_whse?.whse_list?.map((e: any) => {
    if (!listSiteCode.includes(e.site_code)) {
      listSiteCode.push(e.site_code)
    }
  })

  const defaultItemDetail = {
    site_code: '',
    item_code: '',
    item_desc: '',
    rank: '',
    vendor_code: '',
    uom: '',
    vendor_name: ''
  }

  const [itemDetail, setItemDetail] = useState<IListMDVendorContract>(defaultItemDetail)

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 50
  })

  const dataTable = useGetVendorContract({
    columnFilters,
    globalFilter,
    pagination,
    sorting,
    siteCode: userData.user_whse.default_site_code
  })
  const { data, isError, isFetching, isLoading, refetch } = dataTable

  const paramUrl = {
    site_code: userData.user_whse.default_site_code ?? 'KNL',
    whse_code: userData.user_whse.default_whse_code ?? 'DJAG'
  }

  const getListVendor = useGetListVendor({
    globalFilter: searchVendor,
    pagination
  })
  const getListItem = useGetListItem({ globalFilter: searchItem, pagination, paramUrl })

  const { data: listVendor } = getListVendor
  const { data: listItem } = getListItem

  const masterData = {
    masterVendor: listVendor?.result.data || [],
    masterItem: listItem?.result.data || []
  }

  const toggleViewDetails = useCallback((row: IListMDVendorContract) => {
    setItemDetail(row)
  }, [])

  const handleSearchVendor = debounce((value: string) => {
    setSearchVendor(value)
  }, 1000)

  const handleSearchItem = debounce((value: string) => {
    setSearchItem(value)
  }, 1000)

  useEffect(() => {
    if (activeTabData?.page !== undefined) {
      setColumnFilters(activeTabData?.columnFilters)
      setGlobalFilter(activeTabData?.globalFilter)
      setSorting(activeTabData?.sorting)
      setPagination(activeTabData?.pagination)
      setShowGlobalFilter(activeTabData?.globalFilter ? true : false)
      setItemDetail(activeTabData?.itemDetail)
      setHighlightSelect(activeTabData?.highlightSelect)
    }
  }, [
    activeTabData,
    setColumnFilters,
    setSorting,
    setPagination,
    setShowGlobalFilter,
    setItemDetail,
    setHighlightSelect
  ])

  const dataparams = {
    page: 'Vendor Contract',
    columnFilters: columnFilters,
    pagination: pagination,
    sorting: sorting,
    globalFilter: globalFilter,
    itemDetail: itemDetail,
    highlightSelect: highlightSelect
  }

  const onSubmitFormAddData = useCallback((val: any) => {
    try {
      setBtnAction(true)
      setFormAddReset(false)
      setSearchVendor('')
      setSearchItem('')
      mutationCreate.mutate(
        { ...val },
        {
          onSuccess(data: any) {
            if (data) {
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Create Vendor Contract'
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
  }, [])

  const onSubmitFormEditData = useCallback(
    (val: any) => {
      try {
        setBtnAction(true)
        val.id = itemDetail.id
        val.item_code = itemDetail.item_code
        val.item_desc = itemDetail.item_desc
        val.vendor_code = itemDetail.vendor_code
        val.vendor_name = itemDetail.vendor_name
        val.site_code = itemDetail.site_code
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
                    msg: 'Success Update Vendor Contract'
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
    [
      itemDetail.item_code,
      itemDetail.item_desc,
      itemDetail.site_code,
      itemDetail.vendor_code,
      itemDetail.vendor_name,
      userData.user_email,
      userData.user_fullname,
      userData.user_id,
      userData.user_name,
      userData.user_role
    ]
  )

  const onDeleteData = useCallback((val: any) => {
    try {
      mutationDelete.mutate(
        { ...val },
        {
          onSuccess(data: any) {
            if (data) {
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Delete Vendor Contract'
                })
              )
              setItemDetail(defaultItemDetail)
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
  }, [])

  const renderToolbar = useCallback(({ _table }: any) => {
    return (
      <Grid container spacing={1}>
        <Grid item xs={12}>
          <Box sx={{ display: 'inline-flex', alignItems: 'center' }}>
            {isVisible(fieldData, 'btn_add_master_vendor_contract') && (
              <Button
                color='primary'
                onClick={() => {
                  setItemDetail(defaultItemDetail)
                  setFormAddReset(false)
                  setHighlightSelect('')
                }}
                variant='contained'
              >
                Add
              </Button>
            )}
            {isVisible(fieldData, 'btn_download_master_vendor_contract') && (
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
            {isVisible(fieldData, 'btn_upload_master_vendor_contract') && (
              <Button id='matrix_approval_btn_upload' color='primary' variant='contained' onClick={toggleModalUpload}>
                {`Upload (.xlsx)`}
              </Button>
            )}
          </Box>
        </Grid>
      </Grid>
    )
  }, [])

  const toggleModalDownload = useCallback(() => {
    setOpenModalDownload(!openModalDownload)
  }, [openModalDownload])

  const toggleModalUpload = useCallback(() => {
    setOpenModalUpload(!openModalUpload)
  }, [openModalUpload])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Card>
          <CardHeader title='Table List Vendor Contract' />
          {itemDetail.id ? (
            <FormEditVendorContract
              data={itemDetail}
              masterData={masterData}
              searchVendor={handleSearchVendor}
              searchItem={handleSearchItem}
              btnAction={btnAction}
              setFormData={(val: any) => onSubmitFormEditData(val)}
              onDeleteData={(val: any) => onDeleteData(val)}
            />
          ) : (
            <FormAddVendorContract
              isReset={formAddReset}
              masterData={masterData}
              listSiteCode={listSiteCode}
              searchVendor={handleSearchVendor}
              searchItem={handleSearchItem}
              data={itemDetail}
              btnAction={btnAction}
              setFormData={(val: any) => onSubmitFormAddData(val)}
            />
          )}
          <MaterialReactTable
            columns={columns(data)}
            data={data?.data ?? []} //data is undefined on first render
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualFiltering
            manualPagination
            // manualSorting
            // enableRowNumbers
            enableStickyHeader
            enableStickyFooter
            // enableFilters={false}
            enableGlobalFilter={true}
            enableColumnFilters={false}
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
              className: `${row.original.id}-${row.original.effective_date}` === highlightSelect ? 'activeRow' : '',
              hover: `${row.original.id}-${row.original.effective_date}` === highlightSelect ? false : true,
              onClick: () => {
                toggleViewDetails(row.original)
                setHighlightSelect(`${row.original.id}-${row.original.effective_date}`)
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
            rowCount={data?.totalCount ?? 0}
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
            muiSearchTextFieldProps={() => ({
              value: globalFilter,
              onChange: (e: any) => setGlobalFilter(e.target.value),
              sx: {
                '.MuiInputAdornment-root': {
                  display: 'none'
                }
              }
            })}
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
                  fullWidth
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
                        const fileName = `Master_Vendor_Contract_${siteCode}_${dateNow}.xlsx`
                        const params = { site_code: siteCode }
                        Utils.HttpClient.get(`/api/masterdata/vendors/contracts/download`, {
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
                            setSearchVendor('')
                          })
                          .catch((err: any) => {
                            setBtnModalAction(false)
                            console.log('error>>downloadCSV', err)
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
                        Utils.HttpClient.post(`/api/masterdata/vendors/contracts/upload`, params, {
                          headers: { 'Content-Type': 'multipart/form-data' }
                        })
                          .then((_response: any) => {
                            dispatch(
                              Utils.utilActions.UtilsShowAlert({
                                type: 'success',
                                msg: 'Success Update Master Vendor Contract'
                              })
                            )
                            toggleModalUpload()
                            setBtnModalAction(false)
                          })
                          .catch((err: any) => {
                            console.log('error>>downloadCSV', err)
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
    data?.totalCount,
    isError,
    itemDetail,
    renderToolbar,
    masterData,
    columnFilters,
    globalFilter,
    showGlobalFilter,
    pagination,
    isFetching,
    sorting,
    theme,
    setHighlightSelect,
    highlightSelect,
    setSearchVendor,
    btnModalAction,
    setBtnModalAction,
    btnAction,
    formAddReset
  ])

  return RenderMain
}

export default MainPage
