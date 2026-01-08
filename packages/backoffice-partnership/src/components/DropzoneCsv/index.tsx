// ** React Imports
import { useState } from 'react'

// ** MUI Imports
import Box from '@mui/material/Box'
import List from '@mui/material/List'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import * as Utils from '@backoffice/utils'

// ** Icon Imports
import { TextSnippet, CancelSharp } from '@mui/icons-material'

// ** Third Party Components
import { snakeCase } from 'lodash'
import { useDropzone } from 'react-dropzone'
import { useDocumentUploader } from 'src/hook'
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
  toggle: () => void | undefined
}

const Dropzone = (props: IProps) => {
  const { setLinkImage, linkImage, toggle } = props
  const mutation = useDocumentUploader()
  const dispatch = useAppDispatch()

  // ** State
  const [files, setFiles] = useState<File[]>([])

  // ** Hooks
  const { getRootProps, getInputProps } = useDropzone({
    maxFiles: 1,
    multiple: false,
    accept: {
      'document/*': ['.csv']
    },
    onDrop: (acceptedFiles: File[]) => {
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
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Upload CSV'
                  })
                )
                setLinkImage(data)
                toggle()
              }
            },
            onError(err) {
              console.log('errr>>>>response>>uploadimageee', err)
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'error',
                  msg: 'Error Upload CSV'
                })
              )
            }
          }
        )
      } catch (error) {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Error Upload CSV'
          })
        )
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
      return <TextSnippet />
    } else {
      return <TextSnippet />
    }
  }

  const renderFilePreviews = (file: any) => {
    return <TextSnippet />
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
        <Typography className='file-name'>{file.name ?? 'Csv'}</Typography>
      </div>
      <IconButton
        onClick={() => {
          handleRemoveFile(file)
          setLinkImage(null)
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
        <Typography className='file-name'>{'Csv'}</Typography>
      </div>
      <IconButton
        onClick={() => {
          setLinkImage(null)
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
            <div style={{ fontWeight: 500, fontSize: '16px', margin: '15px' }}>
              Drop your file(s) here or click{' '}
              <span style={{ color: '#3dccfa', textDecoration: 'underline', cursor: 'pointer' }}>browse</span> to upload
            </div>
            <Typography variant='caption'>
              You can import up to 5000 records through an xls, xlsx, vcf or .CSV file.
            </Typography>
            <Typography variant='caption'>To import more than 5000 records at a time, use a .CSV file.</Typography>
          </Box>
        </div>
      )}
    </Box>
  )
}

export default Dropzone
