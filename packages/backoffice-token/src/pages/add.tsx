import { FC, useMemo, useCallback, useState } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
//hook
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { useGetListEvent, useAddToken } from '../hooks'
//types
import { IPropsToken } from 'src/types'
//mui
import {
  Box,
  Card,
  Grid,
  Button,
  Radio,
  styled,
  TextField,
  CardHeader,
  RadioGroup,
  Typography,
  CardContent,
  Breadcrumbs,
  InputAdornment,
  FormControl,
  Autocomplete,
  FormHelperText,
  FormControlLabel
} from '@mui/material'
import { Add, NavigateNext } from '@mui/icons-material'
//third party
import moment from 'moment'
import { get } from 'lodash'
import draftToHtml from 'draftjs-to-html'
import { useForm } from 'react-hook-form'
import { NumericFormat } from 'react-number-format'
import { EditorState, convertToRaw } from 'draft-js'
//components
import { TextEditor } from 'src/components'
import * as Utils from '@backoffice/utils'

const DEFAULT_VALUE = {
  eventName: '',
  currencyName: '',
  expiredDate: '',
  type: '',
  description: '',
  termsAndConditions: ''
}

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
    Add Token
  </Typography>
]

type IPropsBundles = {
  value: any
}

const ImgStyled = styled('img')(({}) => ({
  width: 24,
  height: 24,
  borderRadius: 12
}))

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
  }
}

const AddToken: FC = () => {
  //query
  const router = useRouter()
  const mutation = useAddToken()
  const dispatch = useAppDispatch()
  const { data: listEvent } = useGetListEvent()
  const {
    register,
    unregister,
    handleSubmit,
    setValue,
    watch,
    formState: { errors }
  } = useForm<IPropsToken>({
    defaultValues: DEFAULT_VALUE
  })

  //state
  const watchValue = watch()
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

  //functions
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
            minValue: val.type !== 'BUNDLE' ? val.minValue : null,
            expiredDate: moment(val?.expiredDate).format('YYYY-MM-DD HH:mm:ss'),
            bundles:
              val.type !== 'MANUAL'
                ? listBundles
                    .filter((e: IPropsBundles) => e.value)
                    .map((e: IPropsBundles, i: number) => ({ bundleName: `Bundle ${i + 1}`, value: e.value })) ?? []
                : [],
            description: description.htmlValue,
            termsAndConditions: termAndConditions.htmlValue,
            status: status
          },
          {
            onSuccess(data: any) {
              if (data) {
                router.push('/token')
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Token Successfully Submited'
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
    [description.htmlValue, dispatch, listBundles, mutation, router, termAndConditions.htmlValue]
  )

  const RenderMain = useMemo(() => {
    return (
      <>
        <Breadcrumbs sx={{ mb: 5 }} separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card>
          <CardHeader title='Add Token' />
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
                    renderInput={params => (
                      <TextField
                        {...params}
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
                    {...register('currencyName', {})}
                    color='error'
                    error={get(errors, 'currencyName.message', '') === '' ? false : true}
                    helperText={get(errors, 'currencyName.message', undefined)}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='subtitle1'>Type</Typography>
                  <FormControl fullWidth>
                    <RadioGroup
                      sx={{ paddingLeft: 3 }}
                      onChange={(_, value) => {
                        setTypeTokenOption(value)
                        setValue('minValue', value === 'BUNDLE' ? null : watchValue.minValue)
                        setListBundles([{ value: null }])
                        if (value === 'BUNDLE') return unregister('minValue')
                      }}
                      row
                    >
                      <FormControlLabel
                        value={'BOTH'}
                        control={
                          <Radio
                            size='small'
                            {...register('type', {
                              required: 'This is required'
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
                              required: 'This is required'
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
                              required: 'This is required'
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
                    inputProps={{ min: moment().format('YYYY-MM-DDTHH:mm') }}
                    fullWidth
                    InputLabelProps={{
                      shrink: true
                    }}
                    {...register('expiredDate', {
                      required: 'This is required.'
                    })}
                    color='error'
                    error={get(errors, 'expiredDate.message', '') === '' ? false : true}
                    helperText={get(errors, 'expiredDate.message', undefined)}
                  />
                </Grid>
                {tokenTypeOption === 'BOTH' || tokenTypeOption === 'MANUAL' ? (
                  <Grid item xs={12} md={6}>
                    <NumericFormat
                      size='small'
                      label={`Minimal Input ${watchValue.currencyName}`}
                      placeholder={`Enter Minimal Input ${watchValue.currencyName}`}
                      customInput={TextField}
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
                        setValue('minValue', val.floatValue)
                      }}
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position='end'>
                            <Typography>{watchValue.currencyName}</Typography>
                          </InputAdornment>
                        )
                      }}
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
                              label={`Minimal Input ${watchValue.currencyName}`}
                              placeholder={`Enter Minimal Input ${watchValue.currencyName}`}
                              customInput={TextField}
                              thousandSeparator='.'
                              decimalSeparator=','
                              fullWidth
                              onValueChange={(e: any) => {
                                setListBundles(prev =>
                                  prev.map((bundle, newIndex) => {
                                    if (newIndex !== index) return bundle
                                    return { value: e.floatValue }
                                  })
                                )
                              }}
                              InputProps={{
                                endAdornment: (
                                  <InputAdornment position='end'>
                                    <Typography>{watchValue.currencyName}</Typography>
                                  </InputAdornment>
                                )
                              }}
                              color='error'
                              value={bundle.value}
                            />
                          </Grid>
                          {listBundles.length >= 2 && (
                            <Grid item xs={1}>
                              <ImgStyled
                                sx={{ mt: 2 }}
                                src={'/images/icon/icon-remove-group.png'}
                                alt='Icon Remove'
                                onClick={() =>
                                  setListBundles(prev => prev.filter((_, prevIndex) => index !== prevIndex))
                                }
                              />
                            </Grid>
                          )}
                        </Box>
                      ))
                    : null}
                  {(tokenTypeOption === 'BOTH' || tokenTypeOption === 'BUNDLE') && listBundles.length !== 8 ? (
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
                    editorState={description.editorState}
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
                    editorState={termAndConditions.editorState}
                    onEditorStateChange={(value: any) => onEditorStateChange(value, 'TNC')}
                    placeholder='Placeholder Term And Conditions'
                    editorStyle={styles.textEditor}
                  />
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
                      pl: 5,
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: 3
                    }}
                  >
                    <Button
                      onClick={handleSubmit(val => onSubmit(val, 'ACTIVE'))}
                      disabled={mutation?.isLoading}
                      size='medium'
                      variant='contained'
                    >
                      Submit
                    </Button>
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
                  <Button
                    size='medium'
                    color='secondary'
                    variant='outlined'
                    onClick={handleSubmit(val => onSubmit(val, 'DRAFT'))}
                    disabled={mutation?.isLoading}
                  >
                    Save As Draft
                  </Button>
                </Box>
              </Grid>
            </form>
          </CardContent>
        </Card>
      </>
    )
  }, [
    description.editorState,
    errors,
    handleSubmit,
    listBundles,
    listEvent,
    mutation?.isLoading,
    onSubmit,
    register,
    router,
    setValue,
    termAndConditions.editorState,
    tokenTypeOption,
    unregister,
    watchValue
  ])

  return RenderMain
}

export default AddToken
