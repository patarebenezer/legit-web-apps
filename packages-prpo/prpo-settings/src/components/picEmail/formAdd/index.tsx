import { useCallback, useEffect, useMemo, useState } from 'react'

import { Autocomplete, Box, Button, CardHeader, Grid, TextField } from '@mui/material'
import { LoadingButton } from '@mui/lab'

import { useForm } from 'react-hook-form'
import { get, isEmpty } from 'lodash'

import { IFormAddPicEmail, IListWarehouse, IUserDataList } from 'src/types'
import { Save } from '@mui/icons-material'
import { useAppSelector } from 'prpo/src/hooks/useStore'

interface IProps {
  listWarehouse: IListWarehouse[] | undefined
  listUserData: IUserDataList[] | undefined
  setFormData: (_val: any) => void
  isReset: boolean
  isLoadingAction: boolean
  setFormTemp: (_val: any) => void
}

export function FormAdd(props: IProps) {
  const { setFormData, isReset, isLoadingAction, setFormTemp, listWarehouse, listUserData } = props

  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === 'PIC Email Vendor Confirmation')?.payload

  const [warehouseValue, setWarehouseValue] = useState<any>()
  const [userDataValue, setUserDataValue] = useState<any>([])

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors }
  } = useForm<IFormAddPicEmail>({
    defaultValues: {
      whse: '',
      user_email: '',
      user_name: '',
      user_fullname: ''
    }
  })

  const onSubmit = useCallback(
    (data: IFormAddPicEmail) => {
      delete data.user_name_data.userLabel
      setFormData(data)
    },
    [setFormData]
  )

  const wathcField = watch()

  useEffect(() => {
    if (activeTabData?.formAddState !== undefined) {
      setValue('user_email', activeTabData?.formAddState?.user_email)
      setValue('user_name', activeTabData?.formAddState?.user_name)
      setValue('user_fullname', activeTabData?.formAddState?.user_fullname)
      setValue('user_name_data', activeTabData?.formAddState?.user_name_data)
      setValue('whse', activeTabData?.formAddState?.whse)
      setWarehouseValue(activeTabData?.formAddState?.warehouseValue)
      setUserDataValue(activeTabData?.formAddState?.userDataValue)
    }
  }, [activeTabData?.formAddState, setValue])

  const onResetField = useCallback(() => {
    reset({
      whse: undefined,
      user_email: '',
      user_name: '',
      user_fullname: '',
      user_name_data: undefined
    })
    setWarehouseValue(undefined)
    setUserDataValue([])
  }, [reset])

  useEffect(() => {
    if (isReset) {
      onResetField()
    }
  }, [isReset, onResetField])

  useEffect(() => {
    const data = {
      user_email: wathcField.user_email,
      user_name: wathcField.user_name,
      user_fullname: wathcField.user_fullname,
      whse: wathcField.whse,
      user_name_data: wathcField.user_name_data,
      userDataValue,
      warehouseValue
    }
    setFormTemp(data)

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [warehouseValue, wathcField.user_fullname, wathcField.user_name, wathcField.whse, wathcField.user_name_data])

  const renderMain = useMemo(() => {
    return (
      <>
        <form onSubmit={handleSubmit(onSubmit)} autoComplete='off'>
          <CardHeader title='Form Add PIC Email' />
          <Grid container spacing={3} paddingX={3} paddingY={5}>
            {/* USERNAME */}
            <Grid item xs={6}>
              <Autocomplete
                id='pic_email_username'
                disablePortal
                disableClearable
                limitTags={2}
                options={
                  listUserData?.map((e: any) => ({
                    ...e,
                    userLabel: `${e?.username} - ${e?.userfullname}`
                  })) || []
                }
                onChange={(_, values) => {
                  setUserDataValue(values)
                  setValue('user_name_data', values)
                  setValue('user_fullname', values?.userfullname)
                  setValue('user_name', values?.username)
                }}
                value={userDataValue || []}
                getOptionLabel={(options: any) => options.userLabel || options}
                renderOption={(props, option) => {
                  return (
                    <li {...props} key={option.user_id}>
                      {option.userLabel}
                    </li>
                  )
                }}
                fullWidth
                renderInput={params => (
                  <TextField
                    {...params}
                    className='form-control'
                    placeholder='Username'
                    size='small'
                    InputLabelProps={{ shrink: true }}
                    label='Username'
                    color='primary'
                  />
                )}
              />
            </Grid>

            {/* FULLNAME */}
            <Grid item xs={6}>
              <TextField
                id='pic_email_fullname'
                label='Fullname'
                type='text'
                disabled
                size='small'
                value={wathcField?.user_fullname}
                fullWidth
                InputLabelProps={{
                  shrink: true
                }}
                placeholder='Fullname'
                color='primary'
              />
            </Grid>

            {/* EMAIL */}
            <Grid item xs={6}>
              <TextField
                id='pic_email_useremail'
                label='Email'
                type='email'
                autoComplete='no'
                size='small'
                fullWidth
                InputLabelProps={{
                  shrink: true
                }}
                placeholder='Email'
                color='primary'
                {...register('user_email', {
                  required: 'This is required.'
                })}
                error={get(errors, 'user_email', '') === '' ? false : true}
                helperText={get(errors, 'user_email.message', undefined)}
                required={isEmpty(wathcField.user_email)}
              />
            </Grid>

            {/* WHSE */}
            <Grid item xs={6}>
              <Autocomplete
                disableClearable
                limitTags={2}
                id='pic_email_warehouse'
                fullWidth
                options={(listWarehouse as IListWarehouse[]) || []}
                onChange={(_, values) => {
                  setWarehouseValue(values)
                  setValue('whse', values?.whse_code)
                }}
                getOptionLabel={(options: IListWarehouse) => options.whse_code}
                isOptionEqualToValue={(option, value) => option.id === value.id}
                value={
                  warehouseValue
                    ? warehouseValue
                    : {
                        whse_code: ''
                      }
                }
                renderOption={(props: React.HTMLAttributes<HTMLLIElement>, option: Partial<IListWarehouse>) => {
                  return (
                    <li {...props} key={option.id}>
                      {option.whse_code}
                    </li>
                  )
                }}
                renderInput={params => (
                  <TextField
                    {...params}
                    className='form-control'
                    placeholder='WHSE Code'
                    size='small'
                    InputLabelProps={{ shrink: true }}
                    label='WHSE Code'
                    color='primary'
                    required={isEmpty(wathcField.whse)}
                  />
                )}
              />
            </Grid>

            <Grid item xs={12} md={12} mt={10}>
              <Box display={'flex'} justifyContent={'end'} gap={3}>
                <Button
                  id='pic_email_reset'
                  color='primary'
                  variant='outlined'
                  size='medium'
                  type='button'
                  onClick={onResetField}
                >
                  Reset
                </Button>
                {isLoadingAction ? (
                  <LoadingButton loading loadingPosition='start' startIcon={<Save />} variant='contained'>
                    Save
                  </LoadingButton>
                ) : (
                  <Button id='pic_email_save' color='primary' variant='contained' size='medium' type='submit'>
                    Save
                  </Button>
                )}
              </Box>
            </Grid>
          </Grid>
        </form>
      </>
    )
  }, [
    errors,
    handleSubmit,
    isLoadingAction,
    listUserData,
    listWarehouse,
    onResetField,
    onSubmit,
    register,
    setValue,
    userDataValue,
    warehouseValue,
    wathcField.user_email,
    wathcField?.user_fullname,
    wathcField.whse
  ])

  return renderMain
}

export default FormAdd
