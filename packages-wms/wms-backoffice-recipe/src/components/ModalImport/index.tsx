/* React Imports */
import React, { useMemo, useState, useEffect, useCallback } from 'react'

/* Mui Imports */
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
  LinearProgress
} from '@mui/material'
import { LoadingButton } from '@mui/lab'
import {
  CloseOutlined,
  CloudUploadOutlined,
  DeleteOutlineOutlined,
  DescriptionOutlined,
  WarningAmberOutlined,
  CheckCircleOutlineOutlined
} from '@mui/icons-material'

/* Third Party Imports */
import Image from 'next/image'
import { useDropzone } from 'react-dropzone'
import type { ColumnFiltersState } from '@tanstack/react-table'

/** Custom Imports */
import { FileProp } from 'src/types'
import * as Utils from '@backoffice/utils'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'

interface IProps {
  openModal: boolean
  toggle: () => void
  downloadTemplate: () => void
  handleImport: (_file: FileProp[]) => void
  isLoadingImport: boolean
  isLoadingTemplate: boolean
  isErrorUpload: boolean
  setErrorUpload: React.Dispatch<React.SetStateAction<boolean>>
  dataSuccessImport: { isSuccess: boolean; totalRow: number }
  setDataSuccessImport: React.Dispatch<React.SetStateAction<{ isSuccess: boolean; totalRow: number }>>
  handleDownloadErrorFile: () => void
  progressPercentage: number
  isUpdate: boolean
  columnFilters: ColumnFiltersState | []
}

export function ModalImport(props: IProps) {
  /** Params */
  const {
    openModal,
    toggle,
    downloadTemplate,
    isLoadingTemplate,
    isLoadingImport,
    handleImport,
    isErrorUpload,
    setErrorUpload,
    dataSuccessImport,
    setDataSuccessImport,
    handleDownloadErrorFile,
    progressPercentage,
    isUpdate,
    columnFilters
  } = props
  const dispatch = useAppDispatch()

  /** Hooks */
  const [files, setFiles] = useState<File[]>([])

  /** Side Effects */
  useEffect(() => {
    if (openModal) {
      setFiles([])
      setErrorUpload(false)
      setDataSuccessImport({
        isSuccess: false,
        totalRow: 0
      })
    }
  }, [openModal, setDataSuccessImport, setErrorUpload])

  /* Functions */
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

  const submitFile = useCallback(() => {
    handleImport(files)
  }, [files, handleImport])

  const bytesToSize = useCallback((bytes: number): string => {
    const sizes: string[] = ['Bytes', 'KB', 'MB', 'GB', 'TB']
    if (bytes === 0) return 'n/a'
    const i: number = parseInt(Math.floor(Math.log(bytes) / Math.log(1024)).toString())
    if (i === 0) return `${bytes} ${sizes[i]}`
    return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${sizes[i]}`
  }, [])

  /** Render Functions */
  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog
          open={openModal}
          onClose={() => {
            toggle()
            setFiles([])
            setDataSuccessImport({
              isSuccess: false,
              totalRow: 0
            })
          }}
          aria-labelledby='alert-dialog-slide-title'
          fullWidth
        >
          {/* DIALOG TITLE */}
          <DialogTitle sx={{ p: 4, display: 'flex', justifyContent: 'space-between' }} id='customized-dialog-title'>
            {isUpdate ? 'Update File' : 'Import File'}
            {toggle ? (
              <IconButton
                aria-label='close'
                onClick={() => {
                  setFiles([])
                  toggle()
                  setDataSuccessImport({
                    isSuccess: false,
                    totalRow: 0
                  })
                }}
              >
                <CloseOutlined />
              </IconButton>
            ) : null}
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
                        {isLoadingImport || dataSuccessImport?.isSuccess || isErrorUpload ? (
                          <Box sx={{ width: '86%', position: 'absolute', bottom: 10, left: 68 }}>
                            <LinearProgress variant='determinate' value={progressPercentage} />
                          </Box>
                        ) : null}
                      </Box>

                      <Box display='flex'>
                        {isLoadingImport || dataSuccessImport?.isSuccess || isErrorUpload ? (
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
                            {'Uploading:'}
                            <span style={{ fontWeight: 700 }}>
                              {isErrorUpload
                                ? 'Failed'
                                : dataSuccessImport?.isSuccess
                                ? 'Completed'
                                : `${Math.round(progressPercentage)}%`}
                            </span>
                          </Box>
                        ) : null}
                        {!dataSuccessImport?.isSuccess && (
                          <IconButton
                            onClick={() => {
                              setFiles([])
                              setErrorUpload(false)
                              setDataSuccessImport({
                                isSuccess: false,
                                totalRow: 0
                              })
                            }}
                          >
                            <DeleteOutlineOutlined />
                          </IconButton>
                        )}
                      </Box>
                    </Box>
                    {isErrorUpload && (
                      <Box mt={5}>
                        <Alert
                          variant='standard'
                          severity='warning'
                          icon={<WarningAmberOutlined fontSize='inherit' />}
                        >{`Can't import data cause of error / unkown format`}</Alert>
                      </Box>
                    )}

                    {dataSuccessImport?.isSuccess && (
                      <Box mt={5}>
                        <Alert
                          iconMapping={{
                            success: <CheckCircleOutlineOutlined fontSize='inherit' />
                          }}
                        >
                          {`${dataSuccessImport?.totalRow} data successfully updated`}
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
                    {columnFilters.length > 0 && isUpdate ? (
                      <>
                        <Typography variant='body2'>{'Filter by '}</Typography>
                        <ul style={{ margin: '0', paddingLeft: 15, fontSize: '14px' }}>
                          {columnFilters.map(el => (
                            <li>{`${
                              el.id === 'productCode'
                                ? 'Item Code: '
                                : el.id === 'productName'
                                ? 'Item Name: '
                                : el.id === 'materialProductCode'
                                ? 'Material: '
                                : el.id === 'materialProductName'
                                ? 'Material Description: '
                                : el.id === 'qtyUnit'
                                ? 'Qty: '
                                : el.id === 'unitOfMeasure'
                                ? 'U/M: '
                                : el.id === 'substituteProductCode'
                                ? 'Subtitute From: '
                                : el.id === 'substituteSeq'
                                ? 'Subtitute Priority: '
                                : el.id === 'scrapFactor'
                                ? 'Scrap Factor: '
                                : el.id === 'deductWarehouseTypeName'
                                ? 'Deduct Location: '
                                : el.id === 'isBlackflush'
                                ? 'Backflush: '
                                : ''
                            } ${el.value}`}</li>
                          ))}
                        </ul>
                      </>
                    ) : (
                      <>
                        <Typography variant='caption'>{'You can download the attached example '}</Typography>
                        <Typography variant='caption'>{'and use them as starting point for editing'}</Typography>
                      </>
                    )}
                  </Box>
                  <Box>
                    <LoadingButton
                      loading={isLoadingTemplate}
                      onClick={downloadTemplate}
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
            {isErrorUpload ? (
              // BUTTON WHEN ERROR IMPORT DATA
              <LoadingButton fullWidth variant='outlined' color='error' onClick={handleDownloadErrorFile}>
                Download Error File
              </LoadingButton>
            ) : dataSuccessImport?.isSuccess ? (
              // BUTTON WHEN SUCCESS IMPORT DATA
              <LoadingButton
                fullWidth
                variant='outlined'
                color='secondary'
                onClick={() => {
                  setFiles([])
                  toggle()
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
                  onClick={() => {
                    setFiles([])
                    toggle()
                  }}
                >
                  Cancel
                </LoadingButton>
                <LoadingButton
                  fullWidth
                  variant='contained'
                  disabled={!files[0]?.name}
                  onClick={submitFile}
                  loading={isLoadingImport}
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
    openModal,
    isUpdate,
    toggle,
    files,
    bytesToSize,
    isLoadingImport,
    dataSuccessImport?.isSuccess,
    dataSuccessImport?.totalRow,
    isErrorUpload,
    progressPercentage,
    getRootProps,
    getInputProps,
    columnFilters,
    isLoadingTemplate,
    downloadTemplate,
    handleDownloadErrorFile,
    submitFile,
    setDataSuccessImport,
    setErrorUpload
  ])

  return renderMain
}

export default ModalImport
