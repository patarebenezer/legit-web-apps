import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  TextField,
  Typography,
  debounce,
  Autocomplete,
  Box
} from '@mui/material'
import { useForm } from 'react-hook-form'
import { useAddMember, useFindMemberByCode, useGetDropdownCountryCode } from 'src/hook'
import { get, size } from 'lodash'
import { IListMember } from 'src/types'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'

interface IProps {
  openModal: boolean
  toggle: () => void
  refetchListMember: () => void
  partnershipId: string
}

export function ModalAddMember(props: IProps) {
  const { openModal, toggle, refetchListMember, partnershipId } = props
  const mutation = useAddMember({ memberId: partnershipId })
  const dispatch = useAppDispatch()
  const { data: listCountryCode } = useGetDropdownCountryCode()
  const [searchMember, setSearchMember] = useState<string>('')
  const [dataMember, setDataMember] = useState<IListMember>({
    fullName: '',
    phoneNumber: '',
    email: '',
    memberCode: '',
    countryCode: ''
  })
  const { data: dataMemberFromPhone } = useFindMemberByCode({ search: searchMember })

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors }
  } = useForm<IListMember>()

  const watchState = watch()

  useEffect(() => {
    if (openModal) {
      setDataMember({
        fullName: '',
        phoneNumber: '',
        email: '',
        memberCode: '',
        countryCode: ''
      })
      reset({
        fullName: '',
        countryCode: '',
        phoneNumber: '',
        email: '',
        memberCode: ''
      })
    }
  }, [openModal, reset])

  useEffect(() => {
    if (dataMemberFromPhone?.data) {
      setDataMember((prev: IListMember) => ({
        ...prev,
        fullName: dataMemberFromPhone?.data?.fullName ?? '',
        email: dataMemberFromPhone?.data?.email ?? '',
        membercode: dataMemberFromPhone?.data?.memberCode ?? ''
      }))
      setValue('memberCode', !dataMemberFromPhone?.data?.memberCode ? '' : dataMemberFromPhone?.data?.memberCode)
      setValue('email', !dataMemberFromPhone?.data?.email ? '' : dataMemberFromPhone?.data?.email)
      setValue('fullName', !dataMemberFromPhone?.data?.fullName ? '' : dataMemberFromPhone?.data?.fullName)
    }
  }, [dataMemberFromPhone?.data, setValue])

  const debouncedResults = useMemo(() => debounce(fn => fn(), 500), [])

  const debouncedOnSearch = debounce((search: string) => {
    if (size(search) > 5 && size(search) <= 30) {
      debouncedResults(() => {
        setSearchMember(search)
      })
    } else {
      debouncedResults(() => {
        setSearchMember('')
      })
    }
  }, 1000)

  const onSubmit = useCallback(
    (value: IListMember) => {
      try {
        mutation.mutate(
          {
            fullName: value.fullName === '' ? null : value.fullName,
            memberCode: value.memberCode === '' ? null : value.memberCode,
            email: value.email === '' ? null : value.email,
            phoneNumber: dataMember?.countryCode + value?.phoneNumber
          },
          {
            onSuccess(data: any) {
              if (data) {
                toggle()
                refetchListMember()
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Add Member Partnership'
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
    [dataMember.countryCode, dispatch, mutation, refetchListMember, toggle]
  )

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <Typography variant='h4' component='span' sx={{ mb: 2 }}>
              Add Member
            </Typography>
            <Typography variant='body2'>Add member partnership.</Typography>
          </DialogTitle>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={5}>
              <DialogContent sx={{ padding: 10 }}>
                <Grid container spacing={6}>
                  <Grid item xs={12} sm={4}>
                    <Autocomplete
                      size='small'
                      id='country-select-demo'
                      options={listCountryCode?.data?.data}
                      onChange={(_, value) => {
                        setDataMember((prev: IListMember) => ({ ...prev, countryCode: value?.code }))
                        if (watchState?.phoneNumber !== '' || watchState?.phoneNumber !== null) {
                          debouncedOnSearch(value?.code + watchState?.phoneNumber)
                        }
                      }}
                      getOptionLabel={option => option.name + option.code}
                      renderOption={(props: any, option: any) => (
                        <Box component='li' sx={{ '& > img': { mr: 1, flexShrink: 0 } }} {...props}>
                          <img
                            loading='lazy'
                            width='20'
                            src={`data:image/png;base64,${option?.flag}`}
                            srcSet={`data:image/png;base64,${option?.flag}`}
                            alt=''
                          />
                          {option.code} {option.name}
                        </Box>
                      )}
                      renderInput={(params: any) => (
                        <TextField
                          {...params}
                          {...register('countryCode', {
                            required: 'This is required.'
                          })}
                          className='form-control'
                          placeholder='Choose Country Code'
                          size='small'
                          color='error'
                          label='Country Code '
                          error={get(errors, 'countryCode.message', '') === '' ? false : true}
                          helperText={get(errors, 'countryCode.message', undefined)}
                        />
                      )}
                    />
                  </Grid>
                  <Grid item xs={12} sm={8}>
                    <TextField
                      size='small'
                      className='form-control'
                      label='No Handphone'
                      id='outlined-search'
                      fullWidth
                      placeholder='Enter No Handphone'
                      {...register('phoneNumber', {
                        required: 'This is required'
                      })}
                      onChange={(e: any) => {
                        if (dataMember.countryCode === '' || dataMember.countryCode === null) {
                          debouncedOnSearch(e?.target?.value)
                        } else {
                          debouncedOnSearch(dataMember.countryCode + e?.target?.value)
                        }
                      }}
                      color='error'
                      error={get(errors, 'phoneNumber.message', '') === '' ? false : true}
                      helperText={get(errors, 'phoneNumber.message', undefined)}
                    />
                  </Grid>
                  <Grid item xs={12} sm={12}>
                    <TextField
                      size='small'
                      className='form-control'
                      label='Member Name'
                      fullWidth
                      id='outlined-search'
                      placeholder='Enter Member Name'
                      {...register('fullName', {
                        required: 'This is required'
                      })}
                      onChange={(e: any) =>
                        setDataMember((prev: IListMember) => ({ ...prev, fullName: e?.target?.value }))
                      }
                      InputLabelProps={{ shrink: true }}
                      value={dataMember?.fullName}
                      color='error'
                      error={get(errors, 'fullName.message', '') === '' ? false : true}
                      helperText={get(errors, 'fullName.message', undefined)}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      size='small'
                      className='form-control'
                      label='Member Code'
                      fullWidth
                      disabled
                      id='outlined-search'
                      placeholder='Enter Member Code'
                      {...register('memberCode')}
                      color='error'
                      InputLabelProps={{ shrink: true }}
                      value={watchState?.memberCode}
                      error={get(errors, 'memberCode.message', '') === '' ? false : true}
                      helperText={get(errors, 'memberCode.message', undefined)}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      size='small'
                      className='form-control'
                      label='Email'
                      fullWidth
                      id='outlined-search'
                      placeholder='Enter Email'
                      {...register('email')}
                      color='error'
                      InputLabelProps={{ shrink: true }}
                      onChange={(e: any) => {
                        setDataMember((prev: IListMember) => ({ ...prev, email: e?.target?.value }))
                        setValue('email', e?.target?.value)
                      }}
                      value={watchState?.email}
                      error={get(errors, 'email.message', '') === '' ? false : true}
                      helperText={get(errors, 'email.message', undefined)}
                    />
                  </Grid>
                </Grid>
                <Grid item xs={12} sx={{ mt: 3 }}>
                  <DialogActions sx={{ textAlign: 'center', display: 'flex', justifyContent: 'center' }}>
                    <Button color='primary' type='submit' variant='contained'>
                      Submit
                    </Button>
                    <Button color='secondary' variant='outlined' onClick={toggle}>
                      Cancel
                    </Button>
                  </DialogActions>
                </Grid>
              </DialogContent>
            </Grid>
          </form>
        </Dialog>
      </>
    )
  }, [
    watchState?.email,
    dataMember.countryCode,
    setValue,
    dataMember.fullName,
    listCountryCode?.data?.data,
    watchState?.memberCode,
    debouncedOnSearch,
    errors,
    handleSubmit,
    watchState?.phoneNumber,
    onSubmit,
    openModal,
    register,
    toggle
  ])

  return renderMain
}

export default ModalAddMember
