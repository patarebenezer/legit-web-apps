import React, { useEffect, useMemo, useState } from 'react'
import { Dialog, DialogContent, Grid, Box, Typography, Button, List, IconButton, DialogTitle } from '@mui/material'
import { Close, FileDownload, FileUploadOutlined, Remove, Replay, UploadFile, Check } from '@mui/icons-material'
import { useDropzone } from 'react-dropzone'

interface IProps {
  openModal: boolean
  toggle: () => void | undefined
  setLinkDocument: any
  linkDocument: any
  submitFile: any
  setUploadSuccess: any
  uploadSuccess: any
}
interface FileProp {
  name: string
  type: string
  size: number
}
interface IPropsDropzone {
  linkDocument: any
  setLinkDocument: any
  disabled?: boolean
  setUploadSuccess: any
  uploadSuccess: any
}

export function ModalUpload(props: IProps) {
  const { openModal, toggle, linkDocument, setLinkDocument, submitFile, setUploadSuccess, uploadSuccess } = props
  const [isDataNotSupport, setIsDataNotSupport] = useState<string>('')

  useEffect(() => {
    if (openModal) {
      setLinkDocument(null)
      setUploadSuccess([])
    }
  }, [openModal, setLinkDocument, setUploadSuccess])

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const Dropzone = (props: IPropsDropzone) => {
    const { linkDocument, setLinkDocument, disabled = false, setUploadSuccess, uploadSuccess } = props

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
        if (disabled === false) {
          setFiles(acceptedFiles.map((file: File) => Object.assign(file)))
          setLinkDocument(acceptedFiles[0])
        }
      },
      onDropRejected: () => {
        setIsDataNotSupport('Format Not Supported')
      }
    })

    const renderFilePreview = (file: FileProp) => {
      if (file.type.startsWith('image')) {
        return <UploadFile />
      } else {
        return <UploadFile />
      }
    }

    const renderFilePreviews = (file: any) => {
      return <UploadFile />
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
          <Typography className='file-name'>{file.name ?? 'Redeem Item'}</Typography>
        </div>
        <IconButton
          sx={{ color: '#666CFF' }}
          onClick={() => {
            if (disabled === false) {
              handleRemoveFile(file)
              setLinkDocument(null)
              setUploadSuccess([])
              setIsDataNotSupport('')
            }
          }}
        >
          <Replay color='disabled' />
          Replace
        </IconButton>
        <IconButton
          sx={{ color: '#666CFF' }}
          onClick={() => {
            if (disabled === false) {
              handleRemoveFile(file)
              setLinkDocument(null)
              setUploadSuccess([])
              setIsDataNotSupport('')
            }
          }}
        >
          <Remove color='disabled' />
          Remove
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
          <Typography className='file-name'>{'Redeem Item'}</Typography>
        </div>
        <div style={{ display: 'flex', gap: 3 }}>
          <div {...getRootProps({ className: 'dropzone' })}>
            <input {...getInputProps()} />
            <IconButton
              sx={{ color: '#666CFF' }}
              onClick={() => {
                if (disabled === false) {
                  setLinkDocument(null)
                  setUploadSuccess([])
                  setIsDataNotSupport('')
                }
              }}
            >
              <Replay sx={{ color: '#666CFF' }} />
              <Typography className='file-name' sx={{ color: '#666CFF' }}>
                {'Replace'}
              </Typography>
            </IconButton>
          </div>
          <IconButton
            sx={{ color: '#666CFF' }}
            onClick={() => {
              if (disabled === false) {
                setLinkDocument(null)
                setUploadSuccess([])
                setIsDataNotSupport('')
              }
            }}
          >
            <Remove sx={{ color: '#666CFF' }} />
            <Typography className='file-name' sx={{ color: '#666CFF' }}>
              {'Remove'}
            </Typography>
          </IconButton>
        </div>
      </div>
    )

    return (
      <Box sx={{ marginTop: '8px' }}>
        {linkDocument !== null && files?.length === 0 ? (
          <List>{fileListPreview(linkDocument)}</List>
        ) : linkDocument !== null && files?.length ? (
          <List>{fileList}</List>
        ) : linkDocument === null && disabled === true ? (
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
                <span style={{ color: '#3dccfa', textDecoration: 'underline', cursor: 'pointer' }}>browse</span> to
                upload
              </div>
              <Typography variant='caption'>
                Upload filled dataset template with .xls or CSV. format. Max size 2 MB
              </Typography>
            </Box>
          </div>
        )}
        {uploadSuccess?.length !== 0 && (
          <>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-start',
                gap: '10px'
              }}
            >
              <Typography>File Uploaded</Typography>
              <Box
                sx={{
                  width: '20px',
                  height: '20px',
                  borderRadius: '100%',
                  backgroundColor: '#72E128',
                  alignItems: 'end',
                  justifyContent: 'end'
                }}
              >
                <Check sx={{ fontSize: '20px', color: '#FFF' }} />
              </Box>
            </Box>
            <Typography variant='caption' sx={{ color: '#FF4D49' }}>
              {uploadSuccess?.failedList?.length > 0 &&
                uploadSuccess?.failedList?.map((item: any, index: number) => (
                  <div key={index}>
                    Error: Row {item?.row}
                    <br />
                    Reason : {item?.reason}
                  </div>
                ))}
              {uploadSuccess?.failedList?.length === 0 &&
                uploadSuccess?.success === 0 &&
                uploadSuccess?.failed === 0 && <div>Data not found</div>}
            </Typography>
            <Typography variant='caption' sx={{ color: '#72E128' }}>
              {uploadSuccess?.success > 0 && uploadSuccess?.failed === 0 && (
                <div>Success generating the reward items</div>
              )}
            </Typography>
          </>
        )}
        {isDataNotSupport && (
          <Typography variant='caption' sx={{ color: '#FF4D49' }}>
            {isDataNotSupport}
          </Typography>
        )}
      </Box>
    )
  }

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div></div>
            <div>Import Reward Item List</div>
            <IconButton aria-label='close' onClick={toggle}>
              <Close />
            </IconButton>
          </DialogTitle>

          <DialogContent>
            <Grid container spacing={6}>
              <Grid item xs={12}>
                <Dropzone
                  setLinkDocument={setLinkDocument}
                  linkDocument={linkDocument}
                  setUploadSuccess={setUploadSuccess}
                  uploadSuccess={uploadSuccess}
                />
              </Grid>
              {!linkDocument ? (
                <Grid item xs={12}>
                  <Typography
                    sx={{
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center'
                    }}
                    variant='caption'
                  >
                    Don’t have the template?
                  </Typography>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'center',
                      margin: '10px',
                      gap: '5px',
                      alignItems: 'center',
                      textDecoration: 'none'
                    }}
                    component='a'
                    href='https://storage.googleapis.com/legit-group-fooma-assets-bucket/files/template_upload_reward_item.csv'
                  >
                    <FileDownload sx={{ color: '##666CFF' }} />
                    <Typography
                      sx={{
                        fontWeight: 500,
                        fontSize: '16px',
                        color: '#666CFF',
                        cursor: 'pointer',
                        '&:hover': { textDecoration: 'underline' }
                      }}
                    >
                      Download Template Here
                    </Typography>
                  </Box>
                </Grid>
              ) : (
                <Grid item xs={12}>
                  <Box sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'flex-end', alignItem: 'center' }}>
                    <Button
                      variant='outlined'
                      color='secondary'
                      sx={{ mr: 2 }}
                      onClick={() => {
                        toggle()
                      }}
                    >
                      Cancel
                    </Button>
                    <Button
                      variant='contained'
                      startIcon={<FileUploadOutlined />}
                      color='primary'
                      sx={{ mr: 2 }}
                      onClick={() => submitFile()}
                      disabled={uploadSuccess?.length !== 0}
                    >
                      Upload
                    </Button>
                  </Box>
                </Grid>
              )}
            </Grid>
          </DialogContent>
        </Dialog>
      </>
    )
  }, [openModal, toggle, Dropzone, setLinkDocument, linkDocument, setUploadSuccess, uploadSuccess, submitFile])

  return renderMain
}

export default ModalUpload
