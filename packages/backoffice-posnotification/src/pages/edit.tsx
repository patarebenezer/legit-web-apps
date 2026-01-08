import { useCallback, useMemo, useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import { useForm } from 'react-hook-form'
import { get, isEmpty } from 'lodash'
import { FormDetailPosNotification, ListOutlet } from 'src/types'
import {
  Button,
  Card,
  CardHeader,
  CardContent,
  Grid,
  TextField,
  FormHelperText,
  Box,
  Autocomplete,
  FormControl,
  FormControlLabel,
  RadioGroup,
  Radio,
  Typography
} from '@mui/material'
import ModalInformation from 'src/components/ModalInformation'
import { useGetDetailPosNotificationById, useUpdatePosNotification, useOnloadGetListOutlet } from 'src/hooks'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import ModalKeepEditing from 'src/components/ModalKeepEditing'
import Dropzone from 'src/components/Dropzone'

const EditPosNotificationPage = (props: any) => {
  const { id } = props

  const router = useRouter()
  const dispatch = useAppDispatch()
  const mode = router.route.split('/')[2]

  const dataDetail = useGetDetailPosNotificationById({ id })
  const { data } = dataDetail

  const { data: listOutlet } = useOnloadGetListOutlet()
  const mutationUpdatePosNotification = useUpdatePosNotification()

  const [openDialogInformation, setOpenDialogInformation] = useState<boolean>(false)
  const toggleModalInformation = useCallback(() => {
    setOpenDialogInformation(!openDialogInformation)
  }, [openDialogInformation])
  const [openDialogKeepEditing, setOpenDialogKeepEditing] = useState<boolean>(false)
  const toggleModalKeepEditing = useCallback(() => {
    setOpenDialogKeepEditing(!openDialogKeepEditing)
  }, [openDialogKeepEditing])

  const [linkImage, setLinkImage] = useState<any>(null)
  const [isButtonClicked, setIsButtonClicked] = useState<boolean>(false)
  const [isActive, setisActive] = useState<boolean>(data?.data.isActive)
  const [outletIds, setOutletIds] = useState<Array<ListOutlet>>([])

  const {
    register,
    unregister,
    handleSubmit,
    reset,
    setValue,
    control,
    getValues,
    watch,
    formState: { errors },
    clearErrors,
    setError
  } = useForm<FormDetailPosNotification>({
    defaultValues: {
      id: id,
      name: data?.data.name,
      title: data?.data.title,
      outletIds: data?.data.outletIds,
      outlet: [],
      description: data?.data.description,
      startDate: data?.data.starDate,
      endDate: data?.data.endDate,
      imageUrl: data?.data.imageUrl,
      isActive: data?.data.isActive,
      saveAsDraft: data?.data.isActive === true ? false : true,
      createdAt: '',
      createdBy: '',
      updatedAt: '',
      updatedBy: ''
    }
  })

  const watchState = watch()
  const dateNow = new Date().toISOString().slice(0, 10)

  useEffect(() => {
    if (mode === 'detail' && data) {
      setValue('name', data?.data.name)
      setValue('title', data?.data.title)
      setValue('outletIds', data?.data.outletIds)
      setValue('description', data?.data.description)
      setValue('startDate', data?.data.starDate)
      setValue('endDate', data?.data.endDate)
      setValue('imageUrl', data?.data.imageUrl)
      setValue('isActive', data?.data.isActive)
      setisActive(data?.data.isActive)
      if (data?.data.imageUrl !== '') {
        setLinkImage(data?.data.imageUrl)
      }

      if (listOutlet) {
        if (!isEmpty(listOutlet?.data.data)) {
          let outlets = []
          for (let key1 in listOutlet?.data.data) {
            outlets.push(listOutlet?.data.data[key1])
          }
          let outletSelected = listOutlet?.data.data.filter((e: any) => data?.data.outletIds.indexOf(e.outletId) >= 0)
          setOutletIds(outletSelected)
          setValue('outlet', outletSelected)
        }
      }
    }
  }, [data, listOutlet, mode, setValue])

  useEffect(() => {
    if (isButtonClicked === true && watchState?.outlet?.length === 0) {
      setError('outlet', {
        type: 'required',
        message: 'This is required'
      })
    }
  }, [isButtonClicked, setError, watchState?.outlet?.length])

  useEffect(() => {
    if (isButtonClicked === true && (watchState?.startDate === '' || watchState?.startDate < dateNow)) {
      setError('startDate', {
        type: 'required',
        message: `Start Date should be equal or greater than Today (${dateNow})`
      })
    }
  }, [dateNow, isButtonClicked, setError, watchState?.startDate])

  useEffect(() => {
    if (isButtonClicked === true && (watchState?.endDate === '' || watchState?.startDate > watchState?.endDate)) {
      setError('endDate', {
        type: 'required',
        message: `End Date should be equal or greater than Start Date (${watchState?.startDate})`
      })
    }
  }, [dateNow, isButtonClicked, setError, watchState?.endDate, watchState?.startDate])

  const leavePage = useCallback(() => {
    reset({
      name: '',
      title: '',
      outletIds: [],
      description: '',
      startDate: '',
      endDate: '',
      imageUrl: '',
      isActive: undefined,
      saveAsDraft: undefined,
      createdAt: '',
      createdBy: '',
      updatedAt: '',
      updatedBy: ''
    })
    router.push(`/pos-notification`)
  }, [reset, router])

  const isValidForm = useCallback(
    (val: any) => {
      if (
        val?.name !== '' &&
        val?.title !== '' &&
        val?.outlet?.length > 0 &&
        val?.description !== '' &&
        val?.startDate !== '' &&
        watchState?.startDate >= dateNow &&
        val?.endDate !== '' &&
        watchState?.startDate <= watchState?.endDate
      ) {
        return true
      }
      return false
    },
    [dateNow, watchState?.endDate, watchState?.startDate]
  )

  const onSubmit = useCallback(
    (val: any, status: any) => {
      if (isValidForm(val) === false) {
        return false
      }
      try {
        mutationUpdatePosNotification.mutate(
          {
            id: id,
            name: val.name,
            title: val.title,
            outletIds: val.outlet.map((item: any) => item.outletId),
            description: val.description,
            startDate: val.startDate,
            endDate: val.endDate,
            imageUrl: linkImage?.data?.data?.link || '',
            isActive: status === 'draft' ? false : isActive,
            saveAsDraft: status == 'draft' ? true : false
          },
          {
            onSuccess(data) {
              if (data) {
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: status === 'draft' ? 'Success Save Draft Pos Nofification' : 'Success Update Pos Nofification'
                  })
                )
                router.push(`/pos-notification`)
              }
            },
            onError(err) {
              console.log('err>>response>>submit', err)
              setIsButtonClicked(false)
            }
          }
        )
      } catch (error) {
        console.log('err>>response>>submit', error)
        setIsButtonClicked(false)
      }
    },
    [dispatch, id, isActive, isValidForm, linkImage?.data?.data?.link, mutationUpdatePosNotification, router]
  )

  const renderOptionsListOutlet = (props: React.HTMLAttributes<HTMLLIElement>, option: Partial<ListOutlet>) => {
    return (
      <li {...props} key={option.outletId}>
        {option.outletName}
      </li>
    )
  }

  const RenderMain = useMemo(() => {
    return (
      <>
        <Card>
          <CardHeader
            title='View Content'
            titleTypographyProps={{ variant: 'h6' }}
            action={
              <Button color='primary' variant='contained' onClick={toggleModalInformation}>
                Information
              </Button>
            }
          />
          <CardContent>
            <Grid container rowSpacing={5} columnSpacing={5}>
              <Grid item xs={12}>
                <TextField
                  required
                  size='small'
                  label='Content Name'
                  className='form-control'
                  placeholder='Enter Content Name'
                  fullWidth
                  {...register('name', {
                    required: 'This is required'
                  })}
                  value={watchState?.name || ''}
                  color='primary'
                  error={get(errors, 'name.message', '') === '' ? false : true}
                />
                {errors.name && <FormHelperText sx={{ color: 'error.main' }}>{errors.name.message}</FormHelperText>}
              </Grid>
              <Grid item xs={12}>
                <Autocomplete
                  id='combo-box-demo'
                  fullWidth
                  multiple
                  filterSelectedOptions
                  options={(listOutlet?.data?.data as ListOutlet[]) || []}
                  renderOption={renderOptionsListOutlet}
                  getOptionLabel={(options: any) => options?.outletName || options}
                  isOptionEqualToValue={(option, value) => option?.outletId === value?.outletId}
                  value={outletIds || []}
                  onChange={(_, values: any) => {
                    if (values.length > 0) {
                      clearErrors('outlet')
                    }
                    setOutletIds(values)
                    setValue('outlet', values)
                  }}
                  renderInput={params => (
                    <TextField
                      {...params}
                      required
                      className='form-control'
                      label='Outlet'
                      placeholder='Select Outlet'
                      size='small'
                      color='primary'
                      error={get(errors, 'outlet.message', '') === '' ? false : true}
                    />
                  )}
                />
                {errors.outlet && <FormHelperText sx={{ color: 'error.main' }}>{errors.outlet.message}</FormHelperText>}
              </Grid>
              <Grid item xs={12}>
                <TextField
                  required
                  size='small'
                  label='Notification Title'
                  className='form-control'
                  placeholder='Enter Notification Title'
                  fullWidth
                  {...register('title', {
                    required: 'This is required'
                  })}
                  value={watchState?.title || ''}
                  color='primary'
                  error={get(errors, 'title.message', '') === '' ? false : true}
                />
                {errors.title && <FormHelperText sx={{ color: 'error.main' }}>{errors.title.message}</FormHelperText>}
              </Grid>
              <Grid item xs={12}>
                <TextField
                  required
                  size='small'
                  label='Notification Description'
                  className='form-control'
                  placeholder='Enter Notification Description'
                  {...register('description', {
                    required: 'This is required'
                  })}
                  fullWidth
                  rows={4}
                  multiline
                  value={watchState?.description || ''}
                  color='primary'
                  error={get(errors, 'description.message', '') === '' ? false : true}
                />
                {errors.description && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.description.message}</FormHelperText>
                )}
              </Grid>
              <Grid item xs={6}>
                <TextField
                  className='form-control'
                  label='Start Date'
                  color='primary'
                  type='date'
                  size='small'
                  InputLabelProps={{ shrink: true }}
                  fullWidth
                  required
                  value={watchState?.startDate || ''}
                  onChange={e => {
                    setValue('startDate', e.target.value)
                    if (e.target.value !== '') {
                      clearErrors('startDate')
                    }
                  }}
                  error={get(errors, 'startDate.message', '') === '' ? false : true}
                />
                {errors.startDate && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.startDate.message}</FormHelperText>
                )}
              </Grid>
              <Grid item xs={6}>
                <TextField
                  className='form-control'
                  label='End Date'
                  color='primary'
                  type='date'
                  size='small'
                  InputLabelProps={{ shrink: true }}
                  fullWidth
                  required
                  value={watchState?.endDate || ''}
                  onChange={e => {
                    setValue('endDate', e.target.value)
                    if (e.target.value !== '') {
                      clearErrors('endDate')
                    }
                  }}
                  error={get(errors, 'endDate.message', '') === '' ? false : true}
                />
                {errors.endDate && (
                  <FormHelperText sx={{ color: 'error.main' }}>{errors.endDate.message}</FormHelperText>
                )}
              </Grid>
              <Grid item xs={12}>
                <Typography variant='body1'>Image</Typography>
                <Dropzone setLinkImage={setLinkImage} linkImage={linkImage} disabled={false} />
              </Grid>
            </Grid>
            <Grid item xs={12}>
              <Typography variant='body2'>Status</Typography>
              <FormControl fullWidth>
                <RadioGroup name='isActive' row value={watchState?.isActive || false}>
                  <FormControlLabel
                    value={true}
                    control={
                      <Radio
                        required
                        onChange={e => {
                          setValue('isActive', e.target.checked)
                          setisActive(true)
                        }}
                      />
                    }
                    label='Active'
                  />
                  <FormControlLabel
                    value={false}
                    control={
                      <Radio
                        required
                        onChange={e => {
                          setValue('isActive', !e.target.checked)
                          setisActive(false)
                        }}
                      />
                    }
                    label='InActive'
                  />
                </RadioGroup>
              </FormControl>
            </Grid>
          </CardContent>
        </Card>

        <Card sx={{ marginTop: '2rem', padding: '20px' }}>
          <Box sx={{ display: 'flex', gap: 3, justifyContent: 'space-between' }}>
            <Grid item xs={10}>
              <Button
                sx={{ marginRight: 4 }}
                size='large'
                disabled={mutationUpdatePosNotification.isLoading}
                type='submit'
                variant='contained'
                onClick={handleSubmit(
                  val => {
                    setIsButtonClicked(true)
                    onSubmit(val, 'active')
                  },
                  () => setIsButtonClicked(true)
                )}
              >
                Submit
              </Button>
              <Button
                size='large'
                color='secondary'
                variant='outlined'
                onClick={() => {
                  toggleModalKeepEditing()
                }}
                disabled={false}
              >
                Cancel
              </Button>
            </Grid>
            <Grid item xs={4} sx={{ alignItem: 'flex-end' }}>
              <Button
                size='large'
                color='secondary'
                variant='outlined'
                disabled={mutationUpdatePosNotification.isLoading || isActive === true ? true : false}
                onClick={handleSubmit(
                  val => {
                    setIsButtonClicked(true)
                    onSubmit(val, 'draft')
                  },
                  () => setIsButtonClicked(true)
                )}
              >
                Save As Draft
              </Button>
            </Grid>
          </Box>
        </Card>
        <ModalInformation openModal={openDialogInformation} toggle={toggleModalInformation} data={data?.data} />
        <ModalKeepEditing openModal={openDialogKeepEditing} toggle={toggleModalKeepEditing} leavePage={leavePage} />
      </>
    )
  }, [
    toggleModalInformation,
    register,
    watchState?.name,
    watchState?.title,
    watchState?.description,
    watchState?.startDate,
    watchState?.endDate,
    watchState?.isActive,
    errors,
    listOutlet?.data?.data,
    outletIds,
    linkImage,
    mutationUpdatePosNotification.isLoading,
    handleSubmit,
    isActive,
    openDialogInformation,
    data?.data,
    openDialogKeepEditing,
    toggleModalKeepEditing,
    leavePage,
    setValue,
    clearErrors,
    onSubmit
  ])

  return RenderMain
}

export default EditPosNotificationPage
