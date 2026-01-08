// ** React Imports
import { useCallback, useMemo, useState } from 'react'

// ** MUI Imports
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

// ** Third Party Imports
import { useDropzone } from 'react-dropzone'
import { Button, Dialog, DialogContent, IconButton } from '@mui/material'
import { Close, FileUpload, Remove, Replay, UploadFile } from '@mui/icons-material'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { utilActions } from '@backoffice/utils'
import { useImageUploader } from 'src/hooks'
import { snakeCase } from 'lodash'

type ModalUploadProps = {
  isOpen: boolean
  onClose: () => void
  setLinkImage: (data: string, index: number) => void
  index: number
}

const ModalUpload = (props: ModalUploadProps) => {
  const uploadFile = useImageUploader()
  const { isOpen, onClose, setLinkImage, index } = props
  const dispatch = useAppDispatch()
  const [files, setFiles] = useState<File[]>([])
  const [preview, setPreview] = useState<boolean>(false)

  // ** Hook
  const { getRootProps, getInputProps } = useDropzone({
    multiple: false,
    maxSize: 300000,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg']
    },
    onDrop: (acceptedFiles: File[]) => {
      setFiles(acceptedFiles.map((file: File) => Object.assign(file)))
    },
    onDropRejected: err => {
      err[0]?.errors?.forEach(e => {
        let errMsg = 'Oops, something wrong. Please try again'
        if (e.code === 'file-invalid-type') {
          errMsg = 'The uploaded file has an incorrect file type. It should be .png, .jpg or .jpeg'
        } else if (e.code === 'file-too-large') {
          errMsg = 'The uploaded file is too large because it is more than 300 KB.'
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

  const handleUploadFIle = useCallback(() => {
    uploadFile.mutate(
      {
        fileName: snakeCase(files[0].name),
        file: files[0]
      },
      {
        onSuccess: res => {
          if (res?.data?.data?.link) {
            setLinkImage(res?.data?.data?.link, index)
          } else {
            utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Upload Image Failed'
            })
          }
        },
        onError(err) {
          utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Upload Image Failed'
          })
        }
      }
    )
    onClose()
    setFiles([])
  }, [files, index, onClose, setLinkImage, uploadFile])

  const onCloseModal = useCallback(() => {
    setPreview(false)
    setFiles([])
    onClose()
  }, [onClose])

  const renderUploaded = useMemo(() => {
    return (
      <Box>
        <Typography variant='h5' textAlign='center' mb={6}>
          Upload Area Image
        </Typography>
        <IconButton sx={{ position: 'absolute', right: 12, top: '12px' }} onClick={onCloseModal}>
          <Close />
        </IconButton>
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
        >
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 4 }}>
            <UploadFile color='secondary' />
            <Typography>{files[0]?.name}</Typography>
          </Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 4 }}>
            <Button onClick={() => setPreview(true)}>Preview</Button>
            <Button {...getRootProps({ className: 'dropzone' })} startIcon={<Replay />}>
              Replace
            </Button>
            <Button onClick={() => setFiles([])} startIcon={<Remove />}>
              Remove
            </Button>
          </Box>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 4 }}>
          <Button onClick={onClose}>Close</Button>
          <Button startIcon={<FileUpload />} variant='contained' onClick={handleUploadFIle}>
            Upload File
          </Button>
        </Box>
      </Box>
    )
  }, [files, getRootProps, handleUploadFIle, onClose, onCloseModal])

  const renderNoFileUploaded = useMemo(() => {
    return (
      <Box>
        <Typography variant='h5' textAlign='center' mb={6}>
          Upload Area Image
        </Typography>
        <IconButton sx={{ position: 'absolute', right: 12, top: '12px' }} onClick={onClose}>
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
            Max image size 300kb. File type .jpg, .jpeg, .png. Recommended res 1065 x 405.
          </Typography>
        </Box>
      </Box>
    )
  }, [getInputProps, getRootProps, onClose])

  const fileListPreview = useMemo(() => {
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
                  alt={files[0]?.name}
                  src={URL.createObjectURL(files[0])}
                />
              )}
            </div>
            <Typography className='file-name'>{files[0]?.name}</Typography>
          </div>
        </div>
      </div>
    )
  }, [files])

  return (
    <Dialog open={isOpen} onClose={onCloseModal} fullWidth maxWidth='md'>
      <DialogContent>
        {preview ? fileListPreview : files.length > 0 ? renderUploaded : renderNoFileUploaded}
      </DialogContent>
    </Dialog>
  )
}

export default ModalUpload
