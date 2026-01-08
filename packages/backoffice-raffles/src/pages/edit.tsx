import React, { useMemo, useState, useCallback, useEffect } from 'react'
import {
  Box,
  Button,
  Card,
  CardHeader,
  CardContent,
  Grid,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  TextField,
  Autocomplete,
  FormControlLabel,
  createFilterOptions,
  Switch,
  FormHelperText,
  FormControl,
  RadioGroup,
  Radio
} from '@mui/material'
import * as Utils from '@backoffice/utils'
import type { ColumnFiltersState, PaginationState, SortingState } from '@tanstack/react-table'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/router'
import MaterialReactTable, { MRT_Row } from 'material-react-table'
import { get, isEmpty } from 'lodash'
import columnsGift from './columnGift'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { IPropsDorprize, IPropsGift, IPropsListWinner } from 'src/types'
import { ExpandMore } from '@mui/icons-material'
import { NumericFormat } from 'react-number-format'
import moment from 'moment'
import { Dropzone, ModalAddGift, ModalViewGift, ModalUpload, ModalSendOTP } from 'src/components'
import {
  useUpdateRaffles,
  useGetlistBrand,
  useGetDetailRaffles,
  useDeleteGift,
  useGetCustomerList,
  useGetWinnerList
} from 'src/hook'
import Typography from '@mui/material/Typography'
import Breadcrumbs from '@mui/material/Breadcrumbs'
import Link from '@mui/material/Link'
import LinearProgress from '@mui/material/LinearProgress'
import columnsCust from './columnCust'
import columnsWinner from './columnWinner'

const typeTransactionOptions: { label: string; value: string }[] = [
  { label: 'First Transaction', value: 'FIRST_TRANSACTION' }
]

const typeTransactionOldOptions: { label: string; value: string }[] = [{ label: 'Refferal', value: 'REFFERAL' }]

type IProps = {
  rafflesId: string
  status: string
}

export function EditRaffles(props: IProps) {
  const { rafflesId } = props

  const router = useRouter()
  const dispatch = useAppDispatch()
  const mutation = useUpdateRaffles({ rafflesId })
  const mutationDelete = useDeleteGift()
  const { data: dataDetailRaffles, refetch } = useGetDetailRaffles({ rafflesId })
  const { data: listBrands } = useGetlistBrand()

  const filter = createFilterOptions()
  const [linkImage, setLinkImage] = useState<any>(null)
  const [linkImageWinner, setLinkImageWinner] = useState<any>(null)

  const [periodeFrom, setPeriodeFrom] = useState<any>('')
  const [isNewCustomer, setIsNewCustomer] = useState<boolean>(true)
  const [isOldCustomer, setIsOldCustomer] = useState<boolean>(false)
  const [giftSelected, setGiftSelected] = useState<MRT_Row<IPropsGift>>()
  const [photosSelected, setPhotosSelected] = useState<MRT_Row<IPropsGift>>()
  const [verificationSelected, setVerificationSelected] = useState<MRT_Row<IPropsGift>>()

  const [gifts, setGifts] = useState<any>(() => [])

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

  const [columnFiltersWinner, setColumnFiltersWinner] = useState<ColumnFiltersState>([])
  const [globalFilterWinner, setGlobalFilterWinner] = useState<string>('')
  const [sortingWinner, setSortingWinner] = useState<SortingState>([])

  const [paginationWinner, setPaginationWinner] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const [cachePaginationWinner, setCachePaginationWinner] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const [openModalGift, setOpenModalGift] = useState<boolean>(false)
  const toggleModalGift = useCallback(() => {
    setOpenModalGift(!openModalGift)
  }, [openModalGift])

  const [openModalViewGift, setOpenModalViewGift] = useState<boolean>(false)
  const toggleModalViewGift = useCallback(() => {
    setOpenModalViewGift(!openModalViewGift)
  }, [openModalViewGift])

  const [openModalPhotos, setOpenModalPhotos] = useState<boolean>(false)
  const toggleModalPhotos = useCallback(() => {
    setOpenModalPhotos(!openModalPhotos)
  }, [openModalPhotos])

  const [openModalVerification, setOpenModalVerificatio] = useState<boolean>(false)
  const toggleModalVerification = useCallback(() => {
    setOpenModalVerificatio(!openModalVerification)
  }, [openModalVerification])
  const [dataOptionsBrands, setDataOptionsBrands] = useState<any>([])
  const [dataListBrand, setDataListBrand] = useState<any>([])

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors }
  } = useForm<IPropsDorprize>()

  useEffect(() => {
    if (!isEmpty(dataDetailRaffles?.data)) {
      //show data in form
      const dataBrand = []
      if (dataDetailRaffles?.data?.brands?.length > 0) {
        for (let key1 in dataDetailRaffles?.data?.brands) {
          dataBrand.push({
            brandId: dataDetailRaffles?.data?.brands[key1]?.id,
            brandName: dataDetailRaffles?.data?.brands[key1]?.name
          })
        }
      } else {
        dataBrand.push({ brandName: 'Select All', brandId: 0 })
      }
      setValue('programName', dataDetailRaffles?.data?.programName)
      setValue('brands', dataDetailRaffles?.data?.brands)
      setIsNewCustomer(dataDetailRaffles?.data?.isNewCustomer)
      setValue('typeTransaction', dataDetailRaffles?.data?.typeTransaction)
      setValue('minTransaction', dataDetailRaffles?.data?.minTransaction)
      setIsOldCustomer(dataDetailRaffles?.data?.isOldCustomer)
      setValue('typeRefferal', dataDetailRaffles?.data?.typeRefferal)
      setValue('typeRefferalValue', dataDetailRaffles?.data?.typeRefferalValue)
      setValue('periodeFrom', dataDetailRaffles?.data?.periodeFrom)
      setValue('periodeTo', dataDetailRaffles?.data?.periodeTo)
      setLinkImage(dataDetailRaffles?.data?.imageUrl)
      setValue('description', dataDetailRaffles?.data?.description)
      setValue('termsAndConditions', dataDetailRaffles?.data?.termsAndConditions)
      setGifts(dataDetailRaffles?.data?.gifts)
      setPeriodeFrom(dataDetailRaffles?.data?.periodeFrom)
      setDataListBrand(dataBrand ?? [])
    }
  }, [dataDetailRaffles?.data, setValue])

  useEffect(() => {
    if (!isEmpty(listBrands?.data)) {
      let brands = []
      brands.push({ brandName: 'Select All', brandId: 0 })
      for (let key1 in listBrands?.data) {
        brands.push(listBrands?.data[key1])
      }
      setDataOptionsBrands(brands)
    }
  }, [listBrands?.data])

  const stateWatch = watch()

  const dataTable = useGetCustomerList({
    globalFilter,
    pagination,
    rafflesId
  })
  const { data: dataCustomerList, isError, isFetching, isLoading } = dataTable

  const dataTableWinner: any = useGetWinnerList({
    globalFilterWinner,
    paginationWinner,
    rafflesId
  })
  const { data: dataWinnerList, isErrorWinner, isFetchingWinner, isLoadingWinner } = dataTableWinner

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
      setGlobalFilter(value)
    },
    [cachePagination]
  )

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

  const handleChangeSearchWinner = useCallback(
    (value: string) => {
      if (value === '') {
        setPaginationWinner(cachePaginationWinner)
      } else {
        setPaginationWinner({
          pageIndex: 0,
          pageSize: cachePaginationWinner.pageSize
        })
      }
      setGlobalFilterWinner(value)
    },
    [cachePaginationWinner]
  )

  const handleChangePaginationWinner = useCallback((value: any) => {
    setPaginationWinner(value)
    setCachePaginationWinner(value)
  }, [])

  const onChangeBrands = useCallback(
    (values: any) => {
      let dataBrand = []
      let dataBrandName = []
      for (let key in values) {
        if (values[key] === 'Select All' || values[key]?.brandName === 'Select All') {
          dataBrand = []
          dataBrandName = []
          for (let key in listBrands?.data) {
            dataBrand.push({
              id: listBrands?.data[key].brandId,
              name: listBrands?.data[key].brandName
            })
            dataBrandName.push({
              brandId: listBrands?.data[key].brandId,
              brandName: listBrands?.data[key].brandName
            })
          }
          break
        } else {
          dataBrand.push({
            id: values[key].brandId,
            name: values[key].brandName
          })
          dataBrandName.push({
            brandId: values[key].brandId,
            brandName: values[key].brandName
          })
        }
      }
      if (listBrands?.data?.length === dataBrand.length) {
        setDataListBrand([{ brandName: 'Select All', brandId: 0 }])
      } else if (values.some((e: any) => e.brandId === 0)) {
        setDataListBrand([{ brandName: 'Select All', brandId: 0 }])
      } else {
        setDataListBrand(dataBrandName)
      }
      setValue('brands', dataBrand)
    },
    [setValue, listBrands?.data]
  )

  const handleAddGift = useCallback(() => {
    toggleModalGift()
  }, [toggleModalGift])

  const handleOpenModalPhotos = useCallback(
    (row: MRT_Row<IPropsListWinner>) => {
      // setPhotosSelected(row)
      toggleModalPhotos()
    },
    [toggleModalPhotos]
  )

  const handleOpenModalVerification = useCallback(
    (row: MRT_Row<IPropsListWinner>) => {
      // setVerificationSelected(row)
      toggleModalVerification()
    },
    [toggleModalVerification]
  )

  const handleOpenModalViewGift = useCallback(
    (row: MRT_Row<IPropsGift>) => {
      setGiftSelected(row)
      toggleModalViewGift()
    },
    [toggleModalViewGift]
  )

  const onSubmitAddGift = useCallback(
    (val: any) => {
      setGifts([...gifts, val])
      toggleModalGift()
    },
    [gifts, toggleModalGift]
  )

  const onDeleteGift = useCallback(() => {
    try {
      mutationDelete.mutate(
        {
          giftId: giftSelected?.original?.id
        },
        {
          onSuccess(data) {
            if (data) {
              gifts.splice(giftSelected?.index, 1)
              setGifts([...gifts])
              toggleModalViewGift()
              refetch()
              //set notif success and middleware listen this event
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Delete gift'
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
  }, [dispatch, giftSelected, gifts, mutationDelete, refetch, toggleModalViewGift])

  const onSubmit = useCallback(
    (val: IPropsDorprize, status: string) => {
      const typeTrans = typeTransactionOptions.find(
        (x: any) => x?.label === val.typeTransaction || x?.value === val.typeTransaction
      )
      const typeOldTrans = typeTransactionOldOptions.find(
        (x: any) => x?.label === val.typeRefferal || x?.value === val.typeRefferal
      )

      if (
        moment(val?.periodeTo).format('YYYY-MM-DD HH:mm:ss') < moment(val?.periodeFrom).format('YYYY-MM-DD HH:mm:ss')
      ) {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Invalid Dorprize Active Period'
          })
        )
      } else if (!linkImage) {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Image Required'
          })
        )
      } else {
        try {
          mutation.mutate(
            {
              programName: val.programName,
              brands:
                val.brands.length === listBrands?.data.length
                  ? []
                  : val.brands.filter(
                      (value: any, index: any, self: any) => index === self.findIndex((e: any) => value.id === e.id)
                    ) ?? [],
              isNewCustomer: isNewCustomer,
              typeTransaction: isNewCustomer && val.typeTransaction ? typeTrans?.value : null,
              minTransaction: isNewCustomer ? val.minTransaction : null,
              isOldCustomer: isOldCustomer,
              typeRefferal: isOldCustomer && val.typeRefferal ? typeOldTrans?.value : null,
              typeRefferalValue: isOldCustomer ? val.typeRefferalValue : null,
              periodeFrom: moment(val?.periodeFrom).format('YYYY-MM-DD HH:mm:ss'),
              periodeTo: moment(val.periodeTo).format('YYYY-MM-DD HH:mm:ss'),
              imageUrl: linkImage?.data?.data?.link ? linkImage?.data?.data?.link : linkImage ?? null,
              description: val.description,
              termsAndConditions: val.termsAndConditions,
              status: status ? status : val.status ? val.status : 'REGISTRATION',
              giftIds: gifts.map((e: any) => e.id)
            },
            {
              onSuccess(data: any) {
                if (data) {
                  router.push(`/raffles`)
                  reset({
                    programName: '',
                    brands: [],
                    isNewCustomer: true,
                    typeTransaction: '',
                    minTransaction: '',
                    isOldCustomer: false,
                    typeRefferal: null,
                    typeRefferalValue: null,
                    periodeFrom: '',
                    periodeTo: '',
                    imageUrl: '',
                    description: '',
                    termsAndConditions: '',
                    status: '',
                    giftIds: []
                  })
                  refetch()
                  //set notif success and middleware listen this event
                  dispatch(
                    Utils.utilActions.UtilsShowAlert({
                      type: 'success',
                      msg: 'Success Update Raffles'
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
      }
    },
    [linkImage, dispatch, mutation, listBrands?.data, isNewCustomer, isOldCustomer, gifts, router, reset, refetch]
  )

  const RenderForm = useMemo(() => {
    if (isEmpty(dataDetailRaffles?.data)) {
      return (
        <Box sx={{ width: '100%' }}>
          <LinearProgress />
        </Box>
      )
    } else {
      return (
        <>
          <Breadcrumbs separator='›' aria-label='breadcrumb'>
            <Link underline='hover' color='inherit' href='/en'>
              Home
            </Link>
            <Link underline='hover' color='inherit' href='/en'>
              Loyalty Program
            </Link>
            <Link underline='hover' color='inherit' href='/en/raffles'>
              Raffles
            </Link>
            <Typography color='text.primary'>View Raffles</Typography>
          </Breadcrumbs>
          <form>
            <Card sx={{ marginTop: 5 }}>
              <CardHeader title='View Raffles' />
              <CardContent>
                <Grid container spacing={5}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      size='small'
                      className='form-control'
                      label='Program Name'
                      fullWidth
                      placeholder='Enter Program Name'
                      {...register('programName', {
                        required: 'This is required'
                      })}
                      defaultValue={dataDetailRaffles?.data?.programName}
                      InputLabelProps={{ shrink: true }}
                      color='error'
                      error={get(errors, 'programName.message', '') === '' ? false : true}
                      helperText={get(errors, 'programName.message', undefined)}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Autocomplete
                      multiple
                      disablePortal
                      limitTags={2}
                      id='combo-box-demo'
                      options={dataOptionsBrands || []}
                      onChange={(e, values) => onChangeBrands(values)}
                      getOptionLabel={(options: any) => options.brandName || options.name || options}
                      fullWidth
                      value={dataOptionsBrands?.filter((_e: { brandId: number }) =>
                        dataListBrand?.find((_f: { brandId: number }) => _f?.brandId === _e?.brandId)
                      )}
                      renderInput={params => (
                        <TextField
                          {...params}
                          className='form-control'
                          placeholder='Enter Brands'
                          size='small'
                          InputLabelProps={{ shrink: true }}
                          label='Brands'
                          color='error'
                          error={get(errors, stateWatch?.brands?.length) < 1 ? true : false}
                          helperText={get(errors, stateWatch?.brands?.length) < 1 && `This is required`}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} sx={{ marginBottom: '12px' }}>
                    <Accordion
                      defaultExpanded={true}
                      sx={{
                        borderLeft: '1px solid',
                        borderTop: '1px solid',
                        borderRight: '1px solid',
                        borderColor: '#CED4DA'
                      }}
                    >
                      <AccordionSummary
                        expandIcon={<ExpandMore />}
                        sx={{ borderBottom: '1px solid', borderColor: '#CED4DA' }}
                      >
                        <Typography variant='h6'>Eligible Customer</Typography>
                      </AccordionSummary>
                      <AccordionDetails sx={{ marginTop: 5 }}>
                        <Grid sx={{ marginBottom: 5 }} container rowSpacing={5} columnSpacing={5}>
                          <Grid item xs={12}>
                            <FormControlLabel
                              control={
                                <Switch
                                  className='mt-2 mb-2 me-1 mb-sm-8'
                                  onChange={e => setIsNewCustomer(e?.target?.checked)}
                                  checked={isNewCustomer}
                                />
                              }
                              label='New Customer'
                            />
                          </Grid>
                          {isNewCustomer && (
                            <>
                              <Grid item xs={12} md={6}>
                                <Autocomplete
                                  disablePortal
                                  id='combo-box-demo'
                                  options={typeTransactionOptions}
                                  fullWidth
                                  defaultValue={
                                    typeTransactionOptions[
                                      typeTransactionOptions?.findIndex(
                                        (x: any) => x.value === dataDetailRaffles?.data?.typeTransaction
                                      ) ?? 0
                                    ]
                                  }
                                  renderInput={params => (
                                    <TextField
                                      {...params}
                                      {...register('typeTransaction', {
                                        required: 'This is required.'
                                      })}
                                      InputLabelProps={{
                                        shrink: true
                                      }}
                                      className='form-control'
                                      placeholder='Choose Type'
                                      size='small'
                                      color='error'
                                      label='Type '
                                      error={get(errors, 'typeTransaction.message', '') === '' ? false : true}
                                      helperText={get(errors, 'typeTransaction.message', undefined)}
                                    />
                                  )}
                                />
                              </Grid>
                              <Grid item xs={12} md={6}>
                                <NumericFormat
                                  size='small'
                                  label='Minimal Transaction'
                                  {...register('minTransaction')}
                                  value={stateWatch.minTransaction}
                                  placeholder='Minimal Transaction'
                                  customInput={TextField}
                                  onValueChange={val => setValue('minTransaction', val.floatValue)}
                                  thousandSeparator='.'
                                  InputLabelProps={{
                                    shrink: true
                                  }}
                                  decimalSeparator=','
                                  fullWidth
                                  color='error'
                                  error={get(errors, 'minTransaction.message', '') === '' ? false : true}
                                />
                                {errors?.minTransaction && (
                                  <FormHelperText sx={{ color: 'error.main' }}>
                                    <>{errors?.minTransaction?.message}</>
                                  </FormHelperText>
                                )}
                              </Grid>
                            </>
                          )}
                          <Grid item xs={12}>
                            <FormControlLabel
                              control={
                                <Switch
                                  className='mt-2 mb-2 me-1 mb-sm-8'
                                  onChange={e => setIsOldCustomer(e?.target?.checked)}
                                  checked={isOldCustomer}
                                />
                              }
                              label='Old Customer'
                            />
                          </Grid>
                          {isOldCustomer && (
                            <>
                              <Grid item xs={12} md={6}>
                                <Autocomplete
                                  disablePortal
                                  id='combo-box-demo'
                                  options={typeTransactionOldOptions}
                                  fullWidth
                                  defaultValue={
                                    typeTransactionOldOptions[
                                      typeTransactionOldOptions?.findIndex(
                                        (x: any) => x.value === dataDetailRaffles?.data?.typeRefferal
                                      ) ?? 0
                                    ]
                                  }
                                  renderInput={params => (
                                    <TextField
                                      {...params}
                                      {...register('typeRefferal', {
                                        required: 'This is required.'
                                      })}
                                      InputLabelProps={{
                                        shrink: true
                                      }}
                                      className='form-control'
                                      placeholder='Choose Type'
                                      size='small'
                                      color='error'
                                      label='Type '
                                      error={get(errors, 'typeRefferal.message', '') === '' ? false : true}
                                      helperText={get(errors, 'typeRefferal.message', undefined)}
                                    />
                                  )}
                                />
                              </Grid>
                              <Grid item xs={12} md={6}>
                                <NumericFormat
                                  size='small'
                                  label='Total'
                                  {...register('typeRefferalValue')}
                                  InputLabelProps={{
                                    shrink: true
                                  }}
                                  value={stateWatch.typeRefferalValue}
                                  placeholder='Total'
                                  customInput={TextField}
                                  onValueChange={val => setValue('typeRefferalValue', val.floatValue)}
                                  thousandSeparator='.'
                                  decimalSeparator=','
                                  fullWidth
                                  color='error'
                                  error={get(errors, 'typeRefferalValue.message', '') === '' ? false : true}
                                />
                                {errors?.typeRefferalValue && (
                                  <FormHelperText sx={{ color: 'error.main' }}>
                                    <>{errors?.typeRefferalValue?.message}</>
                                  </FormHelperText>
                                )}
                              </Grid>
                            </>
                          )}
                        </Grid>
                      </AccordionDetails>
                    </Accordion>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      size='small'
                      {...register('periodeFrom', {
                        required: 'This is required.'
                      })}
                      defaultValue={dataDetailRaffles?.data?.periodeFrom}
                      onChange={(e: any) => setPeriodeFrom(e.target.value)}
                      id='datetime-local'
                      label='Periode From'
                      type='datetime-local'
                      fullWidth
                      InputLabelProps={{
                        shrink: true
                      }}
                      inputProps={{ min: moment().format('YYYY-MM-DD HH:mm') }}
                      color='error'
                      error={get(errors, 'periodeFrom.message', '') === '' ? false : true}
                      helperText={get(errors, 'periodeFrom.message', undefined)}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      size='small'
                      {...register('periodeTo', {
                        required: 'This is required.'
                      })}
                      disabled={!periodeFrom}
                      id='datetime-local'
                      label='Periode To'
                      type='datetime-local'
                      fullWidth
                      InputLabelProps={{
                        shrink: true
                      }}
                      defaultValue={dataDetailRaffles?.data?.periodeTo}
                      inputProps={{ min: moment(periodeFrom).format('YYYY-MM-DD HH:mm') }}
                      color='error'
                      error={get(errors, 'periodeTo.message', '') === '' ? false : true}
                      helperText={get(errors, 'periodeTo.message', undefined)}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Typography variant='body1'>Image</Typography>
                    <Dropzone setLinkImage={setLinkImage} linkImage={linkImage} disabled={false} />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      rows={4}
                      multiline
                      fullWidth
                      label='Description / How to Join'
                      placeholder='Enter Description / How to Join'
                      id='textarea-outlined-static'
                      {...register('description', {
                        required: 'This is required'
                      })}
                      InputLabelProps={{
                        shrink: true
                      }}
                      defaultValue={dataDetailRaffles?.data?.description}
                      color='error'
                      error={get(errors, 'description.message', '') === '' ? false : true}
                      helperText={get(errors, 'description.message', undefined)}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      rows={4}
                      multiline
                      fullWidth
                      label='Terms And Conditions'
                      placeholder='Enter Terms And Conditions'
                      id='textarea-outlined-static'
                      {...register('termsAndConditions', {
                        required: 'This is required'
                      })}
                      InputLabelProps={{
                        shrink: true
                      }}
                      defaultValue={dataDetailRaffles?.data?.termsAndConditions}
                      color='error'
                      error={get(errors, 'termsAndConditions.message', '') === '' ? false : true}
                      helperText={get(errors, 'termsAndConditions.message', undefined)}
                    />
                  </Grid>
                  {dataDetailRaffles?.data?.status !== 'DRAFT' && (
                    <Grid item xs={12}>
                      <Typography variant='body1'>Status</Typography>
                      <FormControl fullWidth>
                        <RadioGroup
                          aria-labelledby='demo-controlled-radio-buttons-group'
                          name='controlled-radio-buttons-group'
                          row
                          defaultValue={dataDetailRaffles?.data?.status}
                        >
                          <FormControlLabel
                            value={'REGISTRATION'}
                            control={
                              <Radio
                                size='small'
                                {...register('status', {
                                  required: 'This is required'
                                })}
                              />
                            }
                            label='Registrasion'
                          />
                          <FormControlLabel
                            value={'WAITING_RAFFLE'}
                            control={
                              <Radio
                                size='small'
                                {...register('status', {
                                  required: 'This is required'
                                })}
                              />
                            }
                            label='Waiting Raffle'
                          />
                          <FormControlLabel
                            value={'COMPLETED'}
                            control={
                              <Radio
                                size='small'
                                {...register('status', {
                                  required: 'This is required'
                                })}
                              />
                            }
                            label='Completed'
                          />
                        </RadioGroup>
                        {errors?.status && (
                          <FormHelperText sx={{ color: 'error.main' }}>
                            <>{errors?.status?.message}</>
                          </FormHelperText>
                        )}
                      </FormControl>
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
                  <Button
                    size='medium'
                    variant='contained'
                    disabled={mutation?.isLoading}
                    onClick={handleSubmit(val => onSubmit(val, ''))}
                  >
                    {dataDetailRaffles?.data?.status === 'DRAFT' ? 'Publish' : 'Save Changes'}
                  </Button>
                  <Button
                    size='medium'
                    color='secondary'
                    variant='outlined'
                    disabled={mutation?.isLoading}
                    onClick={() => {
                      reset({
                        programName: '',
                        brands: [],
                        isNewCustomer: null,
                        typeTransaction: '',
                        minTransaction: '',
                        isOldCustomer: null,
                        typeRefferal: '',
                        typeRefferalValue: '',
                        periodeFrom: '',
                        periodeTo: '',
                        imageUrl: '',
                        description: '',
                        termsAndConditions: '',
                        status: '',
                        giftIds: []
                      })
                      router.push(`/raffles`)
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
                  onClick={handleSubmit(val => onSubmit(val, 'DRAFT'))}
                  sx={{
                    display: `${dataDetailRaffles?.data?.status === 'DRAFT' ? 'block' : 'none'}`
                  }}
                >
                  Save As Draft
                </Button>
              </CardContent>
            </Card>
          </form>
          <Card sx={{ mt: '24px' }}>
            <Box sx={{ display: 'flex', my: '24px', px: '18px', justifyContent: 'space-between' }}>
              <Typography variant='h6'>Gift List</Typography>
              <Button color='primary' onClick={handleAddGift} variant='contained'>
                Add Gift
              </Button>
            </Box>
            <MaterialReactTable
              columns={columnsGift(handleOpenModalViewGift)}
              data={gifts ?? []}
              enableStickyHeader
              enableStickyFooter
              muiTableBodyRowProps={() => ({
                sx: {
                  backgroundColor: '#FFFFFF'
                }
              })}
              muiTableHeadRowProps={() => ({
                sx: {
                  backgroundColor: '#F5F5F7'
                }
              })}
              enableTopToolbar={false}
              autoResetPageIndex={false}
              enableRowOrdering
              enableSorting={false}
              initialState={{
                showColumnFilters: false,
                density: 'compact'
              }}
              muiTableBodyRowDragHandleProps={({ table }) => ({
                onDragEnd: () => {
                  const { draggingRow, hoveredRow } = table.getState()
                  if (hoveredRow && draggingRow) {
                    gifts.splice((hoveredRow as MRT_Row<IPropsGift>).index, 0, gifts.splice(draggingRow.index, 1)[0])
                    setGifts([...gifts])
                  }
                }
              })}
            />
            <ModalAddGift
              openModal={openModalGift}
              toggle={toggleModalGift}
              onSubmitAddGift={(val: any) => onSubmitAddGift(val)}
            />
            <ModalViewGift
              openModal={openModalViewGift}
              toggle={toggleModalViewGift}
              onDeleteGift={onDeleteGift}
              giftId={giftSelected}
            />
          </Card>
          {dataDetailRaffles?.data?.status !== 'DRAFT' && (
            <>
              <Card sx={{ mt: '24px' }}>
                <CardHeader title='Customer List' />
                <MaterialReactTable
                  columns={columnsCust}
                  data={dataCustomerList?.data ?? []}
                  enableStickyHeader
                  enableStickyFooter
                  muiTableBodyRowProps={() => ({
                    sx: {
                      backgroundColor: '#FFFFFF'
                    }
                  })}
                  muiTableHeadRowProps={() => ({
                    sx: {
                      backgroundColor: '#F5F5F7'
                    }
                  })}
                  initialState={{
                    showColumnFilters: false,
                    density: 'compact'
                  }}
                  enableSorting={false}
                  enableTopToolbar={false}
                  // onColumnFiltersChange={setColumnFilters}
                  // onGlobalFilterChange={handleChangeSearch}
                  // onPaginationChange={handleChangePagination}
                  // onSortingChange={setSorting}
                  positionToolbarAlertBanner='bottom'
                  rowCount={dataCustomerList?.total ?? 0}
                  // state={{
                  //   columnFilters,
                  //   globalFilter,
                  //   isLoading,
                  //   pagination,
                  //   showAlertBanner: isError,
                  //   showProgressBars: isFetching,
                  //   sorting
                  // }}
                  muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
                />
              </Card>
              <Card sx={{ mt: '24px', display: dataDetailRaffles?.data?.status === 'COMPLETED' ? 'block' : 'none' }}>
                <CardHeader title='Winner List' />
                <MaterialReactTable
                  columns={columnsWinner(handleOpenModalPhotos, handleOpenModalVerification)}
                  data={dataWinnerList?.data ?? []}
                  enableStickyHeader
                  enableStickyFooter
                  muiTableBodyRowProps={() => ({
                    sx: {
                      backgroundColor: '#FFFFFF'
                    }
                  })}
                  muiTableHeadRowProps={() => ({
                    sx: {
                      backgroundColor: '#F5F5F7'
                    }
                  })}
                  initialState={{
                    showColumnFilters: false,
                    density: 'compact'
                  }}
                  enableSorting={false}
                  enableTopToolbar={false}
                  // onColumnFiltersChange={setColumnFiltersWinner}
                  // onGlobalFilterChange={handleChangeSearchWinner}
                  // onPaginationChange={handleChangePaginationWinner}
                  // onSortingChange={setSortingWinner}
                  positionToolbarAlertBanner='bottom'
                  rowCount={dataWinnerList?.total ?? 0}
                  // state={{
                  //   columnFiltersWinner,
                  //   globalFilterWinner,
                  //   isLoadingWinner,
                  //   paginationWinner,
                  //   showAlertBanner: isErrorWinner,
                  //   showProgressBars: isFetchingWinner,
                  //   sortingWinner
                  // }}
                  muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
                />
                <ModalUpload
                  openModal={openModalPhotos}
                  toggle={toggleModalPhotos}
                  setLinkImage={setLinkImageWinner}
                  linkImage={linkImageWinner}
                  // onSubmitAddTask={(val: any) => onSubmitAddTask(val)}
                />
                <ModalSendOTP
                  openModal={openModalVerification}
                  toggle={toggleModalVerification}
                  // onSubmitAddGift={(val: any) => onSubmitAddGift(val)}
                />
              </Card>
            </>
          )}
        </>
      )
    }
  }, [
    dataDetailRaffles?.data,
    register,
    errors,
    dataOptionsBrands,
    isNewCustomer,
    stateWatch.minTransaction,
    stateWatch.typeRefferalValue,
    stateWatch?.brands,
    isOldCustomer,
    periodeFrom,
    linkImage,
    mutation?.isLoading,
    handleSubmit,
    handleAddGift,
    handleOpenModalViewGift,
    gifts,
    openModalGift,
    toggleModalGift,
    openModalViewGift,
    toggleModalViewGift,
    onDeleteGift,
    giftSelected,
    dataCustomerList?.data,
    dataCustomerList?.total,
    handleChangeSearch,
    handleChangePagination,
    columnFilters,
    globalFilter,
    isLoading,
    pagination,
    isError,
    isFetching,
    sorting,
    handleOpenModalPhotos,
    handleOpenModalVerification,
    dataWinnerList?.data,
    dataWinnerList?.total,
    handleChangeSearchWinner,
    handleChangePaginationWinner,
    columnFiltersWinner,
    globalFilterWinner,
    isLoadingWinner,
    paginationWinner,
    isErrorWinner,
    isFetchingWinner,
    sortingWinner,
    openModalPhotos,
    toggleModalPhotos,
    linkImageWinner,
    openModalVerification,
    toggleModalVerification,
    onChangeBrands,
    filter,
    setValue,
    onSubmit,
    reset,
    router,
    onSubmitAddGift,
    dataListBrand
  ])

  const RenderMain = useMemo(() => {
    return <>{RenderForm}</>
  }, [RenderForm])
  return RenderMain
}

export default EditRaffles
