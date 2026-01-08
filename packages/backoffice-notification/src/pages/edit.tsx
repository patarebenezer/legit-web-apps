import React, { FC, useMemo, useEffect, useState, useCallback, useContext } from 'react'
import {
  Card,
  Grid,
  Box,
  Button,
  TextField,
  Accordion,
  Typography,
  CardHeader,
  Breadcrumbs,
  CardContent,
  DialogContent,
  AccordionSummary,
  AccordionDetails,
  LinearProgress
} from '@mui/material'
import { VisibilityOutlined, MoveToInboxOutlined, WarningAmberOutlined, InfoOutlined } from '@mui/icons-material'
import Link from 'next/link'
import Autocomplete from '@mui/material/Autocomplete'
import { useRouter } from 'next/router'
import { useForm } from 'react-hook-form'
import { get, isEmpty } from 'lodash'
import * as Utils from '@backoffice/utils'
import { ExpandMore, NavigateNext } from '@mui/icons-material'
import { styled } from '@mui/material/styles'
import moment from 'moment'
import Dropzone from '../components/Dropzone'
import { useGetDetailNotification, useGetHistory, useGetListCustomerGroup, useUpdateNotification } from '../hooks'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import { IFormInput, IAdditionalObj, IPropsDetailNotificationID } from 'src/types'

const disableField = {
  '& .MuiInputBase-input.Mui-disabled': {
    WebkitTextFillColor: '#9A9CB2'
  },
  '& .MuiFormLabel-root.Mui-disabled': {
    color: '#9A9CB2'
  },
  '.css-1ba5g7k-MuiButtonBase-root-MuiChip-root.Mui-disabled': {
    opacity: '0.70'
  },
  '&, &.Mui-checked': {
    color: '#9A9CB2'
  }
}

const contentHistory = [
  {
    key: 'totalRead',
    label: 'Read',
    logo: <VisibilityOutlined sx={{ color: '#666CFF' }} />,
    backgroundColor: '#F7F8FF'
  },
  {
    key: 'totalReceived',
    label: 'Received',
    logo: <MoveToInboxOutlined sx={{ color: '#1FA2CC' }} />,
    backgroundColor: '#F4FCFF'
  },
  {
    key: 'totalFailed',
    label: 'Failed',
    logo: <WarningAmberOutlined sx={{ color: '#FDBE42' }} />,
    backgroundColor: '#FFFBF4'
  },
  {
    key: 'totalRecipient',
    label: 'Recipient',
    logo: <InfoOutlined sx={{ color: '#5DB921' }} />,
    backgroundColor: '#F8FDF4'
  }
]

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
    View Push Campaign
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

const MainPage: FC<IPropsDetailNotificationID> = props => {
  const { notificationId } = props
  //QUERY
  const router = useRouter()
  const dispatch = useAppDispatch()
  const ability = useContext(AbilityContext)
  const { data: listCustomerGroup } = useGetListCustomerGroup()
  const mutation = useUpdateNotification({ notificationId: notificationId })
  const { data: dataHistory } = useGetHistory({
    notificationId
  })
  const { data: detailNotification, refetch } = useGetDetailNotification({
    notificationId: notificationId
  })
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm<IFormInput>()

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
  const isEditable =
    detailNotification?.data?.status === 'DRAFT' && ability?.can('MANAGE', '/' + router.pathname.split('/')[1])

  const [linkIconImage, setLinkIconImage] = useState<any>(null)

  //USE EFFECT
  useEffect(() => {
    if (!isEmpty(detailNotification?.data) && !isEmpty(listCustomerGroup)) {
      setValue('contentName', detailNotification?.data?.contentName)
      setValue('type', detailNotification?.data?.type)
      setContentType(detailNotification?.data?.type)
      setCustGroupValue(
        !detailNotification?.data?.customerGroup
          ? null
          : listCustomerGroup?.filter(
              (e: any) => detailNotification?.data?.customerGroup?.find((f: any) => e?.id === f?.customerGroupId)
            ) ?? []
      )
      setLinkImage(detailNotification?.data?.image)
      setLinkThumbnail(detailNotification?.data?.urlThumbnail ?? null)
      setLinkIconImage(detailNotification?.data?.imageIconUrl ?? null)
      setValue('buttonText', detailNotification?.data?.buttonText)
      setValue('senderEmail', detailNotification?.data?.senderEmail)
      setValue('subject', detailNotification?.data?.subject ?? '')
      setValue('readButton', detailNotification?.data?.readButton ?? '')
    }
  }, [detailNotification?.data, listCustomerGroup, setValue])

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

  const onChangeCustomerGroup = useCallback((values: any) => {
    setCustGroupValue(values.map((e: any) => e))
  }, [])

  const onSubmit = useCallback(
    (val: IFormInput, status: string) => {
      try {
        mutation.mutate(
          {
            ...val,
            launchUrl: contentType === 'SURVEY' ? null : val?.launchUrl?.trim(),
            buttonText: contentType === 'SURVEY' ? null : val?.buttonText,
            type: typeOptions.find(e => e.label === val.type || e?.value === val.type)?.value,
            schedule: contentType === 'AUTO_PUSH_NOTIFICATION' || contentType === 'SURVEY' ? null : val?.schedule,
            customerGroup:
              contentType === 'AUTO_PUSH_NOTIFICATION'
                ? null
                : contentType === 'SURVEY'
                ? []
                : custGroupValue?.map((e: any) => e?.id) ?? [],
            image: typeof linkImage === 'string' ? linkImage : linkImage?.data?.data?.link ?? null,
            urlThumbnail: typeof linkThumbnail === 'string' ? linkThumbnail : linkThumbnail?.data?.data?.link ?? null,
            additionalData: detailNotification?.data?.additionalData,
            status: status,
            imageIconUrl:
              typeof linkIconImage === 'string'
                ? linkIconImage
                : linkIconImage?.data?.data?.link ??
                  'https://assets.fooma.co.id/files/215d0eda-eacb-44f0-8ed6-99b2d08b17ff'
          },
          {
            onSuccess(data: any) {
              if (data) {
                router.push('/notification')
                refetch()
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Succes Edit Notification'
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
      linkImage,
      linkThumbnail,
      detailNotification?.data?.additionalData,
      router,
      refetch,
      dispatch,
      linkIconImage
    ]
  )

  const RenderBoxInfo = useMemo(() => {
    return (
      <>
        <Grid container spacing={6} sx={{ mb: '30px' }}>
          {contentHistory.map((e: any) => {
            return (
              <Grid item xs={6} md={3}>
                <Card sx={{ p: '20px', overflow: 'auto' }}>
                  <Box
                    sx={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(5, 1fr)',
                      gridGap: '5px',
                      alignItems: 'center'
                    }}
                  >
                    <Box
                      sx={{
                        gridColumn: 'span 1',
                        display: 'flex',
                        width: '40px',
                        height: '40px',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: `${e.backgroundColor}`,
                        borderRadius: '100%'
                      }}
                    >
                      {e.logo}
                    </Box>
                    <Box sx={{ gridColumn: 'span 4' }}>
                      <Typography variant='h4'>
                        {Utils.CoreUtilsNumbro.default.formatCurrency(dataHistory?.data[e.key] ?? 0)}
                      </Typography>
                    </Box>
                    <Box sx={{ gridColumn: '2 / span 4' }}>
                      <Typography>Total Notification</Typography>
                    </Box>
                    <Box sx={{ gridColumn: '2 / span 4' }}>
                      <Typography>{e.label}</Typography>
                    </Box>
                  </Box>
                </Card>
              </Grid>
            )
          })}
        </Grid>
      </>
    )
  }, [dataHistory?.data])

  const RenderForm = useMemo(() => {
    if (!detailNotification?.data || !listCustomerGroup)
      return (
        <Box sx={{ width: '100%' }}>
          <LinearProgress />
        </Box>
      )
    return (
      <>
        <Card>
          <CardHeader title='View Push Campaign' />
          <CardContent>
            <form>
              <Grid container spacing={5}>
                <DialogContent sx={{ padding: 10 }}>
                  <Grid container spacing={5}>
                    <Grid item xs={12}>
                      <TextField
                        size='small'
                        className='form-control'
                        label='Content Name'
                        fullWidth
                        disabled={!isEditable}
                        sx={disableField}
                        id='outlined-search'
                        placeholder='Enter Name'
                        defaultValue={detailNotification?.data?.contentName}
                        {...register('contentName', {
                          required: 'This is required.'
                        })}
                        InputLabelProps={{ shrink: true }}
                        color='error'
                        error={get(errors, 'name.message', '') === '' ? false : true}
                        helperText={get(errors, 'name.message', undefined)}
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
                        fullWidth
                        sx={disableField}
                        disabled={!isEditable}
                        defaultValue={typeOptions.find(e => e.value === detailNotification?.data?.type)}
                        onChange={(_e, value) => setContentType(value?.value)}
                        filterOptions={options => options}
                        renderInput={(params: any) => (
                          <TextField
                            {...params}
                            {...register('type', {
                              required: 'This is required.'
                            })}
                            InputLabelProps={{ shrink: true }}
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
                      contentType === 'THUMBNAIL_ON_INBOX') && (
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
                            sx={disableField}
                            disabled={!isEditable}
                            id='date'
                            label='Schedule'
                            type='datetime-local'
                            size='small'
                            fullWidth
                            defaultValue={detailNotification?.data?.schedule}
                            inputProps={{ min: moment().format('YYYY-MM-DDTHH:mm') }}
                            InputLabelProps={{
                              shrink: true
                            }}
                            color='error'
                            error={get(errors, 'schedule.message', '') === '' ? false : true}
                            helperText={get(errors, 'schedule.message', undefined)}
                          />
                        </Grid>
                        <Grid item xs={12}>
                          <Autocomplete
                            multiple
                            disablePortal
                            limitTags={2}
                            sx={disableField}
                            disabled={!isEditable}
                            id='combo-box-demo'
                            options={listCustomerGroup || []}
                            value={custGroupValue}
                            renderOption={(props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
                              return (
                                <li {...props} key={option.id}>
                                  {option.groupName}
                                </li>
                              )
                            }}
                            onChange={(e, values) => onChangeCustomerGroup(values)}
                            getOptionLabel={(options: any) => options.groupName}
                            fullWidth
                            renderInput={params => (
                              <TextField
                                {...params}
                                className='form-control'
                                placeholder='Enter Customer Group'
                                {...register('customerGroup', {
                                  required:
                                    (!custGroupValue?.length && contentType === 'PUSH_NOTIFICATION') ||
                                    (!custGroupValue?.length &&
                                      contentType === 'THUMBNAIL_ON_INBOX' &&
                                      'This is required.')
                                })}
                                size='small'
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
                          sx={disableField}
                          disabled={!isEditable}
                          options={senderEmailOptions || []}
                          onChange={(_e, value) => setValue('senderEmail', value?.value)}
                          fullWidth
                          defaultValue={detailNotification?.data?.senderEmail}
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
                          sx={disableField}
                          disabled={!isEditable}
                          id='outlined-search'
                          defaultValue={detailNotification?.data?.subject}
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
                        sx={disableField}
                        disabled={!isEditable}
                        defaultValue={detailNotification?.data?.headTitle}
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
                        sx={disableField}
                        disabled={!isEditable}
                        label='Description'
                        {...register('description', {
                          required: 'This is required'
                        })}
                        placeholder='Enter Description'
                        defaultValue={detailNotification?.data?.description}
                        id='textarea-outlined-static'
                        color='error'
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <Typography variant='body1'>Icon Image</Typography>
                      <Dropzone
                        setLinkImage={setLinkIconImage}
                        linkImage={linkIconImage}
                        disabled={!isEditable}
                        isIconImage
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <Typography variant='body1'>Thumbnail Notification</Typography>
                      <Dropzone
                        setLinkImage={setLinkThumbnail}
                        linkImage={linkThumbnail}
                        disabled={!isEditable}
                        isThumbnail={true}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <Typography variant='body1'>Image</Typography>
                      <Dropzone setLinkImage={setLinkImage} linkImage={linkImage} disabled={!isEditable} />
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
                        sx={disableField}
                        disabled={!isEditable}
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
                          sx={disableField}
                          disabled={!isEditable}
                          defaultValue={detailNotification?.data?.launchUrl}
                          id='outlined-search'
                          placeholder='Enter CTA Launch Url'
                          InputLabelProps={{ shrink: true }}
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
                          sx={disableField}
                          disabled={!isEditable}
                          id='outlined-search'
                          defaultValue={detailNotification?.data?.buttonText}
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
                          {detailNotification?.data?.additionalData.map((field: any, index: any) => (
                            <Grid sx={{ marginBottom: 5 }} container rowSpacing={5} columnSpacing={5} key={field.id}>
                              <Grid item xs={5}>
                                <TextField
                                  size='small'
                                  className='form-control'
                                  label='Label'
                                  fullWidth
                                  disabled={!isEditable}
                                  id='outlined-search'
                                  placeholder='First_Name'
                                  value={field.label}
                                  name='label'
                                  color='error'
                                />
                              </Grid>
                              <Grid item xs={5}>
                                <TextField
                                  size='small'
                                  className='form-control'
                                  label='Keyword'
                                  fullWidth
                                  disabled={!isEditable}
                                  id='outlined-search'
                                  placeholder='$First_Name'
                                  value={field.keyword}
                                  name='keyword'
                                  color='error'
                                />
                              </Grid>
                              <Grid item xs={12} sm={2}>
                                <Box className='demo-space-x'>
                                  {detailNotification?.data?.additionalData.length > 1 && isEditable ? (
                                    <ImgStyled
                                      sx={{ mr: 1 }}
                                      src={'/images/icon/icon-remove-group.png'}
                                      alt='Icon Remove'
                                      onClick={() => removeAdditionalData(index)}
                                    />
                                  ) : null}
                                  {detailNotification?.data?.additionalData.length - 1 === index && isEditable ? (
                                    <ImgStyled
                                      src={'/images/icon/icon-add-group.png'}
                                      alt='Icon Add'
                                      onClick={addAdditionalDatas}
                                    />
                                  ) : null}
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
                        disabled={mutation?.isLoading}
                        sx={{ display: detailNotification?.data?.status === 'DRAFT' ? 'block' : 'none' }}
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
                      sx={{ display: detailNotification?.data?.status === 'DRAFT' ? 'block' : 'none' }}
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
    detailNotification?.data,
    listCustomerGroup,
    isEditable,
    register,
    errors,
    contentType,
    custGroupValue,
    linkThumbnail,
    linkImage,
    mutation?.isLoading,
    handleSubmit,
    onChangeCustomerGroup,
    setValue,
    addAdditionalDatas,
    removeAdditionalData,
    onSubmit,
    router,
    linkIconImage
  ])

  const RenderMain = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 5 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        {RenderBoxInfo}
        {RenderForm}
      </>
    )
  }, [RenderBoxInfo, RenderForm])

  return RenderMain
}

export default MainPage
