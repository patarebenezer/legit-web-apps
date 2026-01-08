import React, { useCallback, useMemo, useState } from 'react'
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
  FormHelperText
} from '@mui/material'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/router'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import Typography from '@mui/material/Typography'
import Breadcrumbs from '@mui/material/Breadcrumbs'
import Link from '@mui/material/Link'
import { Dropzone } from 'src/components'
import { EditorState, convertToRaw } from 'draft-js'
import draftToHtml from 'draftjs-to-html'
import EditorControlled from '../components/Editor'
import { IPropsContent } from 'src/types'
import { get } from 'lodash'
import { useAddContent } from 'src/hook'
import * as Utils from '@backoffice/utils'

export function AddContent() {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const mutation = useAddContent()
  const [linkImage, setLinkImage] = useState<any>(null)
  const [typeContent, setTypeContent] = useState<string>('LINK')
  const [description, setDescription] = useState({
    htmlValue: '<p></p>',
    editorState: EditorState.createEmpty()
  })

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors }
  } = useForm<IPropsContent>({
    defaultValues: {
      contentName: '',
      linkUrl: null,
      urlImage: null,
      textButton: null,
      description: null,
      type: null,
      status: null
    }
  })

  const watchState = watch()

  const onEditorStateChange = (editorValue: any) => {
    const editorStateInHtml = draftToHtml(convertToRaw(editorValue.getCurrentContent()))

    setDescription({
      htmlValue: editorStateInHtml,
      editorState: editorValue
    })
  }

  const onSubmit = useCallback(
    (val: IPropsContent, status: string) => {
      try {
        mutation.mutate(
          {
            contentName: val.contentName,
            linkUrl: val.linkUrl,
            urlImage: linkImage?.data?.data?.link ?? null,
            status: status,
            type: val.type,
            textButton: val.type === 'LINK' ? null : val.textButton ?? null,
            description:
              val.type === 'LINK'
                ? null
                : description?.htmlValue === '<p></p>'
                ? null
                : description?.htmlValue?.replace(/(\r\n|\n|\r)/gm, '')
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
                    msg: 'Success Add Content'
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
    [dispatch, linkImage, mutation, reset, router, description?.htmlValue]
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
          <Typography color='text.primary'>Add Content</Typography>
        </Breadcrumbs>
        <form>
          <Card sx={{ marginTop: 5 }}>
            <CardHeader title='Add Content' />
            <CardContent>
              <Grid container spacing={5}>
                <Grid item xs={12}>
                  <TextField
                    size='small'
                    className='form-control'
                    label='Content Name'
                    fullWidth
                    id='outlined-search'
                    placeholder='Enter Content Name'
                    {...register('contentName', {
                      required: 'This is required'
                    })}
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
                      defaultValue={typeContent}
                    >
                      <FormControlLabel
                        value={'LINK'}
                        control={
                          <Radio
                            size='small'
                            {...register('type', {
                              required: 'This is required'
                            })}
                            onChange={() => {
                              setTypeContent('LINK')
                            }}
                          />
                        }
                        label='Link'
                      />
                      <FormControlLabel
                        value={'DESCRIPTION'}
                        control={
                          <Radio
                            size='small'
                            {...register('type', {
                              required: 'This is required'
                            })}
                            onChange={() => {
                              setTypeContent('DESCRIPTION')
                            }}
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
                      placeholder='Enter Link'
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
                      <Dropzone setLinkImage={setLinkImage} linkImage={linkImage} />
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        size='small'
                        className='form-control'
                        label='URL'
                        fullWidth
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
                        fullWidth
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
            </CardContent>
          </Card>
        </form>
      </>
    )
  }, [
    register,
    errors,
    reset,
    mutation?.isLoading,
    watchState?.linkUrl,
    linkImage,
    handleSubmit,
    router,
    typeContent,
    description.editorState,
    onSubmit
  ])

  const RenderMain = useMemo(() => {
    return <>{RenderForm}</>
  }, [RenderForm])
  return RenderMain
}

export default AddContent
