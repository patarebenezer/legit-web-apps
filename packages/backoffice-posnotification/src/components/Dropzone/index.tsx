// ** React Imports
import { useState } from 'react'

// ** MUI Imports
import Box from '@mui/material/Box'
import List from '@mui/material/List'
import Link from '@mui/material/Link'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'

// ** Icon Imports
import { CropOriginalSharp, CancelSharp } from '@mui/icons-material'

// ** Third Party Components
import toast from 'react-hot-toast'
import { useDropzone } from 'react-dropzone'
import { useImageUploader } from 'src/hooks'
import moment from 'moment'
interface FileProp {
  name: string
  type: string
  size: number
}

interface IProps {
  setLinkImage: any
  linkImage: any
  disabled?: boolean
}

const Dropzone = (props: IProps) => {
  const { setLinkImage, linkImage, disabled } = props
  const mutation = useImageUploader()

  // ** State
  const [files, setFiles] = useState<File[]>([])

  // ** Hooks
  const { getRootProps, getInputProps } = useDropzone({
    maxFiles: 2,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif']
    },
    onDrop: (acceptedFiles: File[]) => {
      if (disabled === false) {
        setFiles(acceptedFiles.map((file: File) => Object.assign(file)))
        try {
          mutation.mutate(
            {
              fileName: `${moment().format('X')}_${acceptedFiles[0].name}`,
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
    onDropRejected: () => {
      toast.error('You can only upload 2 files & maximum size of 2 MB.', {
        duration: 2000
      })
    }
  })

  const renderFilePreview = (file: FileProp) => {
    if (file.type.startsWith('image')) {
      return <img width={30} height={30} alt={file.name} src={URL.createObjectURL(file as any)} />
    } else {
      return <CropOriginalSharp />
    }
  }

  const openLinkInNewTab = (url: string) => {
    let win = window.open(url, '_blank')
    win?.focus()
  }

  const renderFilePreviews = (file: any) => {
    return (
      <Link sx={{ cursor: 'pointer', alignItems: 'flex-end' }} onClick={() => openLinkInNewTab(file)}>
        <img width={30} height={30} alt={'Card'} src={`${file}?w=30&h=30&fit=crop&auto=format`} />
      </Link>
    )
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
        <Typography className='file-name'>{file.name ?? 'Card'}</Typography>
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
        <Typography className='file-name'>{'Card'}</Typography>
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
            <Typography variant='caption'>Max. File Size 20mb</Typography>
          </Box>
        </div>
      )}
    </Box>
  )
}

export default Dropzone
