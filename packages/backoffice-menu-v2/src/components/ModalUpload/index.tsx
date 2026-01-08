// ** React Imports
import { useCallback, useMemo, useState } from 'react'

// ** MUI Imports
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

// ** Third Party Imports
import { useDropzone } from 'react-dropzone'
import { Button, Card, CardContent, CircularProgress, Dialog, DialogContent, IconButton } from '@mui/material'
import { Add, CheckCircle, Close, Error, InfoOutlined, Pending, Remove, UploadFile } from '@mui/icons-material'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { snakeCase } from 'lodash'
import { imageUploader } from 'src/service'
import { IUploadMenuImage } from 'src/types'
import { useBulkUploadMenuCode } from 'src/hooks'
import imageCompression from 'browser-image-compression'
import { utilActions } from '@backoffice/utils'

type ModalUploadProps = {
  openModal: boolean
  toggle: () => void
}

const ModalUpload = (props: ModalUploadProps) => {
  const { openModal, toggle } = props
  const dispatch = useAppDispatch()
  const [files, setFiles] = useState<File[]>([])
  const [payload, setPayload] = useState<IUploadMenuImage[]>([])
  const [preview, setPreview] = useState<boolean>(false)
  const [cancelUploading, setCancelUploading] = useState<boolean>(false)
  const [index, setIndex] = useState<number>(0)
  const mutation = useBulkUploadMenuCode()

  // ** Hook
  const { getRootProps, getInputProps } = useDropzone({
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg']
    },
    maxFiles: 50,
    onDrop: async (acceptedFiles: File[]) => {
      let dataFiles: File[] = []
      for (let value of acceptedFiles) {
        if (value.size > 500000) {
          await imageCompression(value, {
            maxSizeMB: 1,
            maxWidthOrHeight: 800,
            useWebWorker: true
          }).then(x => {
            dataFiles = [...dataFiles, Object.assign(x)]
          })
        } else {
          dataFiles = [...dataFiles, Object.assign(value)]
        }
      }
      setFiles(dataFiles)
    },
    onDropRejected: err => {
      err[0]?.errors?.forEach(e => {
        let errMsg = 'Oops, something wrong. Please try again'
        if (e.code === 'file-invalid-type') {
          errMsg = 'The uploaded file has an incorrect file type. It should be .png, .jpg or .jpeg'
        }
        if (e.code === 'too-many-files') {
          errMsg = 'Maximum 50 files uploaded'
        }
        dispatch(
          utilActions.UtilsShowAlert({
            type: 'error',
            msg: errMsg
          })
        )
      })
    }
  })

  const { getRootProps: getRootPropMores } = useDropzone({
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg']
    },
    maxFiles: 50,
    onDrop: async (acceptedFiles: File[]) => {
      if (files.length + acceptedFiles.length <= 50) {
        let dataFiles: File[] = []
        for (let value of acceptedFiles) {
          if (value.size > 500000) {
            await imageCompression(value, {
              maxSizeMB: 1,
              maxWidthOrHeight: 800,
              useWebWorker: true
            }).then(x => {
              dataFiles = [...dataFiles, Object.assign(x)]
            })
          } else {
            dataFiles = [...dataFiles, Object.assign(value)]
          }
        }
        const filterFile = files.filter(val => val.name !== dataFiles[0].name)
        setFiles([...dataFiles, ...filterFile])
      } else {
        dispatch(
          utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Maximum 50 files uploaded'
          })
        )
      }
    },
    onDropRejected: err => {
      err[0]?.errors?.forEach(e => {
        let errMsg = 'Oops, something wrong. Please try again'
        if (e.code === 'file-invalid-type') {
          errMsg = 'The uploaded file has an incorrect file type. It should be .png, .jpg or .jpeg'
        }
        if (e.code === 'too-many-files') {
          errMsg = 'Maximum 50 files uploaded'
        }
        dispatch(
          utilActions.UtilsShowAlert({
            type: 'error',
            msg: errMsg
          })
        )
      })
    }
  })

  const onCloseModal = useCallback(() => {
    setPreview(false)
    setFiles([])
    setPayload([])
    toggle()
  }, [toggle])

  const withoutFormat = (file: string) => {
    const formats = ['png', 'jpg', 'jpeg']
    const regex = new RegExp(`.(${formats.join('|')})$`, 'gi')
    return file.replace(regex, '')
  }

  const handleUploadFile = useCallback(async () => {
    let payloadData: IUploadMenuImage[] = files.map(value => {
      return {
        menuCode: withoutFormat(value.name),
        urlImage: '',
        loading: true,
        fileName: value.name
      }
    })

    setPayload(payloadData)

    for (let [index, value] of files.entries()) {
      await imageUploader({
        fileName: snakeCase(value.name),
        file: value
      })
        .then(res => {
          const data = [...payloadData]
          if (res?.data?.data?.link) {
            data[index].urlImage = res?.data?.data?.link
          } else {
            data[index].status = 'failed'
            data[index].note = 'Upload failed'
            data[index].loading = false
          }
          payloadData = data
          setPayload(data)
        })
        .catch(() => {
          let data: IUploadMenuImage[] = [...payloadData]
          data[index].status = 'failed'
          data[index].note = 'Upload failed'
          data[index].loading = false
          payloadData = data
          setPayload(data)
        })
    }

    const isFailed = payloadData.filter(val => val.status === 'failed')

    if (isFailed.length === 0) {
      try {
        mutation.mutate(
          {
            listImage: payloadData
          },
          {
            onSuccess(data) {
              if (data.data?.listImage?.length > 0) {
                let result: IUploadMenuImage[] = [...payloadData]
                const finalResult: IUploadMenuImage[] = result.map((value, index) => {
                  return {
                    ...value,
                    status: 'success',
                    note: data.data?.listImage[index]?.success
                      ? ''
                      : 'Warning, the menu item code for this image is not found.',
                    loading: false
                  }
                })
                setPayload(finalResult)
              }
            },
            onError() {
              dispatch(
                utilActions.UtilsShowAlert({
                  type: 'error',
                  msg: 'Upload Multiple Image For Menu Item Failed'
                })
              )
            }
          }
        )
      } catch (error) {
        dispatch(
          utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Upload Multiple Image For Menu Item Failed'
          })
        )
      }
    } else {
      let data: IUploadMenuImage[] = payloadData.map(value => {
        return {
          ...value,
          loading: false
        }
      })

      setPayload(data)
    }
  }, [dispatch, files, mutation])

  const reUploadImage = useCallback(() => {
    const payloadData: IUploadMenuImage[] = payload.map(value => {
      return {
        ...value,
        loading: true
      }
    })
    setPayload(payloadData)
    try {
      mutation.mutate(
        {
          listImage: payload
        },
        {
          onSuccess(data) {
            if (data.data?.listImage?.length > 0) {
              let result: IUploadMenuImage[] = [...payload]
              const finalResult: IUploadMenuImage[] = result.map((value, index) => {
                return {
                  ...value,
                  status: 'success',
                  note: data.data?.listImage[index]?.success
                    ? ''
                    : 'Warning, the menu item code for this image is not found.',
                  loading: false
                }
              })
              setPayload(finalResult)
            }
          },
          onError() {
            dispatch(
              utilActions.UtilsShowAlert({
                type: 'error',
                msg: 'Upload Multiple Image For Menu Item Failed'
              })
            )
          }
        }
      )
    } catch (error) {
      dispatch(
        utilActions.UtilsShowAlert({
          type: 'error',
          msg: 'Upload Multiple Image For Menu Item Failed'
        })
      )
    }
  }, [dispatch, mutation, payload])

  const handleRetryFile = useCallback(
    async (data: File, idx: number) => {
      let payloadData: IUploadMenuImage[] = [...payload]

      payloadData[idx].loading = true

      setPayload(payloadData)
      await imageUploader({
        fileName: snakeCase(data.name),
        file: data
      })
        .then(res => {
          const result = [...payloadData]
          if (res?.data?.data?.link) {
            result[idx].urlImage = res?.data?.data?.link
            result[idx].status = 'pending'
            result[idx].note = 'Upload pending to API. Please do action on the image(s) that failed to be uploaded.'
          } else {
            result[idx].urlImage = ''
            result[idx].status = 'failed'
            result[idx].note = 'Upload failed'
          }
          result[idx].loading = false
          setPayload(result)
        })
        .catch(() => {
          let result: IUploadMenuImage[] = [...payloadData]
          result[idx].urlImage = ''
          result[idx].status = 'failed'
          result[idx].note = 'Upload failed'
          result[idx].loading = false
          setPayload(result)
        })
    },
    [payload]
  )

  const handleRetryAllFile = useCallback(async () => {
    let payloadData: IUploadMenuImage[] = payload.map(value => {
      return {
        ...value,
        loading: value.status === 'failed' ? true : false
      }
    })

    setPayload(payloadData)

    for (let [index, value] of files.entries()) {
      if (payload[index]?.status === 'failed') {
        await imageUploader({
          fileName: snakeCase(value.name),
          file: value
        })
          .then(res => {
            const result = [...payloadData]
            result[index].menuCode = withoutFormat(value.name)
            if (res?.data?.data?.link) {
              result[index].urlImage = res?.data?.data?.link
              result[index].status = 'pending'
              result[index].note = 'Upload pending to API. Please do action on the image(s) that failed to be uploaded.'
            } else {
              result[index].urlImage = ''
              result[index].status = 'failed'
              result[index].note = 'Upload failed'
            }
            result[index].loading = false
            payloadData = result
            setPayload(result)
          })
          .catch(() => {
            let result: IUploadMenuImage[] = [...payloadData]
            result[index].menuCode = withoutFormat(value.name)
            result[index].urlImage = ''
            result[index].status = 'failed'
            result[index].note = 'Upload failed'
            result[index].loading = false
            payloadData = result
            setPayload(result)
          })
      }
    }
  }, [files, payload])

  const renderStatus = useCallback(
    (data: IUploadMenuImage, file: File, idx: number) => {
      if (data) {
        switch (data.status) {
          case 'pending':
            return (
              <IconButton>
                <Pending color='warning' />
              </IconButton>
            )
          case 'failed':
            return (
              <>
                <Button onClick={() => handleRetryFile(file, idx)} startIcon={<Error color='error' />}>
                  Retry
                </Button>
                <Button
                  onClick={() => {
                    setFiles(files.filter(val => val.name !== file.name))
                    setPayload(payload.filter(val => val.fileName !== file.name))
                  }}
                  startIcon={<Remove />}
                >
                  Remove
                </Button>
              </>
            )
          default:
            return (
              <IconButton>
                <CheckCircle color='success' />
              </IconButton>
            )
        }
      } else {
        return (
          <>
            <Button
              onClick={() => {
                setIndex(idx)
                setPreview(true)
              }}
            >
              Preview
            </Button>
            <Button onClick={() => setFiles(files.filter(val => val.name !== file.name))} startIcon={<Remove />}>
              Remove
            </Button>
          </>
        )
      }
    },
    [files, handleRetryFile, payload]
  )

  const renderStatusUpload = useCallback(() => {
    if (payload.filter(val => val.status === 'failed').length > 0) {
      return (
        <Typography textAlign='center'>
          {payload.filter(val => val.status === 'failed').length} out of {payload.length} images failed to upload
        </Typography>
      )
    }
    if (
      payload.filter(val => val.status === 'success').length > 0 &&
      payload.filter(val => val.status === 'success').length === payload.length
    ) {
      return <Typography textAlign='center'>{payload.length} images uploaded successfully</Typography>
    }
  }, [payload])

  const renderUploaded = useMemo(() => {
    return (
      <Box>
        <Typography variant='h5' textAlign='center'>
          Upload Multiple Image for Menu item
        </Typography>
        {renderStatusUpload()}
        <IconButton sx={{ position: 'absolute', right: 12, top: '12px' }} onClick={onCloseModal}>
          <Close />
        </IconButton>
        <Box sx={{ mt: 6, maxHeight: '500px', overflow: 'scroll' }}>
          {files.map((value, idx: number) => {
            return (
              <Box
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  border: '1px dashed grey',
                  borderRadius: '8px',
                  p: 4,
                  mb: 6,
                  gap: 4
                }}
                key={String(idx)}
              >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 4 }}>
                  <UploadFile color='secondary' />
                  <div>
                    <Typography>{value?.name}</Typography>
                    {payload[idx]?.note && <Typography sx={{ fontSize: 12 }}>{payload[idx]?.note}</Typography>}
                  </div>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 4 }}>
                  {payload[idx]?.loading ? (
                    <CircularProgress color='inherit' size='1rem' />
                  ) : (
                    renderStatus(payload[idx], value, idx)
                  )}
                </Box>
              </Box>
            )
          })}
        </Box>
      </Box>
    )
  }, [files, onCloseModal, payload, renderStatus, renderStatusUpload])

  const renderCancelUploading = useMemo(() => {
    return (
      <Box>
        <Typography variant='h5' mb={6}>
          Cancel uploading multiple image?
        </Typography>
        <Typography>
          This will cancel the upload of all image files to the API, resulting in no updated images in the menu item
          tagged
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 4, marginTop: 12 }}>
          <Button onClick={() => setCancelUploading(false)}>Keep In This Page</Button>
          <Button
            color='error'
            onClick={() => {
              setCancelUploading(false)
              setFiles([])
              setPayload([])
              toggle()
            }}
          >
            Cancel Image Upload
          </Button>
        </Box>
      </Box>
    )
  }, [toggle])

  const renderNoFileUploaded = useMemo(() => {
    return (
      <Box>
        <Typography variant='h5' textAlign='center' mb={6}>
          Upload Multiple Image for Menu item
        </Typography>
        <IconButton sx={{ position: 'absolute', right: 12, top: '12px' }} onClick={toggle}>
          <Close />
        </IconButton>
        <Box
          {...getRootProps({ className: 'dropzone' })}
          sx={{ border: '1px dashed grey', borderRadius: '8px', p: 6, mb: 6 }}
        >
          <input {...getInputProps()} />
          <Typography align='center' fontSize={16} fontWeight='500'>
            Drop file(s) here or click{' '}
            <Box component='span' sx={{ color: 'primary.main', '&:hover': { cursor: 'pointer' } }}>
              browse
            </Box>{' '}
            to upload
          </Typography>
          <Typography textAlign='center' color='textSecondary' fontSize={14}>
            Upload an image file with a .jpg, .jpeg, or .png extension and a recommended ratio of 1:1 (square). The
            maximum file size is 500KB and the maximum number of images per upload is 50.
          </Typography>
        </Box>
      </Box>
    )
  }, [getInputProps, getRootProps, toggle])

  const filePreview = useMemo(() => {
    return (
      <div>
        <div style={{ display: 'flex', justifyContent: 'end' }}>
          <IconButton onClick={() => setPreview(false)}>
            <Close />
          </IconButton>
        </div>
        <div
          className='file-details'
          style={{
            width: '100%',
            border: '1px solid #CED4DA',
            padding: 6,
            borderRadius: 10,
            textAlign: 'center',
            overflow: 'hidden'
          }}
        >
          <div>
            <div className='file-preview'>
              {files.length > 0 && (
                <img
                  width={'100%'}
                  height={500}
                  style={{ objectFit: 'contain' }}
                  alt={files[index]?.name}
                  src={URL.createObjectURL(files[index])}
                />
              )}
            </div>
            <Typography className='file-name'>{files[index]?.name}</Typography>
          </div>
        </div>
      </div>
    )
  }, [files, index])

  const filterLoading = payload.filter(val => val.loading === true)

  const isRetryAll =
    payload.filter(val => val.status === 'failed').length > 0
      ? payload.filter(val => val.status === 'failed')
      : payload.filter(val => val.status === 'pending')

  const isPending = payload.filter(val => val.status === 'pending').length !== payload.length

  const isSuccess = payload.filter(val => val.status === 'success').length === payload.length

  const renderContent = () => {
    if (preview) {
      return filePreview
    } else if (cancelUploading) {
      return renderCancelUploading
    } else if (files.length > 0) {
      return renderUploaded
    } else {
      return renderNoFileUploaded
    }
  }

  const renderButton = () => {
    if (payload.filter(val => val.status === 'success').length > 0 && isSuccess) {
      return (
        <>
          <Button
            variant='outlined'
            onClick={() => {
              setFiles([])
              setPayload([])
            }}
          >
            Upload More
          </Button>
          <Button onClick={onCloseModal} variant='outlined' color='secondary'>
            Close
          </Button>
        </>
      )
    } else if (isRetryAll.length > 0) {
      return (
        <>
          <Button onClick={() => setCancelUploading(true)} variant='outlined' color='secondary'>
            Cancel
          </Button>
          <Button variant='outlined' disabled={!isPending} onClick={handleRetryAllFile}>
            Retry All
          </Button>
          <Button variant='contained' disabled={isPending} onClick={reUploadImage}>
            Reupload Image
          </Button>
        </>
      )
    } else {
      return (
        <>
          <Button onClick={onCloseModal} variant='outlined' color='secondary'>
            Cancel
          </Button>
          <Button
            {...getRootPropMores({ className: 'dropzone' })}
            startIcon={<Add />}
            variant='outlined'
            disabled={files.length >= 50}
          >
            Add More
          </Button>
          <Button variant='contained' onClick={handleUploadFile}>
            Upload
          </Button>
        </>
      )
    }
  }

  return (
    <Dialog open={openModal} onClose={onCloseModal} fullWidth maxWidth='md'>
      <DialogContent>
        {renderContent()}
        {!preview && payload.length === 0 && (
          <Card
            sx={{ backgroundColor: 'rgba(38, 198, 249, 0.2)', color: 'rgba(38, 198, 249, 1)', boxShadow: 0, mt: 5 }}
          >
            <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <InfoOutlined />
              <Typography sx={{ color: 'rgba(38, 198, 249, 1)' }}>
                Please make sure that the image file name matches the menu code you want to pair with.
              </Typography>
            </CardContent>
          </Card>
        )}
        {files.length > 0 && !preview && !cancelUploading && filterLoading.length === 0 && (
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 4, marginTop: 20 }}>
            {renderButton()}
          </Box>
        )}
      </DialogContent>
    </Dialog>
  )
}

export default ModalUpload
