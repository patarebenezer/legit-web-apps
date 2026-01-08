// ** React Imports
import { useState, useEffect } from 'react'

// ** MUI Imports
import Box from '@mui/material/Box'
import List from '@mui/material/List'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'

// ** Icon Imports
import { CropOriginalSharp, CancelSharp } from '@mui/icons-material'
// ** Third Party Components
import { useDropzone } from 'react-dropzone'
import { useVideoUploader } from 'src/hooks'
import * as Utils from '@backoffice/utils'
import moment from 'moment'
import { snakeCase } from 'lodash'
import { CircularProgress } from '@mui/material'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'

interface FileProp {
  name: string
  type: string
  size: number
}

interface IProps {
  setLinkVideo: any
  linkVideo: any
  setFetchingUploadVideo: (_fetchingUploadVideo: boolean) => void
  disabled?: boolean
}

const Dropzone = (props: IProps) => {
  const { setLinkVideo, linkVideo, setFetchingUploadVideo, disabled = false } = props
  const mutation = useVideoUploader()
  const dispatch = useAppDispatch()

  // ** State
  const [files, setFiles] = useState<File[]>([])

  // ** Hooks
  const { getRootProps, getInputProps } = useDropzone({
    maxFiles: 1,
    multiple: false,
    accept: {
      'video/*': ['.qt', '.mp4', '.mov']
    },
    onDrop: (acceptedFiles: File[]) => {
      if (disabled === false) {
        if (acceptedFiles[0] === undefined) {
          console.log('errr>>>>response>>filenotsupport')
        } else {
          setFiles(acceptedFiles.map((file: File) => Object.assign(file)))
          try {
            mutation.mutate(
              {
                fileName: `${moment().format('X')}_${
                  acceptedFiles.length < 1 ? 'video' : snakeCase(acceptedFiles[0].name)
                }`,
                file: acceptedFiles[0],
                type: acceptedFiles.length < 1 ? '.mp4' : acceptedFiles[0].type
              },
              {
                onSuccess(data) {
                  if (data) {
                    setLinkVideo(data)
                  }
                },
                onError(err) {
                  console.log('errr>>>>response>>uploadvideo', err)
                }
              }
            )
          } catch (error) {
            console.log('errr>>>response>>>uploadimage', error)
          }
        }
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

  useEffect(() => {
    setFetchingUploadVideo(mutation?.isLoading)
  }, [mutation, setFetchingUploadVideo])

  const renderFilePreview = (file: FileProp) => {
    if (file.type.startsWith('image')) {
      return <img width={30} height={30} alt={file.name} src={URL.createObjectURL(file as any)} />
    } else {
      return <CropOriginalSharp />
    }
  }

  const renderFilePreviews = (file: any) => {
    return <img width={30} height={30} alt={'Video'} src={`${file}?w=30&h=30&fit=crop&auto=format`} />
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
        <Typography className='file-name'>{file.name ?? 'Video'}</Typography>
      </div>
      <IconButton
        onClick={() => {
          if (disabled === false) {
            handleRemoveFile(file)
            setLinkVideo(null)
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
        <div className='file-preview'>
          <CropOriginalSharp />
        </div>
        <Typography className='file-name'>{'Video'}</Typography>
      </div>
      <IconButton
        onClick={() => {
          if (disabled === false) {
            setLinkVideo(null)
          }
        }}
      >
        <CancelSharp color='disabled' />
      </IconButton>
    </div>
  )

  return (
    <Box sx={{ marginTop: '8px' }}>
      {linkVideo !== null && files.length === 0 ? (
        <List>{fileListPreview(linkVideo)}</List>
      ) : linkVideo !== null && files.length ? (
        <List>{fileList}</List>
      ) : linkVideo === null && disabled === true ? (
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
      ) : mutation?.isLoading ? (
        <CircularProgress />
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
            <Typography variant='caption'>Max. File Size 100Mb</Typography>
          </Box>
        </div>
      )}
    </Box>
  )
}

export default Dropzone
