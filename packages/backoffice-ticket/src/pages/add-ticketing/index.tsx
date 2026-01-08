import React, { FC, useMemo, useCallback, useState, useEffect } from 'react'
import { useRouter } from 'next/router'
//hook
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { useAddTicket, useGetListCategoryTicket, useGetListTier, useGetListCustomerGroup } from 'src/hooks'
//types
import { IPropsTicket } from 'src/types'
//mui
import {
  Card,
  CardContent,
  CardHeader,
  Grid,
  TextField,
  Box,
  Button,
  Typography,
  InputAdornment,
  Breadcrumbs
} from '@mui/material'
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete'
//third party
import { get } from 'lodash'
import { useForm } from 'react-hook-form'
import { NumericFormat } from 'react-number-format'
//components
import { Dropzone } from 'src/components'
import * as Utils from '@backoffice/utils'
import { EditorState, convertToRaw } from 'draft-js'
import draftToHtml from 'draftjs-to-html'
import EditorControlled from 'src/components/Editor'
import { Save } from '@mui/icons-material'
import Link from '@mui/material/Link'

const MainPage: FC<{ eventId: string }> = props => {
  const { eventId } = props

  //query
  const router = useRouter()
  const mutation = useAddTicket({ eventId })
  const dispatch = useAppDispatch()
  const { data: listCategoryTicket } = useGetListCategoryTicket()
  const { data: listTier } = useGetListTier()
  const { data: listCustomerGroup } = useGetListCustomerGroup()
  const filter = createFilterOptions()

  //state
  const [description, setDescription] = useState({
    htmlValue: '<p></p>',
    editorState: EditorState.createEmpty()
  })
  const [imgUrl, setImgUrl] = useState<any>(null)
  const [imgUrlDetail, setImgUrlDetail] = useState<any>(null)
  const [statusDesc, setIsStatusDesc] = useState<string>('')
  const [fromPages, seFromPages] = useState<string>('')
  const [statusEvent, setStatusEvent] = useState<string>('')
  const [customerGroupValue, setCustomerGroupValue] = useState<any>([])
  const [customerExcludeGroupValue, setCustomerExcludeGroupValue] = useState<any>([])
  const [customerTierValue, setCustomerTierValue] = useState<any>([])
  const onEditorStateChange = (editorValue: any) => {
    const editorStateInHtml = draftToHtml(convertToRaw(editorValue.getCurrentContent()))

    setDescription({
      htmlValue: editorStateInHtml,
      editorState: editorValue
    })
  }

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm<IPropsTicket>({})

  useEffect(() => {
    const { query } = router
    const valueFromQuery = query.value
    if (valueFromQuery) {
      if (typeof valueFromQuery === 'string') {
        const segments = valueFromQuery?.split('/')
        const statusEvent = valueFromQuery?.split('=')[1]
        seFromPages(segments[0] ?? '')
        if (statusEvent) {
          if (typeof statusEvent === 'string') {
            setStatusEvent(statusEvent ?? '')
          }
        }
      }
    }
  }, [router, router.query])

  const onSubmit = useCallback(
    (val: IPropsTicket) => {
      try {
        if (!imgUrl || !imgUrlDetail) {
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Image Required'
            })
          )
          return
        }
        mutation.mutate(
          {
            ...val,
            description: description?.htmlValue,
            urlLinkIndonesia: val?.urlLinkIndonesia.trim() ?? '',
            urlLinkForeigner: val?.urlLinkForeigner.trim() ?? '',
            ticketCategoryId: listCategoryTicket?.find((e: any) => e?.name === val?.ticketCategoryName)?.id ?? null,
            urlImage: imgUrlDetail?.data?.data?.link ?? null,
            urlListImage: imgUrl?.data?.data?.link ?? null,
            status: statusDesc
          },
          {
            onSuccess(data: any) {
              if (data) {
                if (fromPages === 'detail') {
                  router.push(`/ticket/${fromPages}/${eventId}/${statusEvent}?from=ticket`)
                } else {
                  router.push(`/ticket/${fromPages}/?eventId=${eventId}`)
                }
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Ticket Successfully Submited'
                  })
                )
              }
            },
            onError(err) {
              console.log('error submit add ticketing', err)
            }
          }
        )
      } catch (error) {
        console.log('error submit add ticketing::', error)
      }
    },
    [
      description?.htmlValue,
      dispatch,
      eventId,
      statusEvent,
      fromPages,
      imgUrl,
      imgUrlDetail,
      listCategoryTicket,
      mutation,
      router,
      statusDesc
    ]
  )

  const onChangeCustomerTier = useCallback(
    (values: any) => {
      if (values?.some((e: any) => e === 'Select All')) {
        setCustomerTierValue(['Select All'])
        setValue('memberTiers', [])
      } else {
        setCustomerTierValue(values?.length === listTier?.data?.length ? ['Select All'] : values?.map((e: any) => e))
        setValue(
          'memberTiers',
          values?.map((e: any) => e?.id)
        )
      }
    },
    [listTier?.data, setValue]
  )

  const onChangeCustomerGroup = useCallback(
    (values: any) => {
      if (values?.some((e: any) => e?.groupName === 'Select All')) {
        setCustomerGroupValue([{ groupName: 'Select All' }])
        setValue('customerGroups', [])
      } else {
        setCustomerGroupValue(
          values?.length === listCustomerGroup?.data?.length
            ? [{ groupName: 'Select All' }]
            : values?.map((e: any) => e)
        )
        setValue(
          'customerGroups',
          values?.map((e: any) => e?.id)
        )
      }
    },
    [listCustomerGroup?.data, setValue]
  )

  const onChangeCustomerGroupExclude = useCallback(
    (values: any) => {
      setCustomerExcludeGroupValue(values?.map((e: any) => e))
      setValue(
        'excludeCustomerGroups',
        values?.map((e: any) => e?.id)
      )
    },
    [setValue]
  )

  const RenderMain = useMemo(() => {
    return (
      <>
        <Breadcrumbs separator='›' aria-label='breadcrumb'>
          <Link underline='hover' color='inherit' href='/en'>
            Home
          </Link>
          <Link underline='hover' color='inherit' href='/en/ticket'>
            Event
          </Link>
          <Link underline='hover' color='inherit' href='/en/ticket'>
            Ticket
          </Link>
          <Typography color='text.primary'>Add Ticket</Typography>
        </Breadcrumbs>
        <Card sx={{ mt: 4 }}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <CardContent>
              <Card>
                <CardHeader title='Add Ticket' />
                <CardContent>
                  <Grid container spacing={5}>
                    <Grid item xs={12}>
                      <Autocomplete
                        disablePortal
                        freeSolo
                        id='combo-box-demo'
                        options={listCategoryTicket || []}
                        getOptionLabel={(options: any) => options?.name}
                        fullWidth
                        renderInput={params => (
                          <TextField
                            {...params}
                            {...register('ticketCategoryName')}
                            className='form-control'
                            label='Category Ticket Name'
                            placeholder='Choose Category Ticket Name'
                            size='small'
                            id='outlined-search'
                            color='error'
                            error={get(errors, 'ticketCategoryName.message', '') === '' ? false : true}
                            helperText={get(errors, 'ticketCategoryName.message', undefined)}
                          />
                        )}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        size='small'
                        className='form-control'
                        label='Ticket Name'
                        fullWidth
                        placeholder='Enter Ticket Name'
                        {...register('ticketName', { required: 'This is required.' })}
                        color='error'
                        error={get(errors, 'ticketName.message', '') === '' ? false : true}
                        helperText={get(errors, 'ticketName.message', undefined)}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        size='small'
                        className='form-control'
                        label='Type'
                        fullWidth
                        placeholder='Enter Type'
                        {...register('type', { required: 'This is required.' })}
                        color='error'
                        error={get(errors, 'type.message', '') === '' ? false : true}
                        helperText={get(errors, 'type.message', undefined)}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <NumericFormat
                        size='small'
                        label='Ticket sequence position'
                        placeholder='Enter Ticket sequence position'
                        customInput={TextField}
                        thousandSeparator='.'
                        decimalSeparator=','
                        fullWidth
                        color='error'
                        {...register('position', { required: 'This is required.' })}
                        onValueChange={val => {
                          setValue('position', val.floatValue)
                        }}
                        error={get(errors, 'position.message', '') === '' ? false : true}
                        helperText={get(errors, 'position.message', undefined)}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <Typography variant='body1'>Ticket List Image</Typography>
                      <Dropzone setLinkImage={setImgUrl} linkImage={imgUrl} disabled={false} />
                    </Grid>
                    <Grid item xs={12}>
                      <Typography variant='body1'>Ticket Detail Image</Typography>
                      <Dropzone setLinkImage={setImgUrlDetail} linkImage={imgUrlDetail} disabled={false} />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        size='small'
                        className='form-control'
                        label='Link Indonesia'
                        fullWidth
                        placeholder='Enter Link Indonesia'
                        {...register('urlLinkIndonesia', {})}
                        color='error'
                        error={get(errors, 'urlLinkIndonesia.message', '') === '' ? false : true}
                        helperText={get(errors, 'urlLinkIndonesia.message', undefined)}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        size='small'
                        className='form-control'
                        label='Link Foreigner'
                        fullWidth
                        placeholder='Enter Link Foreigner'
                        {...register('urlLinkForeigner')}
                        color='error'
                        error={get(errors, 'urlLinkForeigner.message', '') === '' ? false : true}
                        helperText={get(errors, 'urlLinkForeigner.message', undefined)}
                      />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <NumericFormat
                        size='small'
                        label='Max Per Customer'
                        placeholder='Enter Max Per Customer'
                        customInput={TextField}
                        thousandSeparator='.'
                        decimalSeparator=','
                        fullWidth
                        color='error'
                        {...register('maxPerCustomer', { required: 'This is required.' })}
                        onValueChange={val => {
                          setValue('maxPerCustomer', val.floatValue)
                        }}
                        error={get(errors, 'maxPerCustomer.message', '') === '' ? false : true}
                        helperText={get(errors, 'maxPerCustomer.message', undefined)}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <NumericFormat
                        size='small'
                        label='Quota'
                        placeholder='Enter Quota'
                        customInput={TextField}
                        thousandSeparator='.'
                        decimalSeparator=','
                        fullWidth
                        color='error'
                        {...register('quota', { required: 'This is required.' })}
                        onValueChange={val => {
                          setValue('quota', val.floatValue)
                        }}
                        error={get(errors, 'quota.message', '') === '' ? false : true}
                        helperText={get(errors, 'quota.message', undefined)}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <Typography variant='body2'>Description</Typography>
                      <EditorControlled
                        toolbarHidden={false}
                        editorState={description.editorState}
                        handlePastedText={() => false}
                        onEditorStateChange={onEditorStateChange}
                        placeholder='Placeholder Description'
                        editorStyle={{
                          border: '1px solid #CED4DA',
                          paddingLeft: '15px',
                          paddingRight: '15px',
                          paddingTop: '5px',
                          paddingBottom: '5px',
                          borderRadius: '5px',
                          height: '135px'
                        }}
                      />
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </CardContent>
            <CardContent>
              <Card>
                <CardHeader title='Ticket Price' />
                <CardContent>
                  <Grid container spacing={5}>
                    <Grid item xs={12}>
                      <NumericFormat
                        size='small'
                        className='form-control'
                        fullWidth
                        customInput={TextField}
                        label='Price (Rp)'
                        placeholder='Enter Price (Rp)'
                        thousandSeparator='.'
                        decimalSeparator=','
                        InputProps={{
                          startAdornment: <InputAdornment position='start'>Rp. </InputAdornment>
                        }}
                        onValueChange={val => setValue('price', val.floatValue)}
                        {...register('price', {
                          required: 'This is required'
                        })}
                        color='error'
                        error={get(errors, 'price.message', '') === '' ? false : true}
                        helperText={get(errors, 'price.message', undefined)}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <Autocomplete
                        multiple
                        disablePortal
                        limitTags={2}
                        id='combo-box-demo'
                        options={listTier?.data || []}
                        onChange={(e, values) => onChangeCustomerTier(values)}
                        getOptionLabel={(options: any) => options.tierName || options}
                        value={customerTierValue}
                        fullWidth
                        filterOptions={(options: any, params: any) => {
                          const filtered = filter(options, params)
                          return ['Select All', ...filtered]
                        }}
                        defaultValue={[]}
                        renderInput={params => (
                          <TextField
                            {...params}
                            className='form-control'
                            placeholder='Enter Member Tier'
                            size='small'
                            InputLabelProps={{ shrink: true }}
                            label='Member Tier'
                            color='error'
                            error={get(errors, 'customerGroups.message', '') === '' ? false : true}
                          />
                        )}
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <Autocomplete
                        multiple
                        disablePortal
                        limitTags={2}
                        id='combo-box-demo'
                        options={listCustomerGroup?.data || []}
                        onChange={(e, values) => onChangeCustomerGroup(values)}
                        filterOptions={(options: any, params: any) => {
                          const filtered = filter(options, params)
                          return [{ groupName: 'Select All' }, ...filtered]
                        }}
                        getOptionLabel={(options: any) => options.groupName || options}
                        fullWidth
                        value={customerGroupValue}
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
                            InputLabelProps={{ shrink: true }}
                            label='Customer Group'
                            color='error'
                            error={get(errors, 'customerGroups.message', '') === '' ? false : true}
                          />
                        )}
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <Autocomplete
                        multiple
                        disablePortal
                        limitTags={2}
                        id='combo-box-demo'
                        options={listCustomerGroup?.data || []}
                        value={customerExcludeGroupValue}
                        onChange={(_, values) => onChangeCustomerGroupExclude(values)}
                        getOptionLabel={(options: any) => options.groupName}
                        fullWidth
                        renderOption={(props: React.HTMLAttributes<HTMLLIElement>, option: Partial<any>) => {
                          return (
                            <li {...props} key={option.categoryId}>
                              {option.groupName}
                            </li>
                          )
                        }}
                        renderInput={params => (
                          <TextField
                            {...params}
                            className='form-control'
                            placeholder='Enter Exclude Customer Group'
                            size='small'
                            InputLabelProps={{ shrink: true }}
                            label='Exclude Customer Group'
                            color='error'
                            error={get(errors, 'excludeCustomerGroup.message', '') === '' ? false : true}
                          />
                        )}
                      />
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </CardContent>
            <CardContent>
              <Box
                sx={{
                  display: 'flex',
                  width: '100%',
                  gap: 3,
                  justifyContent: 'space-between',
                  mt: '26px'
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    gap: 3
                  }}
                >
                  <Button
                    size='medium'
                    color='secondary'
                    variant='outlined'
                    disabled={mutation?.isLoading}
                    onClick={() => {
                      if (fromPages === 'detail') {
                        router.push(`/ticket/${fromPages}/${eventId}/${statusEvent}?from=ticket`)
                      } else {
                        router.push(`/ticket/${fromPages}/?eventId=${eventId}`)
                      }
                    }}
                  >
                    Cancel
                  </Button>
                </Box>
                <Box
                  sx={{
                    display: 'flex',
                    gap: 3,
                    justifyContent: 'space-between'
                  }}
                >
                  <Button
                    size='medium'
                    color='primary'
                    variant='contained'
                    startIcon={<Save />}
                    type='submit'
                    onClick={() => setIsStatusDesc('DRAFT')}
                    disabled={mutation?.isLoading}
                  >
                    Save as Draft
                  </Button>
                  <Button
                    size='medium'
                    color='primary'
                    variant='contained'
                    type='submit'
                    onClick={() => setIsStatusDesc('ACTIVE')}
                    disabled={mutation?.isLoading}
                  >
                    Save
                  </Button>
                </Box>
              </Box>
            </CardContent>
          </form>
        </Card>
      </>
    )
  }, [
    customerGroupValue,
    customerTierValue,
    description.editorState,
    errors,
    eventId,
    filter,
    fromPages,
    customerExcludeGroupValue,
    statusEvent,
    handleSubmit,
    imgUrl,
    imgUrlDetail,
    listCategoryTicket,
    listCustomerGroup?.data,
    listTier?.data,
    mutation?.isLoading,
    onChangeCustomerGroup,
    onChangeCustomerGroupExclude,
    onChangeCustomerTier,
    onSubmit,
    register,
    router,
    setValue
  ])

  return RenderMain
}

export default MainPage
