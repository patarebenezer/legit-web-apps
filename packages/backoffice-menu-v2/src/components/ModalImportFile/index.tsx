import { Fragment, useCallback, useEffect, useMemo, useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
// import toast from 'react-hot-toast'
import { useDropzone } from 'react-dropzone'
import { Dialog, TextField } from '@mui/material'
import { FileDownloadOutlined } from '@mui/icons-material'
import { isEmpty } from 'lodash'

interface FileProp {
  name: string
  type: string
  size: number
}

interface IProps {
  openModal: boolean
  toggle: () => void
  onSubmitFile: (_file: FileProp[]) => void
}

const ModalImport = (props: IProps) => {
  // ** State
  const { openModal, toggle, onSubmitFile } = props
  const [files, setFiles] = useState<FileProp[]>([])
  const [isRequired, setIsRequired] = useState<string>('')

  useEffect(() => {
    setFiles([])
  }, [])

  // ** Hooks
  const { getRootProps, getInputProps } = useDropzone({
    multiple: false,
    accept: {
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'text/csv': ['.csv', '.CSV'],
      'application/vnd.ms-excel': ['.xls']
    },
    onDrop: (acceptedFiles: File[]) => {
      setFiles(acceptedFiles.map((file: File) => Object.assign(file)))
      setIsRequired('')
    }
    // onDropRejected: () => {
    //   toast.error('You can only upload maximum size of 2 MB.', {
    //     duration: 2000
    //   })
    // }
  })

  const submitFile = useCallback(() => {
    if (!isEmpty(files)) {
      onSubmitFile(files)
      setFiles([])
      toggle()
      setIsRequired('')
    } else {
      setIsRequired('This is required')
    }
  }, [files, onSubmitFile, toggle])

  const renderMain = useMemo(() => {
    return (
      <Fragment>
        <Dialog
          open={openModal}
          onClose={() => {
            toggle()
            setFiles([])
            setIsRequired('')
          }}
          fullWidth
        >
          <Box
            sx={{ padding: 8, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItem: 'center' }}
          >
            <Box
              sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'center', alignItem: 'center' }}
              {...getRootProps({ className: 'dropzone' })}
            >
              <TextField
                id='form-upload-file-menu'
                label='File Upload'
                placeholder='Choose files...'
                value={files[0]?.name ? files[0].name : null}
                InputProps={{ readOnly: true }}
                InputLabelProps={{ shrink: true }}
                sx={{ mr: 4 }}
                fullWidth
                error={isRequired ? true : false}
                helperText={isRequired}
                size='small'
              />
              <Button variant='contained' sx={{ alignSelf: 'start' }}>
                Browse <input {...getInputProps()} />
              </Button>
            </Box>
            <Box sx={{ mt: 4, display: 'flex', flexDirection: 'row', justifyContent: 'center', alignItem: 'center' }}>
              <FileDownloadOutlined sx={{ color: 'Highlight', cursor: 'pointer' }} />
              <Typography variant='subtitle1' sx={{ color: 'Highlight', cursor: 'pointer' }}>
                Download Template Here
              </Typography>
            </Box>
            <Box
              sx={{
                mt: 4,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItem: 'center',
                textAlign: 'center'
              }}
            >
              <Typography variant='caption'>
                You can import up to 5000 records through an xls, xlsx, or .CSV file.
              </Typography>
              <Typography variant='caption'>To import more than 5000 records at a time, use a .CSV file</Typography>
            </Box>
            <Box sx={{ mt: 4, display: 'flex', flexDirection: 'row', justifyContent: 'center', alignItem: 'center' }}>
              <Button variant='contained' color='primary' sx={{ mr: 2 }} onClick={() => submitFile()}>
                Upload
              </Button>
              <Button
                variant='outlined'
                color='secondary'
                sx={{ ml: 2 }}
                onClick={() => {
                  toggle()
                  setFiles([])
                  setIsRequired('')
                }}
              >
                Cancel
              </Button>
            </Box>
          </Box>
        </Dialog>
      </Fragment>
    )
  }, [files, getInputProps, getRootProps, isRequired, openModal, submitFile, toggle])

  return renderMain
}

export default ModalImport
