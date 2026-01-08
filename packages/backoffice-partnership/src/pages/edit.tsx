import { useMemo, useState, useContext, SyntheticEvent, useCallback, useEffect } from 'react'
import {
  Box,
  Button,
  Card,
  CardHeader,
  CardContent,
  Grid,
  TextField,
  Autocomplete,
  Menu,
  MenuItem,
  Divider,
  Typography,
  Breadcrumbs,
  Link,
  Switch,
  FormControlLabel,
  LinearProgress,
  debounce
} from '@mui/material'
import { get, isEmpty } from 'lodash'
import columns from './columnMember'
import { useRouter } from 'next/router'
import { useForm } from 'react-hook-form'
import { IListMember, IPropsPartnership } from 'src/types'
import * as Utils from '@backoffice/utils'
import { FileUploadOutlined } from '@mui/icons-material'
import MaterialReactTable from 'material-react-table'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { Dropzone, ModalAddMember, ModalDeleteMember, ModalUpload } from 'src/components'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import {
  useGetDropdownContent,
  useUpdatePartnership,
  useGetMemberFromPartnershipId,
  useGetDetailPartnership,
  useDeleteMember,
  useExportFileMember,
  useGetMemberFromFile
} from 'src/hook'

const BreadCrumbs = () => (
  <Breadcrumbs separator='›' aria-label='breadcrumb'>
    <Link underline='hover' color='inherit' href='/en'>
      Home
    </Link>
    <Link underline='hover' color='inherit' href='/en'>
      Customer
    </Link>
    <Link underline='hover' color='inherit' href='/en/partnership'>
      Partnership
    </Link>
    <Typography color='text.primary'>View Partnership</Typography>
  </Breadcrumbs>
)

type IProps = {
  partnershipId: string
  status: string
}

export function EditPartnership(props: IProps) {
  const { partnershipId, status } = props
  //QUERY
  const router = useRouter()
  const dispatch = useAppDispatch()
  const mutationExport = useExportFileMember({ partnershipId })
  const mutationDelete = useDeleteMember()
  const mutation = useUpdatePartnership({ partnershipId })
  const ability = useContext(AbilityContext)
  const { data: dataDropdownContent } = useGetDropdownContent()
  const { data: detailPartnership, refetch } = useGetDetailPartnership({ partnershipId })
  const [cmsValue, setCmsValue] = useState<any>()
  const {
    register,
    setValue,
    handleSubmit,
    formState: { errors }
  } = useForm<IPropsPartnership>()

  //STATE
  const [linkDocument, setLinkDocument] = useState<any>(null)
  const [linkImage, setLinkImage] = useState<any>(null)
  const [memberSelected, setMemberSelected] = useState<string>()
  const [isActive, setIsActive] = useState<boolean>()
  const [anchorEl, setAnchorEl] = useState<Element | null>(null)
  const [openModalAdd, setOpenModalAdd] = useState<boolean>(false)
  const [openModalUpload, setOpenModalUpload] = useState<boolean>(false)
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [sorting, setSorting] = useState<SortingState>([])
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  useEffect(() => {
    if (!isEmpty(detailPartnership?.data) || !isEmpty(dataDropdownContent?.data)) {
      setValue('partnerName', detailPartnership?.data?.partnerName)
      setValue('descText', detailPartnership?.data?.descText)
      setValue('contentId', detailPartnership?.data?.contentId)
      setLinkImage(detailPartnership?.data?.imageUrl ?? null)
      setLinkDocument(detailPartnership?.data?.idUrl ?? null)
      setIsActive(detailPartnership?.data?.status === 'active')
      setCmsValue(
        dataDropdownContent?.data?.find(
          (x: { contentId: string }) => x?.contentId === detailPartnership?.data?.contentId
        )
      )
    }
  }, [detailPartnership?.data, setValue, dataDropdownContent?.data])

  //QUERY GET LIST TABLE FROM PARTNERSHIP ID
  const {
    data: dataDetail,
    isError: isErrorDetail,
    isFetching: isFetchingDetail,
    refetch: refetchDetail,
    isLoading: isLoadingDetail
  } = useGetMemberFromPartnershipId({
    globalFilter,
    pagination,
    partnershipId
  })

  const {
    data: dataUpload,
    isError: isErrorUpload,
    isFetching: isFetchingUpload,
    isLoading: isLoadingUpload
  } = useGetMemberFromFile({
    globalFilter,
    pagination,
    urlId: linkDocument?.data?.data?.id ?? ''
  })

  const toggleModalAdd = useCallback(() => {
    setOpenModalAdd(!openModalAdd)
  }, [openModalAdd])

  const toggleModalUpload = useCallback(() => {
    setOpenModalUpload(!openModalUpload)
  }, [openModalUpload])

  const toggleModalDelete = useCallback(() => {
    setOpenModalDelete(!openModalDelete)
  }, [openModalDelete])

  const handleOpenModalDelete = useCallback(
    (row: IListMember) => {
      setMemberSelected(row?.id)
      toggleModalDelete()
    },
    [toggleModalDelete]
  )

  const handleDropdownOpen = (event: SyntheticEvent) => {
    setAnchorEl(event.currentTarget)
  }

  const handleDropdownClose = useCallback(
    (url?: string) => {
      if (url) {
        router.push(url)
      }
      setAnchorEl(null)
    },
    [router]
  )

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

  const debouncedResults = useMemo(() => debounce(fn => fn(), 500), [])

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

  const onExportFile = useCallback(
    (type: string) => {
      setAnchorEl(null)
      mutationExport.mutate(
        {
          type: type,
          limit: pagination.pageSize,
          orderBy: 'createdDatetime',
          pageIndex: pagination.pageIndex,
          ...(globalFilter !== '' ? { search: globalFilter } : {}),
          sortBy: 'desc'
        },
        {
          onSuccess(response: any) {
            if (response) {
              const fileName = `partnership_${detailPartnership?.data?.partnerName}.${type === 'CSV' ? 'csv' : 'xlsx'}`
              const url = window.URL.createObjectURL(new Blob([response?.data]))
              const link = document.createElement('a')
              link.href = url
              link.setAttribute('download', fileName)
              document.body.appendChild(link)
              link.click()
            } else {
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'error',
                  msg: 'Error Export'
                })
              )
            }
          }
        }
      )
    },
    [
      mutationExport,
      detailPartnership?.data?.partnerName,
      pagination.pageSize,
      pagination.pageIndex,
      globalFilter,
      dispatch
    ]
  )

  const onSubmitDelete = useCallback(() => {
    try {
      mutationDelete.mutate(
        {
          memberId: memberSelected
        },
        {
          onSuccess(data: any) {
            if (data) {
              toggleModalDelete()
              refetchDetail()
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Delete Member'
                })
              )
            }
          },
          onError(err: any) {
            console.log('err>>response>>delete', err)
          }
        }
      )
    } catch (error) {
      console.log('err>>response>>delete', error)
    }
  }, [mutationDelete, memberSelected, toggleModalDelete, refetchDetail, dispatch])

  const onSubmit = useCallback(
    (val: IPropsPartnership, statusPartnership: string) => {
      try {
        mutation.mutate(
          {
            ...val,
            imageUrl: typeof linkImage === 'string' ? linkImage : linkImage?.data?.data?.link ?? null,
            idUrl: typeof linkDocument === 'string' ? linkDocument : linkDocument?.data?.data?.id ?? null,
            status: status !== 'draft' ? (isActive ? 'active' : 'inActive') : statusPartnership
          },
          {
            onSuccess(data: any) {
              if (data) {
                router.push(`/partnership`)
                refetch()
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Edit Partnership'
                  })
                )
              }
            },
            onError(err: any) {
              console.log('<<err', err)
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'error',
                  msg: err?.response?.data?.message ?? 'Error Submit'
                })
              )
            }
          }
        )
      } catch (error: any) {
        console.log('<<error', error)
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: error?.response?.data?.message ?? 'Error Submit'
          })
        )
      }
    },
    [isActive, linkDocument, refetch, status, dispatch, router, mutation, linkImage]
  )

  const RenderForm = useMemo(() => {
    if (!detailPartnership?.data || !dataDropdownContent?.data || cmsValue === undefined) {
      return (
        <Box sx={{ width: '100%' }}>
          <LinearProgress />
        </Box>
      )
    }
    return (
      <>
        <BreadCrumbs />
        <form>
          <Card sx={{ marginTop: 5 }}>
            <CardHeader title='View Partnership' />
            <CardContent>
              <Grid container spacing={5}>
                <Grid item xs={12}>
                  <TextField
                    size='small'
                    className='form-control'
                    label='Partnership Name'
                    fullWidth
                    placeholder='Enter Partnership Name'
                    {...register('partnerName', {
                      required: 'This is required'
                    })}
                    InputLabelProps={{ shrink: true }}
                    color='error'
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    defaultValue={detailPartnership?.data?.partnerName}
                    error={get(errors, 'partnerName.message', '') === '' ? false : true}
                    helperText={get(errors, 'partnerName.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    size='small'
                    className='form-control'
                    label='Content Partnership Name'
                    fullWidth
                    placeholder='Enter Content Partnership Name'
                    {...register('descText', {
                      required: 'This is required'
                    })}
                    InputLabelProps={{ shrink: true }}
                    color='error'
                    defaultValue={detailPartnership?.data?.descText}
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    error={get(errors, 'descText.message', '') === '' ? false : true}
                    helperText={get(errors, 'descText.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='body1'>Upload Image</Typography>
                  <Dropzone
                    setLinkImage={setLinkImage}
                    linkImage={linkImage}
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    options={dataDropdownContent?.data || []}
                    sx={{ mt: 5 }}
                    fullWidth
                    {...register('contentId', {
                      required: 'This is required'
                    })}
                    // defaultValue={dataDropdownContent?.data?.find(
                    //   (x: { contentId: string }) => x?.contentId === detailPartnership?.data?.contentId
                    // )}
                    value={cmsValue}
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    onChange={(_, value) => {
                      setValue('contentId', value?.contentId ?? '')
                      setCmsValue(value ?? '')
                    }}
                    getOptionLabel={(options: any) => options.contentName || options}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Choose Mapping CMS'
                        size='small'
                        InputLabelProps={{ shrink: true }}
                        label='Mapping CMS'
                        color='error'
                        error={get(errors, 'contentId.message', '') === '' ? false : true}
                        helperText={get(errors, 'contentId.message', undefined)}
                      />
                    )}
                  />
                </Grid>
                {status !== 'draft' && (
                  <Grid item xs={12}>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={isActive}
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          onChange={(_, val) => {
                            setIsActive(val)
                          }}
                        />
                      }
                      label='Active'
                    />
                  </Grid>
                )}
              </Grid>
            </CardContent>
            <CardContent
              sx={{
                pl: 5,
                display: 'flex',
                justifyContent: 'space-between',
                gap: 3
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: 3
                }}
              >
                {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                  <Button
                    size='medium'
                    variant='contained'
                    disabled={mutation?.isLoading}
                    onClick={handleSubmit(val => onSubmit(val, 'active'))}
                  >
                    {status === 'draft' ? 'Publish' : 'Save Changes'}
                  </Button>
                )}
                <Button
                  size='medium'
                  color='secondary'
                  variant='outlined'
                  disabled={mutation?.isLoading}
                  onClick={() => {
                    router.push(`/partnership`)
                  }}
                >
                  Cancel
                </Button>
              </Box>
              {status === 'draft' && ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                <Button
                  size='medium'
                  color='secondary'
                  variant='outlined'
                  disabled={mutation?.isLoading}
                  onClick={handleSubmit(val => onSubmit(val, 'draft'))}
                >
                  Save As Draft
                </Button>
              )}
            </CardContent>
          </Card>
        </form>
      </>
    )
  }, [
    register,
    ability,
    router,
    detailPartnership?.data,
    errors,
    linkImage,
    dataDropdownContent?.data,
    cmsValue,
    status,
    isActive,
    mutation?.isLoading,
    handleSubmit,
    setValue,
    onSubmit
  ])

  const renderToolbar = useCallback(() => {
    if (ability?.can('MANAGE', '/' + router.pathname.split('/')[1])) {
      return (
        <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
          <Button
            disabled={mutationExport?.isLoading || linkDocument?.data?.data?.id}
            color='secondary'
            startIcon={<FileUploadOutlined />}
            variant='outlined'
            onClick={handleDropdownOpen}
          >
            Export
          </Button>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={() => handleDropdownClose()}
            sx={{ '& .MuiMenu-paper': { width: 230 } }}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'left'
            }}
            transformOrigin={{
              vertical: 'top',
              horizontal: 'left'
            }}
          >
            <MenuItem onClick={() => onExportFile('EXCEL')} sx={{ py: 2 }}>
              Excel
            </MenuItem>
            <Divider sx={{ mt: 0, mb: 1 }} />
            <MenuItem onClick={() => onExportFile('CSV')} sx={{ py: 2 }}>
              CSV
            </MenuItem>
          </Menu>
          {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
            <Button disabled={linkDocument?.data?.data?.id} variant='contained' onClick={toggleModalAdd}>
              Add Member
            </Button>
          )}
          {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
            <Button
              disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
              onClick={() => {
                toggleModalUpload()
              }}
              color='primary'
              sx={{ mr: 2 }}
              variant='outlined'
            >
              UPLOAD DATA
            </Button>
          )}
        </Box>
      )
    }
  }, [
    mutationExport?.isLoading,
    linkDocument?.data?.data?.id,
    anchorEl,
    ability,
    router.pathname,
    toggleModalAdd,
    handleDropdownClose,
    onExportFile,
    toggleModalUpload
  ])

  const RenderMainTable = useMemo(() => {
    return (
      <Card sx={{ mt: 5 }}>
        <CardHeader title='Member List' />
        <MaterialReactTable
          columns={columns(handleOpenModalDelete, linkDocument?.data?.data?.id)}
          data={dataDetail?.data ?? []}
          enableRowNumbers
          rowNumberMode='static'
          initialState={{
            showColumnFilters: false,
            density: 'compact',
            columnVisibility: { delete: ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) }
          }}
          manualFiltering
          manualPagination
          manualSorting
          muiTableBodyRowProps={() => ({
            sx: {
              backgroundColor: '#FFFFFF'
            }
          })}
          renderTopToolbarCustomActions={renderToolbar}
          onColumnFiltersChange={setColumnFilters}
          onGlobalFilterChange={handleChangeSearch}
          onPaginationChange={handleChangePagination}
          onSortingChange={setSorting}
          enableRowSelection={false}
          positionToolbarAlertBanner='bottom'
          rowCount={dataDetail?.total ?? 0}
          state={{
            columnFilters,
            globalFilter,
            isLoading: isLoadingDetail,
            pagination,
            showAlertBanner: isErrorDetail,
            showProgressBars: isFetchingDetail,
            sorting
          }}
        />
      </Card>
    )
  }, [
    handleOpenModalDelete,
    linkDocument?.data?.data?.id,
    dataDetail?.data,
    dataDetail?.total,
    ability,
    router.pathname,
    renderToolbar,
    handleChangeSearch,
    handleChangePagination,
    columnFilters,
    globalFilter,
    isLoadingDetail,
    pagination,
    isErrorDetail,
    isFetchingDetail,
    sorting
  ])

  const RenderMainTableUpload = useMemo(() => {
    return (
      <>
        <Card sx={{ mt: 5 }}>
          <CardHeader title='Member List' />
          <MaterialReactTable
            columns={columns(() => {}, linkDocument?.data?.data?.id)}
            data={dataUpload?.data || []}
            enableRowNumbers
            rowNumberMode='static'
            initialState={{
              showColumnFilters: false,
              density: 'compact',
              columnVisibility: { delete: ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) }
            }}
            muiToolbarAlertBannerProps={
              isErrorUpload
                ? {
                    color: 'error',
                    children: 'Error loading data'
                  }
                : undefined
            }
            muiTableBodyRowProps={() => ({
              sx: {
                backgroundColor: '#FFFFFF'
              }
            })}
            enableRowSelection={false}
            positionToolbarAlertBanner='bottom'
            rowCount={dataUpload?.total ?? 0}
            state={{
              isLoading: isLoadingUpload,
              showAlertBanner: isErrorUpload,
              showProgressBars: isFetchingUpload
            }}
          />
        </Card>
      </>
    )
  }, [
    linkDocument?.data?.data?.id,
    dataUpload?.data,
    dataUpload?.total,
    ability,
    router.pathname,
    isErrorUpload,
    isLoadingUpload,
    isFetchingUpload
  ])

  const RenderMain = useMemo(() => {
    return (
      <>
        {RenderForm}
        {linkDocument?.data?.data?.id ? RenderMainTableUpload : RenderMainTable}
        <ModalUpload
          openModal={openModalUpload}
          toggle={toggleModalUpload}
          setLinkDocument={setLinkDocument}
          linkDocument={linkDocument}
        />
        <ModalAddMember
          openModal={openModalAdd}
          toggle={toggleModalAdd}
          refetchListMember={refetchDetail}
          partnershipId={partnershipId}
        />
        <ModalDeleteMember openModal={openModalDelete} toggle={toggleModalDelete} onSubmitDelete={onSubmitDelete} />
      </>
    )
  }, [
    RenderForm,
    partnershipId,
    RenderMainTable,
    linkDocument,
    RenderMainTableUpload,
    onSubmitDelete,
    openModalAdd,
    openModalDelete,
    openModalUpload,
    refetchDetail,
    toggleModalAdd,
    toggleModalDelete,
    toggleModalUpload
  ])
  return RenderMain
}

export default EditPartnership
