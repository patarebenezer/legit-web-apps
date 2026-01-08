import { useCallback, useEffect, useMemo } from 'react'

import { Autocomplete, Box, Button, FormHelperText, Grid, TextField } from '@mui/material'
import { LoadingButton } from '@mui/lab'
import { Save } from '@mui/icons-material'
import { IListMDMatrix, UserList } from 'src/types'
// import { CoreUtilsNumbro } from '@prpo/utils'
import { useForm } from 'react-hook-form'
import { get } from 'lodash'
import { isVisible } from '../../../common'
import { useAppSelector } from 'prpo/src/hooks/useStore'
interface IProps {
  data: IListMDMatrix
  user: any
  setFormData: (_val: any) => void
  btnSaveAction: boolean
}

export function DetailItemVendor(props: IProps) {
  const { data, setFormData, user, btnSaveAction } = props

  const fieldData = useAppSelector(
    (state: any) => state?.auth?.userData?.user_auth_object.find((x: any) => x.page_id === 6)?.auth_object_detail
  )

  const newFirstElement = {
    user_id: 0,
    username: '-',
    user_role: null,
    useremail: null,
    userfullname: null
  }

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors }
  } = useForm<IListMDMatrix>({
    defaultValues: {}
  })
  const watchAllField = watch()

  // console.log('watchAllField', watchAllField)
  // console.log('user', user)

  let listApprover: UserList[] = [newFirstElement]
  let listNotify: UserList[] = [newFirstElement]

  user.map((e: any) => {
    if (e.user_role == 'R002' || e.user_role == 'R003' || e.user_role == 'R005' || e.user_role == 'R006') {
      listApprover.push(e)
    } else if (e.user_role == 'R004') {
      listNotify.push(e)
    }
  })

  const onSubmit = useCallback(
    (data: any) => {
      if (data.approver_1 !== null && data.approver_1.useremail == null) data.approver_1.useremail = ''
      if (data.approver_2 !== null && data.approver_2.useremail == null) data.approver_2.useremail = ''
      if (data.approver_3 !== null && data.approver_3.useremail == null) data.approver_3.useremail = ''
      if (data.notify_1 !== null && data.notify_1.useremail == null) data.notify_1.useremail = ''
      if (data.notify_2 !== null && data.notify_2.useremail == null) data.notify_2.useremail = ''
      if (data.notify_3 !== null && data.notify_3.useremail == null) data.notify_3.useremail = ''
      setFormData(data)
    },
    [setFormData]
  )

  useEffect(() => {
    setValue('amount', data.amount)
    setValue('approver_1', data.approver_1)
    setValue('approver_2', data.approver_2)
    setValue('approver_3', data.approver_3)
    setValue('notify_1', data.notify_1)
    setValue('notify_2', data.notify_2)
    setValue('notify_3', data.notify_3)
  }, [setValue, data])

  const renderMain = useMemo(() => {
    return (
      <>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Box sx={{ marginBottom: 5, mx: 4 }}>
            <Grid container spacing={3} style={{ padding: '6px' }}>
              <Grid item xs={12} md={2}>
                <TextField
                  id='site_code'
                  label='Site Code'
                  type='text'
                  size='small'
                  value={data.site_code ? data.site_code : '-'}
                  disabled
                  fullWidth
                  color='primary'
                />
              </Grid>
              <Grid item xs={12} md={2}>
                <TextField
                  id='whse_code'
                  label='Warehouse Code'
                  type='text'
                  size='small'
                  value={data.whse_code ? data.whse_code : '-'}
                  disabled
                  fullWidth
                  color='primary'
                />
              </Grid>
              <Grid item xs={12} md={2}>
                <TextField
                  id='product_code'
                  label='Product Code'
                  type='text'
                  size='small'
                  value={data.product_code ? data.product_code : '-'}
                  disabled
                  fullWidth
                  color='primary'
                />
              </Grid>
              <Grid item xs={12} md={2}>
                {data.site_code !== '-' ? (
                  <>
                    <Autocomplete
                      disableClearable
                      id='approver_1'
                      options={(listApprover as UserList[]) || []}
                      onChange={(_, values) =>
                        values !== null && setValue('approver_1', values.username !== '-' ? values : null)
                      }
                      value={watchAllField.approver_1 ? watchAllField.approver_1 : { username: '-' }}
                      getOptionLabel={(options: UserList) => `${options.username}`}
                      renderInput={params => (
                        <TextField
                          {...params}
                          // {...register('approver_1', { required: 'This is required' })}
                          size='small'
                          InputLabelProps={{ shrink: true }}
                          label='Approver 1'
                          error={get(errors, 'approver_1.message', '') === '' ? false : true}
                        />
                      )}
                    />
                    {errors.approver_1 && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.approver_1.message}</FormHelperText>
                    )}
                  </>
                ) : (
                  <TextField label='Approver 1' value={'-'} disabled size='small' fullWidth />
                )}
              </Grid>
              <Grid item xs={12} md={2}>
                {data.site_code !== '-' ? (
                  <Autocomplete
                    disableClearable
                    id='approver_2'
                    options={(listApprover as UserList[]) || []}
                    onChange={(_, values) =>
                      values !== null && setValue('approver_2', values.username !== '-' ? values : null)
                    }
                    value={watchAllField.approver_2 ? watchAllField.approver_2 : { username: '-' }}
                    getOptionLabel={(options: UserList) => `${options.username}`}
                    renderInput={params => (
                      <TextField {...params} size='small' InputLabelProps={{ shrink: true }} label='Approver 2' />
                    )}
                  />
                ) : (
                  <TextField label='Approver 2' value={'-'} disabled size='small' fullWidth />
                )}
              </Grid>
              <Grid item xs={12} md={2}>
                {data.site_code !== '-' ? (
                  <Autocomplete
                    disableClearable
                    id='approver_3'
                    options={(listApprover as UserList[]) || []}
                    onChange={(_, values) =>
                      values !== null && setValue('approver_3', values.username !== '-' ? values : null)
                    }
                    value={watchAllField.approver_3 ? watchAllField.approver_3 : { username: '-' }}
                    getOptionLabel={(options: UserList) => `${options.username}`}
                    renderInput={params => (
                      <TextField {...params} size='small' InputLabelProps={{ shrink: true }} label='Approver 3' />
                    )}
                  />
                ) : (
                  <TextField label='Approver 3' value={'-'} disabled size='small' fullWidth />
                )}
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  id='whse_name'
                  label='Warehouse Name'
                  type='text'
                  size='small'
                  value={data.whse_name ? data.whse_name : '-'}
                  disabled
                  fullWidth
                  color='primary'
                />
              </Grid>
              <Grid item xs={12} md={2}>
                {data.site_code !== '-' ? (
                  <>
                    <Autocomplete
                      disableClearable
                      id='notify_1'
                      options={(listNotify as UserList[]) || []}
                      onChange={(_, values) =>
                        values !== null && setValue('notify_1', values.username !== '-' ? values : null)
                      }
                      value={watchAllField.notify_1 ? watchAllField.notify_1 : { username: '-' }}
                      getOptionLabel={(options: UserList) => `${options.username}`}
                      renderInput={params => (
                        <TextField
                          {...params}
                          // {...register('notify_1', { required: 'This is required' })}
                          size='small'
                          InputLabelProps={{ shrink: true }}
                          label='Notify 1'
                          error={get(errors, 'notify_1.message', '') === '' ? false : true}
                        />
                      )}
                    />
                    {errors.notify_1 && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.notify_1.message}</FormHelperText>
                    )}
                  </>
                ) : (
                  <TextField label='Notify 1' value={'-'} disabled size='small' fullWidth />
                )}
              </Grid>
              <Grid item xs={12} md={2}>
                {data.site_code !== '-' ? (
                  <Autocomplete
                    disableClearable
                    id='notify_2'
                    options={(listNotify as UserList[]) || []}
                    onChange={(_, values) =>
                      values !== null && setValue('notify_2', values.username !== '-' ? values : null)
                    }
                    value={watchAllField.notify_2 ? watchAllField.notify_2 : { username: '-' }}
                    getOptionLabel={(options: UserList) => `${options.username}`}
                    renderInput={params => (
                      <TextField {...params} size='small' InputLabelProps={{ shrink: true }} label='Notify 2' />
                    )}
                  />
                ) : (
                  <TextField label='Notify 2' value={'-'} disabled size='small' fullWidth />
                )}
              </Grid>
              <Grid item xs={12} md={2}>
                {data.site_code !== '-' ? (
                  <Autocomplete
                    disableClearable
                    id='notify_3'
                    options={(listNotify as UserList[]) || []}
                    onChange={(_, values) =>
                      values !== null && setValue('notify_3', values.username !== '-' ? values : null)
                    }
                    value={watchAllField.notify_3 ? watchAllField.notify_3 : { username: '-' }}
                    getOptionLabel={(options: UserList) => `${options.username}`}
                    renderInput={params => (
                      <TextField {...params} size='small' InputLabelProps={{ shrink: true }} label='Notify 3' />
                    )}
                  />
                ) : (
                  <TextField label='Notify 3' value={'-'} disabled size='small' fullWidth />
                )}
              </Grid>
            </Grid>

            <Grid container spacing={3} style={{ padding: '6px' }}>
              <Grid item xs={3}>
                <TextField
                  id='approval_level'
                  label='Approval Level'
                  type='text'
                  size='small'
                  value={data.approval_level ? data.approval_level : '0'}
                  disabled
                  fullWidth
                  color='primary'
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <TextField
                  id='stage_approval'
                  label='Stage Approval'
                  type='text'
                  size='small'
                  value={data.stage_approval ? data.stage_approval : '-'}
                  disabled
                  fullWidth
                  color='primary'
                />
              </Grid>
              <Grid item xs={6} md={4}>
                <TextField
                  id='amount'
                  label='Amount'
                  type='text'
                  size='small'
                  disabled={data.amount == '-'}
                  fullWidth
                  color='primary'
                  InputLabelProps={{ shrink: true }}
                  onKeyPress={event => {
                    if (!/^[0-9|\.]+$/.test(event.key)) {
                      event.preventDefault()
                    }
                  }}
                  {...register('amount', { required: 'This is required' })}
                  error={get(errors, 'amount.message', '') === '' ? false : true}
                />
                {errors.amount && <FormHelperText sx={{ color: 'error.main' }}>{errors.amount.message}</FormHelperText>}
              </Grid>
              {isVisible(fieldData, 'btn_update_master_approval_matrix') && (
                <Grid item xs={12} md={2}>
                  {!btnSaveAction ? (
                    <Button
                      id='matrix_approval_btn_update'
                      fullWidth
                      disabled={data.site_code == '-'}
                      color='primary'
                      variant='contained'
                      type='submit'
                    >
                      Update
                    </Button>
                  ) : (
                    <LoadingButton loading fullWidth loadingPosition='start' startIcon={<Save />} variant='contained'>
                      Update
                    </LoadingButton>
                  )}
                </Grid>
              )}
            </Grid>
          </Box>
        </form>
      </>
    )
  }, [
    register,
    setValue,
    handleSubmit,
    onSubmit,
    errors,
    data.site_code,
    data.whse_code,
    data.product_code,
    data.whse_name,
    data.approval_level,
    data.stage_approval,
    data.amount,
    watchAllField.approver_1,
    watchAllField.approver_2,
    watchAllField.approver_3,
    watchAllField.notify_1,
    watchAllField.notify_2,
    watchAllField.notify_3,
    btnSaveAction
  ])

  return renderMain
}

export default DetailItemVendor
