import { useCallback, useEffect, useMemo, useState } from 'react'
import { get } from 'lodash'
import { useAppSelector } from 'esbfinance/src/hooks/useStore'
import { useForm } from 'react-hook-form'
import {
  Box,
  Button,
  Divider,
  FormControl,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Switch
} from '@mui/material'
import { useMasterBranch, useMasterDisbursementType, useMasterStatus, useMasterPaymentMethod } from 'src/hooks'
import { IFormValuesHeader } from 'src/types'
import { useGetAllDataById } from 'src/hooks'
import { Controller } from 'react-hook-form'
import { useRouter } from 'next/router'
import moment from 'moment'
import { Modal } from 'src/components'
interface IProps {
  setFormData: (_val: IFormValuesHeader) => void
}

export function TabHeader(props: IProps) {
  const { setFormData } = props
  const dataHeaderStore = useAppSelector((state: any) => state?.disbursement?.dataHeader)
  const [openModalAdd, setOpenModalAdd] = useState<boolean>(false)
  const [disableSubmit, setDisableSubmit] = useState<boolean>(true)
  const [newDataHeader, setNewDataHeader] = useState<IFormValuesHeader>()

  const {
    control,
    watch,
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm<IFormValuesHeader>({
    defaultValues: {}
  })

  const watchAllInput = watch()
  const router = useRouter()

  const { data: masterBranch } = useMasterBranch()
  const { data: masterType } = useMasterDisbursementType()
  const { data: masterStatus } = useMasterStatus()
  const { data: masterPatmentMethod } = useMasterPaymentMethod()
  const { data: allData, refetch } = useGetAllDataById(dataHeaderStore.id)

  const dataHeader = {
    masterBranch: masterBranch?.data,
    masterType: masterType?.data,
    masterStatus: masterStatus?.data,
    masterPatmentMethod: masterPatmentMethod?.data
  }

  const objectsEqual = (o1: any, o2: any) => {
    return Object.keys(o1).length === Object.keys(o2).length && Object.keys(o1).every(p => o1[p] === o2[p])
  }

  useEffect(() => {
    refetch()
    if (allData) {
      if (allData.header?.length === 0) {
        router.push(`/disbursement`)
      } else if (allData?.header) {
        const newArray = {
          additional_information: allData?.header[0].additional_information,
          total_amount: allData?.header[0].total_amount,
          doc_date: moment(allData?.header?.[0].doc_date).format('YYYY-MM-DD'),
          id: allData?.header[0].id,
          ms_branch_: allData?.header[0].branch_id,
          ms_disbursement_type_: allData?.header[0].type_id,
          payment_method: allData?.header[0].payment_method,
          status: allData?.header[0].status,
          ms_status_: allData?.header[0].status_id
        }
        setValue('additional_information', allData?.header[0].additional_information)
        setValue('total_amount', allData?.header[0].total_amount)
        setValue('doc_date', moment(allData?.header?.[0].doc_date).format('YYYY-MM-DD'))
        setValue('id', allData?.header[0].id)
        setValue('ms_branch_', allData?.header[0].branch_id)
        setValue('ms_disbursement_type_', allData?.header[0].type_id)
        setValue('payment_method', allData?.header[0].payment_method)
        setValue('status', allData?.header[0].status)
        setValue('ms_status_', allData?.header[0].status_id)

        setNewDataHeader(newArray)
      }
    }
  }, [allData])

  const onSubmit = useCallback(
    (data: IFormValuesHeader) => {
      setFormData(data)
      toggleModalAdd()
    },
    [setFormData]
  )

  const backToDisbursement = useCallback(() => {
    router.push(`/disbursement`)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const toggleModalAdd = useCallback(() => {
    setOpenModalAdd(!openModalAdd)
  }, [openModalAdd])

  useEffect(() => {
    if (newDataHeader && objectsEqual(newDataHeader, watchAllInput)) {
      setDisableSubmit(true)
    } else {
      setDisableSubmit(false)
    }
  }, [newDataHeader, watchAllInput])

  const renderMain = useMemo(() => {
    return (
      <form onSubmit={handleSubmit(onSubmit)}>
        {newDataHeader ? (
          <Grid container spacing={5}>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel id='form-layouts-tabs-select-label'>Branch</InputLabel>
                <Controller
                  name={`ms_branch_`}
                  control={control}
                  defaultValue=''
                  rules={{
                    required: 'This is required'
                  }}
                  render={({ field }) => (
                    <Select
                      label='Branch'
                      value={dataHeader?.masterBranch?.result.length ? field.value : ''}
                      onChange={field.onChange}
                      error={get(errors, `ms_branch_.message`, '') === '' ? false : true}
                    >
                      {dataHeader?.masterBranch?.result?.map((val: any, index: number) => (
                        <MenuItem key={index} value={val.branch_id}>
                          {val.branch_name}
                        </MenuItem>
                      ))}
                    </Select>
                  )}
                />
              </FormControl>
              {errors.ms_branch_ && (
                <FormHelperText sx={{ color: 'error.main' }}>{errors.ms_branch_?.message}</FormHelperText>
              )}
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel id='form-layouts-tabs-select-label'>Disbursement Type</InputLabel>
                <Controller
                  name={`ms_disbursement_type_`}
                  control={control}
                  defaultValue=''
                  rules={{
                    required: 'This is required'
                  }}
                  render={({ field }) => (
                    <Select
                      label='Disbursement Type'
                      value={dataHeader?.masterType?.result.length ? field.value : ''}
                      onChange={field.onChange}
                      error={get(errors, `ms_disbursement_type_.message`, '') === '' ? false : true}
                    >
                      {dataHeader?.masterType?.result?.map((val: any, index: number) => (
                        <MenuItem key={index} value={val.type_id}>
                          {val.type_name}
                        </MenuItem>
                      ))}
                    </Select>
                  )}
                />
              </FormControl>
              {errors.ms_disbursement_type_ && (
                <FormHelperText sx={{ color: 'error.main' }}>{errors.ms_disbursement_type_?.message}</FormHelperText>
              )}
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel id='form-layouts-tabs-select-label'>Payment Method</InputLabel>
                <Controller
                  name={`payment_method`}
                  control={control}
                  defaultValue=''
                  rules={{
                    required: 'This is required'
                  }}
                  render={({ field }) => (
                    <Select
                      label='Payment Method'
                      value={dataHeader?.masterPatmentMethod?.result.length ? field.value : ''}
                      onChange={field.onChange}
                      error={get(errors, `payment_method.message`, '') === '' ? false : true}
                    >
                      {dataHeader?.masterPatmentMethod?.result?.map((val: any, index: number) => (
                        <MenuItem key={index} value={val.payment_method_id}>
                          {val.payment_method_name}
                        </MenuItem>
                      ))}
                    </Select>
                  )}
                />
              </FormControl>
              {errors.payment_method && (
                <FormHelperText sx={{ color: 'error.main' }}>{errors.payment_method.message}</FormHelperText>
              )}
            </Grid>
            {dataHeaderStore.ms_status_ === 1 ? (
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth>
                  <InputLabel id='form-layouts-tabs-select-label'>Master Status</InputLabel>
                  <Controller
                    name={`ms_status_`}
                    control={control}
                    defaultValue=''
                    rules={{
                      required: 'This is required'
                    }}
                    render={({ field }) => (
                      <Select
                        label='Master Status'
                        disabled
                        value={dataHeader?.masterStatus?.result.length ? field.value : ''}
                        onChange={field.onChange}
                        error={get(errors, `ms_status_.message`, '') === '' ? false : true}
                      >
                        {dataHeader?.masterStatus?.result?.map((val: any, index: number) => (
                          <MenuItem key={index} value={val.status_id}>
                            {val.status_name}
                          </MenuItem>
                        ))}
                      </Select>
                    )}
                  />
                </FormControl>
                {errors.ms_status_ && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.ms_status_.message}</FormHelperText>
                )}
              </Grid>
            ) : null}
            <Grid item xs={12} sm={6}>
              <Controller
                name={`total_amount`}
                control={control}
                defaultValue=''
                rules={{
                  required: 'This is required'
                }}
                render={({ field }) => (
                  <TextField
                    fullWidth
                    disabled
                    label='Amount'
                    type='tel'
                    value={field.value}
                    onChange={field.onChange}
                    onKeyPress={event => {
                      if (!/[0-9]/.test(event.key)) {
                        event.preventDefault()
                      }
                    }}
                    error={get(errors, `total_amount`, '') === '' ? false : true}
                  />
                )}
              />
              {errors.total_amount && (
                <FormHelperText sx={{ color: 'error.main' }}>{errors.total_amount.message}</FormHelperText>
              )}
            </Grid>
            <Grid item xs={12} sm={6}>
              <Controller
                name={`additional_information`}
                control={control}
                defaultValue=''
                rules={{
                  required: 'This is required'
                }}
                render={({ field }) => (
                  <TextField
                    fullWidth
                    label='Description'
                    value={field.value}
                    onChange={field.onChange}
                    error={get(errors, `additional_information.message`, '') === '' ? false : true}
                  />
                )}
              />
              {errors.additional_information && (
                <FormHelperText sx={{ color: 'error.main' }}>{errors.additional_information.message}</FormHelperText>
              )}
            </Grid>
            <Grid item xs={12} sm={6}>
              <Controller
                name={`doc_date`}
                control={control}
                defaultValue=''
                rules={{
                  required: 'This is required'
                }}
                render={({ field }) => (
                  <TextField
                    fullWidth
                    disabled
                    type='date'
                    label='Date'
                    value={field.value}
                    onChange={field.onChange}
                    error={get(errors, `doc_date.message`, '') === '' ? false : true}
                    InputLabelProps={{
                      shrink: true
                    }}
                  />
                )}
              />
              {errors.doc_date && (
                <FormHelperText sx={{ color: 'error.main' }}>{errors.doc_date.message}</FormHelperText>
              )}
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <Grid container alignItems='center' sx={{ ml: 2 }}>
                  <Grid item>
                    <div>Status</div>
                  </Grid>
                  <Grid item>
                    <Controller
                      name={`status`}
                      control={control}
                      render={({ field }) => <Switch checked={field.value ?? false} onChange={field.onChange} />}
                    />
                  </Grid>
                </Grid>
              </FormControl>
            </Grid>
          </Grid>
        ) : null}
        <Divider sx={{ my: 5 }} />
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'row-reverse'
          }}
        >
          <Button size='large' variant='contained' type='button' onClick={toggleModalAdd} disabled={disableSubmit}>
            {dataHeaderStore.ms_status_ == '3' ? 'Submit' : 'Save'}
          </Button>
          <Button
            size='large'
            type='button'
            sx={{ mr: 2 }}
            variant='outlined'
            color='secondary'
            onClick={backToDisbursement}
          >
            Back
          </Button>
        </Box>
        <Modal
          openModal={openModalAdd}
          title={'Update Header'}
          subtitle={'are you sure want to update this header?'}
          toggle={toggleModalAdd}
          onSubmit={onSubmit}
          titleButton={'Update'}
          titleBackButton={'Back'}
          isUpdate
        />
      </form>
    )
  }, [
    handleSubmit,
    onSubmit,
    dataHeaderStore,
    watchAllInput,
    register,
    errors,
    disableSubmit,
    backToDisbursement,
    openModalAdd
  ])

  return renderMain
}

export default TabHeader
