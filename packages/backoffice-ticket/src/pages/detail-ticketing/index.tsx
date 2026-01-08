import React, { FC, useMemo, useCallback, useState, useEffect, useContext } from 'react'
import { useRouter } from 'next/router'
//hook
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import {
  useGetListEvent,
  useUpdateTicket,
  useGetDetailTicket,
  useGetListCategoryTicket,
  useGetListTier,
  useGetListCustomerGroup
} from 'src/hooks'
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
  Breadcrumbs,
  Link,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio
} from '@mui/material'
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete'
import LinearProgress from '@mui/material/LinearProgress'
//third party
import { get, isEmpty } from 'lodash'
import { useForm } from 'react-hook-form'
import { NumericFormat } from 'react-number-format'
//components
import { Dropzone } from 'src/components'
import * as Utils from '@backoffice/utils'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import { EditorState, convertToRaw, ContentState, convertFromHTML } from 'draft-js'
import draftToHtml from 'draftjs-to-html'
import EditorControlled from 'src/components/Editor'
import { Save } from '@mui/icons-material'

const style = {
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
  },
  '.css-1yrgrg7-MuiFormControlLabel-root .MuiFormControlLabel-label.Mui-disabled': {
    WebkitTextFillColor: '#9A9CB2',
    color: '#9A9CB2'
  }
}

const MainPage: FC<{ ticketId: string; eventId: string; status: string }> = props => {
  //props
  const { ticketId, eventId, status } = props
  //query
  const router = useRouter()
  const mutation = useUpdateTicket({ eventId, ticketId })
  const dispatch = useAppDispatch()
  const ability = useContext(AbilityContext)
  const { data: detailTicket, refetch } = useGetDetailTicket({ ticketId, eventId })
  const { data: listEvent } = useGetListEvent()
  const { data: listCategoryTicket } = useGetListCategoryTicket()
  const { data: listTier } = useGetListTier()
  const { data: listCustomerGroup } = useGetListCustomerGroup()
  const filter = createFilterOptions()
  //state
  const [imgUrl, setImgUrl] = useState<any>(null)
  const [description, setDescription] = useState({
    htmlValue: '<p></p>',
    editorState: EditorState.createEmpty()
  })
  const [imgUrlDetail, setImgUrlDetail] = useState<any>(null)
  const [statusDesc, setIsStatusDesc] = useState<string>('')
  const [customerGroupValue, setCustomerGroupValue] = useState<any>([])
  const [fromPages, seFromPages] = useState<string>('')
  const [statusEvent, setStatusEvent] = useState<string>('')
  const [customerTierValue, setCustomerTierValue] = useState<any>([])
  const [exCustomerGroupValue, setExCustomerGroupValue] = useState<any>([])
  const onEditorStateChange = (editorValue: any) => {
    const editorStateInHtml = draftToHtml(convertToRaw(editorValue.getCurrentContent()))

    setDescription({
      htmlValue: editorStateInHtml,
      editorState: editorValue
    })
  }

  const getInitialState = (defaultValue: any) => {
    if (defaultValue) {
      const blocksFromHtml = convertFromHTML(defaultValue)
      const { contentBlocks, entityMap } = blocksFromHtml
      const contentState = ContentState.createFromBlockArray(contentBlocks, entityMap)
      return EditorState.createWithContent(contentState)
    } else {
      return EditorState.createEmpty()
    }
  }

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors }
  } = useForm<IPropsTicket>()

  const watchState = watch()

  useEffect(() => {
    if (!isEmpty(detailTicket?.data?.data) && !isEmpty(listCustomerGroup?.data) && !isEmpty(listTier?.data)) {
      setValue('ticketCategoryName', detailTicket?.data?.data?.ticketCategoryName)
      setValue('ticketName', detailTicket?.data?.data?.ticketName)
      setValue('type', detailTicket?.data?.data?.type)
      setImgUrl(detailTicket?.data?.data?.urlListImage ?? null)
      setImgUrlDetail(detailTicket?.data?.data?.urlImage ?? null)
      setValue('urlLinkIndonesia', detailTicket?.data?.data?.urlLinkIndonesia)
      setValue('urlLinkForeigner', detailTicket?.data?.data?.urlLinkForeigner)
      setValue('position', detailTicket?.data?.data?.position)
      setValue('maxPerCustomer', detailTicket?.data?.data?.maxPerCustomer)
      setValue('quota', detailTicket?.data?.data?.quota)
      setValue('price', detailTicket?.data?.data?.price)
      setValue('description', detailTicket?.data?.data?.description)
      const initialState = getInitialState(detailTicket?.data?.data?.description)
      setDescription({
        htmlValue: detailTicket?.data?.data?.description,
        editorState: initialState
      })
      setValue('customerGroups', detailTicket?.data?.data?.customerGroups)
      setCustomerGroupValue(
        !detailTicket?.data?.data?.customerGroups?.length
          ? [{ groupName: 'Select All' }]
          : listCustomerGroup?.data?.filter((_e: { id: string }) =>
              !detailTicket?.data?.data?.customerGroups
                ? 0
                : detailTicket?.data?.data?.customerGroups?.find((_f: string) => _f === _e?.id)
            )
      )
      setValue('memberTiers', detailTicket?.data?.data?.memberTiers)
      setCustomerTierValue(
        !detailTicket?.data?.data?.memberTiers?.length
          ? ['Select All']
          : listTier?.data?.filter((e: any) => detailTicket?.data?.data?.memberTiers?.find((f: any) => e?.id === f))
      )
      setValue('excludeCustomerGroups', detailTicket?.data?.data?.excludeCustomerGroups)
      setValue('status', detailTicket?.data?.data?.status)
      setExCustomerGroupValue(
        listCustomerGroup?.data?.filter((_e: { id: string }) =>
          !detailTicket?.data?.data?.excludeCustomerGroups
            ? 0
            : detailTicket?.data?.data?.excludeCustomerGroups?.find((_f: string) => _f === _e?.id)
        )
      )
    }
  }, [detailTicket?.data?.data, listCustomerGroup?.data, listTier?.data, setValue])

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
            urlImage: imgUrlDetail?.data?.data?.link ? imgUrlDetail?.data?.data?.link : imgUrlDetail ?? null,
            urlListImage: imgUrl?.data?.data?.link ? imgUrl?.data?.data?.link : imgUrl ?? null,
            status:
              statusDesc === 'ACTIVE' && status === 'DRAFT'
                ? 'ACTIVE'
                : statusDesc === 'ACTIVE'
                ? val?.status
                : statusDesc
          },
          {
            onSuccess(data: any) {
              if (data) {
                if (fromPages === 'detail') {
                  router.push(`/ticket/${fromPages}/${eventId}/${statusEvent}?from=ticket`)
                } else {
                  router.push(`/ticket/${fromPages}/?eventId=${eventId}`)
                }
                refetch()
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Event Successfully Submited'
                  })
                )
              }
            },
            onError(err) {
              console.log('error submit edit ticketing', err)
            }
          }
        )
      } catch (error) {
        console.log('error submit edit ticketing::', error)
      }
    },
    [
      imgUrl,
      imgUrlDetail,
      mutation,
      description?.htmlValue,
      listCategoryTicket,
      statusDesc,
      status,
      dispatch,
      fromPages,
      refetch,
      router,
      eventId,
      statusEvent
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
      setValue(
        'excludeCustomerGroups',
        values?.map((e: any) => e?.id)
      )
      setExCustomerGroupValue(values?.map((e: any) => e))
    },
    [setValue]
  )

  const RenderMain = useMemo(() => {
    if (!detailTicket?.data?.data || !listEvent || !listCategoryTicket || !listCustomerGroup?.data) {
      return (
        <Box sx={{ width: '100%' }}>
          <LinearProgress />
        </Box>
      )
    }
    return (
      <>
        <Breadcrumbs separator='›' aria-label='breadcrumb'>
          <Link underline='hover' color='inherit' href='/en'>
            Home
          </Link>
          <Link underline='hover' color='inherit' href='/en/ticket'>
            Event
          </Link>
          <Link
            underline='hover'
            color='inherit'
            onClick={() => {
              if (fromPages === 'detail') {
                router.push(`/ticket/${fromPages}/${eventId}/${statusEvent}?from=ticket`)
              } else {
                router.push(`/ticket/${fromPages}/?eventId=${eventId}`)
              }
            }}
          >
            Ticket
          </Link>
          <Typography color='text.primary'>Detail Ticket</Typography>
        </Breadcrumbs>
        <Card sx={{ mt: 4 }}>
          <form onSubmit={handleSubmit(onSubmit)}>
            <CardContent>
              <Card>
                <CardHeader title='View Ticket' />
                <CardContent>
                  <Grid container spacing={5}>
                    <Grid item xs={12}>
                      <Autocomplete
                        disablePortal
                        freeSolo
                        id='combo-box-demo'
                        options={listCategoryTicket || []}
                        defaultValue={
                          listCategoryTicket &&
                          listCategoryTicket[
                            listCategoryTicket.findIndex(
                              (x: any) => x?.id === detailTicket?.data?.data?.ticketCategoryId
                            )
                          ]
                        }
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        getOptionLabel={(options: any) => options?.name}
                        fullWidth
                        renderInput={params => (
                          <TextField
                            {...params}
                            {...register('ticketCategoryName')}
                            className='form-control'
                            label='Category Ticket Name'
                            placeholder='Choose Category Ticket Name'
                            InputLabelProps={{
                              shrink: true
                            }}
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
                        InputLabelProps={{
                          shrink: true
                        }}
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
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
                        InputLabelProps={{
                          shrink: true
                        }}
                        {...register('type', { required: 'This is required.' })}
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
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
                        InputLabelProps={{
                          shrink: true
                        }}
                        value={watchState?.position}
                        {...register('position', { required: 'This is required.' })}
                        onValueChange={val => {
                          setValue('position', val.floatValue)
                        }}
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        error={get(errors, 'position.message', '') === '' ? false : true}
                        helperText={get(errors, 'position.message', undefined)}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <Typography variant='body1'>Ticket List Image</Typography>
                      <Dropzone
                        setLinkImage={setImgUrl}
                        linkImage={imgUrl}
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <Typography variant='body1'>Ticket Detail Image</Typography>
                      <Dropzone
                        setLinkImage={setImgUrlDetail}
                        linkImage={imgUrlDetail}
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        size='small'
                        className='form-control'
                        label='Link Indonesia'
                        fullWidth
                        InputLabelProps={{
                          shrink: true
                        }}
                        placeholder='Enter Link Indonesia'
                        {...register('urlLinkIndonesia')}
                        color='error'
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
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
                        InputLabelProps={{
                          shrink: true
                        }}
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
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
                        InputLabelProps={{
                          shrink: true
                        }}
                        decimalSeparator=','
                        fullWidth
                        color='error'
                        value={watchState?.maxPerCustomer}
                        {...register('maxPerCustomer', { required: 'This is required.' })}
                        onValueChange={val => {
                          setValue('maxPerCustomer', val.floatValue)
                        }}
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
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
                        InputLabelProps={{
                          shrink: true
                        }}
                        fullWidth
                        color='error'
                        {...register('quota', { required: 'This is required.' })}
                        onValueChange={val => {
                          setValue('quota', val.floatValue)
                        }}
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        value={watchState?.quota}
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
                        readOnly={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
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
                        InputLabelProps={{
                          shrink: true
                        }}
                        thousandSeparator='.'
                        decimalSeparator=','
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        InputProps={{
                          startAdornment: <InputAdornment position='start'>Rp. </InputAdornment>
                        }}
                        value={watchState?.price}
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
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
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
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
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
                        onChange={(_, values) => onChangeCustomerGroupExclude(values)}
                        getOptionLabel={(options: any) => options.groupName}
                        fullWidth
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        value={exCustomerGroupValue}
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
                    {status !== 'DRAFT' && (
                      <Grid item xs={12}>
                        <Typography variant='body2'>Status</Typography>
                        <FormControl fullWidth required>
                          <RadioGroup
                            sx={{ paddingLeft: 3 }}
                            aria-labelledby='demo-controlled-radio-buttons-group'
                            name='controlled-radio-buttons-group'
                            row
                            defaultValue={status}
                          >
                            <FormControlLabel
                              value='ACTIVE'
                              disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                              control={
                                <Radio
                                  size='small'
                                  {...register('status', {
                                    required: 'This is required'
                                  })}
                                />
                              }
                              label='Active'
                              sx={style}
                            />
                            <FormControlLabel
                              value='SOLD_OUT'
                              disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                              control={
                                <Radio
                                  size='small'
                                  {...register('status', {
                                    required: 'This is required'
                                  })}
                                />
                              }
                              label='Sold Out'
                              sx={style}
                            />
                            <FormControlLabel
                              value='INACTIVE'
                              disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                              control={
                                <Radio
                                  size='small'
                                  {...register('status', {
                                    required: 'This is required'
                                  })}
                                />
                              }
                              label='Inactive'
                              sx={style}
                            />
                          </RadioGroup>
                        </FormControl>
                      </Grid>
                    )}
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
                {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                  <Box
                    sx={{
                      display: 'flex',
                      gap: 3,
                      justifyContent: 'space-between'
                    }}
                  >
                    {status === 'DRAFT' && (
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
                    )}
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
                )}
              </Box>
            </CardContent>
          </form>
        </Card>
      </>
    )
  }, [
    detailTicket?.data,
    listEvent,
    listCategoryTicket,
    handleSubmit,
    onSubmit,
    register,
    errors,
    watchState?.position,
    watchState?.maxPerCustomer,
    watchState?.quota,
    watchState?.price,
    imgUrl,
    imgUrlDetail,
    description.editorState,
    listTier?.data,
    customerTierValue,
    listCustomerGroup?.data,
    customerGroupValue,
    exCustomerGroupValue,
    status,
    ability,
    router,
    mutation?.isLoading,
    fromPages,
    eventId,
    statusEvent,
    setValue,
    onChangeCustomerTier,
    filter,
    onChangeCustomerGroup,
    onChangeCustomerGroupExclude
  ])

  return RenderMain
}

export default MainPage
