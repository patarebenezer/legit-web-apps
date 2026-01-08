import React, { useMemo, useCallback, useState, SyntheticEvent } from 'react'
import {
  Button,
  Box,
  Grid,
  TextField,
  CardHeader,
  CardContent,
  DialogContent,
  FormHelperText,
  Typography,
  Card,
  Divider,
  Menu,
  MenuItem,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
  Autocomplete
} from '@mui/material'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/router'
import { get } from 'lodash'
import { ModalInfo, ModalUpload } from 'src/components'
import * as Utils from '@backoffice/utils'
import { FileUploadOutlined, Search } from '@mui/icons-material'
import MaterialReactTable from 'material-react-table'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import columns from './columnCust'
import { IPropsGenerateCustomerList } from 'src/types'
import {
  useAddCustomerGroup,
  useGenerateCustomerList,
  useGetListBrand,
  useGetListCategory,
  useGetListCategoryOutlet,
  useGetListPreferences,
  useUploadCustomerList,
  useExportFile,
  useGetListVoucher,
  useGetDropdownContent
} from '../hooks'
import { NumericFormat } from 'react-number-format'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'

interface IFormInput {
  groupName: string | null
  groupDescription: string | null
  status: string | null
  isAuto: boolean | null
  mediaSource: string | null
  mediaUrl: string | null
  sourceData: string | null
  generateGroup: any
  idUrl: any
}
interface IFormInputGenerate {
  ageFrom?: number | null
  ageTo?: number | null
  brandIds?: any
  categoryIds?: any
  categoryOutletIds?: any
  frequencyFrom?: number | null
  frequencyTo?: number | null
  gender?: string | null
  startDate?: string | null
  endDate?: string | null
  preferenceIds?: any
  spendingFrom?: number | null
  spendingTo?: number | null
  voucherId?: string | null
  voucherCode?: string | null
  statusVoucher?: string | null
  startLastTransaction?: string | null
  endLastTransaction?: string | null
}

export function AddCustomerGroup() {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const mutation = useAddCustomerGroup()
  const mutationExport = useExportFile({ groupID: 'true', isGenerate: false })
  const { data: listBrand } = useGetListBrand()
  const { data: listPreferences } = useGetListPreferences()
  const { data: listCategory } = useGetListCategory()
  const { data: listCategoryOutlet } = useGetListCategoryOutlet()
  const { data: listVoucher } = useGetListVoucher()
  const { data: dataDropdownContent } = useGetDropdownContent()
  const [openModalInfo, setOpenModalInfo] = useState<boolean>(false)
  const toggleModalInfo = useCallback(() => {
    setOpenModalInfo(!openModalInfo)
  }, [openModalInfo])
  const [openModalUpload, setOpenModalUpload] = useState<boolean>(false)
  const toggleModalUpload = useCallback(() => {
    setOpenModalUpload(!openModalUpload)
  }, [openModalUpload])
  const [generateOnClick, setGenerateOnClick] = useState<boolean>(false)
  const [uploadOnClick, setUploadOnClick] = useState<boolean>(false)
  const [generateGroups, setGenerateGroups] = useState<any>([])
  const [linkDocument, setLinkDocument] = useState<any>(null)
  const [fields, setFields] = useState<any>({
    ageFrom: null,
    ageTo: null,
    frequencyFrom: null,
    frequencyTo: null,
    spendingFrom: null,
    spendingTo: null,
    brandIds: [],
    categoryIds: [],
    categoryOutletIds: [],
    preferenceIds: [],
    gender: null,
    startDate: null,
    endDate: null,
    voucherId: null,
    voucherCode: null,
    statusVoucher: null,
    startLastTransaction: null,
    endLastTransaction: null
  })
  const [linkImage, setLinkImage] = useState<any>(null)
  const [isPartnership, setIsPartnership] = useState<boolean>(false)
  const [dataCustList, setDataCustList] = useState<any>(false)
  const [isDataSearch, setIsDataSearch] = useState<string>('')
  const [isDataSearchGo, setIsDataSearchGo] = useState<string>('')
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [sorting, setSorting] = useState<SortingState>([])
  const [automaticInsert, setAutomaticInsert] = useState<boolean>(false)
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [anchorEl, setAnchorEl] = useState<Element | null>(null)
  const handleDropdownOpen = (event: SyntheticEvent) => {
    setAnchorEl(event.currentTarget)
  }

  const mutationGenerate = useGenerateCustomerList({
    columnFilters,
    globalFilter: isDataSearchGo,
    pagination,
    sorting,
    generateGroups
  })

  const mutationUpload = useUploadCustomerList({
    columnFilters,
    globalFilter: isDataSearchGo,
    pagination,
    sorting,
    urlUpload: linkDocument === null ? '' : linkDocument?.data?.data?.id
  })

  const handleDropdownClose = useCallback(
    (url?: string) => {
      if (url) {
        router.push(url)
      }
      setAnchorEl(null)
    },
    [router]
  )

  const { data, isError, isFetching, isLoading, refetch } = mutationGenerate
  const {
    data: dataUpload,
    isError: isErrorUpload,
    isFetching: isFetchingUpload,
    isLoading: isLoadingUpload,
    refetch: refetchUpload
  } = mutationUpload

  const {
    register,
    setValue,
    clearErrors,
    watch,
    reset,
    handleSubmit,
    formState: { errors }
  } = useForm<IFormInput>({
    defaultValues: {
      groupName: '',
      groupDescription: '',
      isAuto: null,
      status: '',
      mediaUrl: null,
      mediaSource: null,
      sourceData: '',
      generateGroup: '',
      idUrl: null
    }
  })

  const watchState = watch()

  const handleChangeSearch = useCallback(
    (value: string) => {
      if (value === '') {
        setPagination(cachePagination)
      } else {
        setPagination({
          pageIndex: 0,
          pageSize: cachePagination.pageSize
        })
      }
      var mobPhone = value?.replace(/^0+/, '')
      setGlobalFilter(mobPhone.replace(/[-]/g, ''))
    },
    [cachePagination]
  )

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

  const onExportFile = useCallback(
    (type: any) => {
      setAnchorEl(null)
      mutationExport.mutate(
        {
          type: type,
          data: {
            ...(generateGroups?.ageFrom !== null ? { ageFrom: generateGroups?.ageFrom } : {}),
            ...(generateGroups?.ageTo !== null ? { ageTo: generateGroups?.ageTo } : {}),
            ...(generateGroups?.brandIds
              ? generateGroups?.brandIds.length !== 0
                ? { brandIds: generateGroups?.brandIds }
                : {}
              : {}),
            ...(generateGroups?.categoryIds
              ? generateGroups?.categoryIds.length !== 0
                ? { categoryIds: generateGroups?.categoryIds }
                : {}
              : {}),
            ...(generateGroups?.categoryOutletIds
              ? generateGroups?.categoryOutletIds.length !== 0
                ? { categoryOutletIds: generateGroups?.categoryOutletIds }
                : {}
              : {}),
            ...(generateGroups?.frequencyFrom !== null ? { frequencyFrom: generateGroups?.frequencyFrom } : {}),
            ...(generateGroups?.frequencyTo !== null ? { frequencyTo: generateGroups?.frequencyTo } : {}),
            ...(generateGroups?.gender !== null ? { gender: generateGroups?.gender } : {}),
            ...(generateGroups?.startDate !== null ? { startDate: generateGroups?.startDate } : {}),
            ...(generateGroups?.endDate !== null ? { endDate: generateGroups?.endDate } : {}),
            ...(generateGroups?.preferenceIds
              ? generateGroups?.preferenceIds.length !== 0
                ? { preferenceIds: generateGroups?.preferenceIds }
                : {}
              : {}),
            ...(generateGroups?.spendingFrom !== null ? { spendingFrom: generateGroups?.spendingFrom } : {}),
            ...(generateGroups?.spendingTo !== null ? { spendingTo: generateGroups?.spendingTo } : {}),
            ...(generateGroups?.statusVoucher !== null ? { statusVoucher: generateGroups?.statusVoucher } : {}),
            ...(generateGroups?.voucherCode !== null ? { voucherCode: generateGroups?.voucherCode } : {}),
            ...(generateGroups?.voucherId !== null ? { voucherId: generateGroups?.voucherId } : {}),
            ...(generateGroups?.startLastTransaction !== null
              ? { startLastTransaction: generateGroups?.startLastTransaction + ' 00:00:00' }
              : {}),
            ...(generateGroups?.endLastTransaction !== null
              ? { endLastTransaction: generateGroups?.endLastTransaction + ' 00:00:00' }
              : {}),
            ...(globalFilter !== '' ? { search: globalFilter } : {}),
            limit: pagination.pageSize,
            pageIndex: pagination.pageIndex
          }
        },
        {
          onSuccess(response: any) {
            if (response) {
              const fileName = `customer_list_generated.${type === 'CSV' ? 'csv' : 'xlsx'}`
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
      generateGroups?.ageFrom,
      generateGroups?.ageTo,
      generateGroups?.brandIds,
      generateGroups?.categoryIds,
      generateGroups?.categoryOutletIds,
      generateGroups?.frequencyFrom,
      generateGroups?.frequencyTo,
      generateGroups?.gender,
      generateGroups?.startDate,
      generateGroups?.endDate,
      generateGroups?.preferenceIds,
      generateGroups?.spendingFrom,
      generateGroups?.spendingTo,
      generateGroups?.statusVoucher,
      generateGroups?.voucherCode,
      generateGroups?.voucherId,
      generateGroups?.startLastTransaction,
      generateGroups?.endLastTransaction,
      globalFilter,
      pagination.pageSize,
      pagination.pageIndex,
      dispatch
    ]
  )

  const renderToolbar = useCallback(() => {
    return (
      <Box
        sx={{
          display: 'flex',
          gap: '2rem',
          p: '0.5rem',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          width: '100%'
        }}
      >
        <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
          <Button
            disabled={mutationExport?.isLoading}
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
          {/* <Button variant='contained' onClick={toggleModalAddCustomer}>
          Add Customer
        </Button> */}
        </Box>
        <Grid item xs={12} md={3}></Grid>
        <Grid item xs={12} md={3}>
          <Box display='flex' alignItems='center' gap='1rem'>
            <TextField
              size='small'
              className='form-control'
              label='Search'
              fullWidth
              id='outlined-search'
              placeholder='Enter Search'
              onChange={e => {
                setIsDataSearch(e?.target?.value)
                if (!e?.target?.value) {
                  setIsDataSearchGo('')
                }
              }}
              value={isDataSearch}
            />
            <Button
              color='primary'
              sx={{ w: '40px', h: '40px' }}
              onClick={() => {
                setIsDataSearchGo(isDataSearch)
              }}
              startIcon={<Search />}
              variant='contained'
            ></Button>
          </Box>
        </Grid>
      </Box>
    )
  }, [anchorEl, handleDropdownClose, isDataSearch, mutationExport?.isLoading, onExportFile])

  const onSubmit = useCallback(
    (val: IFormInput, status: string) => {
      try {
        mutation.mutate(
          {
            groupName: val.groupName,
            groupDescription: val.groupDescription,
            isAuto: automaticInsert,
            mediaSource: val?.mediaSource ? val?.mediaSource : null,
            mediaUrl: val?.mediaUrl ? val?.mediaUrl : null,
            status: status ? status : val.status ? val.status : 'active',
            sourceData: generateOnClick ? 'generate' : 'upload',
            generateGroup:
              generateOnClick === null || generateOnClick === false
                ? {}
                : generateGroups?.length === 0
                ? {}
                : {
                    ...(generateGroups?.ageFrom !== null ? { ageFrom: generateGroups?.ageFrom } : {}),
                    ...(generateGroups?.ageTo !== null ? { ageTo: generateGroups?.ageTo } : {}),
                    ...(generateGroups?.brandIds
                      ? generateGroups?.brandIds.length !== 0
                        ? { brandIds: generateGroups?.brandIds }
                        : {}
                      : {}),
                    ...(generateGroups?.categoryIds
                      ? generateGroups?.categoryIds.length !== 0
                        ? { categoryIds: generateGroups?.categoryIds }
                        : {}
                      : {}),
                    ...(generateGroups?.categoryOutletIds
                      ? generateGroups?.categoryOutletIds.length !== 0
                        ? { categoryOutletIds: generateGroups?.categoryOutletIds }
                        : {}
                      : {}),
                    ...(generateGroups?.frequencyFrom !== null ? { frequencyFrom: generateGroups?.frequencyFrom } : {}),
                    ...(generateGroups?.frequencyTo !== null ? { frequencyTo: generateGroups?.frequencyTo } : {}),
                    ...(generateGroups?.gender !== null ? { gender: generateGroups?.gender } : {}),
                    ...(generateGroups?.startDate !== null ? { startDate: generateGroups?.startDate } : {}),
                    ...(generateGroups?.endDate !== null ? { endDate: generateGroups?.endDate } : {}),
                    ...(generateGroups?.preferenceIds
                      ? generateGroups?.preferenceIds.length !== 0
                        ? { preferenceIds: generateGroups?.preferenceIds }
                        : {}
                      : {}),
                    ...(generateGroups?.spendingFrom !== null ? { spendingFrom: generateGroups?.spendingFrom } : {}),
                    ...(generateGroups?.spendingTo !== null ? { spendingTo: generateGroups?.spendingTo } : {}),
                    ...(generateGroups?.statusVoucher !== null ? { statusVoucher: generateGroups?.statusVoucher } : {}),
                    ...(generateGroups?.voucherCode !== null ? { voucherCode: generateGroups?.voucherCode } : {}),
                    ...(generateGroups?.voucherId !== null ? { voucherId: generateGroups?.voucherId } : {}),
                    ...(generateGroups?.startLastTransaction !== null
                      ? { startLastTransaction: generateGroups?.startLastTransaction + ' 00:00:00' }
                      : {}),
                    ...(generateGroups?.endLastTransaction !== null
                      ? { endLastTransaction: generateGroups?.endLastTransaction + ' 00:00:00' }
                      : {})
                  },
            idUrl:
              uploadOnClick === null || uploadOnClick === false
                ? null
                : linkDocument?.data?.data?.id
                ? linkDocument?.data?.data?.id
                : null
          },
          {
            onSuccess(data) {
              if (data) {
                router.push(`/customer-group`)
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Add Group'
                  })
                )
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
    [
      mutation,
      automaticInsert,
      generateOnClick,
      generateGroups?.length,
      generateGroups?.ageFrom,
      generateGroups?.ageTo,
      generateGroups?.brandIds,
      generateGroups?.categoryIds,
      generateGroups?.categoryOutletIds,
      generateGroups?.frequencyFrom,
      generateGroups?.frequencyTo,
      generateGroups?.gender,
      generateGroups?.startDate,
      generateGroups?.endDate,
      generateGroups?.preferenceIds,
      generateGroups?.spendingFrom,
      generateGroups?.spendingTo,
      generateGroups?.statusVoucher,
      generateGroups?.voucherCode,
      generateGroups?.voucherId,
      generateGroups?.startLastTransaction,
      generateGroups?.endLastTransaction,
      uploadOnClick,
      linkDocument?.data?.data?.id,
      router,
      dispatch
    ]
  )

  const onSubmitGenerate = useCallback(
    (val: IFormInputGenerate) => {
      const dataBrand = []
      const dataCategoryOutlet = []
      const dataCategoryGeneral = []
      const dataPreferences = []

      for (let key in val.brandIds) {
        dataBrand.push(val.brandIds[key].brandId ? val.brandIds[key].brandId : val.brandIds[key])
      }
      for (let key2 in val.categoryOutletIds) {
        dataCategoryOutlet.push(
          val.categoryOutletIds[key2].id ? val.categoryOutletIds[key2].id : val.categoryOutletIds[key2]
        )
      }
      for (let key3 in val.categoryIds) {
        dataCategoryGeneral.push(
          val.categoryIds[key3].categoryId ? val.categoryIds[key3].categoryId : val.categoryIds[key3]
        )
      }
      for (let key4 in val.preferenceIds) {
        dataPreferences.push(
          val.preferenceIds[key4].preferenceId ? val.preferenceIds[key4].preferenceId : val.preferenceIds[key4]
        )
      }
      setFields({
        ageFrom: val.ageFrom !== null ? Number(val.ageFrom) : null,
        ageTo: val.ageTo !== null ? Number(val.ageTo) : null,
        brandIds: val.brandIds !== null ? val.brandIds : [],
        categoryIds: val.categoryIds !== null ? val.categoryIds : [],
        categoryOutletIds: val.categoryOutletIds !== null ? val.categoryOutletIds : [],
        frequencyFrom: val.frequencyFrom !== null ? Number(val.frequencyFrom) : null,
        frequencyTo: val.frequencyTo !== null ? Number(val.frequencyTo) : null,
        gender: val.gender !== null ? val.gender : null,
        startDate: val.startDate !== null ? val.startDate : null,
        endDate: val.endDate !== null ? val.endDate : null,
        preferenceIds: val.preferenceIds !== null ? val.preferenceIds : [],
        spendingFrom: val.spendingFrom !== null ? Number(val.spendingFrom) : null,
        spendingTo: val.spendingTo !== null ? Number(val.spendingTo) : null,
        voucherId: val.voucherId !== null ? val.voucherId : null,
        voucherCode: val.voucherCode !== null ? val.voucherCode : null,
        statusVoucher: val.statusVoucher !== null ? val.statusVoucher : null,
        startLastTransaction: val.startLastTransaction !== null ? val.startLastTransaction : null,
        endLastTransaction: val.endLastTransaction !== null ? val.endLastTransaction : null
      })
      setGenerateGroups({
        ageFrom: val.ageFrom !== null ? Number(val.ageFrom) : null,
        ageTo: val.ageTo !== null ? Number(val.ageTo) : null,
        brandIds: dataBrand,
        categoryIds: dataCategoryGeneral,
        categoryOutletIds: dataCategoryOutlet,
        frequencyFrom: val.frequencyFrom !== null ? Number(val.frequencyFrom) : null,
        frequencyTo: val.frequencyTo !== null ? Number(val.frequencyTo) : null,
        gender: val.gender !== null ? val.gender : null,
        startDate: val.startDate !== null ? val.startDate : null,
        endDate: val.endDate !== null ? val.endDate : null,
        preferenceIds: dataPreferences,
        spendingFrom: val.spendingFrom !== null ? Number(val.spendingFrom) : null,
        spendingTo: val.spendingTo !== null ? Number(val.spendingTo) : null,
        voucherId: val.voucherId !== null ? val.voucherId : null,
        voucherCode: val.voucherCode !== null ? val.voucherCode : null,
        statusVoucher: val.statusVoucher !== null ? val.statusVoucher : null,
        startLastTransaction: val.startLastTransaction !== null ? val.startLastTransaction : null,
        endLastTransaction: val.endLastTransaction !== null ? val.endLastTransaction : null
      })
      toggleModalInfo()
      setDataCustList(true)
      dispatch(
        Utils.utilActions.UtilsShowAlert({
          type: 'success',
          msg: 'Success Generate'
        })
      )
    },
    [dispatch, toggleModalInfo]
  )
  // MAIN FORM
  const RenderForm1 = useMemo(() => {
    return (
      <>
        <Card>
          <CardHeader title='Add Group' titleTypographyProps={{ variant: 'h6' }} />
          <CardContent>
            <form>
              <Grid container spacing={5}>
                <DialogContent sx={{ padding: 10 }}>
                  <Grid container spacing={6}>
                    <Grid item xs={12}>
                      <TextField
                        size='small'
                        className='form-control'
                        label='Group Name'
                        fullWidth
                        id='outlined-search'
                        placeholder='Enter Group Name'
                        {...register('groupName', {
                          required: 'This is required'
                        })}
                        color='error'
                        error={get(errors, 'groupName.message', '') === '' ? false : true}
                      />
                      {errors.groupName && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.groupName.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        size='small'
                        className='form-control'
                        label='Group Description'
                        id='outlined-search'
                        fullWidth
                        placeholder='Enter Group Description'
                        {...register('groupDescription', {
                          required: 'This is required'
                        })}
                        color='error'
                        error={get(errors, 'groupDescription.message', '') === '' ? false : true}
                      />
                      {errors.groupDescription && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.groupDescription.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        size='small'
                        className='form-control'
                        label='URL'
                        id='outlined-search'
                        fullWidth
                        placeholder='Enter URL'
                        {...register('mediaUrl', {})}
                        onChange={e => {
                          setValue('mediaUrl', e?.target?.value)
                          clearErrors('mediaUrl')
                        }}
                        color='error'
                        error={get(errors, 'mediaUrl.message', '') === '' ? false : true}
                      />
                      {errors.mediaUrl && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.mediaUrl.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        size='small'
                        className='form-control'
                        label='Media Source'
                        id='outlined-search'
                        fullWidth
                        placeholder='Enter Media Source'
                        {...register('mediaSource', {
                          required: watchState?.mediaUrl !== '' && 'This is required'
                        })}
                        color='error'
                        error={get(errors, 'mediaSource.message', '') === '' ? false : true}
                      />
                      {errors.mediaSource && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.mediaSource.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12} sm={6} sx={{ mt: 2 }}>
                      <Typography variant='body2' sx={{ mb: 3 }}>
                        Customer List
                      </Typography>
                      <Button
                        color='primary'
                        sx={{ mr: 2 }}
                        variant='outlined'
                        onClick={() => {
                          toggleModalUpload()
                          setUploadOnClick(true)
                          setGenerateOnClick(false)
                          setGenerateGroups({})
                          setFields({
                            ageFrom: null,
                            ageTo: null,
                            frequencyFrom: null,
                            frequencyTo: null,
                            spendingFrom: null,
                            spendingTo: null,
                            brandIds: [],
                            categoryIds: [],
                            categoryOutletIds: [],
                            preferenceIds: [],
                            gender: null,
                            startDate: null,
                            endDate: null,
                            startLastTransaction: null,
                            endLastTransaction: null
                          })
                        }}
                      >
                        UPLOAD
                      </Button>
                      <span>Or</span>
                      <Button
                        color='primary'
                        sx={{ ml: 2 }}
                        variant='outlined'
                        onClick={() => {
                          toggleModalInfo()
                          setUploadOnClick(false)
                          setGenerateOnClick(true)
                          setLinkDocument(null)
                        }}
                      >
                        GENERATE
                      </Button>
                    </Grid>
                  </Grid>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      width: '100%',
                      mt: '26px'
                    }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: 3
                      }}
                    >
                      <Button
                        size='medium'
                        variant='contained'
                        disabled={mutation?.isLoading}
                        onClick={handleSubmit(values => onSubmit(values, ''))}
                      >
                        Publish
                      </Button>
                      <Button
                        size='medium'
                        color='secondary'
                        variant='outlined'
                        disabled={mutation?.isLoading}
                        onClick={() => {
                          reset({
                            groupName: '',
                            groupDescription: '',
                            status: '',
                            sourceData: '',
                            generateGroup: '',
                            idUrl: ''
                          })
                          router.push(`/customer-group`)
                        }}
                      >
                        Cancel
                      </Button>
                    </Box>
                    <Button
                      size='medium'
                      color='secondary'
                      variant='outlined'
                      disabled={mutation?.isLoading}
                      onClick={handleSubmit(values => onSubmit(values, 'draft'))}
                    >
                      Save As Draft
                    </Button>
                  </Box>
                </DialogContent>
              </Grid>
            </form>
          </CardContent>
        </Card>
      </>
    )
  }, [errors, register, reset, mutation?.isLoading, router, toggleModalInfo, onSubmit, handleSubmit, toggleModalUpload])

  // GENERATED FORM
  const RenderForm2 = useMemo(() => {
    if (
      fields?.ageFrom === null &&
      fields?.ageTo === null &&
      fields?.brandIds?.length === 0 &&
      fields?.categoryIds?.length === 0 &&
      fields?.categoryOutletIds?.length === 0 &&
      fields?.frequencyFrom === null &&
      fields?.frequencyTo === null &&
      fields?.gender === null &&
      fields?.startDate === null &&
      fields?.endDate === null &&
      fields?.preferenceIds?.length === 0 &&
      fields?.spendingTo === null &&
      fields?.spendingFrom === null &&
      fields?.voucherId === null &&
      fields?.statusVoucher === null &&
      fields?.startLastTransaction === null &&
      fields?.endLastTransaction === null
    ) {
      return null
    } else {
      if (generateOnClick) {
        return (
          <>
            <Card sx={{ mt: 5 }}>
              <CardHeader title='Group Generated' />
              <Grid container spacing={5}>
                <DialogContent sx={{ padding: 10 }}>
                  <Grid container spacing={6}>
                    {fields?.ageFrom !== null && fields?.ageTo !== null && (
                      <>
                        <Grid item xs={12} sm={4}>
                          <TextField
                            size='small'
                            className='form-control'
                            label='Category'
                            id='outlined-search'
                            InputLabelProps={{
                              shrink: true
                            }}
                            disabled
                            value={'Age'}
                            fullWidth
                            color='error'
                          />
                        </Grid>
                        <Grid item xs={12} sm={4}>
                          <TextField
                            size='small'
                            className='form-control'
                            label='From'
                            id='outlined-search'
                            InputLabelProps={{
                              shrink: true
                            }}
                            disabled
                            value={fields.ageFrom}
                            fullWidth
                            color='error'
                          />
                        </Grid>
                        <Grid item xs={12} sm={4}>
                          <TextField
                            size='small'
                            className='form-control'
                            label='To'
                            id='outlined-search'
                            InputLabelProps={{
                              shrink: true
                            }}
                            disabled
                            value={fields.ageTo}
                            fullWidth
                            color='error'
                          />
                        </Grid>
                      </>
                    )}
                    {fields?.startDate !== null && fields?.endDate !== null && (
                      <>
                        <Grid item xs={12} sm={4}>
                          <TextField
                            size='small'
                            className='form-control'
                            label='Category'
                            id='outlined-search'
                            InputLabelProps={{
                              shrink: true
                            }}
                            disabled
                            value={'Periode Transaction'}
                            fullWidth
                            color='error'
                          />
                        </Grid>
                        <Grid item xs={12} sm={4}>
                          <TextField
                            size='small'
                            className='form-control'
                            label='Start Date'
                            type='date'
                            id='outlined-search'
                            InputLabelProps={{
                              shrink: true
                            }}
                            disabled
                            value={fields?.startDate}
                            fullWidth
                            color='error'
                          />
                        </Grid>
                        <Grid item xs={12} sm={4}>
                          <TextField
                            size='small'
                            className='form-control'
                            label='To'
                            type='date'
                            id='outlined-search'
                            InputLabelProps={{
                              shrink: true
                            }}
                            disabled
                            value={fields?.endDate}
                            fullWidth
                            color='error'
                          />
                        </Grid>
                      </>
                    )}
                    {fields?.startLastTransaction !== null && fields?.endLastTransaction !== null && (
                      <>
                        <Grid item xs={12} sm={4}>
                          <TextField
                            size='small'
                            className='form-control'
                            label='Category'
                            id='outlined-search'
                            InputLabelProps={{
                              shrink: true
                            }}
                            disabled
                            value={'Last Transaction'}
                            fullWidth
                            color='error'
                          />
                        </Grid>
                        <Grid item xs={12} sm={4}>
                          <TextField
                            size='small'
                            className='form-control'
                            label='Start Date'
                            type='date'
                            id='outlined-search'
                            InputLabelProps={{
                              shrink: true
                            }}
                            disabled
                            value={fields?.startLastTransaction}
                            fullWidth
                            color='error'
                          />
                        </Grid>
                        <Grid item xs={12} sm={4}>
                          <TextField
                            size='small'
                            className='form-control'
                            label='To'
                            type='date'
                            id='outlined-search'
                            InputLabelProps={{
                              shrink: true
                            }}
                            disabled
                            value={fields?.endLastTransaction}
                            fullWidth
                            color='error'
                          />
                        </Grid>
                      </>
                    )}
                    {fields?.gender !== null && (
                      <>
                        <Grid item xs={12} sm={6}>
                          <TextField
                            size='small'
                            className='form-control'
                            label='Category'
                            id='outlined-search'
                            InputLabelProps={{
                              shrink: true
                            }}
                            disabled
                            value={'Gender'}
                            fullWidth
                            color='error'
                          />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <FormControl fullWidth sx={{ mt: 2 }}>
                            <RadioGroup
                              aria-labelledby='demo-controlled-radio-buttons-group'
                              name='controlled-radio-buttons-group'
                              row
                              value={fields?.gender}
                            >
                              <FormControlLabel value={'M'} control={<Radio disabled />} label='Male' />
                              <FormControlLabel value={'F'} control={<Radio disabled />} label='Female' />
                              <FormControlLabel value={'-'} control={<Radio disabled />} label='All' />
                            </RadioGroup>
                          </FormControl>
                        </Grid>
                      </>
                    )}
                    {fields?.spendingFrom !== null && fields?.spendingTo !== null && (
                      <>
                        <Grid item xs={12} sm={4}>
                          <TextField
                            size='small'
                            className='form-control'
                            label='Category'
                            id='outlined-search'
                            InputLabelProps={{
                              shrink: true
                            }}
                            disabled
                            value={'Spending'}
                            fullWidth
                            color='error'
                          />
                        </Grid>
                        <Grid item xs={12} sm={4}>
                          <NumericFormat
                            size='small'
                            className='form-control'
                            label='From'
                            id='outlined-search'
                            customInput={TextField}
                            thousandSeparator='.'
                            decimalSeparator=','
                            InputLabelProps={{
                              shrink: true
                            }}
                            disabled
                            value={fields?.spendingFrom}
                            fullWidth
                            color='error'
                          />
                        </Grid>
                        <Grid item xs={12} sm={4}>
                          <NumericFormat
                            size='small'
                            className='form-control'
                            label='To'
                            id='outlined-search'
                            thousandSeparator='.'
                            decimalSeparator=','
                            customInput={TextField}
                            InputLabelProps={{
                              shrink: true
                            }}
                            disabled
                            value={fields?.spendingTo}
                            fullWidth
                            color='error'
                          />
                        </Grid>
                      </>
                    )}
                    {fields?.frequencyFrom !== null && fields?.frequencyTo !== null && (
                      <>
                        <Grid item xs={12} sm={4}>
                          <TextField
                            size='small'
                            className='form-control'
                            label='Category'
                            id='outlined-search'
                            InputLabelProps={{
                              shrink: true
                            }}
                            disabled
                            value={'Frequency'}
                            fullWidth
                            color='error'
                          />
                        </Grid>
                        <Grid item xs={12} sm={4}>
                          <TextField
                            size='small'
                            className='form-control'
                            label='From'
                            id='outlined-search'
                            InputLabelProps={{
                              shrink: true
                            }}
                            disabled
                            value={fields?.frequencyFrom}
                            fullWidth
                            color='error'
                          />
                        </Grid>
                        <Grid item xs={12} sm={4}>
                          <TextField
                            size='small'
                            className='form-control'
                            label='To'
                            id='outlined-search'
                            InputLabelProps={{
                              shrink: true
                            }}
                            disabled
                            value={fields?.frequencyTo}
                            fullWidth
                            color='error'
                          />
                        </Grid>
                      </>
                    )}
                    {fields?.brandIds?.length !== 0 && (
                      <>
                        <Grid item xs={12} sm={6}>
                          <TextField
                            size='small'
                            className='form-control'
                            label='Category'
                            id='outlined-search'
                            InputLabelProps={{
                              shrink: true
                            }}
                            disabled
                            value={'Brand'}
                            fullWidth
                            color='error'
                          />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <Autocomplete
                            disablePortal
                            id='combo-box-demo'
                            options={listBrand?.data || []}
                            disabled
                            value={fields?.brandIds}
                            multiple
                            getOptionLabel={(options: any) => options.brandName || options.name}
                            sx={{ width: '100%' }}
                            renderInput={params => (
                              <TextField
                                {...params}
                                className='form-control'
                                label='Brand Name'
                                placeholder='Choose Brand Name'
                                size='small'
                                InputLabelProps={{ shrink: true }}
                                sx={{ mb: 5 }}
                              />
                            )}
                          />
                        </Grid>
                      </>
                    )}
                    {fields?.categoryOutletIds?.length !== 0 && (
                      <>
                        <Grid item xs={12} sm={6}>
                          <TextField
                            size='small'
                            className='form-control'
                            label='Category'
                            id='outlined-search'
                            InputLabelProps={{
                              shrink: true
                            }}
                            disabled
                            value={'Category (Outlet)'}
                            fullWidth
                            color='error'
                          />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <Autocomplete
                            disablePortal
                            id='combo-box-demo'
                            options={listCategoryOutlet?.data?.data || []}
                            disabled
                            value={fields?.categoryOutletIds}
                            multiple
                            getOptionLabel={(options: any) => options.name}
                            sx={{ width: '100%' }}
                            renderInput={params => (
                              <TextField
                                {...params}
                                className='form-control'
                                label='Category (Outlet)'
                                placeholder='Choose Category (Outlet)'
                                size='small'
                                InputLabelProps={{ shrink: true }}
                                sx={{ mb: 5 }}
                              />
                            )}
                          />
                        </Grid>
                      </>
                    )}
                    {fields?.preferenceIds?.length !== 0 && (
                      <>
                        <Grid item xs={12} sm={6}>
                          <TextField
                            size='small'
                            className='form-control'
                            label='Category'
                            id='outlined-search'
                            InputLabelProps={{
                              shrink: true
                            }}
                            disabled
                            value={'Preferences'}
                            fullWidth
                            color='error'
                          />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <Autocomplete
                            disablePortal
                            id='combo-box-demo'
                            options={listPreferences?.data || []}
                            disabled
                            value={fields?.preferenceIds}
                            multiple
                            getOptionLabel={(options: any) => options.preferenceItem || options.name}
                            sx={{ width: '100%' }}
                            renderInput={params => (
                              <TextField
                                {...params}
                                className='form-control'
                                label='Preference'
                                placeholder='Choose Preference'
                                size='small'
                                InputLabelProps={{ shrink: true }}
                                sx={{ mb: 5 }}
                              />
                            )}
                          />
                        </Grid>
                      </>
                    )}
                    {fields?.categoryIds?.length !== 0 && (
                      <>
                        <Grid item xs={12} sm={6}>
                          <TextField
                            size='small'
                            className='form-control'
                            label='Category'
                            id='outlined-search'
                            InputLabelProps={{
                              shrink: true
                            }}
                            disabled
                            value={'Category (General)'}
                            fullWidth
                            color='error'
                          />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <Autocomplete
                            disablePortal
                            id='combo-box-demo'
                            options={listCategory?.data || []}
                            disabled
                            value={fields?.categoryIds}
                            multiple
                            getOptionLabel={(options: any) => options.categoryGeneral || options.name}
                            sx={{ width: '100%' }}
                            renderInput={params => (
                              <TextField
                                {...params}
                                className='form-control'
                                label='Category (General)'
                                placeholder='Choose Category (General)'
                                size='small'
                                InputLabelProps={{ shrink: true }}
                                sx={{ mb: 5 }}
                              />
                            )}
                          />
                        </Grid>
                      </>
                    )}
                    {fields?.voucherId !== null && fields?.statusVoucher !== null && (
                      <>
                        <Grid item xs={12} sm={6}>
                          <Autocomplete
                            disabled
                            disablePortal
                            options={listVoucher ?? []}
                            value={listVoucher?.find((v: any) => v.voucherId === fields.voucherId)}
                            getOptionLabel={(options: any) => options.voucherName || options}
                            sx={{ width: '100%' }}
                            renderInput={params => (
                              <TextField
                                {...params}
                                className='form-control'
                                placeholder='Voucher ID'
                                size='small'
                                fullWidth
                                color='error'
                                label='Voucher ID'
                              />
                            )}
                          />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <Autocomplete
                            disablePortal
                            disabled
                            options={[]}
                            value={
                              [
                                { value: 'USED', label: 'Used' },
                                { value: 'NOT_USED', label: 'Not Used' }
                              ].find((e: { value: string }) => e?.value === fields.statusVoucher)?.label
                            }
                            getOptionLabel={(opt: any) => opt.label || opt}
                            sx={{ width: '100%' }}
                            renderInput={params => (
                              <TextField
                                {...params}
                                className='form-control'
                                placeholder='Status'
                                size='small'
                                fullWidth
                                color='error'
                                label='Status'
                              />
                            )}
                          />
                        </Grid>
                      </>
                    )}
                  </Grid>
                </DialogContent>
              </Grid>
            </Card>
          </>
        )
      }
    }
  }, [fields, listBrand, listCategory, listCategoryOutlet, listPreferences, generateOnClick, listVoucher])

  const RenderMainTable = useMemo(() => {
    return (
      <>
        <Card sx={{ mt: 5 }}>
          <CardHeader title='Customer List' />
          <MaterialReactTable
            columns={columns(dataCustList ? data?.data : 0)}
            data={dataCustList ? data?.data : [] || []} //data is undefined on first render
            enableRowNumbers
            rowNumberMode='static'
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualFiltering
            manualPagination
            manualSorting
            muiToolbarAlertBannerProps={
              isError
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
            renderTopToolbarCustomActions={renderToolbar}
            onColumnFiltersChange={setColumnFilters}
            onGlobalFilterChange={handleChangeSearch}
            onPaginationChange={handleChangePagination}
            onSortingChange={setSorting}
            enableRowSelection={false}
            enableHiding={false}
            enableDensityToggle={false}
            enableFullScreenToggle={false}
            enableGlobalFilter={false}
            positionToolbarAlertBanner='bottom'
            rowCount={dataCustList ? data?.total : 0 ?? 0}
            state={{
              columnFilters,
              globalFilter,
              isLoading,
              pagination,
              showAlertBanner: isError,
              showProgressBars: isFetching,
              sorting
            }}
          />
        </Card>
      </>
    )
  }, [
    columnFilters,
    globalFilter,
    handleChangeSearch,
    handleChangePagination,
    isError,
    isFetching,
    isLoading,
    pagination,
    sorting,
    renderToolbar,
    data,
    dataCustList
  ])

  const RenderMainTableUpload = useMemo(() => {
    return (
      <>
        <Card sx={{ mt: 5 }}>
          <CardHeader title='Customer List' />
          <MaterialReactTable
            columns={columns(dataUpload?.data)}
            data={dataUpload?.data || []} //data is undefined on first render
            enableRowNumbers
            rowNumberMode='static'
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualFiltering
            manualPagination
            manualSorting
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
            renderTopToolbarCustomActions={renderToolbar}
            onColumnFiltersChange={setColumnFilters}
            onGlobalFilterChange={handleChangeSearch}
            onPaginationChange={handleChangePagination}
            onSortingChange={setSorting}
            enableRowSelection={false}
            enableHiding={false}
            enableDensityToggle={false}
            enableFullScreenToggle={false}
            enableGlobalFilter={false}
            positionToolbarAlertBanner='bottom'
            rowCount={dataUpload?.total ?? 0}
            state={{
              columnFilters,
              globalFilter,
              isLoading: isLoadingUpload,
              pagination,
              showAlertBanner: isErrorUpload,
              showProgressBars: isFetchingUpload,
              sorting
            }}
          />
        </Card>
      </>
    )
  }, [
    columnFilters,
    globalFilter,
    handleChangeSearch,
    handleChangePagination,
    isErrorUpload,
    isFetchingUpload,
    isLoadingUpload,
    pagination,
    sorting,
    renderToolbar,
    dataUpload
  ])

  const RenderMain = useMemo(() => {
    return (
      <>
        {RenderForm1}
        <Grid item xs={12} md={6}>
          <ModalInfo
            openModal={openModalInfo}
            toggle={toggleModalInfo}
            // data={dataDetailCustomerList?.data?.data}
            options={listBrand?.data ?? []}
            optionsPreferences={listPreferences?.data ?? []}
            optionsCategory={listCategory?.data ?? []}
            optionsCategoryOutlet={listCategoryOutlet?.data?.data ?? []}
            setFormData={(val: IPropsGenerateCustomerList) => onSubmitGenerate(val)}
            optionsVoucher={listVoucher}
            setAutomaticInsert={setAutomaticInsert}
            automaticInsert={automaticInsert}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <ModalUpload
            openModal={openModalUpload}
            toggle={toggleModalUpload}
            setLinkDocument={setLinkDocument}
            linkDocument={linkDocument}
          />
        </Grid>
        {/* <Grid item xs={12} md={6}>
          <ModalAddCustomer
            openModal={openModalAddCustomer}
            toggle={toggleModalAddCustomer}
          />
        </Grid> */}
        {RenderForm2}
        {generateOnClick ? RenderMainTable : RenderMainTableUpload}
      </>
    )
  }, [
    RenderForm1,
    // toggleModalAddCustomer,
    // openModalAddCustomer,
    openModalInfo,
    toggleModalInfo,
    generateOnClick,
    automaticInsert,
    RenderMainTableUpload,
    onSubmitGenerate,
    listBrand?.data,
    listPreferences?.data,
    listCategory?.data,
    listCategoryOutlet?.data?.data,
    RenderMainTable,
    RenderForm2,
    linkDocument,
    openModalUpload,
    toggleModalUpload,
    listVoucher
  ])
  return RenderMain
}

export default AddCustomerGroup
