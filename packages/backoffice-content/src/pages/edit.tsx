import React, { useMemo, useState, useEffect, useCallback, useContext } from 'react'
import {
  Card,
  CardHeader,
  CardContent,
  Grid,
  TextField,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
  Button,
  Box,
  FormHelperText,
  Switch
} from '@mui/material'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/router'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import Typography from '@mui/material/Typography'
import Breadcrumbs from '@mui/material/Breadcrumbs'
import Link from '@mui/material/Link'
import { Dropzone } from 'src/components'
import { EditorState, convertToRaw, ContentState, convertFromHTML } from 'draft-js'
import draftToHtml from 'draftjs-to-html'
import EditorControlled from '../components/Editor'
import { useGetDetailContent, useUpdateContent } from 'src/hook'
import { isEmpty, get } from 'lodash'
import { IPropsContent } from 'src/types'
import * as Utils from '@backoffice/utils'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'

type IProps = {
  contentId: string
  status: string
}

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

export function EditContent(props: IProps) {
  const { contentId, status } = props
  const router = useRouter()
  const dispatch = useAppDispatch()
  const mutation = useUpdateContent()
  const { data: dataDetailContent, refetch } = useGetDetailContent({ contentId })
  const [linkImage, setLinkImage] = useState<any>(null)
  const [typeContent, setTypeContent] = useState<string>('')
  const [description, setDescription] = useState({
    htmlValue: '<p></p>',
    editorState: EditorState.createEmpty()
  })
  const [isActive, setIsActive] = useState<boolean>(true)
  const ability = useContext(AbilityContext)

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors }
  } = useForm<IPropsContent>()

  const watchState = watch()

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

  useEffect(() => {
    if (!isEmpty(dataDetailContent?.data)) {
      setValue('contentName', dataDetailContent?.data?.contentName)
      setValue('linkUrl', dataDetailContent?.data?.linkUrl === '' ? null : dataDetailContent?.data?.linkUrl)
      setValue('urlImage', dataDetailContent?.data?.urlImage)
      setValue('type', dataDetailContent?.data?.type)
      setValue('status', dataDetailContent?.data?.status)
      setValue('textButton', dataDetailContent?.data?.textButton)
      setValue('description', dataDetailContent?.data?.description)
      setLinkImage(dataDetailContent?.data?.urlImage ?? null)
      setTypeContent(dataDetailContent?.data?.type)
      if (dataDetailContent?.data?.type === 'DESCRIPTION') {
        const initialState = getInitialState(dataDetailContent?.data?.description)
        setDescription({
          htmlValue: dataDetailContent?.data?.description,
          editorState: initialState
        })
      }
      setIsActive(status === 'DRAFT' || status === 'INACTIVE' ? false : true)
    }
  }, [dataDetailContent?.data, dataDetailContent?.data?.type, setValue, status])

  const onSubmit = useCallback(
    (val: IPropsContent, statusContent: string) => {
      try {
        mutation.mutate(
          {
            contentId: contentId,
            contentName: val.contentName,
            linkUrl: val.linkUrl,
            urlImage:
              val.type === 'DESCRIPTION'
                ? linkImage?.data?.data?.link
                  ? linkImage?.data?.data?.link
                  : linkImage
                : null ?? null,
            status:
              statusContent === 'ACTIVE' && isActive === true
                ? 'ACTIVE'
                : statusContent === 'ACTIVE' && status === 'DRAFT'
                ? 'ACTIVE'
                : statusContent === 'ACTIVE' && isActive === false
                ? 'INACTIVE'
                : statusContent,
            type: val.type,
            textButton: val.type === 'DESCRIPTION' ? val.textButton : null ?? null,
            description:
              val.type === 'DESCRIPTION'
                ? description?.htmlValue === '<p></p>'
                  ? null
                  : description?.htmlValue?.replace(/(\r\n|\n|\r)/gm, '')
                : null ?? null
          },
          {
            onSuccess(data: any) {
              if (data) {
                router.push(`/content`)
                reset({
                  contentName: '',
                  linkUrl: null,
                  urlImage: null,
                  textButton: null,
                  description: null,
                  type: null,
                  status: null
                })
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Edit Content'
                  })
                )
              }
            },
            onError(err: any) {
              console.log('<<error', err)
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
    [dispatch, linkImage, contentId, status, isActive, mutation, reset, router, description?.htmlValue]
  )

  const RenderForm = useMemo(() => {
    return (
      <>
        <Breadcrumbs separator='›' aria-label='breadcrumb'>
          <Link underline='hover' color='inherit' href='/en'>
            Home
          </Link>
          <Link underline='hover' color='inherit' href='/en'>
            CMS
          </Link>
          <Link underline='hover' color='inherit' href='/en/content'>
            Content
          </Link>
          <Typography color='text.primary'>View Content</Typography>
        </Breadcrumbs>
        <form>
          <Card sx={{ marginTop: 5 }}>
            <CardHeader title='Edit Content' />
            <CardContent>
              <Grid container spacing={5}>
                {status !== 'DRAFT' && (
                  <Grid item xs={12}>
                    <FormControlLabel
                      control={
                        <Switch
                          className='mt-2 mb-2 me-1 mb-sm-8'
                          onChange={(_, val) => {
                            setIsActive(val)
                          }}
                          disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                          sx={style}
                          checked={isActive}
                        />
                      }
                      label={isActive === true ? 'Active' : 'InActive'}
                    />
                  </Grid>
                )}
                <Grid item xs={12}>
                  <TextField
                    size='small'
                    className='form-control'
                    label='Content Name'
                    fullWidth
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    sx={style}
                    id='outlined-search'
                    placeholder='Enter Content Name'
                    {...register('contentName', {
                      required: 'This is required'
                    })}
                    InputLabelProps={{ shrink: true }}
                    color='error'
                    error={get(errors, 'contentName.message', '') === '' ? false : true}
                  />
                  {errors.contentName && (
                    <FormHelperText sx={{ color: 'error.main' }}>{errors.contentName.message}</FormHelperText>
                  )}
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='body1'>Content Type</Typography>
                  <FormControl fullWidth>
                    <RadioGroup
                      aria-labelledby='demo-controlled-radio-buttons-group'
                      name='controlled-radio-buttons-group'
                      row
                      value={typeContent}
                      onChange={evt => {
                        setTypeContent(evt.target.value)
                      }}
                    >
                      <FormControlLabel
                        value={'LINK'}
                        control={
                          <Radio
                            size='small'
                            disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                            {...register('type', {
                              required: 'This is required'
                            })}
                          />
                        }
                        label='Link'
                      />
                      <FormControlLabel
                        value={'DESCRIPTION'}
                        control={
                          <Radio
                            size='small'
                            disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                            {...register('type', {
                              required: 'This is required'
                            })}
                          />
                        }
                        label='Description'
                      />
                    </RadioGroup>
                    {errors?.type && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        <>{errors?.type?.message}</>
                      </FormHelperText>
                    )}
                  </FormControl>
                </Grid>
                {typeContent === 'LINK' ? (
                  <Grid item xs={12}>
                    <TextField
                      size='small'
                      className='form-control'
                      label='Link'
                      fullWidth
                      id='outlined-search'
                      InputLabelProps={{ shrink: true }}
                      placeholder='Enter Link'
                      disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                      sx={style}
                      {...register('linkUrl', {
                        required: typeContent === 'LINK' && 'This is required'
                      })}
                      color='error'
                      error={get(errors, 'linkUrl.message', '') === '' ? false : true}
                    />
                    {errors.linkUrl && (
                      <FormHelperText sx={{ color: 'error.main' }}>{errors.linkUrl.message}</FormHelperText>
                    )}
                  </Grid>
                ) : (
                  <>
                    <Grid item xs={12}>
                      <Typography variant='body1'>Image</Typography>
                      <Dropzone
                        setLinkImage={setLinkImage}
                        linkImage={linkImage}
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        size='small'
                        className='form-control'
                        label='URL'
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        sx={style}
                        fullWidth
                        InputLabelProps={{ shrink: true }}
                        id='outlined-search'
                        placeholder='Enter URL'
                        {...register('linkUrl', {
                          required: typeContent === 'LINK' && 'This is required'
                        })}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        size='small'
                        className='form-control'
                        label='CTA Button Text'
                        disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                        sx={style}
                        fullWidth
                        InputLabelProps={{ shrink: true }}
                        id='outlined-search'
                        placeholder='Enter CTA Button Text'
                        {...register('textButton', {
                          required: typeContent === 'DESCRIPTION' && watchState?.linkUrl !== null && 'This is required'
                        })}
                        color='error'
                        error={get(errors, 'textButton.message', '') === '' ? false : true}
                      />
                      {errors.textButton && (
                        <FormHelperText sx={{ color: 'error.main' }}>{errors.textButton.message}</FormHelperText>
                      )}
                    </Grid>
                    <Grid item xs={12}>
                      <EditorControlled
                        toolbarHidden={false}
                        editorState={description.editorState}
                        onEditorStateChange={onEditorStateChange}
                        handlePastedText={() => false}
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
                  </>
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
                        size='medium'
                        onClick={handleSubmit(val => onSubmit(val, 'ACTIVE'))}
                        disabled={mutation?.isLoading}
                        variant='contained'
                      >
                        Submit
                      </Button>
                    )}
                    <Button
                      size='medium'
                      color='secondary'
                      variant='outlined'
                      disabled={mutation?.isLoading}
                      onClick={() => {
                        reset({
                          contentName: '',
                          linkUrl: null,
                          urlImage: null,
                          textButton: null,
                          description: null,
                          type: null,
                          status: null
                        })
                        router.push(`/content`)
                      }}
                    >
                      Cancel
                    </Button>
                  </Box>
                  {status === 'DRAFT' && ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                    <Button
                      size='medium'
                      onClick={handleSubmit(val => onSubmit(val, 'DRAFT'))}
                      color='secondary'
                      variant='outlined'
                      disabled={mutation?.isLoading}
                    >
                      Save As Draft
                    </Button>
                  )}
                </Box>
              </Grid>
            </CardContent>
          </Card>
        </form>
      </>
    )
  }, [
    register,
    errors,
    linkImage,
    ability,
    handleSubmit,
    watchState?.linkUrl,
    mutation?.isLoading,
    reset,
    router,
    typeContent,
    description.editorState,
    isActive,
    onSubmit,
    status
  ])

  const RenderMain = useMemo(() => {
    return <>{RenderForm}</>
  }, [RenderForm])
  return RenderMain
}

export default EditContent
