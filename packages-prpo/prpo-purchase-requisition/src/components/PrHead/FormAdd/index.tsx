import { useCallback, useEffect, useMemo, useState } from 'react'

import {
  Button,
  Divider,
  FormControl,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography
} from '@mui/material'

import { useForm } from 'react-hook-form'
import { isVisible, isMandatory, isEnable } from '../../../../common'

import { get } from 'lodash'
import { FormAddPrHead } from 'src/types'
import { useAppSelector } from 'prpo/src/hooks/useStore'
import { useGetRequisitionSource } from 'src/hooks/prHead'
import moment from 'moment'

interface IProps {
  isReset: boolean
  setFormData: (_val: FormAddPrHead) => void
  setReqSource: (val: any) => void
}

export function ModalAddUser(props: IProps) {
  const { isReset, setFormData, setReqSource } = props
  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const fieldData = useAppSelector(
    (state: any) => state?.auth?.userData?.user_auth_object.find((x: any) => x.page_id === 1)?.auth_object_detail
  )
  const optionCurrency = ['IDR', 'USD', 'EUR']

  const { data } = useGetRequisitionSource()
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === 'PR Head')?.payload

  const [reqSourceDefault, setReqSourceDefault] = useState<string>('')

  const {
    control,
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors }
  } = useForm<FormAddPrHead>({
    defaultValues: {}
  })

  useEffect(() => {
    setValue('requester', userData.user_name)
    setValue('warehouse', userData.user_whse.default_whse_code)
    setValue('site_code', userData.user_whse.default_site_code)
    setValue('date', moment(new Date()).format('YYYY-MM-DD'))
    setValue('status', 'Requested')
    setValue('requisitionCost', '0')

    if (activeTabData?.req_source !== undefined) {
      setReqSourceDefault(activeTabData?.req_source)
    } else {
      setReqSourceDefault(' ')
    }
  }, [isReset, reset, activeTabData?.req_source, setReqSourceDefault, userData])

  const onSubmit = useCallback(
    (data: FormAddPrHead) => {
      data.req_source = reqSourceDefault
      setFormData(data)
    },
    [setFormData, reqSourceDefault]
  )

  const renderMain = useMemo(() => {
    return (
      <>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid>
            <Typography variant='h6' gutterBottom>
              Form Add PR Head
            </Typography>
            <Grid container spacing={3} sx={{ mt: 2 }}>
              <Grid item xs={12} sm={7}>
                {isVisible(fieldData, 'pr_head_add_req_num') && (
                  <>
                    <TextField
                      id='pr_head_add_req_num'
                      label='Req Num'
                      type='text'
                      size='small'
                      fullWidth
                      disabled={isEnable(fieldData, 'pr_head_add_req_num')}
                      placeholder='Req Num'
                      color='primary'
                      {...register('requisition', isMandatory(fieldData, 'pr_head_add_req_num'))}
                      error={get(errors, 'requisition.message', '') === '' ? false : true}
                    />
                    {errors.requisition && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.requisition.message}</FormHelperText>
                    )}
                  </>
                )}
              </Grid>
              <Grid item xs={12} sm={5}>
                {isVisible(fieldData, 'pr_head_add_req_status') && (
                  <>
                    <TextField
                      id='pr_head_add_req_status'
                      label='Req Status'
                      type='text'
                      size='small'
                      fullWidth
                      disabled={isEnable(fieldData, 'pr_head_add_req_status')}
                      placeholder='Req Status'
                      color='primary'
                      {...register('status', isMandatory(fieldData, 'pr_head_add_req_status'))}
                      error={get(errors, 'status.message', '') === '' ? false : true}
                    />
                    {errors.status && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.status.message}</FormHelperText>
                    )}
                  </>
                )}
              </Grid>
              <Grid item xs={12} sm={4}>
                {isVisible(fieldData, 'pr_head_add_doc_date') && (
                  <>
                    <TextField
                      id='pr_head_add_doc_date'
                      label='Document Date'
                      type='date'
                      size='small'
                      fullWidth
                      disabled={isEnable(fieldData, 'pr_head_add_doc_date')}
                      InputLabelProps={{
                        shrink: true
                      }}
                      placeholder='Document Date'
                      color='primary'
                      {...register('date', isMandatory(fieldData, 'pr_head_add_doc_date'))}
                      error={get(errors, 'requester.message', '') === '' ? false : true}
                    />
                    {errors.date && <FormHelperText sx={{ color: 'error.main' }}>{errors.date.message}</FormHelperText>}
                  </>
                )}
              </Grid>
              <Grid item xs={12} sm={5}>
                {isVisible(fieldData, 'pr_head_add_requisition_cost') && (
                  <>
                    <TextField
                      id='pr_head_add_requisition_cost'
                      label='Requisitions Cost'
                      className='field-currency'
                      type='text'
                      size='small'
                      fullWidth
                      disabled={isEnable(fieldData, 'pr_head_add_requisition_cost')}
                      placeholder='Requisitions Cost'
                      color='primary'
                      {...register('requisitionCost', isMandatory(fieldData, 'pr_head_add_requisition_cost'))}
                      error={get(errors, 'requester.message', '') === '' ? false : true}
                    />
                    {errors.requisitionCost && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.requisitionCost.message}</FormHelperText>
                    )}
                  </>
                )}
              </Grid>
              <Grid item xs={12} sm={3}>
                {isVisible(fieldData, 'pr_head_add_currency') && (
                  <>
                    <FormControl fullWidth>
                      <InputLabel id='demo-simple-select-label'>Currency</InputLabel>
                      <Select
                        id='pr_head_add_currency'
                        defaultValue={data?.currency ?? 'IDR'}
                        {...register('currency', isMandatory(fieldData, 'pr_head_add_currency'))}
                        size='small'
                        label='Currency'
                        error={get(errors, 'currency.message', '') === '' ? false : true}
                      >
                        {optionCurrency.map((item: any, idx: number) => (
                          <MenuItem key={idx} value={item}>
                            {item}
                          </MenuItem>
                        ))}
                      </Select>

                      {errors.currency && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.currency.message}</FormHelperText>
                      )}
                    </FormControl>
                  </>
                )}
              </Grid>
            </Grid>
            <Divider sx={{ my: 8 }} />
            <Grid container spacing={3}>
              <Grid item xs={12} sm={7}>
                {isVisible(fieldData, 'pr_head_add_requester') && (
                  <>
                    <TextField
                      id='pr_head_add_requester'
                      label='Requester'
                      type='text'
                      size='small'
                      fullWidth
                      disabled={isEnable(fieldData, 'pr_head_add_requester')}
                      placeholder='Requester'
                      color='primary'
                      {...register('requester', isMandatory(fieldData, 'pr_head_add_requester'))}
                      error={get(errors, 'requester.message', '') === '' ? false : true}
                    />
                    {errors.requester && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.requester.message}</FormHelperText>
                    )}
                  </>
                )}
              </Grid>
              <>
                {isVisible(fieldData, 'pr_head_add_approver') && (
                  <Grid item xs={12} sm={7}>
                    <>
                      <TextField
                        id='pr_head_add_approver'
                        label='Approver'
                        type='text'
                        size='small'
                        fullWidth
                        disabled={isEnable(fieldData, 'pr_head_add_approver')}
                        placeholder='Approver'
                        color='primary'
                        {...register('approver', isMandatory(fieldData, 'pr_head_add_approver'))}
                        error={get(errors, 'approver.message', '') === '' ? false : true}
                      />
                      {errors.approver && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.approver.message}</FormHelperText>
                      )}
                    </>
                  </Grid>
                )}
              </>
              <Grid item xs={12} sm={7}>
                {isVisible(fieldData, 'pr_head_add_req_source') && (
                  <>
                    <FormControl fullWidth>
                      <InputLabel id='demo-simple-select-label'>Req Source</InputLabel>
                      <Select
                        id='pr_head_add_req_source'
                        size='small'
                        label='Req Source'
                        value={reqSourceDefault}
                        {...register(`req_source`, {
                          required: 'This is required'
                        })}
                        onChange={(_, value: any) => {
                          setReqSourceDefault(value.props.value)
                          setReqSource(value.props.value)
                        }}
                      >
                        <MenuItem value=' '></MenuItem>
                        {data?.data?.result?.map((item: any, idx: any) => (
                          <MenuItem key={idx} value={item?.code}>{`${item?.code} - ${item?.name}`}</MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                    {errors.req_source ? (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.req_source.message}</FormHelperText>
                    ) : null}
                  </>
                )}
              </Grid>
              <Grid item xs={12} sm={7}>
                {isVisible(fieldData, 'pr_head_add_warehouse') && (
                  <>
                    <TextField
                      id='pr_head_add_warehouse'
                      label='WHSE Code'
                      type='text'
                      size='small'
                      fullWidth
                      disabled={isEnable(fieldData, 'pr_head_add_warehouse')}
                      placeholder='WHSE Code'
                      color='primary'
                      {...register('warehouse', isMandatory(fieldData, 'pr_head_add_warehouse'))}
                      error={get(errors, 'warehouse.message', '') === '' ? false : true}
                    />
                    {errors.warehouse && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.warehouse.message}</FormHelperText>
                    )}
                  </>
                )}
              </Grid>
            </Grid>

            <Grid item xs={12} sx={{ marginTop: 5 }}>
              {isVisible(fieldData, 'pr_head_add_btn_submit') && (
                <>
                  <Button
                    id='pr_head_add_btn_submit'
                    color='primary'
                    variant='contained'
                    size='medium'
                    disabled={isEnable(fieldData, 'pr_head_add_btn_submit')}
                    type='submit'
                  >
                    Submit
                  </Button>
                </>
              )}
            </Grid>
          </Grid>
        </form>
      </>
    )
  }, [
    handleSubmit,
    onSubmit,
    fieldData,
    register,
    errors,
    data?.currency,
    data?.data?.result,
    optionCurrency,
    reqSourceDefault,
    setReqSource
  ])

  return renderMain
}

export default ModalAddUser
