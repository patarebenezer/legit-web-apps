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
  FormHelperText
} from '@mui/material'
import * as Utils from '@backoffice/utils'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/router'
import MaterialReactTable, { MRT_Row } from 'material-react-table'
import { get } from 'lodash'
import columns from './columnGift'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { IPropsDorprize, IPropsGift } from 'src/types'
import { ExpandMore } from '@mui/icons-material'
import { NumericFormat } from 'react-number-format'
import moment from 'moment'
import { Dropzone, ModalAddGift, ModalViewGift } from 'src/components'
import { useAddRaffles, useGetlistBrand, useDeleteGift } from 'src/hook'
import Typography from '@mui/material/Typography'
import Breadcrumbs from '@mui/material/Breadcrumbs'
import Link from '@mui/material/Link'
import { isEmpty } from 'lodash'

const typeTransactionOptions: { label: string; value: string }[] = [
  { label: 'First Transaction', value: 'FIRST_TRANSACTION' }
  // { label: 'Refferal', value: 'REFFERAL' }
]

const typeTransactionOldOptions: { label: string; value: string }[] = [
  // { label: 'First Transaction', value: 'FIRST_TRANSACTION' }
  { label: 'Refferal', value: 'REFFERAL' }
]

export function AddRaffles() {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const { data: listBrands } = useGetlistBrand()
  const filter = createFilterOptions()
  const mutation = useAddRaffles()
  const mutationDelete = useDeleteGift()
  const [linkImage, setLinkImage] = useState<any>(null)
  const [periodeFrom, setPeriodeFrom] = useState<any>('')
  const [isNewCustomer, setIsNewCustomer] = useState<boolean>(true)
  const [isOldCustomer, setIsOldCustomer] = useState<boolean>(false)
  const [giftSelected, setGiftSelected] = useState<MRT_Row<IPropsGift>>()
  const [gifts, setGifts] = useState<any>(() => [])
  const [dataSelected, setDataSelected] = useState<string>('-99')
  const [openModalGift, setOpenModalGift] = useState<boolean>(false)
  const toggleModalGift = useCallback(() => {
    setOpenModalGift(!openModalGift)
  }, [openModalGift])
  const [dataListBrand, setDataListBrand] = useState<any>([])
  const [openModalViewGift, setOpenModalViewGift] = useState<boolean>(false)
  const toggleModalViewGift = useCallback(() => {
    setOpenModalViewGift(!openModalViewGift)
    setDataSelected('-99')
  }, [openModalViewGift])
  const [dataOptionsBrands, setDataOptionsBrands] = useState<any>([])

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors }
  } = useForm<IPropsDorprize>({
    defaultValues: {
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
    }
  })

  const stateWatch = watch()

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

  const handleOpenModalViewGift = useCallback(
    (row: MRT_Row<IPropsGift>) => {
      setGiftSelected(row)
      toggleModalViewGift()
    },
    [toggleModalViewGift]
  )

  const onSubmitAddGift = useCallback(
    (val: any) => {
      setGifts((prev: IPropsGift[]) => [...prev, val])
      toggleModalGift()
    },
    [toggleModalGift]
  )

  const onDeleteGift = useCallback(() => {
    try {
      mutationDelete.mutate(
        {
          giftId: giftSelected?.original?.id
        },
        {
          onSuccess(data: any) {
            if (data) {
              gifts.splice(giftSelected?.index, 1)
              setGifts([...gifts])
              toggleModalViewGift()
              //set notif success and middleware listen this event
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Success Delete gift'
                })
              )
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
  }, [dispatch, giftSelected, gifts, mutationDelete, toggleModalViewGift])

  const onSubmit = useCallback(
    (val: IPropsDorprize, status: string) => {
      const typeTrans = typeTransactionOptions.find((x: any) => x?.label === val.typeTransaction)
      const typeOldTrans = typeTransactionOldOptions.find((x: any) => x?.label === val.typeRefferal)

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
      } else if (val.brands.length === 0) {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Brand Required'
          })
        )
      } else {
        try {
          mutation.mutate(
            {
              programName: val.programName,
              brands: val.brands.length === listBrands?.data?.length ? [] : val.brands ?? [],
              isNewCustomer: isNewCustomer,
              typeTransaction: val.typeTransaction ? typeTrans?.value : null,
              minTransaction: val.minTransaction,
              isOldCustomer: isOldCustomer,
              typeRefferal: val.typeRefferal ? typeOldTrans?.value : null,
              typeRefferalValue: val.typeRefferalValue,
              periodeFrom: moment(val?.periodeFrom).format('YYYY-MM-DD HH:mm:ss'),
              periodeTo: moment(val.periodeTo).format('YYYY-MM-DD HH:mm:ss'),
              imageUrl: linkImage?.data?.data?.link ?? null,
              description: val.description,
              termsAndConditions: val.termsAndConditions,
              status,
              giftIds: gifts.map((e: IPropsGift) => e?.id)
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
                  setDataListBrand([])
                  //set notif success and middleware listen this event
                  dispatch(
                    Utils.utilActions.UtilsShowAlert({
                      type: 'success',
                      msg: 'Success Add Raffles'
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
    [gifts, isNewCustomer, isOldCustomer, dispatch, linkImage, listBrands?.data, mutation, reset, router]
  )

  const RenderForm = useMemo(() => {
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
          <Typography color='text.primary'>Add Raffles</Typography>
        </Breadcrumbs>
        <form>
          <Card sx={{ marginTop: 5 }}>
            <CardHeader title='Add Raffles' />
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
                    value={dataOptionsBrands?.filter((_e: { brandId: number }) =>
                      dataListBrand?.find((_f: { brandId: number }) => _f?.brandId === _e?.brandId)
                    )}
                    onChange={(e, values) => onChangeBrands(values)}
                    getOptionLabel={(options: any) => options.brandName || options}
                    fullWidth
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
                                defaultChecked={isNewCustomer}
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
                                renderInput={params => (
                                  <TextField
                                    {...params}
                                    {...register('typeTransaction', {
                                      required: isNewCustomer && 'This is required.'
                                    })}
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
                                {...register('minTransaction', {
                                  required: isNewCustomer && 'This Is Required'
                                })}
                                value={stateWatch.minTransaction}
                                placeholder='Minimal Transaction'
                                customInput={TextField}
                                onValueChange={val => setValue('minTransaction', val.floatValue)}
                                thousandSeparator='.'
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
                                defaultChecked={isOldCustomer}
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
                                renderInput={params => (
                                  <TextField
                                    {...params}
                                    {...register('typeRefferal', {
                                      required: isOldCustomer && 'This is required.'
                                    })}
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
                                {...register('typeRefferalValue', {
                                  required: isOldCustomer && 'This Is Required'
                                })}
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
                    color='error'
                    error={get(errors, 'termsAndConditions.message', '') === '' ? false : true}
                    helperText={get(errors, 'termsAndConditions.message', undefined)}
                  />
                </Grid>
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
                  onClick={handleSubmit(val => onSubmit(val, 'REGISTRATION'))}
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
                    setDataListBrand([])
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
            columns={columns(handleOpenModalViewGift)}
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
          {giftSelected !== undefined && (
            <ModalViewGift
              openModal={openModalViewGift}
              toggle={toggleModalViewGift}
              onDeleteGift={onDeleteGift}
              giftId={giftSelected}
            />
          )}
        </Card>
      </>
    )
  }, [
    register,
    errors,
    dataListBrand,
    stateWatch?.brands,
    isNewCustomer,
    stateWatch.minTransaction,
    stateWatch.typeRefferalValue,
    isOldCustomer,
    periodeFrom,
    linkImage,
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
    setValue,
    onSubmit,
    reset,
    router,
    onChangeBrands,
    mutation?.isLoading,
    onSubmitAddGift,
    dataOptionsBrands
  ])

  const RenderMain = useMemo(() => {
    return <>{RenderForm}</>
  }, [RenderForm])
  return RenderMain
}

export default AddRaffles
