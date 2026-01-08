import { NavigateNext } from '@mui/icons-material'
import {
  Autocomplete,
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  CardHeader,
  Checkbox,
  CircularProgress,
  FormControlLabel,
  FormGroup,
  Grid,
  Link,
  TextField,
  Typography,
  createFilterOptions
} from '@mui/material'
import { get, isEmpty } from 'lodash'
import React, { useCallback, useEffect, useMemo, useState, useContext } from 'react'
import { useForm } from 'react-hook-form'
import ModalListMission from 'src/components/ModalListMission'
import { CreateCampaignParams, AddFormProps, OutletDataDetailProps, ProgramProps, PaginationState } from 'src/types'
import columnMission from './columnMission'
import { getRangeDays } from 'src/helpers'
import EditorControlled from 'src/components/Editor'
import { EditorState, convertToRaw } from 'draft-js'
import draftToHtml from 'draftjs-to-html'
import useGetListBrand from 'src/hooks/useGetListBrand'
import useGetListOutletByBrandId from 'src/hooks/useGetListOutletByBrandId'
import { useCreateCampaign, useGetListVoucher } from 'src/hooks'
import { useRouter } from 'next/router'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import useGetListMission from 'src/hooks/useGetListMission'

const programOptions: ProgramProps[] = [
  {
    label: 'Mission',
    value: 'MISSION'
  },
  {
    label: 'Voucher',
    value: 'VOUCHER'
  },
  {
    label: 'No Program',
    value: 'NO_PROGRAM'
  }
]

const days = [
  {
    key: '1',
    value: 'Monday',
    label: 'M'
  },
  {
    key: '2',
    value: 'Tuesday',
    label: 'T'
  },
  {
    key: '3',
    value: 'Wednesday',
    label: 'W'
  },
  {
    key: '4',
    value: 'Thursday',
    label: 'T'
  },
  {
    key: '5',
    value: 'Friday',
    label: 'F'
  },
  {
    key: '6',
    value: 'Saturday',
    label: 'S'
  },
  {
    key: '7',
    value: 'Sunday',
    label: 'S'
  }
]

function sleep(duration: number): Promise<void> {
  return new Promise<void>(resolve => {
    setTimeout(() => {
      resolve()
    }, duration)
  })
}

const AddPage = () => {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const ability = useContext(AbilityContext)
  const canManage = ability.can('MANAGE', router.pathname)
  const [openModalMission, setOpenModalMission] = useState(false)
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [open, setOpen] = useState(false)
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const { data: listMission } = useGetListMission({
    globalFilter,
    pagination
  })

  const { data: listVoucher, refetch } = useGetListVoucher({
    globalFilter,
    pagination
  })

  const loading = open && listVoucher?.data?.length === 0

  React.useEffect(() => {
    let active = true

    if (!loading) {
      return undefined
    }

    ;(async () => {
      await sleep(1e3)

      if (active) {
        refetch()
      }
    })()

    return () => {
      active = false
    }
  }, [listVoucher?.data, loading, refetch])

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setGlobalFilter(event.target.value)
    setPagination({ pageIndex: 0, pageSize: 10 })
  }

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
  }, [])
  const {
    handleSubmit,
    register,
    setValue,
    getValues,
    watch,
    reset,
    formState: { errors }
  } = useForm<AddFormProps>({
    defaultValues: {
      campaignName: '',
      program: null,
      vouchers: [],
      missions: [],
      brands: [],
      outlets: [],
      startDate: '',
      endDate: '',
      startTime: '',
      endTime: '',
      shift1: false,
      shift2: false,
      days: [],
      minTarget: 0,
      schemaDetail: {
        htmlValue: '<p></p>',
        editorState: EditorState.createEmpty()
      },
      sellingScript: {
        htmlValue: '<p></p>',
        editorState: EditorState.createEmpty()
      }
    }
  })

  const watchValue = watch()

  const dataBrand = useGetListBrand()
  const dataOutlet = useGetListOutletByBrandId({ brandIds: watchValue.brands.map(e => e.brandId) })
  const createMutation = useCreateCampaign()
  const [presaleVoucher, setPresaleVoucher] = useState<any>([])
  const [optionOutlets, setOptionOutlets] = useState<any>([])

  useEffect(() => {
    if (!isEmpty(dataOutlet.data?.data)) {
      setValue(
        'outlets',
        getValues().outlets.filter(e =>
          dataOutlet.data?.data.some((outlet: OutletDataDetailProps) => outlet.id === e.id)
        )
      )
    }
  }, [dataOutlet.data, getValues, listVoucher?.data, setValue])

  const toggleModalMission = useCallback(() => {
    setOpenModalMission(!openModalMission)
  }, [openModalMission])

  const onEditorStateChangeSchemaDetail = useCallback(
    (editorValue: EditorState) => {
      const editorStateInHtml = draftToHtml(convertToRaw(editorValue.getCurrentContent()))

      setValue('schemaDetail', {
        htmlValue: editorStateInHtml,
        editorState: editorValue
      })
    },
    [setValue]
  )

  const onEditorStateChangeSellingScript = useCallback(
    (editorValue: EditorState) => {
      const editorStateInHtml = draftToHtml(convertToRaw(editorValue.getCurrentContent()))

      setValue('sellingScript', {
        htmlValue: editorStateInHtml,
        editorState: editorValue
      })
    },
    [setValue]
  )

  const onChangePresaleProgramVouchers = useCallback(
    (values: any) => {
      if (values.some((e: any) => e?.id === 0)) {
        setPresaleVoucher(
          listVoucher?.data?.map((item: any) => ({
            voucherId: item?.id,
            voucherName: item?.voucherName,
            status: item?.status
          }))
        )
        setValue(
          'vouchers',
          listVoucher?.data?.map((item: any) => ({
            voucherId: item?.id,
            voucherName: item?.voucherName,
            status: item?.status
          })) || []
        )
      } else {
        setPresaleVoucher(values)
        setValue(
          'vouchers',
          values.map((e: any) => ({
            voucherId: e?.id,
            voucherName: e?.voucherName,
            status: e?.status
          })) || []
        )
      }
    },
    [setValue, listVoucher?.data]
  )

  const onChangeOutlets = useCallback(
    (values: any) => {
      if (values.some((e: any) => e?.id === 0)) {
        setOptionOutlets(
          dataOutlet?.data?.data?.map((item: any) => ({
            outletId: item?.id ?? 0,
            outletName: item?.outletName,
            outletCode: item?.outletCode
          }))
        )
        setValue(
          'outlets',
          dataOutlet?.data?.data?.map((item: any) => ({
            outletId: item?.id ?? 0,
            outletName: item?.outletName,
            outletCode: item?.outletCode
          })) || []
        )
      } else {
        setOptionOutlets(
          values.map((e: any) => ({
            outletId: e?.id ?? 0,
            outletName: e?.outletName,
            outletCode: e?.outletCode
          })) || []
        )
        setValue(
          'outlets',
          values.map((e: any) => ({
            outletId: e?.id ?? 0,
            outletName: e?.outletName,
            outletCode: e?.outletCode
          })) || []
        )
      }
    },
    [dataOutlet?.data?.data, setValue]
  )

  const submit = useCallback(
    (data: AddFormProps, draft: boolean) => {
      if (isEmpty(data.days)) {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Must Select Show on (Days)'
          })
        )
      } else if (isEmpty(data.schemaDetail.htmlValue.trim()) || data.schemaDetail.htmlValue.trim() === '<p></p>') {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Schema Detail cannot empty'
          })
        )
      } else if (isEmpty(data.sellingScript.htmlValue.trim()) || data.sellingScript.htmlValue.trim() === '<p></p>') {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Selling Script cannot empty'
          })
        )
      } else {
        const dataMission = watchValue?.missions?.map(item => {
          return {
            missionId: item?.id,
            missionName: item?.missionName,
            validFrom: item?.validFrom,
            validTo: item?.validTo
          }
        })
        const dataVoucher = presaleVoucher?.map((item: any) => {
          return {
            voucherId: item?.voucherId,
            voucherName: item?.voucherName
          }
        })
        const payload: CreateCampaignParams = {
          campaignName: data.campaignName,
          campaignProgram: data.program?.value || '',
          referenceIds: [],
          outlets: optionOutlets,
          brands: data.brands.map(e => ({ brandId: e.brandId, brandName: e.brandName })),
          startDate: data.startDate,
          startTime: data.startTime,
          endDate: data.endDate,
          endTime: data.endTime,
          shift1: data.shift1,
          shift2: data.shift2,
          days: data.days,
          minTarget: data.minTarget,
          isSetMinTargetProgramUsage:
            data.program?.value === 'MISSION' || data.program?.value === 'VOUCHER' ? true : false,
          schemaDetail: data.schemaDetail.htmlValue,
          scriptSelling: data.sellingScript.htmlValue,
          isDraft: draft,
          vouchers: dataVoucher ?? [],
          missions:
            dataMission?.length === 0
              ? [
                  {
                    missionId: 'null',
                    missionName: 'null',
                    validFrom: 'null',
                    validTo: 'null'
                  }
                ]
              : dataMission
        }

        try {
          createMutation.mutate(payload, {
            onSuccess(data) {
              if (data?.status === 200) {
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: draft ? 'Success Save as Draft' : 'Success Add Campaign'
                  })
                )
                reset()
                router.push(`/staff-pintar`)
              }
            },
            onError(err) {
              console.error('err>>response>>submit', err)
            }
          })
        } catch (error) {
          console.error('err>>response>>submit', error)
        }
      }
    },
    [createMutation, dispatch, optionOutlets, presaleVoucher, reset, router, watchValue?.missions]
  )

  const onSubmit = useCallback(
    (data: AddFormProps) => {
      submit(data, false)
    },
    [submit]
  )

  const onDraft = useCallback(() => {
    submit(watchValue, true)
  }, [submit, watchValue])

  const breadcrumbs = useMemo(
    () => [
      <Link key='1' href='/'>
        <Typography>Home</Typography>
      </Link>,
      <Link key='2' href='/'>
        <Typography>CMS</Typography>
      </Link>,
      <Link key='3' href='/staff-pintar'>
        <Typography>Staff Pintar</Typography>
      </Link>,
      <Typography key='4' fontWeight='600'>
        Add New Campaign
      </Typography>
    ],
    []
  )

  const rangeDays = useMemo(() => {
    return getRangeDays(new Date(watchValue.startDate), new Date(watchValue.endDate))
  }, [watchValue.endDate, watchValue.startDate])

  const renderListProgram = useMemo(() => {
    if (watchValue.program?.value === 'MISSION') {
      return (
        <Grid item xs={12} sm={6}>
          <Autocomplete
            id='missions'
            multiple
            readOnly
            limitTags={3}
            value={watchValue.missions || []}
            options={watchValue.missions}
            onChange={(_, value) => setValue('missions', value)}
            getOptionLabel={option => option.missionName}
            isOptionEqualToValue={(option, value) => option.id === value.id}
            renderInput={params => (
              <TextField
                {...params}
                label='Mission'
                required={isEmpty(watchValue.missions)}
                onClick={toggleModalMission}
              />
            )}
          />
        </Grid>
      )
    } else if (watchValue.program?.value === 'VOUCHER') {
      return (
        <Grid item xs={12} sm={6}>
          <Autocomplete
            id='vouchers'
            open={open}
            onOpen={() => {
              setOpen(true)
            }}
            onClose={() => {
              setOpen(false)
            }}
            onInputChange={event => {
              handleInputChange(event as React.ChangeEvent<HTMLInputElement>)
            }}
            multiple
            limitTags={3}
            isOptionEqualToValue={(option, value) => option.voucherName === value.voucherName}
            options={listVoucher?.data || []}
            onChange={(_, values) => onChangePresaleProgramVouchers(values)}
            getOptionLabel={(option: any) => option.voucherId + option.voucherName || option}
            value={presaleVoucher}
            fullWidth
            filterOptions={(options: any, { inputValue }: any) => {
              return listVoucher?.data.length
                ? [
                    { voucherName: 'Select All', id: 0 },
                    ...options.filter((option: any) => {
                      const voucherNameLowerCase = option.voucherName.toLowerCase()
                      const voucherIdLowerCase = option.voucherId.toLowerCase()
                      const inputValueLowerCase = inputValue.toLowerCase()
                      return (
                        voucherNameLowerCase.includes(inputValueLowerCase) ||
                        voucherIdLowerCase.includes(inputValueLowerCase)
                      )
                    })
                  ]
                : options
            }}
            renderOption={(props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
              return (
                <li {...props} key={option.id}>
                  <span>
                    {option.voucherId} {option.voucherId && ' - '}{' '}
                  </span>
                  {option.voucherName}
                </li>
              )
            }}
            renderInput={params => (
              <TextField
                {...params}
                className='form-control'
                placeholder='Enter Voucher'
                InputLabelProps={{ shrink: true }}
                label='Voucher'
                color='error'
                error={get(errors, 'voucher.message', '') === '' ? false : true}
                InputProps={{
                  ...params.InputProps,
                  endAdornment: (
                    <React.Fragment>
                      {loading ? <CircularProgress color='inherit' size={20} /> : null}
                      {params.InputProps.endAdornment}
                    </React.Fragment>
                  )
                }}
              />
            )}
          />
        </Grid>
      )
    } else {
      return <Grid item xs={12} sm={6} />
    }
  }, [
    errors,
    listVoucher?.data,
    loading,
    onChangePresaleProgramVouchers,
    open,
    presaleVoucher,
    setValue,
    toggleModalMission,
    watchValue.missions,
    watchValue.program?.value
  ])

  const renderTarget = useMemo(() => {
    if (watchValue.program?.value === 'MISSION' || watchValue.program?.value === 'VOUCHER') {
      return (
        <>
          <Grid item xs={6}>
            <TextField
              id='minTarget'
              label='Set minimum target'
              fullWidth
              value={watchValue.minTarget || 0}
              onChange={e => {
                const inputValue = parseFloat(e.target.value)
                setValue('minTarget', isNaN(inputValue) ? 0 : inputValue)
              }}
            />
          </Grid>
        </>
      )
    } else {
      return <Grid item xs={12} sm={6} />
    }
  }, [setValue, watchValue.program?.value, watchValue.minTarget])

  const filter = createFilterOptions()

  const renderModals = useMemo(() => {
    return (
      <>
        <ModalListMission
          openModal={openModalMission}
          toggle={toggleModalMission}
          column={columnMission()}
          data={listMission?.data || []}
          rowTotal={listMission?.total as number}
          handleChangePagination={handleChangePagination}
          pagination={pagination}
          onSelectData={data => setValue('missions', data)}
        />
      </>
    )
  }, [
    handleChangePagination,
    listMission?.data,
    listMission?.total,
    openModalMission,
    pagination,
    setValue,
    toggleModalMission
  ])

  const allBrandsOption = { brandId: 'selectAll', brandName: 'Select All' }

  const renderMain = useMemo(() => {
    return (
      <Box>
        <Breadcrumbs sx={{ mb: 10 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <form onSubmit={handleSubmit(data => onSubmit(data))}>
          <Card>
            <CardHeader title='Add New Campaign' />
            <CardContent>
              <Grid container spacing={5}>
                <Grid item xs={12}>
                  <TextField
                    id='campaignName'
                    label='Campaign Name'
                    fullWidth
                    value={watchValue.campaignName}
                    onChange={e => setValue('campaignName', e.target.value)}
                    required
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Autocomplete
                    id='program'
                    value={watchValue.program}
                    options={programOptions}
                    onChange={(_, value) => setValue('program', value)}
                    getOptionLabel={option => option.label}
                    isOptionEqualToValue={(option, value) => option.value === value.value}
                    renderInput={params => <TextField {...params} label='Program' required />}
                  />
                </Grid>
                {renderListProgram}
                <Grid item xs={12} sm={6}>
                  <Autocomplete
                    id='brands'
                    multiple
                    value={watchValue.brands}
                    options={[allBrandsOption, ...(dataBrand?.data?.data?.data || [])]}
                    onChange={(_, value) => {
                      if (value.some(option => option.brandId === 'selectAll')) {
                        setValue('brands', dataBrand?.data?.data?.data || [])
                      } else {
                        setValue(
                          'brands',
                          value.filter(option => option.brandId !== 'selectAll')
                        )
                      }

                      if (isEmpty(value)) {
                        setValue('outlets', [])
                      }
                    }}
                    getOptionLabel={option => option.brandName}
                    isOptionEqualToValue={(option, value) => option.brandId === value.brandId}
                    renderInput={params => (
                      <TextField {...params} label='Brand' required={isEmpty(watchValue.brands)} />
                    )}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Autocomplete
                    id='outlets'
                    multiple
                    disabled={isEmpty(watchValue.brands)}
                    value={optionOutlets}
                    options={(dataOutlet?.data?.data as OutletDataDetailProps[]) || []}
                    onChange={(e, values) => onChangeOutlets(values)}
                    getOptionLabel={(options: any) => {
                      if (!!options.outletName) {
                        return options.outletName + options.outletCode
                      } else {
                        return options.outletCode
                      }
                    }}
                    renderOption={(props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
                      return (
                        <li {...props} key={option.id}>
                          {option.outletName}
                        </li>
                      )
                    }}
                    filterOptions={(options: any, params: any) => {
                      const filtered = filter(options, params)
                      return dataOutlet?.data?.data.length
                        ? [{ outletName: 'Select All', id: 0 }, ...filtered]
                        : [...filtered]
                    }}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        placeholder='Enter outlet'
                        InputLabelProps={{ shrink: true }}
                        label='Outlet'
                        color='error'
                        error={get(errors, 'outlets.message', '') === '' ? false : true}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <TextField
                    id='startDate'
                    label='Start Date'
                    type='date'
                    fullWidth
                    value={watchValue.startDate}
                    onChange={e => setValue('startDate', e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    required
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <TextField
                    id='starTime'
                    label='Start Time'
                    type='time'
                    fullWidth
                    value={watchValue.startTime}
                    onChange={e => setValue('startTime', e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    required
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <TextField
                    id='endDate'
                    label='End Date'
                    type='date'
                    fullWidth
                    value={watchValue.endDate}
                    InputLabelProps={{ shrink: true }}
                    required
                    {...register('endDate', {
                      validate: value => value >= watchValue.startDate
                    })}
                    error={!isEmpty(errors.endDate?.type)}
                    helperText={errors.endDate?.type === 'validate' && 'Invalid date'}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <TextField
                    id='endTime'
                    label='End Time'
                    type='time'
                    fullWidth
                    value={watchValue.endTime}
                    onChange={e => setValue('endTime', e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    required
                  />
                </Grid>
                <Grid item xs={12}>
                  <Box display='flex' gap={4} alignItems='center'>
                    <Typography>Starts at *</Typography>
                    <FormGroup row>
                      <FormControlLabel
                        label='Shift 1'
                        control={
                          <Checkbox
                            checked={watchValue.shift1}
                            onChange={e => setValue('shift1', e.target.checked)}
                            required={!watchValue.shift1 && !watchValue.shift2}
                          />
                        }
                      />
                      <FormControlLabel
                        label='Shift 2'
                        control={
                          <Checkbox
                            checked={watchValue.shift2}
                            onChange={e => setValue('shift2', e.target.checked)}
                            required={!watchValue.shift1 && !watchValue.shift2}
                          />
                        }
                      />
                    </FormGroup>
                  </Box>
                </Grid>
                <Grid item xs={12}>
                  <Box display='flex' gap={4} alignItems='center'>
                    <Typography>Show on (Days) *</Typography>
                    {days.map(e => {
                      const isSelected = watchValue.days.some(item => item === e.key)
                      const isDisabled = !rangeDays.some(day => day === e.value)
                      const temp = [...watchValue.days]
                      if (isSelected && isDisabled) {
                        const filtered = temp.filter(day => day !== e.key)
                        setValue('days', filtered)
                      }

                      const handleClick = () => {
                        if (isSelected) {
                          const filtered = temp.filter(day => day !== e.key)
                          setValue('days', filtered)
                        } else {
                          temp.push(e.key)
                          setValue('days', temp)
                        }
                      }

                      return (
                        <Button
                          key={e.key}
                          variant={isSelected ? 'contained' : 'outlined'}
                          onClick={handleClick}
                          disabled={isDisabled}
                        >
                          {e.label}
                        </Button>
                      )
                    })}
                  </Box>
                </Grid>
                {renderTarget}
                <Grid item xs={12}>
                  <EditorControlled
                    toolbarHidden={false}
                    editorState={watchValue.schemaDetail.editorState}
                    handlePastedText={() => false}
                    onEditorStateChange={onEditorStateChangeSchemaDetail}
                    placeholder='Schema Detail'
                    editorStyle={{
                      border: '1px solid #CED4DA',
                      paddingLeft: '15px',
                      paddingRight: '15px',
                      paddingTop: '5px',
                      paddingBottom: '5px',
                      borderRadius: '5px',
                      height: '135px'
                    }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <EditorControlled
                    toolbarHidden={false}
                    editorState={watchValue.sellingScript.editorState}
                    handlePastedText={() => false}
                    onEditorStateChange={onEditorStateChangeSellingScript}
                    placeholder='Selling Script'
                    editorStyle={{
                      border: '1px solid #CED4DA',
                      paddingLeft: '15px',
                      paddingRight: '15px',
                      paddingTop: '5px',
                      paddingBottom: '5px',
                      borderRadius: '5px',
                      height: '135px'
                    }}
                  />
                </Grid>
              </Grid>
              <Box display='flex' justifyContent='space-between' mt={4}>
                {canManage && (
                  <Button variant='outlined' onClick={onDraft}>
                    Save as Draft
                  </Button>
                )}
                <Box display='flex' gap={4}>
                  {canManage && (
                    <Button type='submit' variant='contained'>
                      Submit
                    </Button>
                  )}
                  <Button variant='outlined' onClick={() => router.push('/staff-pintar')}>
                    Cancel
                  </Button>
                </Box>
              </Box>
            </CardContent>
          </Card>
          {renderModals}
        </form>
      </Box>
    )
  }, [
    breadcrumbs,
    canManage,
    dataBrand?.data?.data?.data,
    dataOutlet?.data?.data,
    errors,
    filter,
    handleSubmit,
    onChangeOutlets,
    onDraft,
    onEditorStateChangeSchemaDetail,
    onEditorStateChangeSellingScript,
    onSubmit,
    optionOutlets,
    rangeDays,
    register,
    renderListProgram,
    renderModals,
    renderTarget,
    router,
    setValue,
    watchValue.brands,
    watchValue.campaignName,
    watchValue.days,
    watchValue.endDate,
    watchValue.endTime,
    watchValue.program,
    watchValue.schemaDetail.editorState,
    watchValue.sellingScript.editorState,
    watchValue.shift1,
    watchValue.shift2,
    watchValue.startDate,
    watchValue.startTime
  ])

  return renderMain
}

export default AddPage
