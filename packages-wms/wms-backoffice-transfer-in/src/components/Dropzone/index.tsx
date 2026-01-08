/* eslint-disable @next/next/no-img-element */
/* React Imports */
import React, { Fragment, useState } from 'react'

/* MUI Imports */
import { Dialog, DialogTitle, DialogContent, DialogActions, Box, Button, Typography, IconButton } from '@mui/material'

/* Icon Imports */
import { AddPhotoAlternateOutlined, Clear } from '@mui/icons-material'

/* Third Party Imports */
import * as Utils from '@backoffice/utils'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { useDropzone } from 'react-dropzone'

interface IProps {
  imageSrcs: string[]
  onDrop: (_acceptedFiles: File[]) => void
  onDelete: (_index: number) => void
  disabled?: boolean
  multiple?: boolean
}

const Dropzone: React.FC<IProps> = props => {
  const { imageSrcs, onDrop, onDelete, disabled = false, multiple = false } = props

  /* States */
  const [isImageDialogOpen, setIsImageDialogOpen] = useState(false)
  const [selectedImageSrc, setSelectedImageSrc] = useState('')

  /* Hooks */
  const dispatch = useAppDispatch()
  const { getRootProps, getInputProps } = useDropzone({
    disabled,
    multiple: false,
    maxFiles: 1,
    maxSize: 10000000,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg']
    },
    onDrop,
    onDropRejected: () => {
      dispatch(
        Utils.utilActions.UtilsShowAlert({
          type: 'error',
          msg: 'Format Not Supported'
        })
      )
    }
  })

  /* Functions */
  const toggleImageDialog = () => setIsImageDialogOpen(prev => !prev)

  /* Render Functions */
  const renderMainBox = () => (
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
        <Typography variant='caption'>Max. File Size 5mb</Typography>
      </Box>
    </div>
  )

  const renderImageList = (imageSrcs: string[]) => (
    <Box
      sx={{
        display: 'flex',
        justifyContent: disabled ? 'flex-start' : 'center',
        p: 2,
        gap: 2,
        border: '2px dashed',
        borderColor: '#CED4DA',
        borderRadius: 1,
        background: disabled ? '#F2F6FC' : undefined
      }}
    >
      {imageSrcs?.map((imageSrc, index) => (
        <Fragment key={index}>
          <Box
            sx={{
              position: 'relative',
              width: 130,
              height: 130,
              borderRadius: 1,
              overflow: 'hidden',
              cursor: 'pointer'
            }}
            onClick={() => {
              setSelectedImageSrc(imageSrc)
              toggleImageDialog()
            }}
          >
            {disabled ? null : (
              <IconButton
                sx={{
                  position: 'absolute',
                  zIndex: 1,
                  top: 0,
                  right: 0,
                  color: 'white'
                }}
                onClick={e => {
                  onDelete(index)
                  e.stopPropagation()
                }}
              >
                <Clear />
              </IconButton>
            )}
            <img
              src={imageSrc}
              alt={`image-${index + 1}`}
              style={{ objectFit: 'cover', objectPosition: 'center', width: '100%', height: '100%' }}
            />
          </Box>
        </Fragment>
      ))}
      {disabled ? null : multiple ? (
        <div {...getRootProps({ className: 'dropzone' })}>
          <input {...getInputProps()} />
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '10px',
              width: 130,
              height: 130,
              border: '2px solid #666CFF',
              borderRadius: 1,
              cursor: 'pointer'
            }}
          >
            <AddPhotoAlternateOutlined fontSize='large' />
            <Typography
              sx={{ fontWeight: 500, fontSize: '16px', textTransform: 'uppercase', textAlign: 'center' }}
              color='primary'
            >
              Upload Photo
            </Typography>
          </Box>
        </div>
      ) : null}
    </Box>
  )

  const renderImageDialog = () => (
    <Dialog open={isImageDialogOpen} onClose={toggleImageDialog}>
      <DialogTitle align='center'>Photo</DialogTitle>
      <DialogContent>
        <Box sx={{ position: 'relative', width: 300, height: 400 }}>
          <img src={selectedImageSrc} alt='to_be_uploaded_image' style={{ objectFit: 'cover', width: '100%' }} />
        </Box>
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'center' }}>
        <Button variant='contained' sx={{ width: 100 }} onClick={toggleImageDialog}>
          Close
        </Button>
      </DialogActions>
    </Dialog>
  )

  return (
    <>
      {imageSrcs?.length ? renderImageList(imageSrcs) : renderMainBox()}
      {renderImageDialog()}
    </>
  )
}

export default Dropzone
