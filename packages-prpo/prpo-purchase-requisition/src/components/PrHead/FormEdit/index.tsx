import { useCallback, useEffect, useMemo, useState } from 'react'
import { Box, Button, Divider, FormHelperText, Grid, TextField, Typography, FormControl } from '@mui/material'

import { useForm } from 'react-hook-form'
import { get } from 'lodash'
import { FormAddPrHead } from 'src/types'
import moment from 'moment'
import { isVisible, isMandatory, isEnable } from '../../../../common'
import { useAppDispatch, useAppSelector } from 'prpo/src/hooks/useStore'
import { useRouter } from 'next/router'
import { useGetRequisitionSource } from 'src/hooks/prHead'
import { CoreUtilsNumbro } from '@prpo/utils'
import { CoreAuthActions } from '@prpo/auth'

interface IProps {
  data: any
  setFormData: (_val: FormAddPrHead) => void
  actionBack: (_val: boolean) => void
  dataParams: any
}

export function ModalAddUser(props: IProps) {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const { setFormData, data, actionBack, dataParams } = props

  const optionCurrency = ['IDR', 'USD', 'EUR']
  const userData = useAppSelector((state: any) => state?.auth?.userData)
  const fieldData = useAppSelector(
    (state: any) => state?.auth?.userData?.user_auth_object.find((x: any) => x.page_id === 1)?.auth_object_detail
  )

  const { data: reqSourceList } = useGetRequisitionSource()
  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)

  const reqSourceSelected = reqSourceList?.data?.result?.find((e: any) => e?.code === data?.req_source)

  const [reqSourceValue, setReqSourceValue] = useState<string>('')

  const {
    control,
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors }
  } = useForm<FormAddPrHead>({
    defaultValues: {}
  })

  useEffect(() => {
    if (data) {
      setValue('requisition', data?.req_num_desc)
      setValue('date', moment(data?.document_date).format('YYYY-MM-DD'))
      setValue('status', data?.status_header)
      setValue('approver', data?.approver)
      setValue('currency', 'IDR')
      reqSourceSelected
        ? setValue('req_source', reqSourceSelected?.code + ' - ' + reqSourceSelected?.name)
        : setValue('req_source', '')
      setValue('requisitionCost', CoreUtilsNumbro.default.formatCurrency(Number(data?.req_price).toFixed(2)))
      setValue('warehouse', data?.whse_code)
      setValue('requester', userData.user_name)

      setReqSourceValue(data?.req_source)
    }
  }, [data, setValue, setReqSourceValue, reqSourceSelected])

  const onSubmit = useCallback(
    (data: FormAddPrHead) => {
      setFormData(data)
    },
    [setFormData]
  )

  const renderMain = useMemo(() => {
    return (
      <>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid>
            <Typography variant='h6' gutterBottom>
              Form Detail PR Head
            </Typography>
            <Grid container spacing={3} sx={{ mt: 2 }}>
              <Grid item xs={12} sm={7}>
                {isVisible(fieldData, 'pr_head_edit_req_num') && (
                  <>
                    <TextField
                      id='pr_head_edit_req_num'
                      label='Req Num'
                      type='text'
                      size='small'
                      fullWidth
                      disabled={isEnable(fieldData, 'pr_head_edit_req_num')}
                      placeholder='Req Num'
                      color='primary'
                      {...register('requisition', isMandatory(fieldData, 'pr_head_edit_req_num'))}
                      error={get(errors, 'requisition.message', '') === '' ? false : true}
                    />
                    {errors.requisition && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.requisition.message}</FormHelperText>
                    )}
                  </>
                )}
              </Grid>
              <Grid item xs={12} sm={5}>
                {isVisible(fieldData, 'pr_head_edit_req_status') && (
                  <>
                    <TextField
                      id='pr_head_edit_req_status'
                      label='Req Status'
                      type='text'
                      size='small'
                      fullWidth
                      disabled={isEnable(fieldData, 'pr_head_edit_req_status')}
                      placeholder='Req Status'
                      color='primary'
                      {...register('status', isMandatory(fieldData, 'pr_head_edit_req_status'))}
                      error={get(errors, 'status.message', '') === '' ? false : true}
                    />
                    {errors.status && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.status.message}</FormHelperText>
                    )}
                  </>
                )}
              </Grid>
              <Grid item xs={12} sm={4}>
                {isVisible(fieldData, 'pr_head_edit_doc_date') && (
                  <>
                    <TextField
                      id='pr_head_edit_doc_date'
                      label='Document Date'
                      type='date'
                      size='small'
                      fullWidth
                      disabled={isEnable(fieldData, 'pr_head_edit_doc_date')}
                      InputLabelProps={{
                        shrink: true
                      }}
                      placeholder='Document Date'
                      color='primary'
                      {...register('date', isMandatory(fieldData, 'pr_head_edit_doc_date'))}
                      error={get(errors, 'requester.message', '') === '' ? false : true}
                    />
                    {errors.date && <FormHelperText sx={{ color: 'error.main' }}>{errors.date.message}</FormHelperText>}
                  </>
                )}
              </Grid>
              <Grid item xs={12} sm={5}>
                {isVisible(fieldData, 'pr_head_edit_requisition_cost') && (
                  <>
                    <TextField
                      id='pr_head_edit_requisition_cost'
                      label='Requisitions Cost'
                      className='field-currency'
                      type='text'
                      size='small'
                      fullWidth
                      disabled={isEnable(fieldData, 'pr_head_edit_requisition_cost')}
                      placeholder='Requisitions Cost'
                      color='primary'
                      {...register('requisitionCost', isMandatory(fieldData, 'pr_head_edit_requisition_cost'))}
                      error={get(errors, 'requester.message', '') === '' ? false : true}
                    />
                    {errors.requisitionCost && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.requisitionCost.message}</FormHelperText>
                    )}
                  </>
                )}
              </Grid>
              <Grid item xs={12} sm={3}>
                {isVisible(fieldData, 'pr_head_edit_currency') && (
                  <>
                    <TextField
                      id='pr_head_edit_currency'
                      label='Currency'
                      type='text'
                      size='small'
                      fullWidth
                      disabled={isEnable(fieldData, 'pr_head_edit_currency')}
                      placeholder='Requisitions Cost'
                      color='primary'
                      {...register('currency', isMandatory(fieldData, 'pr_head_edit_currency'))}
                      error={get(errors, 'currency.message', '') === '' ? false : true}
                    />
                    {errors.currency && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.currency.message}</FormHelperText>
                    )}
                  </>
                )}
              </Grid>
            </Grid>
            <Divider sx={{ my: 8 }} />
            <Grid container spacing={3}>
              <Grid item xs={12} sm={7}>
                {isVisible(fieldData, 'pr_head_edit_requester') && (
                  <>
                    <TextField
                      id='pr_head_edit_requester'
                      label='Requester'
                      type='text'
                      size='small'
                      fullWidth
                      disabled={isEnable(fieldData, 'pr_head_edit_requester')}
                      placeholder='Requester'
                      color='primary'
                      {...register('requester', isMandatory(fieldData, 'pr_head_edit_requester'))}
                      error={get(errors, 'requester.message', '') === '' ? false : true}
                    />
                    {errors.requester && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.requester.message}</FormHelperText>
                    )}
                  </>
                )}
              </Grid>
              <>
                {isVisible(fieldData, 'pr_head_edit_approver') && (
                  <Grid item xs={12} sm={7}>
                    <TextField
                      id='pr_head_edit_approver'
                      label='Approver'
                      type='text'
                      size='small'
                      fullWidth
                      disabled={isEnable(fieldData, 'pr_head_edit_approver')}
                      placeholder='Approver'
                      color='primary'
                      {...register('approver', isMandatory(fieldData, 'pr_head_edit_approver'))}
                      error={get(errors, 'approver.message', '') === '' ? false : true}
                    />
                    {errors.approver && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.approver.message}</FormHelperText>
                    )}
                  </Grid>
                )}
              </>
              <Grid item xs={12} sm={7}>
                {isVisible(fieldData, 'pr_head_edit_req_source') && (
                  <>
                    <FormControl fullWidth>
                      <TextField
                        id='pr_head_edit_req_source'
                        label='Req Source'
                        InputLabelProps={{
                          shrink: true
                        }}
                        type='text'
                        size='small'
                        fullWidth
                        disabled={isEnable(fieldData, 'pr_head_edit_req_source')}
                        color='primary'
                        {...register('req_source', isMandatory(fieldData, 'pr_head_edit_req_source'))}
                        error={get(errors, 'req_source.message', '') === '' ? false : true}
                      />
                      {errors.req_source && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.req_source.message}</FormHelperText>
                      )}
                    </FormControl>
                  </>
                )}
              </Grid>
              <Grid item xs={12} sm={7}>
                {isVisible(fieldData, 'pr_head_edit_warehouse') && (
                  <>
                    <TextField
                      id='pr_head_edit_warehouse'
                      label='WHSE Code'
                      type='text'
                      size='small'
                      fullWidth
                      disabled={isEnable(fieldData, 'pr_head_edit_warehouse')}
                      placeholder='WHSE Code'
                      color='primary'
                      {...register('warehouse', isMandatory(fieldData, 'pr_head_edit_warehouse'))}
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
              <Grid container direction='row' justifyContent='space-between' alignItems='center'>
                <Box>
                  {isVisible(fieldData, 'pr_head_edit_btn_back') && (
                    <>
                      <Button
                        id='pr_head_edit_btn_back'
                        color='error'
                        variant='contained'
                        size='medium'
                        type='button'
                        sx={{ mr: 2 }}
                        disabled={isEnable(fieldData, 'pr_head_edit_btn_back')}
                        onClick={() => actionBack(false)}
                      >
                        Back
                      </Button>
                    </>
                  )}
                  {isVisible(fieldData, 'pr_head_edit_btn_update') && (
                    <>
                      <Button
                        id='pr_head_edit_btn_update'
                        color='primary'
                        variant='contained'
                        size='medium'
                        disabled={isEnable(fieldData, 'pr_head_edit_btn_update')}
                        type='submit'
                      >
                        Update
                      </Button>
                    </>
                  )}
                </Box>
                {isVisible(fieldData, 'pr_head_edit_btn_lines') && (
                  <>
                    <Button
                      id='pr_head_edit_btn_lines'
                      color='primary'
                      variant='outlined'
                      size='medium'
                      type='button'
                      disabled={isEnable(fieldData, 'pr_head_edit_btn_lines')}
                      sx={{ ml: 3 }}
                      onClick={() => {
                        const url = `/purchase-requisition/lines/${data?.req_num}?req=${data?.req_num_desc}&status=${
                          data?.status_header
                        }&req_source=${data?.req_source}&date=${moment(data?.document_date).format(
                          'YYYY-MM-DD'
                        )}&req_num=${data?.req_num}`

                        let tempTab: any = []
                        let obj = dataMultiTab?.find((o: any) => o?.title === 'PR Head')
                        let objExist = dataMultiTab?.find((o: any) => o?.title === `PR Line ${data.req_num_desc}`)

                        let maxId = Math.max.apply(
                          Math,
                          dataMultiTab.map((o: any) => o.id)
                        )

                        dataMultiTab.map((val: any) =>
                          tempTab.push({
                            id: val.id,
                            title: val.title,
                            active: val.title !== `PR Line ${data?.req_num_desc}` ? false : true,
                            link: val.link,
                            payload: obj.title == val.title ? dataParams : val.payload
                          })
                        )

                        const payloadMultitab = [
                          ...tempTab,
                          {
                            id: maxId + 1,
                            title: `PR Line ${data?.req_num_desc}`,
                            link: url,
                            active: true,
                            payload: {}
                          }
                        ]

                        if (objExist === undefined) {
                          dispatch(CoreAuthActions.authSetMultiTab(payloadMultitab))
                          router.push(url)
                        } else {
                          dispatch(CoreAuthActions.authSetMultiTab(tempTab))
                          router.push(url)
                        }
                      }}
                    >
                      Lines
                    </Button>
                  </>
                )}
              </Grid>
            </Grid>
          </Grid>
        </form>
      </>
    )
  }, [setFormData, actionBack, data, reqSourceSelected, reqSourceValue, setReqSourceValue, dataParams])

  return renderMain
}

export default ModalAddUser
