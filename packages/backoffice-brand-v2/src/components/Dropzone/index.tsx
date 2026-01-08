// ** React Imports
import { useState } from 'react'

// ** MUI Imports
import Box from '@mui/material/Box'
import List from '@mui/material/List'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import * as Utils from '@backoffice/utils'

// ** Icon Imports
import { CropOriginalSharp, CancelSharp } from '@mui/icons-material'

// ** Third Party Components
import { snakeCase } from 'lodash'
import { useDropzone } from 'react-dropzone'
import { useImageUploader } from 'src/hooks'
import moment from 'moment'
import { CircularProgress } from '@mui/material'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
interface FileProp {
  name: string
  type: string
  size: number
}

interface IProps {
  setLinkImage: (_val: string | null) => void
  linkImage: string | null
  disabled?: boolean
}

const Dropzone = (props: IProps) => {
  const { setLinkImage, linkImage, disabled = false } = props
  const mutation = useImageUploader()
  const dispatch = useAppDispatch()

  // ** State
  const [files, setFiles] = useState<File[]>([])

  // ** Hooks
  const { getRootProps, getInputProps } = useDropzone({
    maxFiles: 1,
    multiple: false,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif']
    },
    onDrop: (acceptedFiles: File[]) => {
      if (disabled === false) {
        setFiles(acceptedFiles.map((file: File) => Object.assign(file)))
        try {
          mutation.mutate(
            {
              fileName: `${moment().format('X')}_${snakeCase(acceptedFiles[0].name)}`,
              file: acceptedFiles[0],
              type: acceptedFiles[0].type
            },
            {
              onSuccess(data) {
                if (data) {
                  setLinkImage(data.data.data.link)
                }
              },
              onError(err) {}
            }
          )
        } catch (error) {}
      }
    },
    onDropRejected: () => {
      dispatch(
        Utils.utilActions.UtilsShowAlert({
          type: 'error',
          msg: 'Format Not Supported'
        })
      )
    }
  })

  const renderFilePreview = (file: FileProp) => {
    if (file.type.startsWith('image')) {
      return <img width={30} height={30} alt={file.name} src={URL.createObjectURL(file as Blob)} />
    }
    return <CropOriginalSharp />
  }

  const renderFilePreviews = (file: string) => {
    return <img width={30} height={30} alt={'Brand'} src={`${file}?w=30&h=30&fit=crop&auto=format`} />
  }

  const handleRemoveFile = (file: FileProp) => {
    const uploadedFiles = files
    const filtered = uploadedFiles.filter((i: FileProp) => i.name !== file.name)
    setFiles([...filtered])
  }

  const fileList = files.map((file: FileProp) => (
    <div
      className='file-details'
      style={{
        display: 'flex',
        width: '100%',
        alignItems: 'center',
        justifyContent: 'space-between',
        border: '1px solid #CED4DA',
        padding: 6,
        borderRadius: 10,
        overflow: 'hidden'
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 14
        }}
      >
        <div className='file-preview'>{renderFilePreview(file)}</div>
        <Typography className='file-name'>{file.name || 'Brand'}</Typography>
      </div>
      <IconButton
        onClick={() => {
          if (disabled === false) {
            handleRemoveFile(file)
            setLinkImage(null)
          }
        }}
      >
        <CancelSharp color='disabled' />
      </IconButton>
    </div>
  ))

  const fileListPreview = (file: string) => (
    <div
      className='file-details'
      style={{
        display: 'flex',
        width: '100%',
        alignItems: 'center',
        justifyContent: 'space-between',
        border: '1px solid #CED4DA',
        padding: 6,
        borderRadius: 10,
        overflow: 'hidden'
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 14
        }}
      >
        <div className='file-preview'>{renderFilePreviews(file)}</div>
        <Typography className='file-name'>{'Brand'}</Typography>
      </div>
      <IconButton
        onClick={() => {
          if (disabled === false) {
            setLinkImage(null)
          }
        }}
      >
        <CancelSharp color='disabled' />
      </IconButton>
    </div>
  )

  const renderDropZone = () => {
    if (linkImage !== null && !!linkImage.length && files.length === 0) {
      return <List>{fileListPreview(linkImage)}</List>
    }
    if (linkImage !== null && !!linkImage.length && files.length) {
      return <List>{fileList}</List>
    }
    if (((linkImage !== null && !linkImage.length) || linkImage === null) && disabled) {
      return (
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            p: '41px',
            gap: '10px',
            border: '2px dashed',
            borderColor: '#CED4DA',
            borderRadius: '4px'
          }}
        >
          <div style={{ fontWeight: 500, fontSize: '16px' }}>No Image Here</div>
        </Box>
      )
    }
    if (mutation?.isLoading) {
      return <CircularProgress />
    } else {
      return (
        <div {...getRootProps({ className: 'dropzone' })}>
          <input {...getInputProps()} />
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              p: '41px',
              gap: '10px',
              border: '2px dashed',
              borderColor: '#CED4DA',
              borderRadius: '4px'
            }}
          >
            <div style={{ fontWeight: 500, fontSize: '16px' }}>
              Drop your file(s) here or click{' '}
              <span style={{ color: '#3dccfa', textDecoration: 'underline', cursor: 'pointer' }}>browse</span> to upload
            </div>
            <Typography variant='caption'>Max. File Size 10mb</Typography>
          </Box>
        </div>
      )
    }
  }

  return <Box sx={{ marginTop: '8px' }}>{renderDropZone()}</Box>
}

export default Dropzone
