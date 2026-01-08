import React, { useCallback, useMemo, useState, useEffect } from 'react'
import {
  Card,
  CardHeader,
  CardContent,
  Grid,
  TextField,
  Button,
  Box,
  FormHelperText,
  Autocomplete
} from '@mui/material'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/router'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import Typography from '@mui/material/Typography'
import Breadcrumbs from '@mui/material/Breadcrumbs'
import Link from '@mui/material/Link'
import { IPropsVoucherBundle, IPropsBundle } from 'src/types'
import { useAddVoucherBundle, useGetListVoucherCode } from 'src/hook'
import { get, isEmpty, toString } from 'lodash'
import MaterialReactTable, { MRT_Row } from 'material-react-table'
import columns from './columnBundle'
import { ModalAddVoucherBundling, ModalDeleteBundle, ModalViewVoucherBundle } from 'src/components'
import * as Utils from '@backoffice/utils'
import { NumericFormat } from 'react-number-format'

const excludeDaysOptions = [
  { label: 'Monday', value: '1' },
  { label: 'Tuesday', value: '2' },
  { label: 'Wednesday', value: '3' },
  { label: 'Thursday', value: '4' },
  { label: 'Friday', value: '5' },
  { label: 'Saturday', value: '6' },
  { label: 'Sunday', value: '7' }
]

export function AddVoucherBundle() {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const mutation = useAddVoucherBundle()
  const [openModalVoucherBundle, setOpenModalVoucherBundle] = useState<boolean>(false)
  const toggleModalVoucherBundle = useCallback(() => {
    setOpenModalVoucherBundle(!openModalVoucherBundle)
  }, [openModalVoucherBundle])
  const { data: listVoucherCode } = useGetListVoucherCode()
  const [bundleSelected, setBundleSelected] = useState<MRT_Row<IPropsBundle>>()
  const [bundleSelectedDineIn, setBundleSelectedDineIn] = useState<MRT_Row<IPropsBundle>>()
  const [bundles, setBundles] = useState<any>(() => [])
  const [bundlesDelivery, setBundlesDelivery] = useState<any>(() => [])
  const [bundlesDineIn, setBundlesDineIn] = useState<any>(() => [])
  const [dataDeleteDelivery, setDataDeleteDelivery] = useState<any>()
  const [dataDelete, setDataDelete] = useState<any>()
  const [dataOptions, setDataOptions] = useState<any>([])
  const [dataDeleteDineIn, setDataDeleteDineIn] = useState<any>()
  const [openModalViewBundle, setOpenModalViewBundle] = useState<boolean>(false)
  const toggleModalViewBundle = useCallback(() => {
    setOpenModalViewBundle(!openModalViewBundle)
  }, [openModalViewBundle])
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)
  const toggleModalDelete = useCallback(() => {
    setOpenModalDelete(!openModalDelete)
  }, [openModalDelete])
  const [excludeValue, setExcludeValue] = useState<any>([])
  const [dataFrom, setDataFrom] = useState<any>([])

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors }
  } = useForm<IPropsVoucherBundle>({
    defaultValues: {
      bundleName: null,
      dineInVouchers: null,
      deliveryVouchers: null,
      eligileInDays: null,
      excludeDaysOfWeeks: null,
      status: null
    }
  })

  useEffect(() => {
    const voucher = []
    if (!isEmpty(listVoucherCode)) {
      for (let key1 in listVoucherCode) {
        voucher.push(listVoucherCode[key1])
      }
    }
    setDataOptions(voucher)
  }, [listVoucherCode])

  const handleAddVoucherBundle = useCallback(() => {
    toggleModalVoucherBundle()
  }, [toggleModalVoucherBundle])

  const handleOpenModalViewVoucherBundleDineIn = useCallback(
    (row: MRT_Row<IPropsBundle>) => {
      setBundleSelectedDineIn(row)
      setDataFrom('DINE_IN')
      toggleModalViewBundle()
    },
    [toggleModalViewBundle]
  )

  const handleOpenModalViewVoucherBundle = useCallback(
    (row: MRT_Row<IPropsBundle>) => {
      setBundleSelected(row)
      setDataFrom('DELIVERY')
      toggleModalViewBundle()
    },
    [toggleModalViewBundle]
  )

  const onSubmitAddBundle = useCallback(
    (val: any) => {
      if (val?.voucherId !== null) {
        if (val?.transactionType === 'DINE_IN') {
          setBundlesDineIn((prev: IPropsBundle[]) => [...prev, val])
        } else {
          setBundlesDelivery((prev: IPropsBundle[]) => [...prev, val])
        }
        setBundles((prev: IPropsBundle[]) => [...prev, val])
        toggleModalVoucherBundle()
      }
    },
    [toggleModalVoucherBundle]
  )

  const onSubmitEditBundle = useCallback(
    (val: any) => {
      if (
        bundles[
          bundles?.findIndex((e: any) => e?.voucherId === bundleSelectedDineIn?.original?.voucherId) ??
            bundles?.findIndex((e: any) => e?.voucherId === bundleSelected?.original?.voucherId)
        ]
      )
        bundles[
          bundles?.findIndex((e: any) => e?.voucherId === bundleSelectedDineIn?.original?.voucherId) ??
            bundles?.findIndex((e: any) => e?.voucherId === bundleSelected?.original?.voucherId)
        ] = val
      setBundles([...bundles])
      if (val?.transactionType === 'DINE_IN') {
        if (bundleSelectedDineIn?.original?.transactionType === 'DINE_IN' && dataFrom === 'DINE_IN') {
          bundlesDineIn[bundleSelectedDineIn?.index as any] = val
          if (
            bundles?.find((e: { voucherId: string }) => e?.voucherId === bundleSelectedDineIn?.original?.voucherId) ===
            undefined
          ) {
            bundles[bundles?.findIndex((e: any) => e?.voucherId === bundleSelectedDineIn?.original?.voucherId)] = val
            setBundles([...bundles])
          }
          setBundlesDineIn([...bundlesDineIn])
        } else {
          bundles[bundles?.findIndex((e: any) => e?.voucherId === bundleSelected?.original?.voucherId)] = val
          setBundles([...bundles])
          setBundlesDineIn([...bundlesDineIn, val])
          bundlesDelivery.splice(
            bundlesDelivery?.findIndex(
              (e: { voucherId: string }) => e?.voucherId === bundleSelected?.original?.voucherId
            ),
            1
          )
          setBundlesDelivery([...bundlesDelivery])
        }
      } else if (val?.transactionType === 'DELIVERY') {
        if (bundleSelectedDineIn?.original?.transactionType === 'DINE_IN' && dataFrom === 'DINE_IN') {
          bundles[bundles?.findIndex((e: any) => e?.voucherId === bundleSelectedDineIn?.original?.voucherId)] = val
          setBundles([...bundles])
          setBundlesDelivery([...bundlesDelivery, val])
          bundlesDineIn.splice(
            bundlesDineIn?.findIndex(
              (e: { voucherId: string }) => e?.voucherId === bundleSelectedDineIn?.original?.voucherId
            ),
            1
          )
          if (
            bundles?.find((e: { voucherId: string }) => e?.voucherId === bundleSelectedDineIn?.original?.voucherId) ===
            undefined
          ) {
            setDataOptions([bundleSelectedDineIn?.original, ...dataOptions])
          }
          setBundlesDineIn([...bundlesDineIn])
        } else {
          bundles[bundles?.findIndex((e: any) => e?.voucherId === bundleSelected?.original?.voucherId)] = val
          setBundles([...bundles])
          bundlesDelivery[bundleSelected?.index as any] = val
          setBundlesDelivery([...bundlesDelivery])
        }
      }
      toggleModalViewBundle()
    },
    [
      toggleModalViewBundle,
      dataOptions,
      dataFrom,
      bundles,
      bundleSelected?.index,
      bundleSelectedDineIn?.index,
      bundleSelectedDineIn?.original?.voucherId,
      bundleSelected?.original?.voucherId,
      bundlesDelivery,
      bundlesDineIn
    ]
  )

  const handleOpenModalDelete = useCallback(
    (row: MRT_Row<IPropsBundle>) => {
      setDataDeleteDelivery(row)
      setDataDelete(row)
      toggleModalDelete()
    },
    [toggleModalDelete]
  )

  const handleOpenModalDeleteDineIn = useCallback(
    (row: MRT_Row<IPropsBundle>) => {
      setDataDeleteDineIn(row)
      setDataDelete(row)
      toggleModalDelete()
    },
    [toggleModalDelete]
  )

  const onSubmitDelete = useCallback(() => {
    if (dataDeleteDineIn !== undefined) {
      bundlesDineIn.splice(dataDeleteDineIn?.index, 1)
      setBundlesDineIn([...bundlesDineIn])
      setDataDeleteDineIn(undefined)
      setDataDeleteDelivery(undefined)
      dispatch(
        Utils.utilActions.UtilsShowAlert({
          type: 'success',
          msg: 'Success Delete Voucher Bundle'
        })
      )
    } else if (dataDeleteDelivery !== undefined) {
      bundlesDelivery.splice(dataDeleteDelivery?.index, 1)
      setBundlesDelivery([...bundlesDelivery])
      setDataDeleteDineIn(undefined)
      setDataDeleteDelivery(undefined)
      dispatch(
        Utils.utilActions.UtilsShowAlert({
          type: 'success',
          msg: 'Success Delete Voucher Bundle'
        })
      )
    }
    bundles.splice(dataDelete?.index, 1)
    setBundles([...bundles])
    setDataDelete(undefined)
    toggleModalDelete()
  }, [
    bundlesDelivery,
    bundles,
    dataDelete,
    bundlesDineIn,
    dispatch,
    dataDeleteDelivery,
    dataDeleteDineIn,
    toggleModalDelete
  ])

  const onChangeExclude = useCallback(
    (values: any) => {
      setExcludeValue(values?.map((e: any) => e))
      setValue('excludeDaysOfWeeks', values.length ? values?.map((e: any) => e?.value) : [])
    },
    [setValue]
  )

  const onSubmit = useCallback(
    (val: IPropsVoucherBundle, status: string) => {
      try {
        if (bundlesDineIn?.length < 1 && bundlesDelivery?.length < 1) {
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Minimal 1 Voucher Bundle Dine In and Delivery'
            })
          )
          return
        }
        mutation.mutate(
          {
            bundleName: val.bundleName,
            dineInVouchers: bundlesDineIn,
            deliveryVouchers: bundlesDelivery,
            excludeDaysOfWeeks: val.excludeDaysOfWeeks ? toString(val.excludeDaysOfWeeks).replace(/,/g, '') : null,
            eligileInDays: val.eligileInDays,
            status: status
          },
          {
            onSuccess(data: any) {
              if (data) {
                router.push(`/bundle-voucher`)
                reset({
                  bundleName: null,
                  dineInVouchers: null,
                  deliveryVouchers: null,
                  eligileInDays: null,
                  excludeDaysOfWeeks: null,
                  status: null
                })
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Add Voucher Bundle'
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
    [dispatch, mutation, reset, router, bundlesDelivery, bundlesDineIn]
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
          <Link underline='hover' color='inherit' href='/en/bundle-voucher'>
            Voucher Bundle
          </Link>
          <Typography color='text.primary'>Add Voucher Bundle</Typography>
        </Breadcrumbs>
        <form>
          <Card sx={{ marginTop: 5 }}>
            <CardHeader title='Add Voucher Bundle' />
            <CardContent>
              <Grid container spacing={5}>
                <Grid item xs={12}>
                  <TextField
                    size='small'
                    className='form-control'
                    label='Voucher Bundle Name'
                    fullWidth
                    id='outlined-search'
                    placeholder='Enter Voucher Bundle Name'
                    {...register('bundleName', {
                      required: 'This is required'
                    })}
                    color='error'
                    error={get(errors, 'bundleName.message', '') === '' ? false : true}
                  />
                  {errors.bundleName && (
                    <FormHelperText sx={{ color: 'error.main' }}>{errors.bundleName.message}</FormHelperText>
                  )}
                </Grid>
                <Grid item xs={12} md={6}>
                  <Autocomplete
                    disablePortal
                    id='combo-box-demo'
                    multiple
                    options={excludeDaysOptions || []}
                    getOptionLabel={(options: any) => options.label}
                    onChange={(e, values) => onChangeExclude(values)}
                    sx={{ width: '100%' }}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Choose Exclude Days'
                        size='small'
                        color='error'
                        label='Exclude Days'
                        error={get(errors, 'excludeDaysOfWeeks.message', '') === '' ? false : true}
                      />
                    )}
                  />
                  {errors?.excludeDaysOfWeeks && (
                    <FormHelperText sx={{ color: 'error.main' }}>
                      <>{errors?.excludeDaysOfWeeks?.message}</>
                    </FormHelperText>
                  )}
                </Grid>
                <Grid item xs={12} md={6}>
                  <NumericFormat
                    size='small'
                    className='form-control'
                    fullWidth
                    customInput={TextField}
                    label='Valid Days'
                    placeholder='Enter Valid Days'
                    thousandSeparator='.'
                    decimalSeparator=','
                    onValueChange={val => setValue('eligileInDays', val.floatValue)}
                    {...register('eligileInDays', {
                      required: 'This is required'
                    })}
                    color='error'
                    error={get(errors, 'eligileInDays.message', '') === '' ? false : true}
                  />
                  {errors?.eligileInDays && (
                    <FormHelperText sx={{ color: 'error.main' }}>
                      <>{errors?.eligileInDays?.message}</>
                    </FormHelperText>
                  )}
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </form>
        <Card sx={{ mt: '24px' }}>
          <Box sx={{ display: 'flex', my: '24px', px: '18px', justifyContent: 'space-between' }}>
            <Typography variant='h6'></Typography>
            <Button color='primary' onClick={handleAddVoucherBundle} variant='contained'>
              Add Voucher Bundling
            </Button>
          </Box>
          {bundlesDineIn?.length > 0 && (
            <MaterialReactTable
              columns={columns(handleOpenModalViewVoucherBundleDineIn, handleOpenModalDeleteDineIn, false)}
              data={bundlesDineIn ?? []}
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
              enablePagination={false}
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
                    bundlesDineIn.splice(
                      (hoveredRow as MRT_Row<IPropsVoucherBundle>).index,
                      0,
                      bundlesDineIn.splice(draggingRow.index, 1)[0]
                    )
                    setBundlesDineIn([...bundlesDineIn])
                  }
                }
              })}
            />
          )}
          {bundlesDelivery?.length > 0 && (
            <MaterialReactTable
              columns={columns(handleOpenModalViewVoucherBundle, handleOpenModalDelete, false)}
              data={bundlesDelivery ?? []}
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
              enablePagination={false}
              initialState={{
                showColumnFilters: false,
                density: 'compact'
              }}
              muiTableBodyRowDragHandleProps={({ table }) => ({
                onDragEnd: () => {
                  const { draggingRow, hoveredRow } = table.getState()
                  if (hoveredRow && draggingRow) {
                    bundlesDelivery.splice(
                      (hoveredRow as MRT_Row<IPropsVoucherBundle>).index,
                      0,
                      bundlesDelivery.splice(draggingRow.index, 1)[0]
                    )
                    setBundlesDelivery([...bundlesDelivery])
                  }
                }
              })}
            />
          )}
          {bundlesDelivery?.length === 0 && bundlesDineIn?.length === 0 && (
            <MaterialReactTable
              columns={columns(handleOpenModalViewVoucherBundle, handleOpenModalDelete, false)}
              data={[]}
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
              enablePagination={false}
              initialState={{
                showColumnFilters: false,
                density: 'compact'
              }}
              muiTableBodyRowDragHandleProps={({ table }) => ({
                onDragEnd: () => {
                  const { draggingRow, hoveredRow } = table.getState()
                  if (hoveredRow && draggingRow) {
                    bundles.splice(
                      (hoveredRow as MRT_Row<IPropsVoucherBundle>).index,
                      0,
                      bundles.splice(draggingRow.index, 1)[0]
                    )
                    setBundles([...bundles])
                  }
                }
              })}
            />
          )}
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
                onClick={handleSubmit(val => onSubmit(val, 'ACTIVE'))}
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
                    bundleName: null,
                    dineInVouchers: null,
                    deliveryVouchers: null,
                    eligileInDays: null,
                    excludeDaysOfWeeks: null,
                    status: null
                  })
                  router.push(`/bundle-voucher`)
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
        <ModalAddVoucherBundling
          openModal={openModalVoucherBundle}
          toggle={toggleModalVoucherBundle}
          onSubmitAddBundle={(val: any) => onSubmitAddBundle(val)}
          bundles={bundles}
          dataOptions={dataOptions}
        />
        <ModalViewVoucherBundle
          openModal={openModalViewBundle}
          toggle={toggleModalViewBundle}
          onSubmitEditBundle={(val: any) => onSubmitEditBundle(val)}
          data={dataFrom === 'DELIVERY' ? bundleSelected : bundleSelectedDineIn}
          bundles={bundles}
          dataOptions={dataOptions}
        />
        <ModalDeleteBundle openModal={openModalDelete} toggle={toggleModalDelete} onSubmitDelete={onSubmitDelete} />
      </>
    )
  }, [
    register,
    bundles,
    dataOptions,
    dataFrom,
    handleOpenModalDelete,
    openModalDelete,
    onChangeExclude,
    bundleSelectedDineIn,
    bundlesDelivery,
    bundlesDineIn,
    toggleModalDelete,
    onSubmitDelete,
    errors,
    setValue,
    bundleSelected,
    openModalViewBundle,
    handleOpenModalDeleteDineIn,
    handleOpenModalViewVoucherBundleDineIn,
    toggleModalViewBundle,
    onSubmitEditBundle,
    handleOpenModalViewVoucherBundle,
    handleAddVoucherBundle,
    onSubmitAddBundle,
    handleSubmit,
    mutation?.isLoading,
    openModalVoucherBundle,
    toggleModalVoucherBundle,
    onSubmit,
    reset,
    router
  ])

  const RenderMain = useMemo(() => {
    return <>{RenderForm}</>
  }, [RenderForm])
  return RenderMain
}

export default AddVoucherBundle
