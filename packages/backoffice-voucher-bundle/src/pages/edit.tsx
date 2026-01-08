import React, { useCallback, useMemo, useState, useEffect, useContext } from 'react'
import {
  Card,
  CardHeader,
  CardContent,
  Grid,
  TextField,
  Button,
  Box,
  FormHelperText,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
  Autocomplete
} from '@mui/material'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/router'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import Typography from '@mui/material/Typography'
import Breadcrumbs from '@mui/material/Breadcrumbs'
import Link from '@mui/material/Link'
import { IPropsVoucherBundle, IPropsBundle } from 'src/types'
import { useGetDetailVoucherBundle, useGetListVoucherCode, useGetListBundle, useUpdateVoucherBundle } from 'src/hook'
import { get, isEmpty, toString } from 'lodash'
import MaterialReactTable, { MRT_Row } from 'material-react-table'
import columns from './columnBundle'
import { ModalAddVoucherBundling, ModalDeleteBundle, ModalViewVoucherBundle } from 'src/components'
import * as Utils from '@backoffice/utils'
import { NumericFormat } from 'react-number-format'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'

type IProps = {
  voucherId: string
  status: string
}

const excludeDaysOptions = [
  { label: 'Monday', value: '1' },
  { label: 'Tuesday', value: '2' },
  { label: 'Wednesday', value: '3' },
  { label: 'Thursday', value: '4' },
  { label: 'Friday', value: '5' },
  { label: 'Saturday', value: '6' },
  { label: 'Sunday', value: '7' }
]

const style = {
  '& .MuiInputBase-input.Mui-disabled': {
    WebkitTextFillColor: '#9A9CB2'
  },
  '& .MuiFormLabel-root.Mui-disabled': {
    color: '#9A9CB2'
  },
  '.css-1ba5g7k-MuiButtonBase-root-MuiChip-root.Mui-disabled': {
    opacity: '0.70'
  },
  '&, &.Mui-checked': {
    color: '#9A9CB2'
  },
  '.css-1yrgrg7-MuiFormControlLabel-root .MuiFormControlLabel-label.Mui-disabled': {
    WebkitTextFillColor: '#9A9CB2',
    color: '#9A9CB2'
  }
}

export function EditVoucherBundle(props: IProps) {
  const { voucherId, status } = props
  const router = useRouter()
  const ability = useContext(AbilityContext)
  const dispatch = useAppDispatch()
  const mutation = useUpdateVoucherBundle({ voucherId })
  const dataTable = useGetListBundle({
    bundleId: voucherId
  })
  const { data: listVoucherCode } = useGetListVoucherCode()
  const { data } = dataTable
  const { data: dataDetailVoucherBundle } = useGetDetailVoucherBundle({ voucherId })
  const [openModalVoucherBundle, setOpenModalVoucherBundle] = useState<boolean>(false)
  const toggleModalVoucherBundle = useCallback(() => {
    setOpenModalVoucherBundle(!openModalVoucherBundle)
  }, [openModalVoucherBundle])
  const [bundleSelected, setBundleSelected] = useState<MRT_Row<IPropsBundle>>()
  const [bundleSelectedDineIn, setBundleSelectedDineIn] = useState<MRT_Row<IPropsBundle>>()
  const [bundles, setBundles] = useState<any>(() => [])
  const [bundlesDelivery, setBundlesDelivery] = useState<any>(() => [])
  const [bundlesDineIn, setBundlesDineIn] = useState<any>(() => [])
  const [openModalViewBundle, setOpenModalViewBundle] = useState<boolean>(false)
  const toggleModalViewBundle = useCallback(() => {
    setOpenModalViewBundle(!openModalViewBundle)
  }, [openModalViewBundle])
  const [openModalDelete, setOpenModalDelete] = useState<boolean>(false)
  const toggleModalDelete = useCallback(() => {
    setOpenModalDelete(!openModalDelete)
  }, [openModalDelete])
  const [dataDeleteDelivery, setDataDeleteDelivery] = useState<any>()
  const [dataDelete, setDataDelete] = useState<any>()
  const [dataDeleteDineIn, setDataDeleteDineIn] = useState<any>()
  const [dataOptions, setDataOptions] = useState<any>([])
  const [excludeValue, setExcludeValue] = useState<any>([])
  const [dataFrom, setDataFrom] = useState<any>([])

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors }
  } = useForm<IPropsVoucherBundle>()

  useEffect(() => {
    if (!isEmpty(dataDetailVoucherBundle?.data) && !isEmpty(data)) {
      setValue('bundleName', dataDetailVoucherBundle?.data?.voucherBundleName)
      setValue('dineInVouchers', dataDetailVoucherBundle?.data?.dineInVouchers)
      setValue('deliveryVouchers', dataDetailVoucherBundle?.data?.deliveryVouchers)
      setValue('eligileInDays', dataDetailVoucherBundle?.data?.eligileInDays)
      setValue('excludeDaysOfWeeks', dataDetailVoucherBundle?.data?.excludeDaysOfWeeks)
      setExcludeValue(
        dataDetailVoucherBundle?.data?.excludeDaysOfWeeks?.map((e: any) =>
          excludeDaysOptions?.find((f: any) => e === f?.value)
        )
      )
      setValue('status', status)
      setBundlesDelivery(data?.deliveryVouchers)
      setBundlesDineIn(data?.dineInVouchers)
      setBundles([...data?.dineInVouchers, ...data?.deliveryVouchers])
      return
    }
  }, [dataDetailVoucherBundle?.data, setValue, status, data?.deliveryVouchers, data?.dineInVouchers])

  useEffect(() => {
    const voucher = []
    if (!isEmpty(listVoucherCode)) {
      for (let key1 in listVoucherCode) {
        voucher.push(listVoucherCode[key1])
      }
    }
    setDataOptions(voucher)
  }, [listVoucherCode])

  const watchState = watch()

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

  const handleOpenModalDeleteDineIn = useCallback(
    (row: MRT_Row<IPropsBundle>) => {
      setDataDeleteDineIn(row)
      setDataDelete(row)
      toggleModalDelete()
    },
    [toggleModalDelete]
  )

  const handleOpenModalDelete = useCallback(
    (row: MRT_Row<IPropsBundle>) => {
      setDataDeleteDelivery(row)
      setDataDelete(row)
      toggleModalDelete()
    },
    [toggleModalDelete]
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
            setDataOptions([...new Set([bundleSelectedDineIn?.original, ...dataOptions])])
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
          if (
            bundles?.find((e: { voucherId: string }) => e?.voucherId === bundleSelected?.original?.voucherId) ===
            undefined
          ) {
            setDataOptions([...new Set([bundleSelected?.original, ...dataOptions])])
          }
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
            setDataOptions([...new Set([bundleSelectedDineIn?.original, ...dataOptions])])
          }
          setBundlesDineIn([...bundlesDineIn])
        } else {
          bundles[bundles?.findIndex((e: any) => e?.voucherId === bundleSelected?.original?.voucherId)] = val
          setBundles([...bundles])
          bundlesDelivery[bundleSelected?.index as any] = val
          if (
            bundles?.find((e: { voucherId: string }) => e?.voucherId === bundleSelected?.original?.voucherId) ===
            undefined
          ) {
            setDataOptions([...new Set([bundleSelected?.original, ...dataOptions])])
          }
          setBundlesDelivery([...bundlesDelivery])
        }
      }
      toggleModalViewBundle()
    },
    [
      bundles,
      toggleModalViewBundle,
      bundleSelectedDineIn?.original,
      bundleSelectedDineIn?.index,
      bundleSelected?.original,
      bundleSelected?.index,
      dataFrom,
      bundlesDineIn,
      dataOptions,
      bundlesDelivery
    ]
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

  const onChangeExclude = useCallback(
    (values: any) => {
      setExcludeValue(values)
      setValue('excludeDaysOfWeeks', values?.length ? values?.map((e: any) => e?.value) : [])
    },
    [setValue]
  )

  const onSubmitDelete = useCallback(() => {
    if (dataDeleteDineIn !== undefined) {
      if (
        bundles?.find((e: { voucherId: string }) => e?.voucherId === dataDeleteDineIn?.original?.voucherId) !==
        undefined
      ) {
        setDataOptions([
          bundlesDineIn?.find((e: { voucherId: string }) => e?.voucherId === dataDeleteDineIn?.original?.voucherId),
          ...dataOptions
        ])
      }
      bundlesDineIn.splice(
        bundlesDineIn?.findIndex((e: { voucherId: string }) => e?.voucherId === dataDeleteDineIn?.original?.voucherId),
        1
      )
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
      if (
        bundles?.find((e: { voucherId: string }) => e?.voucherId === dataDeleteDelivery?.original?.voucherId) !==
        undefined
      ) {
        setDataOptions([
          bundlesDelivery?.find((e: { voucherId: string }) => e?.voucherId === dataDeleteDelivery?.original?.voucherId),
          ...dataOptions
        ])
      }
      bundlesDelivery.splice(
        bundlesDelivery?.findIndex(
          (e: { voucherId: string }) => e?.voucherId === dataDeleteDelivery?.original?.voucherId
        ),
        1
      )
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
    bundles.splice(
      bundles?.findIndex((e: { voucherId: string }) => e?.voucherId === dataDelete?.original?.voucherId),
      1
    )
    setBundles([...bundles])
    setDataDelete(undefined)
    toggleModalDelete()
  }, [
    bundlesDelivery,
    bundles,
    dataOptions,
    dataDelete,
    bundlesDineIn,
    dispatch,
    dataDeleteDelivery,
    dataDeleteDineIn,
    toggleModalDelete
  ])

  const onSubmit = useCallback(
    (val: IPropsVoucherBundle, statusColumn: string) => {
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
            excludeDaysOfWeeks:
              val.excludeDaysOfWeeks?.length === 0 ? null : toString(val.excludeDaysOfWeeks).replace(/,/g, ''),
            eligileInDays: val.eligileInDays,
            status: status !== 'DRAFT' ? val.status : statusColumn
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
                setExcludeValue([])
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Edit Voucher Bundle'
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
    [dispatch, mutation, reset, router, status, bundlesDelivery, bundlesDineIn]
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
          <Typography color='text.primary'>View Voucher Bundle</Typography>
        </Breadcrumbs>
        <form>
          <Card sx={{ marginTop: 5 }}>
            <CardHeader title='View Voucher Bundle' />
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
                    sx={style}
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    InputLabelProps={{ shrink: true }}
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
                    value={excludeValue}
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    onChange={(e, values) => onChangeExclude(values)}
                    sx={style}
                    fullWidth
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Choose Exclude Days'
                        size='small'
                        color='error'
                        InputLabelProps={{ shrink: true }}
                        label='Exclude Days'
                        error={get(errors, 'excludeDaysOfWeeks.message', '') === '' ? false : true}
                      />
                    )}
                  />
                  {errors?.voucherType && (
                    <FormHelperText sx={{ color: 'error.main' }}>
                      <>{errors?.voucherType?.message}</>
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
                    value={watchState?.eligileInDays}
                    decimalSeparator=','
                    InputLabelProps={{ shrink: true }}
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    sx={style}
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
                {status !== 'DRAFT' && (
                  <Grid item xs={12}>
                    <Typography variant='body1'>Status</Typography>
                    <FormControl disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])} fullWidth>
                      <RadioGroup
                        aria-labelledby='demo-controlled-radio-buttons-group'
                        name='controlled-radio-buttons-group'
                        row
                        defaultValue={status}
                      >
                        <FormControlLabel
                          value={'ACTIVE'}
                          control={
                            <Radio
                              size='small'
                              {...register('status', {
                                required: 'This is required'
                              })}
                            />
                          }
                          label='Active'
                        />
                        <FormControlLabel
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          value={'INACTIVE'}
                          control={
                            <Radio
                              size='small'
                              {...register('status', {
                                required: 'This is required'
                              })}
                            />
                          }
                          label='InActive'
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
          </Card>
        </form>
        <Card sx={{ mt: '24px' }}>
          <Box sx={{ display: 'flex', my: '24px', px: '18px', justifyContent: 'space-between' }}>
            <Typography variant='h6'></Typography>
            {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
              <Button color='primary' onClick={handleAddVoucherBundle} variant='contained'>
                Add Voucher Bundling
              </Button>
            )}
          </Box>
          {bundlesDineIn?.length > 0 && (
            <MaterialReactTable
              columns={columns(
                handleOpenModalViewVoucherBundleDineIn,
                handleOpenModalDeleteDineIn,
                ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
              )}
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
              enableRowOrdering={ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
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
              columns={columns(
                handleOpenModalViewVoucherBundle,
                handleOpenModalDelete,
                ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
              )}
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
              enableRowOrdering={ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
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
              columns={columns(
                handleOpenModalViewVoucherBundle,
                handleOpenModalDelete,
                ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
              )}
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
              {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                <Button
                  size='medium'
                  variant='contained'
                  disabled={mutation?.isLoading}
                  onClick={handleSubmit(val => onSubmit(val, 'ACTIVE'))}
                >
                  {status === 'DRAFT' ? 'Publish' : 'Submit'}
                </Button>
              )}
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
                  setExcludeValue([])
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
              sx={{
                display: `${status === 'DRAFT' ? 'block' : 'none'}`
              }}
              onClick={handleSubmit(val => onSubmit(val, 'DRAFT'))}
            >
              Save As Draft
            </Button>
          </CardContent>
        </Card>
        <>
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
      </>
    )
  }, [
    register,
    ability,
    router,
    errors,
    excludeValue,
    watchState?.eligileInDays,
    status,
    handleAddVoucherBundle,
    bundlesDineIn,
    handleOpenModalViewVoucherBundleDineIn,
    handleOpenModalDeleteDineIn,
    bundlesDelivery,
    handleOpenModalViewVoucherBundle,
    handleOpenModalDelete,
    mutation?.isLoading,
    handleSubmit,
    openModalVoucherBundle,
    toggleModalVoucherBundle,
    bundles,
    dataOptions,
    openModalViewBundle,
    toggleModalViewBundle,
    dataFrom,
    bundleSelected,
    bundleSelectedDineIn,
    openModalDelete,
    toggleModalDelete,
    onSubmitDelete,
    onChangeExclude,
    setValue,
    onSubmit,
    reset,
    onSubmitAddBundle,
    onSubmitEditBundle
  ])

  const RenderMain = useMemo(() => {
    return <>{RenderForm}</>
  }, [RenderForm])
  return RenderMain
}

export default EditVoucherBundle
