// ** React Imports
import { useCallback, useMemo, useState } from 'react'

// ** MUI Imports
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

// ** Third Party Imports
import { useDropzone } from 'react-dropzone'
import { Button, Dialog, DialogContent, IconButton } from '@mui/material'
import { Close, FileDownload, FileUpload, Remove, Replay, UploadFile } from '@mui/icons-material'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { utilActions } from '@backoffice/utils'
import { useDownloadTemplatePOSUser, useFileUpload } from 'src/hooks'

type ModalUploadProps = {
  isOpen: boolean
  onClose: () => void
  setErrorMsgs: (data: string[]) => void
  refetch: () => void
}

const ModalUpload = (props: ModalUploadProps) => {
  const uploadFile = useFileUpload()
  const downloadFile = useDownloadTemplatePOSUser()
  const { isOpen, onClose, setErrorMsgs, refetch } = props
  const dispatch = useAppDispatch()
  // ** State
  const [files, setFiles] = useState<File[]>([])

  // ** Hook
  const { getRootProps, getInputProps } = useDropzone({
    multiple: false,
    maxSize: 2000000,
    accept: {
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'text/csv': ['.csv', '.CSV'],
      'application/vnd.ms-excel': ['.xls']
    },
    onDrop: (acceptedFiles: File[]) => {
      setFiles(acceptedFiles.map((file: File) => Object.assign(file)))
    },
    onDropRejected: err => {
      err[0]?.errors?.forEach(e => {
        let errMsg = 'Oops, something wrong. Please try again'
        if (e.code === 'file-invalid-type') {
          errMsg = 'The uploaded file has an incorrect file type. It should be .xls or .CSV'
        } else if (e.code === 'file-too-large') {
          errMsg = 'The uploaded file is too large because it is more than 2 MB.'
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
    setErrorMsgs([])
    uploadFile.mutate(files[0], {
      onSuccess: res => {
        if (res) {
          if (res.data.success) {
            refetch()
            dispatch(
              utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Successfully uploaded and added new POS user lists'
              })
            )
          } else if (res.data.messages) {
            setErrorMsgs(res.data.messages)
          }
        }
      }
    })
    onClose()
    setFiles([])
  }, [dispatch, files, onClose, refetch, setErrorMsgs, uploadFile])

  const handleDownloadFile = useCallback(() => {
    downloadFile.mutate()
  }, [downloadFile])

  const renderUploaded = useMemo(() => {
    return (
      <Box>
        <Typography variant='h5' textAlign='center' mb={6}>
          Upload POS User List
        </Typography>
        <IconButton sx={{ position: 'absolute', right: 12, top: '12px' }} onClick={onClose}>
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
  }, [files, getRootProps, handleUploadFIle, onClose])

  const renderNoFileUploaded = useMemo(() => {
    return (
      <Box>
        <Typography variant='h5' textAlign='center' mb={6}>
          Upload POS User List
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
            Upload filled dataset template with .xls or CSV. format. Max size 2 MB
          </Typography>
        </Box>
        <Typography textAlign='center' color='textSecondary' fontSize={12} mb={2}>
          Don’t have the template?
        </Typography>
        <Box display='flex' justifyContent='center'>
          <Button startIcon={<FileDownload />} onClick={handleDownloadFile}>
            Download Template
          </Button>
        </Box>
      </Box>
    )
  }, [getInputProps, getRootProps, handleDownloadFile])

  return (
    <Dialog open={isOpen} onClose={onClose} fullWidth maxWidth='sm'>
      <DialogContent>{files.length > 0 ? renderUploaded : renderNoFileUploaded}</DialogContent>
    </Dialog>
  )
}

export default ModalUpload
