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
  setLinkImage: any
  linkImage: any
  disabled?: boolean
  isThumbnail?: boolean
  isIconImage?: boolean
}

const Dropzone = (props: IProps) => {
  const { setLinkImage, linkImage, disabled, isThumbnail = false, isIconImage = false } = props
  const mutation = useImageUploader()
  const dispatch = useAppDispatch()

  // ** State
  const [files, setFiles] = useState<File[]>([])

  // ** Hooks
  const { getRootProps, getInputProps } = useDropzone({
    maxFiles: 1,
    ...(isThumbnail ? { maxSize: 200000 } : isIconImage ? { maxSize: 100000 } : {}),
    multiple: false,
    accept: {
      './*': ['.png', '.jpg', '.jpeg']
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
                  setLinkImage(data)
                }
              },
              onError(err) {
                console.log('errr>>>>response>>uploadimageee', err)
              }
            }
          )
        } catch (error) {
          console.log('errr>>>response>>>uploadimage', error)
        }
      }
    },
    onDropRejected: error => {
      dispatch(
        Utils.utilActions.UtilsShowAlert({
          type: 'error',
          msg: `${error[0].errors[0].message}`
        })
      )
    }
  })

  const renderFilePreview = (file: FileProp) => {
    if (file.type.startsWith('image')) {
      return <img width={30} height={30} alt={file.name} src={URL.createObjectURL(file as any)} />
    } else {
      return <CropOriginalSharp />
    }
  }

  const renderFilePreviews = (file: any) => {
    return <img width={30} height={30} alt={'Notification'} src={`${file}?w=30&h=30&fit=crop&auto=format`} />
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
        <Typography className='file-name'>{file.name ?? 'Notification'}</Typography>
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

  const fileListPreview = (file: any) => (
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
        <Typography className='file-name'>{'Notification'}</Typography>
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

  return (
    <Box sx={{ marginTop: '8px' }}>
      {linkImage !== null && files.length === 0 ? (
        <List>{fileListPreview(linkImage)}</List>
      ) : linkImage !== null && files.length ? (
        <List>{fileList}</List>
      ) : mutation?.isLoading ? (
        <CircularProgress />
      ) : linkImage === null && disabled === true ? (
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
      ) : linkImage !== null && disabled === true ? (
        <List>{fileListPreview(linkImage)}</List>
      ) : (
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
            <Typography variant='caption'>Image in PNG or JPEG format</Typography>
            <Typography variant='caption'>{`And Max. File Size ${
              isThumbnail ? '200kb' : isIconImage ? '100kb' : '10mb'
            }`}</Typography>
          </Box>
        </div>
      )}
    </Box>
  )
}

export default Dropzone
