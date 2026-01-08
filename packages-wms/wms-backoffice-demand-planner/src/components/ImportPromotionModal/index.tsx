/* React Imports */
import React, { useMemo, useState, useCallback } from 'react'

/* MUI Imports */
import {
  Dialog,
  DialogContent,
  Grid,
  Box,
  Typography,
  DialogTitle,
  IconButton,
  DialogActions,
  Alert,
  LinearProgress,
  type DialogProps
} from '@mui/material'

/* Icon Imports */
import {
  CloseOutlined,
  CloudUploadOutlined,
  DeleteOutlineOutlined,
  DescriptionOutlined,
  WarningAmberOutlined,
  CheckCircleOutlineOutlined
} from '@mui/icons-material'

/* Third Party Imports */
import * as Utils from '@backoffice/utils'
import Image from 'next/image'
import { useDropzone } from 'react-dropzone'
import { LoadingButton } from '@mui/lab'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'

interface IProps extends DialogProps {
  /** @default "idle" */
  state?: 'idle' | 'loading' | 'success' | 'error'
  onClearSelectedFile?: () => void
  onDownloadTemplateButtonClick: () => void
  /** @default false */
  isDownloadTemplateButtonLoading?: boolean
  onUploadButtonClick: (param: File) => void
  onDownloadErrorFileButtonClick: () => void
  /** @default true */
  isDownloadErrorFileButtonDisabled?: boolean
  onExited?: () => void
}

const ImportPromotionModal: React.FC<IProps> = props => {
  const {
    onClose,
    state = 'idle',
    onClearSelectedFile,
    onDownloadTemplateButtonClick,
    isDownloadTemplateButtonLoading = false,
    onUploadButtonClick,
    onDownloadErrorFileButtonClick,
    isDownloadErrorFileButtonDisabled = true,
    onExited,
    ...rest
  } = props

  /* States */
  const [files, setFiles] = useState<File[]>([])

  /* Hooks */
  const dispatch = useAppDispatch()
  const { getRootProps, getInputProps } = useDropzone({
    maxFiles: 1,
    multiple: false,
    accept: {
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'application/vnd.ms-excel': ['.xls']
    },
    maxSize: 10000000,
    onDrop: (acceptedFiles: File[]) => {
      setFiles(acceptedFiles.map((file: File) => Object.assign(file)))
      try {
      } catch (error) {
        console.log('errr>>>response>>>uploadimage', error)
      }
    },
    onDropRejected: file => {
      if (file[0]?.errors[0]?.code === 'file-too-large') {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'File is large than 10Mb'
          })
        )
      } else {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Format Not Supported'
          })
        )
      }
    }
  })

  /* Functions */
  const handleUploadButtonClick = useCallback(() => onUploadButtonClick(files[0]), [onUploadButtonClick, files])

  const bytesToSize = useCallback((bytes: number): string => {
    const sizes: string[] = ['Bytes', 'KB', 'MB', 'GB', 'TB']
    if (bytes === 0) return 'n/a'
    const i: number = parseInt(Math.floor(Math.log(bytes) / Math.log(1024)).toString())
    if (i === 0) return `${bytes} ${sizes[i]}`
    return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${sizes[i]}`
  }, [])

  /* Variables */
  const isIdle = state === 'idle'
  const isError = state === 'error'
  const isLoading = state === 'loading'
  const isSuccess = state === 'success'

  /* Render Functions */
  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog
          fullWidth
          {...rest}
          onClose={onClose}
          TransitionProps={{
            onExited: () => {
              setFiles([])
              onExited?.()
            }
          }}
        >
          {/* DIALOG TITLE */}
          <DialogTitle sx={{ p: 4, display: 'flex', justifyContent: 'space-between' }} id='customized-dialog-title'>
            {'Import File'}
            <IconButton
              aria-label='close'
              onClick={e => {
                setFiles([])
                onClose?.(e, 'backdropClick')
              }}
            >
              <CloseOutlined />
            </IconButton>
          </DialogTitle>
          {/* END DIALOG TITLE */}

          {/* Content Dialog */}
          <DialogContent dividers>
            <Grid container spacing={6}>
              <Grid item xs={12}>
                {files[0]?.name ? (
                  // Section When Files Is Drop at Dropzone (Preview File)
                  <div>
                    <Box
                      sx={{
                        display: 'flex',
                        px: '8px',
                        py: '20px',
                        border: '2px dashed',
                        justifyContent: 'space-between',
                        borderColor: 'blue',
                        borderRadius: '4px',
                        position: 'relative',
                        alignItems: 'center'
                      }}
                    >
                      <Box flexDirection='row' display='flex' alignItems='center'>
                        <Box
                          sx={{
                            backgroundColor: '#f2f2f4',
                            p: 3,
                            borderRadius: 0.5
                          }}
                          mr={3}
                        >
                          <DescriptionOutlined />
                        </Box>
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                          <Typography style={{ fontWeight: 500, fontSize: '16px' }}>{files[0].name}</Typography>
                          <Typography variant='caption'>{`${bytesToSize(files[0].size)}`}</Typography>
                        </div>
                        {!isIdle ? (
                          <Box sx={{ width: '86%', position: 'absolute', bottom: 10, left: 68 }}>
                            <LinearProgress
                              variant={isSuccess || isError ? 'determinate' : undefined}
                              value={isSuccess || isError ? 100 : undefined}
                            />
                          </Box>
                        ) : null}
                      </Box>
                      <Box display='flex'>
                        {!isIdle ? (
                          <Box
                            sx={() => ({
                              backgroundColor: '#e0e2ff',
                              borderRadius: '16px',
                              color: '#5A5FE0',
                              p: 2,
                              textAlign: 'center',
                              alignItems: 'center',
                              fontSize: 14
                            })}
                          >
                            {isError ? 'Failed' : isLoading ? 'Uploading...' : 'Completed'}
                            {/* <span style={{ fontWeight: 700 }}>
                              {isErrorUpload
                                ? 'Failed'
                                : dataSuccessImport?.isSuccess
                                ? 'Completed'
                                : `${Math.round(progressPercentage)}%`}
                            </span> */}
                          </Box>
                        ) : null}
                        {isIdle || isError ? (
                          <IconButton
                            onClick={() => {
                              setFiles([])
                              onClearSelectedFile?.()
                            }}
                          >
                            <DeleteOutlineOutlined />
                          </IconButton>
                        ) : null}
                      </Box>
                    </Box>
                    {isError && (
                      <Box mt={5}>
                        <Alert variant='standard' severity='warning' icon={<WarningAmberOutlined fontSize='inherit' />}>
                          {"Can't import data cause of error / unkown format"}
                        </Alert>
                      </Box>
                    )}

                    {isSuccess && (
                      <Box mt={5}>
                        <Alert
                          iconMapping={{
                            success: <CheckCircleOutlineOutlined fontSize='inherit' />
                          }}
                        >
                          {'Data successfully imported'}
                        </Alert>
                      </Box>
                    )}
                  </div>
                ) : (
                  // Section DropZone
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
                      <CloudUploadOutlined />
                      <div style={{ fontWeight: 500, fontSize: '16px', margin: '15px' }}>
                        Drop your file(s) here or click{' '}
                        <span style={{ color: '#3dccfa', textDecoration: 'underline', cursor: 'pointer' }}>browse</span>{' '}
                        to upload
                      </div>
                      <Typography variant='caption'>xls, xlsx format and max. File size 10mb</Typography>
                    </Box>
                  </div>
                )}
              </Grid>

              {/* Section Download Template Excel */}
              <Grid item xs={12}>
                <Box
                  sx={{
                    backgroundColor: '#f3f4f9',
                    borderRadius: '8px',
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    p: '20px',
                    alignItems: 'center'
                  }}
                >
                  <Image src='/images/pages/wms/file-xlsx.svg' width={32} height={32} alt='image-file' />
                  <Box flexDirection='column' display='flex'>
                    <Typography sx={{ fontWeight: 500, fontSize: '16px' }}>{'Download xlsx template files'}</Typography>
                    <Typography variant='caption'>{'You can download the attached example '}</Typography>
                    <Typography variant='caption'>{'and use them as starting point for editing'}</Typography>
                  </Box>
                  <Box>
                    <LoadingButton
                      loading={isDownloadTemplateButtonLoading}
                      onClick={onDownloadTemplateButtonClick}
                      variant='outlined'
                      color='secondary'
                      sx={{ background: 'white' }}
                    >
                      Download File
                    </LoadingButton>
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </DialogContent>
          {/* End Content */}

          {/* Dialog ACTIONS */}
          <DialogActions
            sx={{
              display: 'flex',
              justifyContent: 'center',
              margin: '10px',
              alignItems: 'center'
            }}
          >
            {isError ? (
              // BUTTON WHEN ERROR IMPORT DATA
              <LoadingButton
                fullWidth
                variant='outlined'
                color='error'
                disabled={isDownloadErrorFileButtonDisabled}
                onClick={onDownloadErrorFileButtonClick}
              >
                Download Error File
              </LoadingButton>
            ) : isSuccess ? (
              // BUTTON WHEN SUCCESS IMPORT DATA
              <LoadingButton
                fullWidth
                variant='outlined'
                color='secondary'
                onClick={e => {
                  setFiles([])
                  onClose?.(e, 'backdropClick')
                }}
              >
                Close
              </LoadingButton>
            ) : (
              // BUTTON DEFAULT
              <>
                <LoadingButton
                  fullWidth
                  variant='outlined'
                  color='secondary'
                  onClick={e => {
                    setFiles([])
                    onClose?.(e, 'backdropClick')
                  }}
                >
                  Cancel
                </LoadingButton>
                <LoadingButton
                  fullWidth
                  variant='contained'
                  disabled={!files[0]?.name}
                  onClick={handleUploadButtonClick}
                  loading={isLoading}
                >
                  Upload
                </LoadingButton>
              </>
            )}
          </DialogActions>
          {/* End Dialog Actions */}
        </Dialog>
      </>
    )
  }, [
    handleUploadButtonClick,
    onClose,
    onClearSelectedFile,
    onExited,
    files,
    bytesToSize,
    getRootProps,
    getInputProps,
    onDownloadTemplateButtonClick,
    isDownloadTemplateButtonLoading,
    onDownloadErrorFileButtonClick,
    isDownloadErrorFileButtonDisabled,
    isIdle,
    isError,
    isLoading,
    isSuccess,
    rest
  ])

  return renderMain
}

export default ImportPromotionModal
