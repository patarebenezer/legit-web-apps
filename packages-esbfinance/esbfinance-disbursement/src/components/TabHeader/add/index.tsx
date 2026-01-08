import { useCallback, useEffect, useMemo } from 'react'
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
  TextField
} from '@mui/material'
import { Controller } from 'react-hook-form'
import { useMasterBranch, useMasterDisbursementType, useMasterStatus, useMasterPaymentMethod } from 'src/hooks'
import { IFormValuesHeader } from 'src/types'
import { useRouter } from 'next/router'

interface IProps {
  setFormData: (_val: IFormValuesHeader) => void
}

export function TabHeader(props: IProps) {
  const { setFormData } = props
  const dataHeaderStore = useAppSelector((state: any) => state?.disbursement?.dataHeader)
  const dataDetailStore = useAppSelector((state: any) => state?.disbursement?.dataDetail)

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm<IFormValuesHeader>({
    defaultValues: {}
  })

  useEffect(() => {
    if (dataDetailStore.listDetail && dataDetailStore.listDetail.length) {
      const totalAmountDetail: number = dataDetailStore.listDetail
        .map((item: any) => item.amount)
        .reduce((prev: any, curr: any) => {
          return parseInt(prev) + parseInt(curr)
        })
      if (totalAmountDetail) {
        setValue('total_amount', totalAmountDetail)
      } else {
        setValue('total_amount', 0)
      }
    } else {
      setValue('total_amount', 0)
    }
    setValue('additional_information', dataHeaderStore.additional_information)
    setValue('ms_branch_', dataHeaderStore.ms_branch_)
    setValue('ms_disbursement_type_', dataHeaderStore.ms_disbursement_type_)
    setValue('payment_method', dataHeaderStore.payment_method)
    setValue('doc_date', new Date().toISOString().slice(0, 10))
  }, [dataDetailStore.listDetail, dataHeaderStore, dataHeaderStore.listDetail, setValue])

  const { data: masterBranch } = useMasterBranch()
  const { data: masterType } = useMasterDisbursementType()
  const { data: masterStatus } = useMasterStatus()
  const { data: masterPatmentMethod } = useMasterPaymentMethod()

  const dataHeader = {
    masterBranch: masterBranch?.data,
    masterType: masterType?.data,
    masterStatus: masterStatus?.data,
    masterPatmentMethod: masterPatmentMethod?.data
  }

  const onSubmit = useCallback(
    (data: IFormValuesHeader) => {
      setFormData(data)
    },
    [setFormData]
  )

  const renderMain = useMemo(() => {
    return (
      <form onSubmit={handleSubmit(onSubmit)}>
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
            {errors.doc_date && <FormHelperText sx={{ color: 'error.main' }}>{errors.doc_date.message}</FormHelperText>}
          </Grid>
        </Grid>
        <Divider sx={{ my: 5 }} />
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'row-reverse'
          }}
        >
          <Button size='large' variant='contained' type='submit'>
            Next
          </Button>
        </Box>
      </form>
    )
  }, [
    handleSubmit,
    onSubmit,
    control,
    errors,
    dataHeader?.masterBranch?.result,
    dataHeader?.masterType?.result,
    dataHeader?.masterPatmentMethod?.result
  ])

  return renderMain
}

export default TabHeader
