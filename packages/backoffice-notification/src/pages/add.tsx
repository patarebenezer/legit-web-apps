import { FC, useMemo, useState, useCallback } from 'react'
import {
  Box,
  Card,
  CardContent,
  CardHeader,
  DialogContent,
  Grid,
  TextField,
  Button,
  Typography,
  Accordion,
  Breadcrumbs,
  AccordionSummary,
  AccordionDetails
} from '@mui/material'
import Link from 'next/link'
import Autocomplete from '@mui/material/Autocomplete'
import { useRouter } from 'next/router'
import { useForm } from 'react-hook-form'
import * as Utils from '@backoffice/utils'
import { get } from 'lodash'
import { styled } from '@mui/material/styles'
import { useGetListCustomerGroup } from '../hooks'
import Dropzone from '../components/Dropzone'
import { ExpandMore, NavigateNext } from '@mui/icons-material'
import moment from 'moment'
import useAddNotification from 'src/hooks/useAddNotification'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { IFormInput, IAdditionalObj } from 'src/types'

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Notification
    </Typography>
  </Link>,
  <Link passHref href='/notification'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Push Campaign
    </Typography>
  </Link>,
  <Typography key='3' fontWeight='500'>
    Add Push Campaign
  </Typography>
]

const typeOptions = [
  { label: 'Push Notification', value: 'PUSH_NOTIFICATION' },
  { label: 'Auto Push Notification', value: 'AUTO_PUSH_NOTIFICATION' },
  { label: 'General Survey Push Notification', value: 'SURVEY' },
  { label: 'Thumbnail On Inbox', value: 'THUMBNAIL_ON_INBOX' }
]

const senderEmailOptions = [
  { label: 'membership@fooma.co.id', value: 'membership@fooma.co.id' },
  { label: 'no-reply@fooma.co.id', value: 'no-reply@fooma.co.id' },
  { label: 'support@fooma.co.id', value: 'support@fooma.co.id' },
  { label: 'help@fooma.co.id', value: 'help@fooma.co.id' }
]

const ImgStyled = styled('img')(({}) => ({
  width: 24,
  height: 24,
  borderRadius: 12
}))

const DEFAULT_VALUES = {
  senderEmail: '',
  description: 'Hai $name',
  subject: '',
  readButton: ''
}

const MainPage: FC<{}> = () => {
  //QUERY
  const router = useRouter()
  const dispatch = useAppDispatch()
  const mutation = useAddNotification()
  const { data: listCustomerGroup } = useGetListCustomerGroup()
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm<IFormInput>({ defaultValues: DEFAULT_VALUES })

  //STATE
  const [linkImage, setLinkImage] = useState<any>(null)
  const [linkThumbnail, setLinkThumbnail] = useState<any>(null)
  const [contentType, setContentType] = useState<string | undefined>('')
  const [custGroupValue, setCustGroupValue] = useState<any>([])
  const [additionalDatas, setAdditionalDatas] = useState<IAdditionalObj[]>([
    {
      keyword: '',
      label: ''
    }
  ])

  const [linkIconImage, setLinkIconImage] = useState<any>(null)

  //FUNCTIONS
  const addAdditionalDatas = useCallback(() => {
    setAdditionalDatas([...additionalDatas, { keyword: '', label: '' }])
  }, [additionalDatas])

  const removeAdditionalData = useCallback(
    (index: number) => {
      const fields = [...additionalDatas]
      fields.splice(index, 1)
      setAdditionalDatas(fields)
    },
    [additionalDatas]
  )

  const handleChangeAdditionalData = useCallback(
    (e: any, index: number) => {
      const newAdditionalData = additionalDatas.map((item, i) => {
        if (index === i) {
          return { ...item, [e.target.name]: e.target.value }
        } else {
          return item
        }
      })
      setAdditionalDatas(newAdditionalData)
    },
    [setAdditionalDatas, additionalDatas]
  )

  const onChangeCustomerGroup = useCallback((values: any) => {
    setCustGroupValue(values.map((e: any) => e))
  }, [])

  const onSubmit = useCallback(
    (val: IFormInput, status: string) => {
      try {
        mutation.mutate(
          {
            ...val,
            type: typeOptions.find(e => e.label === val.type)?.value,
            launchUrl: contentType === 'SURVEY' ? null : val?.launchUrl?.trim(),
            buttonText: contentType === 'SURVEY' ? null : val?.buttonText,
            schedule: contentType === 'AUTO_PUSH_NOTIFICATION' || contentType === 'SURVEY' ? null : val?.schedule,
            customerGroup:
              contentType === 'AUTO_PUSH_NOTIFICATION'
                ? null
                : contentType === 'SURVEY'
                ? []
                : custGroupValue?.map((e: any) => e?.id) ?? [],
            image: linkImage?.data?.data?.link ?? null,
            urlThumbnail: linkThumbnail?.data?.data?.link ?? null,
            additionalData: additionalDatas,
            status: status,
            imageIconUrl:
              linkIconImage?.data?.data?.link ?? 'https://assets.fooma.co.id/files/215d0eda-eacb-44f0-8ed6-99b2d08b17ff'
          },
          {
            onSuccess(data: any) {
              if (data) {
                router.push('/notification')
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Succes Add Notification'
                  })
                )
              }
            },
            onError(err: any) {
              console.log('<<err', err)
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'error',
                  msg: err?.response?.data?.message ?? 'Error Submit'
                })
              )
            }
          }
        )
      } catch (error: any) {
        console.log('<<error', error)
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: error?.response?.data?.message ?? 'Error Submit'
          })
        )
      }
    },
    [
      mutation,
      contentType,
      custGroupValue,
      linkImage?.data?.data?.link,
      linkThumbnail?.data?.data?.link,
      additionalDatas,
      router,
      dispatch,
      linkIconImage
    ]
  )

  const RenderMain = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 5 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card>
          <CardHeader title='Add Push Campaign' />
          <CardContent>
            <form>
              <Grid container spacing={5}>
                <DialogContent sx={{ padding: 10 }}>
                  <Grid container spacing={6}>
                    <Grid item xs={12}>
                      <TextField
                        size='small'
                        className='form-control'
                        label='Content Name'
                        inputProps={{
                          autoComplete: 'off'
                        }}
                        fullWidth
                        id='outlined-search'
                        placeholder='Enter Name'
                        {...register('contentName', {
                          required: 'This is required'
                        })}
                        color='error'
                        error={get(errors, 'contentName.message', '') === '' ? false : true}
                        helperText={get(errors, 'contentName.message', undefined)}
                      />
                    </Grid>
                    <Grid
                      item
                      xs={12}
                      sm={contentType === 'AUTO_PUSH_NOTIFICATION' || contentType === 'SURVEY' ? 12 : 6}
                    >
                      <Autocomplete
                        disablePortal
                        id='combo-box-demo'
                        options={typeOptions || []}
                        onChange={(_e, value) => setContentType(value?.value)}
                        fullWidth
                        filterOptions={options => options}
                        renderInput={(params: any) => (
                          <TextField
                            {...params}
                            {...register('type', {
                              required: 'This is required.'
                            })}
                            className='form-control'
                            placeholder='Choose Type'
                            size='small'
                            label='Type'
                            id='outlined-search'
                            color='error'
                            error={get(errors, 'type.message', '') === '' ? false : true}
                            helperText={get(errors, 'type.message', undefined)}
                          />
                        )}
                      />
                    </Grid>
                    {(contentType == 'EMAIL' ||
                      contentType === 'PUSH_NOTIFICATION' ||
                      contentType === 'THUMBNAIL_ON_INBOX' ||
                      contentType === '') && (
                      <>
                        <Grid item xs={12} sm={6}>
                          <TextField
                            {...register('schedule', {
                              required:
                                (contentType == 'EMAIL' ||
                                  contentType === 'PUSH_NOTIFICATION' ||
                                  contentType === 'THUMBNAIL_ON_INBOX') &&
                                'This is required.'
                            })}
                            id='date'
                            label='Schedule'
                            type='datetime-local'
                            size='small'
                            fullWidth
                            defaultValue='2017-05-24'
                            InputLabelProps={{
                              shrink: true
                            }}
                            inputProps={{ min: moment().format('YYYY-MM-DDTHH:mm') }}
                            color='error'
                            error={get(errors, 'schedule.message', '') === '' ? false : true}
                            helperText={get(errors, 'schedule.message', undefined)}
                          />
                        </Grid>
                        <Grid item xs={12}>
                          <Autocomplete
                            fullWidth
                            multiple
                            disablePortal
                            limitTags={2}
                            id='combo-box-demo'
                            options={listCustomerGroup || []}
                            value={custGroupValue}
                            onChange={(e, values) => onChangeCustomerGroup(values)}
                            getOptionLabel={(options: any) => options.groupName || options}
                            renderOption={(props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
                              return (
                                <li {...props} key={option.id}>
                                  {option.groupName}
                                </li>
                              )
                            }}
                            renderInput={params => (
                              <TextField
                                {...params}
                                className='form-control'
                                placeholder='Enter Customer Group'
                                size='small'
                                {...register('customerGroup', {
                                  required:
                                    (!custGroupValue?.length && contentType === 'PUSH_NOTIFICATION') ||
                                    (!custGroupValue?.length &&
                                      contentType === 'THUMBNAIL_ON_INBOX' &&
                                      'This is required.')
                                })}
                                InputLabelProps={{ shrink: true }}
                                label='Customer Group'
                                color='error'
                                error={get(errors, 'customerGroup.message', '') === '' ? false : true}
                                helperText={`${errors.customerGroup?.message ?? ''}`}
                              />
                            )}
                          />
                        </Grid>
                      </>
                    )}
                    {contentType === 'EMAIL' && (
                      <Grid item xs={12}>
                        <Autocomplete
                          disablePortal
                          id='combo'
                          options={senderEmailOptions || []}
                          onChange={(_e, value) => setValue('senderEmail', value?.value)}
                          fullWidth
                          renderInput={params => (
                            <TextField
                              {...params}
                              {...register('senderEmail', {
                                required: 'This is required'
                              })}
                              size='small'
                              className='form-control'
                              label='Sender Email'
                              fullWidth
                              id='outlined-search'
                              placeholder='Enter Sender Email'
                              color='error'
                              error={get(errors, 'senderEmail.message', '') === '' ? false : true}
                              helperText={get(errors, 'senderEmail.message', undefined)}
                            />
                          )}
                        />
                      </Grid>
                    )}
                    {contentType === 'EMAIL' && (
                      <Grid item xs={12}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='Subject'
                          fullWidth
                          id='outlined-search'
                          placeholder='Enter Subject'
                          {...register('subject', {
                            required: 'This is required'
                          })}
                          color='error'
                          error={get(errors, 'subject.message', '') === '' ? false : true}
                          helperText={get(errors, 'subject.message', undefined)}
                        />
                      </Grid>
                    )}
                    <Grid item xs={12}>
                      <TextField
                        size='small'
                        className='form-control'
                        label='Head Title'
                        fullWidth
                        id='outlined-search'
                        placeholder='Enter Head Title'
                        {...register('headTitle', {
                          required: 'This is required'
                        })}
                        color='error'
                        error={get(errors, 'headTitle.message', '') === '' ? false : true}
                        helperText={get(errors, 'headTitle.message', undefined)}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        rows={4}
                        multiline
                        color='error'
                        label='Description'
                        InputLabelProps={{
                          shrink: true
                        }}
                        placeholder='Enter Description'
                        id='textarea-outlined-static'
                        {...register('description', {
                          required: 'This is required'
                        })}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <Typography variant='body1'>Icon Image</Typography>
                      <Dropzone
                        setLinkImage={setLinkIconImage}
                        linkImage={linkIconImage}
                        disabled={false}
                        isIconImage
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <Typography variant='body1'>Thumbnail Notification</Typography>
                      <Dropzone
                        setLinkImage={setLinkThumbnail}
                        linkImage={linkThumbnail}
                        disabled={false}
                        isThumbnail={true}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <Typography variant='body1'>Image</Typography>
                      <Dropzone setLinkImage={setLinkImage} linkImage={linkImage} disabled={false} />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        size='small'
                        className='form-control'
                        label='Read Button'
                        fullWidth
                        id='outlined-search'
                        placeholder='Enter Read Button'
                        {...register('readButton', {
                          required: contentType === 'SURVEY' && 'This is required'
                        })}
                        color='error'
                        error={get(errors, 'readButton.message', '') === '' ? false : true}
                        helperText={get(errors, 'readButton.message', undefined)}
                      />
                    </Grid>
                    {contentType !== 'SURVEY' && (
                      <Grid item xs={12}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='CTA Launch Url'
                          fullWidth
                          id='outlined-search'
                          placeholder='Enter CTA Launch Url'
                          {...register('launchUrl', {})}
                          color='error'
                          error={get(errors, 'launchUrl.message', '') === '' ? false : true}
                          helperText={get(errors, 'launchUrl.message', undefined)}
                        />
                      </Grid>
                    )}
                    {contentType !== 'SURVEY' && (
                      <Grid item xs={12}>
                        <TextField
                          size='small'
                          className='form-control'
                          label='CTA Button Text'
                          fullWidth
                          id='outlined-search'
                          placeholder='Enter CTA Buttont Text'
                          {...register('buttonText', {})}
                          color='error'
                          error={get(errors, 'buttonText.message', '') === '' ? false : true}
                          helperText={get(errors, 'buttonText.message', undefined)}
                        />
                      </Grid>
                    )}
                    <Grid item xs={12}>
                      <Accordion
                        sx={{
                          borderLeft: '1px solid',
                          borderTop: '1px solid',
                          borderRight: '1px solid',
                          borderColor: '#CED4DA'
                        }}
                      >
                        <AccordionSummary
                          expandIcon={<ExpandMore />}
                          sx={{ borderBottom: '1px solid', borderColor: '#CED4DA' }}
                        >
                          <Typography variant='h6'>Additional Data</Typography>
                        </AccordionSummary>
                        <AccordionDetails sx={{ marginTop: 5 }}>
                          {additionalDatas?.map((field: any, index: any) => (
                            <Grid sx={{ marginBottom: 5 }} container rowSpacing={5} columnSpacing={5} key={field.id}>
                              <Grid item xs={5}>
                                <TextField
                                  size='small'
                                  className='form-control'
                                  label='Label'
                                  fullWidth
                                  id='outlined-search'
                                  placeholder='First_Name'
                                  value={field.label}
                                  name='label'
                                  onChange={(event: Object) => handleChangeAdditionalData(event, index)}
                                  color='error'
                                />
                              </Grid>
                              <Grid item xs={5}>
                                <TextField
                                  size='small'
                                  className='form-control'
                                  label='Keyword'
                                  fullWidth
                                  id='outlined-search'
                                  placeholder='$First_Name'
                                  value={field.keyword}
                                  name='keyword'
                                  onChange={(event: Object) => handleChangeAdditionalData(event, index)}
                                  color='error'
                                />
                              </Grid>
                              <Grid item xs={12} sm={2}>
                                <Box className='demo-space-x'>
                                  {additionalDatas?.length > 1 && (
                                    <ImgStyled
                                      sx={{ mr: 1 }}
                                      src={'/images/icon/icon-remove-group.png'}
                                      alt='Icon Remove'
                                      onClick={() => removeAdditionalData(index)}
                                    />
                                  )}
                                  {additionalDatas?.length - 1 === index && (
                                    <ImgStyled
                                      src={'/images/icon/icon-add-group.png'}
                                      alt='Icon Add'
                                      onClick={addAdditionalDatas}
                                    />
                                  )}
                                </Box>
                              </Grid>
                            </Grid>
                          ))}
                        </AccordionDetails>
                      </Accordion>
                    </Grid>
                  </Grid>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      width: '100%',
                      mt: '26px'
                    }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: 3
                      }}
                    >
                      <Button
                        size='medium'
                        variant='contained'
                        disabled={contentType === '' || mutation?.isLoading}
                        onClick={handleSubmit(val =>
                          onSubmit(
                            val,
                            contentType == 'EMAIL' ||
                              contentType === 'PUSH_NOTIFICATION' ||
                              contentType === 'THUMBNAIL_ON_INBOX'
                              ? 'SCHEDULE'
                              : 'ACTIVE'
                          )
                        )}
                      >
                        Submit
                      </Button>
                      <Button
                        size='medium'
                        color='secondary'
                        variant='outlined'
                        disabled={mutation?.isLoading}
                        onClick={() => {
                          router.push(`/notification`)
                        }}
                      >
                        Cancel
                      </Button>
                    </Box>
                    <Button
                      size='medium'
                      color='secondary'
                      variant='outlined'
                      disabled={mutation?.isLoading}
                      onClick={handleSubmit(val => onSubmit(val, 'DRAFT'))}
                    >
                      Save As Draft
                    </Button>
                  </Box>
                </DialogContent>
              </Grid>
            </form>
          </CardContent>
        </Card>
      </>
    )
  }, [
    register,
    errors,
    contentType,
    listCustomerGroup,
    custGroupValue,
    linkThumbnail,
    linkImage,
    additionalDatas,
    mutation?.isLoading,
    handleSubmit,
    onChangeCustomerGroup,
    setValue,
    addAdditionalDatas,
    handleChangeAdditionalData,
    removeAdditionalData,
    onSubmit,
    router,
    linkIconImage
  ])

  return RenderMain
}

export default MainPage
