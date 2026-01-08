import { useCallback, useEffect, useMemo, useState } from 'react'

import { Autocomplete, Box, Button, CardHeader, Grid, TextField } from '@mui/material'
import { LoadingButton } from '@mui/lab'

import { useForm } from 'react-hook-form'
import { isEmpty } from 'lodash'

import { IFormUpdatePicEmail, IListPicEmail, IListWarehouse, IUserDataList } from 'src/types'
import { Save } from '@mui/icons-material'
import { useAppSelector } from 'prpo/src/hooks/useStore'

interface IProps {
  dataItem: IListPicEmail | undefined
  listWarehouse: IListWarehouse[] | undefined
  listUserData: IUserDataList[] | undefined
  setFormData: (_val: any) => void
  isLoadingAction: boolean
  setFormTemp: (_val: any) => void
  actionDelete: () => void
}

export function FormEdit(props: IProps) {
  const { setFormData, isLoadingAction, setFormTemp, listWarehouse, actionDelete, dataItem, listUserData } = props

  const dataMultiTab = useAppSelector((state: any) => state.auth?.userData?.multitab)
  const activeTabData = dataMultiTab?.find((o: any) => o?.title === 'PIC Email Vendor Confirmation')?.payload

  const [warehouseValue, setWarehouseValue] = useState<any>()
  const [userDataValue, setUserDataValue] = useState<any>([])

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: {}
  } = useForm<IFormUpdatePicEmail>({
    defaultValues: {}
  })

  const onSubmit = useCallback(
    (data: IFormUpdatePicEmail) => {
      delete data.user_name_data.userLabel
      setFormData(data)
    },
    [setFormData]
  )

  const wathcField = watch()

  useEffect(() => {
    setValue(
      'user_email',
      activeTabData?.formEditState?.user_email ? activeTabData?.formEditState?.user_email : dataItem?.user_email
    )
    setValue(
      'user_name',
      activeTabData?.formEditState?.user_name ? activeTabData?.formEditState?.user_name : dataItem?.user_name
    )
    setValue(
      'user_fullname',
      activeTabData?.formEditState?.user_fullname
        ? activeTabData?.formEditState?.user_fullname
        : dataItem?.user_fullname
    )
    setValue(
      'user_name_data',
      activeTabData?.formEditState?.user_name_data
        ? activeTabData?.formEditState?.user_name_data
        : dataItem?.user_name_data
    )
    setValue(
      'whse',
      activeTabData?.formEditState?.warehouseValue?.whse_code
        ? activeTabData?.formEditState?.warehouseValue?.whse_code
        : dataItem?.whse
    )
    setWarehouseValue({
      whse_code: activeTabData?.formEditState?.whse ? activeTabData?.formEditState?.whse : dataItem?.whse
    })
    setUserDataValue(
      activeTabData?.formEditState?.userDataValue
        ? activeTabData?.formEditState?.userDataValue
        : {
            ...dataItem?.user_name_data,
            userLabel: `${dataItem?.user_name} - ${dataItem?.user_fullname}`
          }
    )
  }, [
    activeTabData?.formEditState?.userDataValue,
    activeTabData?.formEditState?.user_email,
    activeTabData?.formEditState?.user_fullname,
    activeTabData?.formEditState?.user_name,
    activeTabData?.formEditState?.user_name_data,
    activeTabData?.formEditState?.warehouseValue,
    activeTabData?.formEditState?.whse,
    dataItem?.user_email,
    dataItem?.user_fullname,
    dataItem?.user_name,
    dataItem?.user_name_data,
    dataItem?.whse,
    setValue
  ])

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
  }, [
    warehouseValue,
    wathcField.user_name_data,
    wathcField.user_email,
    wathcField.user_fullname,
    wathcField.user_name,
    wathcField.whse,
    userDataValue
  ])

  const renderMain = useMemo(() => {
    return (
      <>
        <form onSubmit={handleSubmit(onSubmit)}>
          <CardHeader title='Form Edit PIC Email' />
          <Grid container spacing={3} paddingX={3} paddingY={5}>
            {/* USERNAME */}
            <Grid item xs={6}>
              <Autocomplete
                id='pic_email_username'
                disableClearable
                disablePortal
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
                required={isEmpty(wathcField.user_email)}
                size='small'
                fullWidth
                InputLabelProps={{
                  shrink: true
                }}
                placeholder='Email'
                color='primary'
                {...register('user_email')}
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
                    required={isEmpty(wathcField.whse)}
                    className='form-control'
                    placeholder='WHSE Code'
                    size='small'
                    InputLabelProps={{ shrink: true }}
                    label='WHSE Code'
                    color='primary'
                  />
                )}
              />
            </Grid>

            <Grid item xs={12} md={12} mt={10}>
              <Box display={'flex'} justifyContent={'end'} gap={3}>
                {/* btn delete */}
                {isLoadingAction ? (
                  <LoadingButton loading loadingPosition='start' startIcon={<Save />} variant='contained'>
                    Delete
                  </LoadingButton>
                ) : (
                  <Button id='mq_edit_delete' color='error' variant='contained' size='medium' onClick={actionDelete}>
                    Delete
                  </Button>
                )}

                {/* btn update */}
                {isLoadingAction ? (
                  <LoadingButton loading loadingPosition='start' startIcon={<Save />} variant='contained'>
                    Update
                  </LoadingButton>
                ) : (
                  <Button id='mq_edit_update' color='primary' variant='contained' size='medium' type='submit'>
                    Update
                  </Button>
                )}
              </Box>
            </Grid>
          </Grid>
        </form>
      </>
    )
  }, [
    actionDelete,
    handleSubmit,
    isLoadingAction,
    listUserData,
    listWarehouse,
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

export default FormEdit
