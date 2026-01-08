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
  Chip,
  CircularProgress,
  FormControlLabel,
  FormGroup,
  Grid,
  Link,
  Stack,
  Switch,
  TextField,
  Typography
} from '@mui/material'
import { get, isEmpty } from 'lodash'
import React, { useCallback, useEffect, useMemo, useState, useContext } from 'react'
import { useForm } from 'react-hook-form'
import ModalListMission from 'src/components/ModalListMission'
import {
  BrandDataDetailProps,
  UpdateCampaignParams,
  DetailCampaignType,
  UpdateFormProps,
  ProgramProps,
  PaginationState
} from 'src/types'
import columnMission from './columnMission'
import { getRangeDays } from 'src/helpers'
import EditorControlled from 'src/components/Editor'
import { ContentState, EditorState, convertFromHTML, convertToRaw } from 'draft-js'
import draftToHtml from 'draftjs-to-html'
import useGetListBrand from 'src/hooks/useGetListBrand'
import useGetListOutletByBrandId from 'src/hooks/useGetListOutletByBrandId'
import { useGetDetailCampaign, useGetListMission, useGetListVoucher, useUpdateCampaign } from 'src/hooks'
import { useRouter } from 'next/router'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'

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

const EditPage = () => {
  const router = useRouter()
  const { id } = router.query
  const dispatch = useAppDispatch()
  const ability = useContext(AbilityContext)
  const canManage = ability.can('MANAGE', router.pathname)
  const [openModalMission, setOpenModalMission] = useState(false)
  const [onFirstMount, setOnFirstMount] = useState<boolean>(true)
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [open, setOpen] = useState(false)
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const {
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors }
  } = useForm<UpdateFormProps>({
    defaultValues: {
      campaignName: '',
      program: null,
      voucher: [],
      mission: [],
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
  const [presaleVoucher, setPresaleVoucher] = useState<any>([])
  const dataBrand = useGetListBrand()
  const dataOutlet = useGetListOutletByBrandId({ brandIds: watchValue.brands.map(e => e.brandId) })
  const updateMutation = useUpdateCampaign()
  const dataCampaign = useGetDetailCampaign(id as string)
  const { data: listVoucher, refetch } = useGetListVoucher({
    globalFilter,
    pagination
  })

  const { data: listMission } = useGetListMission({
    globalFilter,
    pagination
  })

  useEffect(() => {
    if (
      !isEmpty(dataCampaign.data?.data) &&
      !isEmpty(dataBrand?.data?.data?.data) &&
      !isEmpty(dataOutlet?.data?.data) &&
      onFirstMount
    ) {
      const res = dataCampaign.data?.data as DetailCampaignType
      setPresaleVoucher(
        !res.voucher
          ? []
          : listVoucher?.data?.filter((e: any) => res.voucher?.find((f: any) => e?.id === f?.voucherId)) ?? []
      )
      reset({
        campaignId: res.id,
        campaignName: res.campaignName,
        program: programOptions.find(e => e.value === res.campaignProgram),
        mission: dataCampaign.data?.data?.missions,
        voucher: !dataCampaign.data?.data?.vouchers
          ? []
          : listVoucher?.data?.filter((e: any) =>
              dataCampaign.data?.data?.vouchers?.find((f: any) => e?.voucherId === f?.voucherId)
            ) ?? [],
        brands: dataBrand?.data?.data?.data?.filter((e: BrandDataDetailProps) =>
          res.brands.some(i => i.brandId === e.brandId)
        ),
        outlets: res.outlets,
        brandData: res.brands,
        outletData: res.outlets,
        startDate: res.startDate,
        endDate: res.endDate,
        startTime: res.startTime,
        endTime: res.endTime,
        shift1: res.shift1,
        shift2: res.shift2,
        isDraft: res.isDraft,
        days: res.campaignDays.map(e => e.dayId.toString()),
        minTarget: res.minTarget,
        campaignDays: res.campaignDays,
        schemaDetail: {
          htmlValue: res.schemaDetail,
          editorState: htmlToDraftBlocks(res.schemaDetail)
        },
        sellingScript: {
          htmlValue: res.scriptSelling,
          editorState: htmlToDraftBlocks(res.scriptSelling)
        },
        isActive: res.isActive,
        defaultIsActive: res.isActive
      })
      setOnFirstMount(false)
    }
  }, [
    dataBrand?.data?.data?.data,
    dataCampaign.data?.data,
    dataOutlet?.data?.data,
    listVoucher?.data,
    onFirstMount,
    reset
  ])

  const htmlToDraftBlocks = (html: string) => {
    const blocksFromHTML = convertFromHTML(html)
    const contentState = ContentState.createFromBlockArray(blocksFromHTML.contentBlocks, blocksFromHTML.entityMap)
    const editorState = EditorState.createWithContent(contentState)
    return editorState
  }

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
      if (values?.some((e: any) => e?.id === 0 || e?.voucherId === 0)) {
        setPresaleVoucher(
          listVoucher?.data?.map((item: any) => ({
            voucherId: item?.voucherId || item?.id,
            voucherName: item?.voucherName,
            status: item?.status
          }))
        )
        setValue(
          'voucher',
          listVoucher?.data?.map((item: any) => ({
            voucherId: item?.voucherId || item?.id,
            voucherName: item?.voucherName,
            status: item?.status
          })) || []
        )
      } else {
        setPresaleVoucher(values)
        setValue(
          'voucher',
          values?.map((e: any) => ({
            voucherId: e?.voucherId || e?.id,
            voucherName: e?.voucherName,
            status: e?.status
          })) || []
        )
      }
    },
    [setValue, listVoucher?.data]
  )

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

  const onSubmit = useCallback(
    (data: UpdateFormProps, draft: boolean) => {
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
        const brands = watchValue?.brands?.map(e => ({
          campaignBrandId: data?.campaignId,
          brandId: e.brandId,
          brandName: e.brandName,
          isActive: true
        }))
        const outlets = watchValue?.outlets?.map(e => ({
          campaignOutletId: !e.outletId ? data?.campaignId : e.id,
          outletId: e.outletId ?? e.id,
          outletName: e.outletName,
          outletCode: e.outletCode,
          isActive: true
        }))
        const days = data.days.map(e => {
          const existing = data.campaignDays.find(d => d.dayId.toString() === e)
          if (existing) {
            return { campaignDayId: existing.id, dayId: existing.dayId.toString(), isActive: true }
          }
          return { campaignDayId: '', dayId: e, isActive: true }
        })

        const missionData = watchValue?.mission.map(item => ({
          missionId: item.missionId,
          missionName: item.missionName,
          validFrom: item.validFrom,
          validTo: item.validTo
        }))
        const payload: UpdateCampaignParams = {
          campaignId: data.campaignId,
          campaignName: data.campaignName,
          campaignProgram: data.program?.value || '',
          references: [],
          outlets,
          brands,
          startDate: data.startDate,
          startTime: data.startTime,
          endDate: data.endDate,
          endTime: data.endTime,
          shift1: data.shift1,
          shift2: data.shift2,
          days,
          minTarget: data.minTarget,
          isSetMinTargetProgramUsage:
            data.program?.value === 'MISSION' || data.program?.value === 'VOUCHER' ? true : false,
          schemaDetail: data.schemaDetail.htmlValue,
          scriptSelling: data.sellingScript.htmlValue,
          voucher: watchValue?.voucher,
          mission: missionData,
          isDraft: draft,
          isActive: data.isActive
        }

        try {
          updateMutation.mutate(payload, {
            onSuccess(data) {
              if (data?.status === 200) {
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Edit Campaign'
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
    [
      watchValue?.brands,
      watchValue?.outlets,
      watchValue?.mission,
      watchValue?.voucher,
      dispatch,
      reset,
      router,
      updateMutation
    ]
  )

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
        View Campaign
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
            id='mission'
            multiple
            disabled={!watchValue?.isDraft}
            readOnly
            value={watchValue.mission || []}
            options={watchValue.mission}
            onChange={(_, value) => setValue('mission', value)}
            getOptionLabel={option => option.missionName}
            isOptionEqualToValue={(option, value) => option.id === value.id}
            // renderInput={params => <TextField {...params} label='Mission' required={isEmpty(watchValue.mission)} />}
            renderInput={params => (
              <TextField
                {...params}
                label='Mission'
                required={isEmpty(watchValue.mission)}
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
            id='voucher'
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
            disabled={!watchValue?.isDraft}
            limitTags={3}
            value={watchValue.voucher || []}
            options={listVoucher?.data || []}
            onChange={(e, values) => onChangePresaleProgramVouchers(values)}
            getOptionLabel={(option: any) => option.voucherId + option.voucherName || option}
            fullWidth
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
    setValue,
    toggleModalMission,
    watchValue?.isDraft,
    watchValue.mission,
    watchValue.program?.value,
    watchValue.voucher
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

  const renderModals = useMemo(() => {
    return (
      <>
        <ModalListMission
          openModal={openModalMission}
          toggle={toggleModalMission}
          column={columnMission()}
          data={listMission?.data ?? []}
          handleChangePagination={handleChangePagination}
          pagination={0}
          rowTotal={0}
          dataSelected={watchValue?.mission}
          onSelectData={data => setValue('mission', data)}
        />
      </>
    )
  }, [handleChangePagination, listMission?.data, openModalMission, setValue, toggleModalMission, watchValue?.mission])

  const onDraft = useCallback(() => {
    onSubmit(watchValue, true)
  }, [onSubmit, watchValue])

  const renderButtonDraft = useCallback(() => {
    if (!dataCampaign?.data?.data?.isActive && !dataCampaign?.data?.data?.isDraft) {
      return ''
    }
    if (watchValue.isDraft && watchValue.isActive) {
      return ''
    }
    if (dataCampaign?.data?.data?.isDraft) {
      return (
        <Button variant='outlined' onClick={onDraft}>
          Save as Draft
        </Button>
      )
    }
  }, [dataCampaign, watchValue, onDraft])

  const brandId = 'selectAll'
  const brandName = 'Select All'
  const allBrandsOption = useMemo(() => {
    return { brandId, brandName }
  }, [brandId, brandName])

  const [optionOutlets, setOptionOutlets] = useState<any>([])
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

  const [selectAll, setSelectAll] = useState(false)
  const handleOutletChange = useCallback(
    (_: any, value: any) => {
      if (value.some((option: any) => option.selectAll)) {
        setSelectAll(prevSelectAll => !prevSelectAll)
        if (!selectAll) {
          setValue('outlets', dataOutlet?.data?.data || [])
        } else {
          setValue('outlets', [])
        }
      } else {
        setSelectAll(false)
        setValue('outlets', value)
      }
    },
    [setValue, setSelectAll, selectAll, dataOutlet]
  )

  const options = useMemo(() => {
    return [{ selectAll: true, label: 'Select All' }, ...(dataOutlet?.data?.data || [])]
  }, [dataOutlet])

  const renderMain = useMemo(() => {
    return (
      <Box>
        <Breadcrumbs sx={{ mb: 10 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <form onSubmit={handleSubmit(data => onSubmit(data, false))}>
          <Card>
            <CardHeader title='View Campaign' />
            <CardContent>
              <Box display='flex' justifyContent='space-between' gap={4} mb={4}>
                {!watchValue?.isDraft && (
                  <Box>
                    {watchValue.defaultIsActive ? (
                      <Chip label='Active' color='success' variant='outlined' size='small' />
                    ) : (
                      <Chip label='Inactive' color='error' variant='outlined' size='small' />
                    )}
                  </Box>
                )}
                <Box>
                  {watchValue.isDraft && <Chip label='Draft' color='warning' variant='outlined' size='small' />}
                </Box>
                <FormControlLabel
                  label='Set to Active'
                  labelPlacement='start'
                  control={
                    <Switch checked={watchValue.isActive} onChange={e => setValue('isActive', e.target.checked)} />
                  }
                />
              </Box>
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
                    disabled={!watchValue?.isDraft}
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
                    value={watchValue.outlets || []}
                    options={options}
                    onChange={handleOutletChange}
                    getOptionLabel={option =>
                      option.selectAll ? 'Select All' : `${option.outletName} (${option.outletCode})`
                    }
                    isOptionEqualToValue={(option, value) => option.id === value.id}
                    renderInput={params => (
                      <TextField {...params} label='Outlet' required={isEmpty(watchValue.outlets)} />
                    )}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <TextField
                    id='startDate'
                    label='Start Date'
                    type='date'
                    disabled={!watchValue?.isDraft}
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
                    disabled={!watchValue?.isDraft}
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
                    disabled={!watchValue?.isDraft}
                    fullWidth
                    value={watchValue.endDate}
                    onChange={e => setValue('endDate', e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    required
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <TextField
                    id='endTime'
                    label='End Time'
                    type='time'
                    disabled={!watchValue?.isDraft}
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
              <Box
                display='flex'
                justifyContent={`${
                  !watchValue?.isDraft || (watchValue.isDraft && watchValue.isActive) ? 'flex-end' : 'space-between'
                }`}
                gap={4}
                mt={4}
              >
                {renderButtonDraft()}

                <Stack direction={'row'} spacing={2}>
                  <Button variant='outlined' onClick={() => router.push('/staff-pintar')}>
                    Cancel
                  </Button>
                  {canManage && (
                    <Button type='submit' variant='contained' disabled={updateMutation?.isLoading}>
                      {updateMutation?.isLoading ? 'Loading..' : 'Save Changes'}
                    </Button>
                  )}
                </Stack>
              </Box>
            </CardContent>
          </Card>
          {renderModals}
        </form>
      </Box>
    )
  }, [
    allBrandsOption,
    breadcrumbs,
    canManage,
    dataBrand?.data?.data?.data,
    handleOutletChange,
    handleSubmit,
    onEditorStateChangeSchemaDetail,
    onEditorStateChangeSellingScript,
    onSubmit,
    options,
    rangeDays,
    renderButtonDraft,
    renderListProgram,
    renderModals,
    renderTarget,
    router,
    setValue,
    updateMutation?.isLoading,
    watchValue.brands,
    watchValue.campaignName,
    watchValue.days,
    watchValue.defaultIsActive,
    watchValue.endDate,
    watchValue.endTime,
    watchValue.isActive,
    watchValue.isDraft,
    watchValue.outlets,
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

export default EditPage
