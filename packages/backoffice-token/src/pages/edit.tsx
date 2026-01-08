import { useMemo, useCallback, useState, useEffect, useContext } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
//mui
import {
  Box,
  Card,
  Grid,
  Menu,
  Button,
  Radio,
  styled,
  Divider,
  Tooltip,
  MenuItem,
  TextField,
  CardHeader,
  IconButton,
  RadioGroup,
  Typography,
  CardContent,
  Breadcrumbs,
  InputAdornment,
  FormControl,
  Autocomplete,
  LinearProgress,
  FormHelperText,
  FormControlLabel,
  debounce
} from '@mui/material'
import { Refresh, FileUploadOutlined, Add, NavigateNext } from '@mui/icons-material'
//third party
import moment from 'moment'
import { get, isEmpty } from 'lodash'
import draftToHtml from 'draftjs-to-html'
import { useForm } from 'react-hook-form'
import { NumericFormat } from 'react-number-format'
import MaterialReactTable from 'material-react-table'
import { EditorState, convertToRaw, ContentState, convertFromHTML } from 'draft-js'
//components
import * as Utils from '@backoffice/utils'
import columnHistory from './columnHistory'
import { TextEditor } from 'src/components'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
//hook
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { useGetListEvent, useUpdatToken, useGetDetailToken, useGetListHistory, useExportFileHistory } from '../hooks'
//types
import { IPropsToken } from 'src/types'
import type { PaginationState, ColumnFiltersState } from '@tanstack/react-table'

const ImgStyled = styled('img')(({}) => ({
  width: 24,
  height: 24,
  borderRadius: 12
}))

const breadcrumbs = [
  <Link passHref href='/' color='error'>
    <Typography key='1' sx={{ cursor: 'pointer' }}>
      Home
    </Typography>
  </Link>,
  <Link passHref href='/'>
    <Typography key='2' sx={{ cursor: 'pointer' }}>
      Product
    </Typography>
  </Link>,
  <Link passHref href='/token'>
    <Typography key='3' sx={{ cursor: 'pointer' }}>
      Token
    </Typography>
  </Link>,
  <Typography key='4' fontWeight='500'>
    View Token
  </Typography>
]

const styles = {
  headerBox: {
    px: 5,
    py: 3,
    ml: 5,
    mt: 5,
    width: '100%',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    backgroundColor: '#f5f5f7',
    border: '1px solid #d1d0d6'
  },
  bodyBox: {
    px: 5,
    pb: 5,
    ml: 5,
    width: '100%',
    border: '1px solid #d1d0d6',
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10
  },
  textEditor: {
    border: '1px solid #CED4DA',
    paddingLeft: '15px',
    paddingRight: '15px',
    paddingTop: '5px',
    paddingBottom: '5px',
    borderRadius: '5px',
    height: '135px'
  },
  disabledField: {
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
}

type IProps = {
  tokenId: string
}

type IPropsBundles = {
  value: any
}

const EditToken = (props: IProps) => {
  const { tokenId } = props
  //QUERY
  const router = useRouter()
  const dispatch = useAppDispatch()
  const ability = useContext(AbilityContext)
  const { data: listEvent } = useGetListEvent()
  const mutation = useUpdatToken({ tokenId })
  const mutationExport = useExportFileHistory({ tokenId })
  const { data: detailToken, refetch: refetchDetail } = useGetDetailToken({ tokenId })
  const {
    register,
    unregister,
    handleSubmit,
    setValue,
    watch,
    formState: { errors }
  } = useForm<IPropsToken>()

  //FETCHING PAGINATION
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const dataTable = useGetListHistory({
    tokenId,
    globalFilter,
    pagination,
    columnFilters
  })

  const { data: dataHistory, isError, isFetching, isLoading, refetch: refetchHistory } = dataTable

  //LOCAL STATE
  const watchValue = watch()
  const [anchorEl, setAnchorEl] = useState<Element | null>(null)
  const [tokenTypeOption, setTypeTokenOption] = useState<any>()
  const [listBundles, setListBundles] = useState<IPropsBundles[]>([])
  const [description, setDescription] = useState({
    htmlValue: '<p></p>\n',
    editorState: EditorState.createEmpty()
  })
  const [termAndConditions, setTermAndConditions] = useState({
    htmlValue: '<p></p>\n',
    editorState: EditorState.createEmpty()
  })

  //SET DEFAULT VALUE TEXT EDITOR
  const getInitialState = useCallback((defaultValue: any) => {
    if (defaultValue) {
      const blocksFromHtml = convertFromHTML(defaultValue)
      const { contentBlocks, entityMap } = blocksFromHtml
      const contentState = ContentState.createFromBlockArray(contentBlocks, entityMap)
      return EditorState.createWithContent(contentState)
    } else {
      return EditorState.createEmpty()
    }
  }, [])

  //SIDE EFFECT
  useEffect(() => {
    if (!isEmpty(detailToken?.data)) {
      setValue('eventName', detailToken?.data?.eventName)
      setValue('tokenValue', detailToken?.data?.tokenValue)
      setValue('currencyName', detailToken?.data?.currencyName)
      setValue('type', detailToken?.data?.type)
      setTypeTokenOption(detailToken?.data?.type)
      setValue('minValue', detailToken?.data?.minValue)
      setListBundles(
        detailToken?.data?.type !== 'MANUAL'
          ? detailToken?.data?.bundles?.length
            ? detailToken?.data?.bundles?.map((e: IPropsBundles) => ({ value: e.value }))
            : [{ value: null }]
          : []
      )
      setValue('expiredDate', detailToken?.data?.expiredDate)
      setDescription({
        htmlValue: detailToken?.data?.description,
        editorState: getInitialState(detailToken?.data?.description)
      })
      setTermAndConditions({
        htmlValue: detailToken?.data?.termsAndConditions,
        editorState: getInitialState(detailToken?.data?.termsAndConditions)
      })
    }
  }, [detailToken?.data, getInitialState, setValue])

  //FUNCTIONS
  const handleDropdownOpen = (event: React.SyntheticEvent) => {
    setAnchorEl(event.currentTarget)
  }

  const debouncedResults = useMemo(() => debounce(fn => fn(), 500), [])

  const handleChangeSearch = useCallback(
    (value: string) => {
      debouncedResults(() => {
        if (!value) {
          setPagination(cachePagination)
        } else {
          setPagination({
            pageIndex: 0,
            pageSize: cachePagination.pageSize
          })
        }
        setGlobalFilter(value)
      })
    },
    [debouncedResults, cachePagination]
  )

  const handleChangeColumnFilter = useCallback(
    (value: any) => {
      debouncedResults(() => {
        setColumnFilters(value)
      })
    },
    [debouncedResults]
  )

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

  const onEditorStateChange = (editorValue: any, field: string) => {
    const editorStateInHtml = draftToHtml(convertToRaw(editorValue.getCurrentContent()))
    switch (field) {
      case 'DESC':
        setDescription({
          htmlValue: editorStateInHtml,
          editorState: editorValue
        })
        break
      case 'TNC':
        setTermAndConditions({
          htmlValue: editorStateInHtml,
          editorState: editorValue
        })
        break
      default:
        break
    }
  }

  const onExportFile = useCallback(
    (type: string) => {
      setAnchorEl(null)
      mutationExport.mutate(
        {
          exportType: type,
          limit: pagination.pageSize,
          orderBy: 'createdAt',
          pageIndex: 0,
          ...(globalFilter !== '' ? { search: globalFilter } : {}),
          sortBy: 'desc'
        },
        {
          onSuccess(response: any) {
            if (response) {
              const fileName = `${detailToken?.data?.eventName}_History.${type === 'CSV' ? 'csv' : 'xlsx'}`
              const url = window.URL.createObjectURL(new Blob([response?.data]))
              const link = document.createElement('a')
              link.href = url
              link.setAttribute('download', fileName)
              document.body.appendChild(link)
              link.click()
            } else {
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'error',
                  msg: 'Error Export'
                })
              )
            }
          }
        }
      )
    },
    [mutationExport, pagination.pageSize, globalFilter, detailToken?.data?.eventName, dispatch]
  )

  const onSubmit = useCallback(
    (val: IPropsToken, status: string) => {
      try {
        if (val?.tokenValue && val?.tokenValue < 1)
          return dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Token Value Minimal 1'
            })
          )
        if (val.type !== 'MANUAL' && listBundles.some(e => e?.value < 1))
          return dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Bundle Value Minimal 1'
            })
          )
        mutation.mutate(
          {
            ...val,
            eventId: listEvent?.find((e: any) => e?.name === val.eventName)?.id ?? null,
            description: description.htmlValue,
            termsAndConditions: termAndConditions.htmlValue,
            minValue: val.type !== 'BUNDLE' ? val.minValue : null,
            expiredDate: moment(val?.expiredDate).format('YYYY-MM-DD HH:mm:ss'),
            bundles:
              val.type !== 'MANUAL'
                ? listBundles
                    .filter((e: IPropsBundles) => e.value)
                    .map((e: IPropsBundles, i: number) => ({ bundleName: `Bundle ${i + 1}`, value: e.value })) ?? []
                : [],
            status: status ? status : val.status ? val.status : 'ACTIVE'
          },
          {
            onSuccess(data: any) {
              if (data) {
                refetchDetail()
                router.push('/token')
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Token Successfully Updated'
                  })
                )
              }
            },
            onError(err) {
              console.log('error submit add notification', err)
            }
          }
        )
      } catch (error) {
        console.log('error submit add notification::', error)
      }
    },
    [
      description.htmlValue,
      dispatch,
      listBundles,
      listEvent,
      mutation,
      refetchDetail,
      router,
      termAndConditions.htmlValue
    ]
  )

  const renderToolbar = useCallback(() => {
    return (
      <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
        <Tooltip arrow title='Refresh Data'>
          <IconButton onClick={() => refetchHistory()}>
            <Refresh />
          </IconButton>
        </Tooltip>
        {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
          <>
            <Button
              color='secondary'
              disabled={mutationExport?.isLoading}
              startIcon={<FileUploadOutlined />}
              variant='outlined'
              onClick={handleDropdownOpen}
            >
              Export
            </Button>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={() => setAnchorEl(null)}
              sx={{ '& .MuiMenu-paper': { width: 230 } }}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left'
              }}
              transformOrigin={{
                vertical: 'top',
                horizontal: 'left'
              }}
            >
              <MenuItem onClick={() => onExportFile('EXCEL')} sx={{ py: 2 }}>
                Excel
              </MenuItem>
              <Divider sx={{ mt: 0, mb: 1 }} />
              <MenuItem onClick={() => onExportFile('CSV')} sx={{ py: 2 }}>
                CSV
              </MenuItem>
            </Menu>
          </>
        )}
      </Box>
    )
  }, [ability, router.pathname, mutationExport?.isLoading, anchorEl, refetchHistory, onExportFile])

  const RenderMain = useMemo(() => {
    if (isEmpty(detailToken?.data) || !listEvent) {
      return (
        <Box sx={{ width: '100%' }}>
          <LinearProgress />
        </Box>
      )
    }
    return (
      <>
        <Breadcrumbs sx={{ mb: 5 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card>
          <CardHeader title='View Token' />
          <CardContent>
            <form>
              <Grid container spacing={5}>
                <Grid item xs={12}>
                  <Autocomplete
                    disablePortal
                    freeSolo
                    id='combo-box-demo'
                    options={listEvent || []}
                    getOptionLabel={(options: any) => options?.name}
                    fullWidth
                    disabled={
                      !ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) ||
                      detailToken?.data?.status !== 'DRAFT'
                    }
                    defaultValue={listEvent[listEvent?.findIndex((x: any) => x?.name === detailToken?.data?.eventName)]}
                    renderInput={params => (
                      <TextField
                        {...params}
                        sx={styles.disabledField}
                        {...register('eventName', { required: 'This is required.' })}
                        className='form-control'
                        label='Event Name'
                        placeholder='Choose Event Name'
                        size='small'
                        id='outlined-search'
                        color='error'
                        error={get(errors, 'eventName.message', '') === '' ? false : true}
                        helperText={get(errors, 'eventName.message', undefined)}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <NumericFormat
                    size='small'
                    label='Token Value'
                    placeholder='Enter Token Value'
                    sx={styles.disabledField}
                    value={detailToken?.data?.tokenValue}
                    customInput={TextField}
                    thousandSeparator='.'
                    decimalSeparator=','
                    fullWidth
                    color='error'
                    {...register('tokenValue', {
                      required: 'This is required.'
                    })}
                    onValueChange={val => {
                      setValue('tokenValue', val.floatValue)
                    }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position='start'>
                          <Typography>Rp. </Typography>
                        </InputAdornment>
                      )
                    }}
                    disabled={
                      !ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) ||
                      detailToken?.data?.status !== 'DRAFT'
                    }
                    error={get(errors, 'tokenValue.message', '') === '' ? false : true}
                    helperText={get(errors, 'tokenValue.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    size='small'
                    label='Currency Name'
                    fullWidth
                    placeholder='Enter Currency Name'
                    sx={styles.disabledField}
                    defaultValue={detailToken?.data?.currencyName}
                    {...register('currencyName', {})}
                    color='error'
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    error={get(errors, 'currencyName.message', '') === '' ? false : true}
                    helperText={get(errors, 'currencyName.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='subtitle1'>Type</Typography>
                  <FormControl fullWidth disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}>
                    <RadioGroup
                      sx={{ paddingLeft: 3 }}
                      defaultValue={detailToken?.data?.type}
                      onChange={(_, value) => {
                        setTypeTokenOption(value)
                        setValue('minValue', value === 'BUNDLE' ? null : watchValue.minValue)
                        setListBundles([{ value: null }])
                        if (value === 'BUNDLE') return unregister('minValue')
                        return setValue('minValue', watchValue.minValue)
                      }}
                      row
                    >
                      <FormControlLabel
                        value={'BOTH'}
                        control={
                          <Radio
                            size='small'
                            {...register('type', {
                              required: detailToken?.data?.status === 'DRAFT' && 'This is required'
                            })}
                          />
                        }
                        label='Both'
                      />
                      <FormControlLabel
                        value={'MANUAL'}
                        control={
                          <Radio
                            size='small'
                            {...register('type', {
                              required: detailToken?.data?.status === 'DRAFT' && 'This is required'
                            })}
                          />
                        }
                        label='Manual'
                      />
                      <FormControlLabel
                        value={'BUNDLE'}
                        control={
                          <Radio
                            size='small'
                            {...register('type', {
                              required: detailToken?.data?.status === 'DRAFT' && 'This is required'
                            })}
                          />
                        }
                        label='Bundle'
                      />
                    </RadioGroup>
                    {errors?.type && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        <>{errors?.type?.message}</>
                      </FormHelperText>
                    )}
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    id='date'
                    label='Expired Date'
                    placeholder='Enter Expired Date'
                    type='datetime-local'
                    size='small'
                    fullWidth
                    InputLabelProps={{
                      shrink: true
                    }}
                    {...register('expiredDate', {
                      required: 'This is required.'
                    })}
                    inputProps={{ min: moment().format('YYYY-MM-DDTHH:mm') }}
                    color='error'
                    sx={styles.disabledField}
                    defaultValue={detailToken?.data?.expiredDate}
                    disabled={
                      !ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) ||
                      detailToken?.data?.status !== 'DRAFT'
                    }
                    error={get(errors, 'expiredDate.message', '') === '' ? false : true}
                    helperText={get(errors, 'expiredDate.message', undefined)}
                  />
                </Grid>
                {tokenTypeOption === 'BOTH' || tokenTypeOption === 'MANUAL' ? (
                  <Grid item xs={12} md={6}>
                    <NumericFormat
                      size='small'
                      label={`Minimal Input ${watchValue?.currencyName}`}
                      placeholder={`Enter Minimal Input ${watchValue?.currencyName}`}
                      customInput={TextField}
                      sx={styles.disabledField}
                      value={watchValue?.minValue}
                      thousandSeparator='.'
                      decimalSeparator=','
                      fullWidth
                      color='error'
                      {...register('minValue', {
                        required: 'This is required.',
                        min: {
                          value: 1,
                          message: 'Minimal Value 1'
                        }
                      })}
                      onValueChange={val => {
                        setValue('minValue', val?.floatValue)
                      }}
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position='end'>
                            <Typography>{watchValue?.currencyName}</Typography>
                          </InputAdornment>
                        )
                      }}
                      disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                      error={get(errors, 'minValue.message', '') === '' ? false : true}
                      helperText={get(errors, 'minValue.message', undefined)}
                    />
                  </Grid>
                ) : null}
                <Box
                  sx={{
                    ...styles.headerBox,
                    display: tokenTypeOption === 'BOTH' || tokenTypeOption === 'BUNDLE' ? 'flex' : 'none'
                  }}
                >
                  <Typography sx={{ flexGrow: '1.5' }} variant='subtitle1'>
                    Bundle
                  </Typography>
                  <Typography sx={{ flexGrow: '2' }} variant='subtitle1'>
                    Amount
                  </Typography>
                </Box>
                <Box
                  sx={{
                    ...styles.bodyBox,
                    display: tokenTypeOption === 'BOTH' || tokenTypeOption === 'BUNDLE' ? 'block' : 'none'
                  }}
                >
                  {tokenTypeOption === 'BOTH' || tokenTypeOption === 'BUNDLE'
                    ? listBundles.map((bundle, index) => (
                        <Box
                          sx={{
                            display: 'flex',
                            pt: 5,
                            width: '100%',
                            gap: 5
                          }}
                        >
                          <Grid item xs={5}>
                            <Typography sx={{ mt: 2 }} variant='subtitle1'>{`Bundle ${index + 1}`}</Typography>
                          </Grid>
                          <Grid item xs={6}>
                            <NumericFormat
                              size='small'
                              label={`Minimal Input ${watchValue?.currencyName}`}
                              placeholder={`Enter Minimal Input ${watchValue?.currencyName}`}
                              customInput={TextField}
                              thousandSeparator='.'
                              decimalSeparator=','
                              fullWidth
                              color='error'
                              value={bundle.value}
                              onValueChange={(e: any) => {
                                setListBundles(prev =>
                                  prev.map((bundle, currentIndex) => {
                                    if (currentIndex !== index) return bundle
                                    return { value: e.floatValue }
                                  })
                                )
                              }}
                              InputProps={{
                                endAdornment: (
                                  <InputAdornment position='end'>
                                    <Typography>{watchValue?.currencyName}</Typography>
                                  </InputAdornment>
                                )
                              }}
                              disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                            />
                          </Grid>
                          {listBundles?.length >= 2 && ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                            <Grid item xs={1}>
                              <ImgStyled
                                sx={{ mt: 2 }}
                                src={'/images/icon/icon-remove-group.png'}
                                alt='Icon Remove'
                                onClick={() =>
                                  setListBundles(prev => prev.filter((_, currentIndex) => index !== currentIndex))
                                }
                              />
                            </Grid>
                          )}
                        </Box>
                      ))
                    : null}
                  {(tokenTypeOption === 'BOTH' || tokenTypeOption === 'BUNDLE') && listBundles?.length !== 8 ? (
                    <Grid item xs={12}>
                      <Button
                        onClick={() =>
                          setListBundles(prev => [
                            ...prev,
                            {
                              value: null
                            }
                          ])
                        }
                        sx={{ mt: 5 }}
                        startIcon={<Add />}
                        size='medium'
                        variant='outlined'
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                      >
                        Voucher Bundle
                      </Button>
                    </Grid>
                  ) : null}
                </Box>
                <Grid item xs={12}>
                  <Typography sx={{ mb: 2 }} variant='subtitle1'>
                    Description
                  </Typography>
                  <TextEditor
                    toolbarHidden={false}
                    editorState={description?.editorState}
                    readOnly={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    onEditorStateChange={(value: any) => onEditorStateChange(value, 'DESC')}
                    placeholder='Placeholder Description'
                    editorStyle={styles.textEditor}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography sx={{ mb: 2 }} variant='subtitle1'>
                    Term And Conditions
                  </Typography>
                  <TextEditor
                    toolbarHidden={false}
                    readOnly={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    editorState={termAndConditions?.editorState}
                    onEditorStateChange={(value: any) => onEditorStateChange(value, 'TNC')}
                    placeholder='Placeholder Term And Conditions'
                    editorStyle={styles.textEditor}
                  />
                </Grid>
                {detailToken?.data?.status !== 'DRAFT' && (
                  <Grid item xs={12}>
                    <Typography variant='body2'>Status</Typography>
                    <FormControl disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])} fullWidth>
                      <RadioGroup
                        sx={{ paddingLeft: 3 }}
                        aria-labelledby='demo-controlled-radio-buttons-group'
                        name='controlled-radio-buttons-group'
                        row
                        defaultValue={detailToken?.data?.status}
                      >
                        <FormControlLabel
                          value={'ACTIVE'}
                          control={
                            <Radio
                              size='small'
                              {...register('status', {
                                required: 'This is required'
                              })}
                            />
                          }
                          label='Active'
                        />
                        <FormControlLabel
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          value={'INACTIVE'}
                          control={
                            <Radio
                              size='small'
                              {...register('status', {
                                required: 'This is required'
                              })}
                            />
                          }
                          label='Inactive'
                        />
                      </RadioGroup>
                      {errors?.status && (
                        <FormHelperText sx={{ color: 'error.main' }}>
                          <>{errors?.status?.message}</>
                        </FormHelperText>
                      )}
                    </FormControl>
                  </Grid>
                )}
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
                      pl: 5,
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: 3
                    }}
                  >
                    {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                      <Button
                        onClick={handleSubmit(val => onSubmit(val, ''))}
                        disabled={mutation?.isLoading}
                        size='medium'
                        variant='contained'
                      >
                        {detailToken?.data?.status === 'DRAFT' ? 'Publish' : 'Save Changes'}
                      </Button>
                    )}
                    <Button
                      size='medium'
                      color='secondary'
                      variant='outlined'
                      disabled={mutation?.isLoading}
                      onClick={() => {
                        router.push(`/token`)
                      }}
                    >
                      Cancel
                    </Button>
                  </Box>
                  {detailToken?.data?.status === 'DRAFT' &&
                    ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                      <Button
                        size='medium'
                        color='secondary'
                        variant='outlined'
                        onClick={handleSubmit(val => onSubmit(val, 'DRAFT'))}
                        disabled={mutation?.isLoading}
                      >
                        Save As Draft
                      </Button>
                    )}
                </Box>
              </Grid>
            </form>
          </CardContent>
        </Card>
        <Card sx={{ mt: '24px' }}>
          <CardHeader title='Token History' />
          <MaterialReactTable
            columns={columnHistory}
            data={dataHistory?.data || []} //data is undefined on first render
            enableRowNumbers
            rowNumberMode='static'
            initialState={{ showColumnFilters: false, density: 'compact' }}
            manualPagination
            manualFiltering
            enableStickyHeader
            manualSorting
            enableSorting={false}
            enableStickyFooter
            muiTableBodyRowProps={() => ({
              sx: {
                backgroundColor: '#FFFFFF'
              }
            })}
            muiTableHeadRowProps={() => ({
              sx: {
                backgroundColor: '#F5F5F7'
              }
            })}
            muiToolbarAlertBannerProps={
              isError
                ? {
                    color: 'error',
                    children: 'Error loading data'
                  }
                : undefined
            }
            renderTopToolbarCustomActions={renderToolbar}
            onColumnFiltersChange={handleChangeColumnFilter}
            onGlobalFilterChange={handleChangeSearch}
            onPaginationChange={handleChangePagination}
            positionToolbarAlertBanner='bottom'
            rowCount={dataHistory?.total ?? 0}
            state={{
              columnFilters,
              globalFilter,
              isLoading,
              pagination,
              showAlertBanner: isError,
              showProgressBars: isFetching
            }}
            muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
          />
        </Card>
      </>
    )
  }, [
    ability,
    columnFilters,
    dataHistory?.data,
    dataHistory?.total,
    description.editorState,
    detailToken?.data,
    errors,
    globalFilter,
    handleChangePagination,
    handleChangeColumnFilter,
    handleChangeSearch,
    handleSubmit,
    isError,
    isFetching,
    isLoading,
    listBundles,
    listEvent,
    mutation?.isLoading,
    onSubmit,
    pagination,
    register,
    renderToolbar,
    router,
    setValue,
    termAndConditions.editorState,
    tokenTypeOption,
    unregister,
    watchValue.currencyName,
    watchValue.minValue
  ])

  return RenderMain
}

export default EditToken
