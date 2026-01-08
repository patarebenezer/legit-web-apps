import React, { useState, useMemo, useCallback, useEffect, useRef } from 'react'
import {
  Button,
  Dialog,
  DialogContent,
  Box,
  Tab,
  Grid,
  Typography,
  FormControl,
  TextField,
  ClickAwayListener,
  Tooltip
} from '@mui/material'
import { Theme } from '@mui/material/styles'
import useMediaQuery from '@mui/material/useMediaQuery'
import { LoadingButton } from '@mui/lab'
import { useDropzone } from 'react-dropzone'
import { useAppDispatch } from 'odoo/src/hooks/useStore'
import * as Utils from '@odoo/utils'
import { CloudUploadOutlined, FilePresentTwoTone, ContentCopyRounded, CloseOutlined } from '@mui/icons-material'
import { TabPanel, TabContext, TabList } from '@mui/lab'
import { useUploadBulkJournal } from 'src/hooks'
import { Sync } from '@mui/icons-material'

interface IProps {
  openModal: boolean
  toggle: (_event?: any, _reason?: any) => void
  title: string
  fileName?: string
}

export function ModalUpload(props: IProps) {
  const { openModal, toggle, title, fileName } = props
  const dispatch = useAppDispatch()
  const uploadBulk = useUploadBulkJournal()
  const hidden = useMediaQuery((theme: Theme) => theme.breakpoints.down('lg'))

  const [files, setFiles] = useState<File[]>([])
  const [value, setValue] = useState<string>('1')
  const [menuActive, setMenuActive] = useState<string>('1')
  const [isError, setIsError] = useState<boolean>(false)
  const [messageError, setMessageError] = useState<string[]>([])
  const [isShowTooltip, setIsShowTooltip] = useState<boolean>(false)
  const [isUpload, setIsUpload] = useState<boolean>(false)
  const textRef = useRef<HTMLDivElement | null>(null)

  const { getRootProps, getInputProps } = useDropzone({
    maxFiles: 1,
    multiple: false,
    accept: {
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx']
    },
    onDrop: (acceptedFiles: File[]) => {
      setFiles(acceptedFiles.map((file: File) => Object.assign(file)))
      setIsError(false)
      setMessageError([])
      setValue('1')
      setMenuActive('1')
    },
    onDropRejected: error => {
      dispatch(
        Utils.utilActions.UtilsShowAlert({
          type: 'error',
          msg: `${error[0]?.errors[0]?.message}`.includes(
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
          )
            ? `${error[0]?.errors[0]?.message}`
                .replace('application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,', '')
                .trim()
            : `${error[0]?.errors[0]?.message}`
        })
      )
    }
  })

  const instruction = useMemo(() => {
    return [
      'Klik Download Template untuk memperoleh contoh file Xlsx',
      'Perbarui file Xlsx sesuai kebutuhan',
      'Upload file dengan mendrag and drop file atau klik browse',
      'Klik Upload Files pada Action Buttons'
    ]
  }, [])

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    if (newValue !== '3') {
      setMenuActive(newValue)
    }
    setValue(newValue)
  }

  const handleCopyClick = () => {
    // Select the text within the <div> element
    if (textRef.current) {
      const range = document.createRange()
      range.selectNodeContents(textRef.current)
      const selection = window.getSelection()
      if (selection) {
        selection.removeAllRanges()
        selection.addRange(range)
        // Copy the selected text to the clipboard
        document.execCommand('copy')
        // Deselect the text
        selection.removeAllRanges()
      }
    }
    setIsShowTooltip(true)
  }

  const onSubmitFormAttachment = useCallback(() => {
    setIsUpload(true)
    try {
      const payload = {
        file: files,
        title: title
      }
      uploadBulk.mutate(payload, {
        onSuccess(data: any) {
          if (data.code === 201) {
            toggle()
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Success Upload Bulk Journal'
              })
            )
          } else if (data.message) {
            setIsError(true)
            setValue('3')
            setMessageError(data.message)
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'error',
                msg: 'Failed to Upload Bulk Journal'
              })
            )
          }
          setIsUpload(false)
        },
        onError(err: any) {
          console.log('err>>response>>submit', err)
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Failed to Upload Bulk Journal'
            })
          )
          setIsUpload(false)
        }
      })
    } catch (error) {
      console.log('err>>response>>submit', error)
    }
  }, [files, title, uploadBulk, toggle, dispatch])

  const iconFileAppear = useCallback(() => {
    return menuActive === '1' ? (
      <div {...getRootProps({ className: 'dropzone' })}>
        <input {...getInputProps()} />
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-evenly',
            alignItems: 'center',
            textAlign: 'justify',
            minHeight: '35vh',
            maxHeight: '35vh',
            padding: files[0]?.name ? '4% 5%' : '5% 5%',
            gap: '10px',
            border: '2px dashed',
            borderColor: '#CED4DA',
            borderRadius: '4px'
          }}
        >
          <CloudUploadOutlined sx={{ width: hidden ? '50vw' : '10vw', height: '15vh' }} />
          <div style={{ fontWeight: 500, fontSize: '16px' }}>
            Drop your file(s) here or <br /> click{' '}
            <span style={{ color: '#3dccfa', textDecoration: 'underline', cursor: 'pointer' }}>browse</span> to upload
          </div>
          <Typography variant='caption'>Max. File Size 10mb</Typography>
          <Typography variant='caption'>Accept only xlsx</Typography>
        </Box>
      </div>
    ) : menuActive === '2' ? (
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          minHeight: '35vh',
          maxHeight: '35vh',
          alignItems: 'center',
          textAlign: 'justify',
          padding: '6% 5%',
          gap: '10px',
          border: '2px dashed',
          borderColor: '#CED4DA',
          borderRadius: '4px'
        }}
      >
        <FilePresentTwoTone sx={{ width: hidden ? '50vw' : '17vw', height: '24vh', color: '#21A366' }} />
        <Typography variant='caption'>Bulk Upload {fileName} Template.Xlsx</Typography>
      </Box>
    ) : null
  }, [fileName, files, getInputProps, getRootProps, hidden, menuActive])

  const renderButton = useCallback(() => {
    return isUpload ? (
      <LoadingButton loading loadingPosition='start' variant='contained' startIcon={<Sync />} size='small'>
        Upload Files
      </LoadingButton>
    ) : (
      <Button
        onClick={onSubmitFormAttachment}
        variant='contained'
        color='inherit'
        sx={{ backgroundColor: '#b95b8c', color: '#fff', ':hover': { backgroundColor: '#a02866' } }}
        size='small'
        disabled={files.length === 0 ? true : false}
      >
        Upload Files
      </Button>
    )
  }, [files.length, isUpload, onSubmitFormAttachment])

  useEffect(() => {
    if (openModal === false) {
      setValue('1')
      setMenuActive('1')
      setFiles([])
      setIsError(false)
      setMessageError([])
    }
  }, [openModal])

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog
          open={openModal}
          onClose={toggle}
          fullWidth
          maxWidth='md'
          PaperProps={{
            sx: {
              minHeight: '45vh',
              maxHeight: '45vh'
            }
          }}
        >
          <DialogContent sx={{ overflow: 'hidden' }}>
            <Grid container>
              <Grid item xs={12}>
                <Box display={'flex'} justifyContent={'flex-end'}>
                  <CloseOutlined onClick={toggle} sx={{ cursor: 'pointer' }} />
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                {iconFileAppear()}
              </Grid>
              <Grid item xs={12} md={6}>
                <Box sx={{ width: '100%', typography: 'body1' }}>
                  <TabContext value={value}>
                    <Box sx={{ borderBottom: 1, borderColor: 'divider', color: '#b95b8c' }}>
                      <TabList
                        onChange={handleChange}
                        aria-label='lab API tabs example'
                        centered
                        TabIndicatorProps={{
                          style: {
                            backgroundColor: '#b95b8c'
                          }
                        }}
                        textColor='inherit'
                      >
                        <Tab label='Upload' value='1' />
                        <Tab label='Guide' value='2' />
                        {isError ? <Tab label='error' value='3' /> : null}
                      </TabList>
                    </Box>
                    <TabPanel value='1'>
                      <Box
                        sx={{
                          display: 'flex',
                          flexDirection: 'column',
                          maxHeight: '27vh',
                          overflow: 'auto',
                          gap: '10px',
                          padding: '17% 10%'
                        }}
                      >
                        <FormControl size='small' fullWidth>
                          <TextField
                            id='fileName'
                            value={files[0]?.name ? files[0]?.name : ''}
                            className='form-control'
                            label='File Name'
                            disabled
                            placeholder='File Name'
                            InputLabelProps={{ shrink: true }}
                            size='small'
                          />
                        </FormControl>
                        <Box sx={{ display: 'flex', width: '100%', justifyContent: 'space-evenly' }}>
                          <Button
                            onClick={toggle}
                            variant='outlined'
                            sx={{ borderColor: '#b95b8c', color: '#b95b8c' }}
                            color='inherit'
                            size='small'
                          >
                            Cancel
                          </Button>
                          {renderButton()}
                        </Box>
                      </Box>
                    </TabPanel>
                    <TabPanel value='2'>
                      <Box
                        sx={{
                          display: 'flex',
                          flexDirection: 'column',
                          maxHeight: '27vh',
                          overflow: 'auto'
                        }}
                      >
                        <Typography variant='body1' sx={{ marginBottom: '3%' }}>
                          How to do Bulk Upload
                        </Typography>
                        {instruction.map((value: string, index: number) => (
                          <Typography key={index} variant='body2'>{`${index + 1}. ${value}`}</Typography>
                        ))}
                        <a href={`/Bulk_${fileName}_Upload_Sample.xlsx`} download={`Bulk Upload ${fileName} Template`}>
                          <Button
                            sx={{
                              marginTop: '3%',
                              minWidth: '100%',
                              backgroundColor: '#b95b8c',
                              color: '#fff',
                              ':hover': { backgroundColor: '#a02866' }
                            }}
                            variant='contained'
                            color='primary'
                            size='small'
                          >
                            Download Template
                          </Button>
                        </a>
                      </Box>
                    </TabPanel>
                    <TabPanel value='3'>
                      <Box
                        sx={{
                          minWidth: '100%',
                          maxWidth: '100%',
                          display: 'flex',
                          padding: '5% 0 0 5%'
                        }}
                      >
                        <Box
                          sx={{
                            minWidth: '95%',
                            maxWidth: '95%',
                            minHeight: '25vh',
                            maxHeight: '25vh',
                            overflowY: 'auto',
                            border: '2px solid',
                            borderColor: '#CED4DA',
                            borderRadius: '4px'
                          }}
                          ref={textRef}
                        >
                          {messageError.map((v: string, i: number) => (
                            <Typography sx={{ marginBottom: '3px' }} key={i} variant='body2' color={'error'}>
                              {`${i + 1}. ${v}`}
                            </Typography>
                          ))}
                        </Box>
                        <ClickAwayListener onClickAway={() => setIsShowTooltip(false)}>
                          <div onMouseLeave={() => setIsShowTooltip(false)}>
                            <Tooltip
                              onClose={() => setIsShowTooltip(false)}
                              open={isShowTooltip}
                              disableFocusListener
                              disableHoverListener
                              disableTouchListener
                              title='Copied to clipboard'
                            >
                              <ContentCopyRounded sx={{ cursor: 'pointer' }} onClick={handleCopyClick} />
                            </Tooltip>
                          </div>
                        </ClickAwayListener>
                      </Box>
                    </TabPanel>
                  </TabContext>
                </Box>
              </Grid>
            </Grid>
          </DialogContent>
        </Dialog>
      </>
    )
  }, [
    fileName,
    files,
    iconFileAppear,
    instruction,
    isError,
    isShowTooltip,
    messageError,
    openModal,
    renderButton,
    toggle,
    value
  ])

  return renderMain
}

export default ModalUpload
